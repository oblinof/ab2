'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import type { AmbientConfig } from '@/app/types/audio';

interface AudioEngineProps {
  config: AmbientConfig;
  isPlaying: boolean;
}

export default function AudioEngine({ config, isPlaying }: AudioEngineProps) {
  const audioContext = useRef<AudioContext | null>(null);
  const masterGainNode = useRef<GainNode | null>(null);
  const oscillators = useRef<{ [key: string]: OscillatorNode }>({});
  const gainNodes = useRef<{ [key: string]: GainNode }>({});
  const filters = useRef<{ [key: string]: BiquadFilterNode }>({});
  const noiseBuffers = useRef<{ [key: string]: AudioBufferSourceNode | null }>({});
  
  const [isLoaded, setIsLoaded] = useState(false);
  const [audioStatus, setAudioStatus] = useState<string>('Initializing...');

  // Create noise buffer
  const createNoiseBuffer = useCallback((type: 'white' | 'pink' | 'brown'): AudioBuffer | null => {
    if (!audioContext.current) return null;
    
    const bufferSize = audioContext.current.sampleRate * 2;
    const buffer = audioContext.current.createBuffer(1, bufferSize, audioContext.current.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === 'white') {
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    } else if (type === 'pink') {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
    } else if (type === 'brown') {
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
      }
    }

    return buffer;
  }, []);

  // Stop and disconnect all audio nodes
  const stopAllAudio = useCallback(() => {
    // Stop oscillators
    Object.values(oscillators.current).forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (e) {
        // Oscillator already stopped
      }
    });

    // Stop noise sources
    Object.values(noiseBuffers.current).forEach(source => {
      if (source) {
        try {
          source.stop();
          source.disconnect();
        } catch (e) {
          // Source already stopped
        }
      }
    });

    // Clear references
    oscillators.current = {};
    gainNodes.current = {};
    filters.current = {};
    noiseBuffers.current = {};
  }, []);

  // Create fresh audio nodes
  const createAudioNodes = useCallback(() => {
    if (!audioContext.current || !masterGainNode.current) return;

    console.log('Creating fresh audio nodes...');
    
    const currentTime = audioContext.current.currentTime;

    // Create binaural oscillators
    const leftOsc = audioContext.current.createOscillator();
    const leftGain = audioContext.current.createGain();
    const rightOsc = audioContext.current.createOscillator();
    const rightGain = audioContext.current.createGain();

    leftOsc.type = 'sine';
    rightOsc.type = 'sine';
    leftOsc.frequency.setValueAtTime(config.binaural.leftFreq, currentTime);
    rightOsc.frequency.setValueAtTime(config.binaural.rightFreq, currentTime);

    // Pan left and right
    const leftPanner = audioContext.current.createStereoPanner();
    const rightPanner = audioContext.current.createStereoPanner();
    leftPanner.pan.setValueAtTime(-1, currentTime);
    rightPanner.pan.setValueAtTime(1, currentTime);

    // Set volumes
    const binauralVol = config.binaural.volume * 0.5;
    leftGain.gain.setValueAtTime(binauralVol, currentTime);
    rightGain.gain.setValueAtTime(binauralVol, currentTime);

    // Connect binaural chain
    leftOsc.connect(leftGain);
    leftGain.connect(leftPanner);
    leftPanner.connect(masterGainNode.current);

    rightOsc.connect(rightGain);
    rightGain.connect(rightPanner);
    rightPanner.connect(masterGainNode.current);

    oscillators.current.leftOsc = leftOsc;
    oscillators.current.rightOsc = rightOsc;
    gainNodes.current.leftGain = leftGain;
    gainNodes.current.rightGain = rightGain;

    // Create drone oscillators
    const droneFreqs = [config.drones.freq1, config.drones.freq2, config.drones.freq3];
    for (let i = 1; i <= 3; i++) {
      const osc = audioContext.current.createOscillator();
      const gain = audioContext.current.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(droneFreqs[i - 1], currentTime);
      gain.gain.setValueAtTime(config.drones.volume * 0.33, currentTime);
      
      osc.connect(gain);
      gain.connect(masterGainNode.current);

      oscillators.current[`drone${i}`] = osc;
      gainNodes.current[`drone${i}Gain`] = gain;
    }

    // Create noise generators
    const noiseTypes: ('white' | 'pink' | 'brown')[] = ['white', 'pink', 'brown'];
    const noiseVolumes = [config.noise.whiteVolume, config.noise.pinkVolume, config.noise.brownVolume];
    const noiseCutoffs = [config.noise.whiteCutoff, config.noise.pinkCutoff, config.noise.brownCutoff];
    
    for (let i = 0; i < noiseTypes.length; i++) {
      const type = noiseTypes[i];
      const buffer = createNoiseBuffer(type);
      if (buffer) {
        const source = audioContext.current.createBufferSource();
        const gain = audioContext.current.createGain();
        const filter = audioContext.current.createBiquadFilter();
        
        source.buffer = buffer;
        source.loop = true;
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(noiseCutoffs[i], currentTime);
        gain.gain.setValueAtTime(noiseVolumes[i], currentTime);
        
        source.connect(filter);
        filter.connect(gain);
        gain.connect(masterGainNode.current);

        noiseBuffers.current[type] = source;
        gainNodes.current[`${type}Gain`] = gain;
        filters.current[`${type}Filter`] = filter;
      }
    }

    console.log('Audio nodes created successfully');
  }, [config, createNoiseBuffer]);

  // Initialize audio context and master gain
  useEffect(() => {
    const initAudio = async () => {
      try {
        setAudioStatus('Creating audio context...');
        
        // Create audio context
        audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        if (audioContext.current.state === 'suspended') {
          setAudioStatus('Audio context suspended - click Play to activate');
          return;
        }

        // Create master gain node
        masterGainNode.current = audioContext.current.createGain();
        masterGainNode.current.gain.setValueAtTime(0.3, audioContext.current.currentTime);
        masterGainNode.current.connect(audioContext.current.destination);

        setAudioStatus('Audio ready!');
        setIsLoaded(true);
        console.log('Audio context initialized successfully');

      } catch (error) {
        console.error('Error initializing audio:', error);
        setAudioStatus(`Error: ${error}`);
      }
    };

    initAudio();

    return () => {
      // Cleanup
      stopAllAudio();
      if (audioContext.current && audioContext.current.state !== 'closed') {
        audioContext.current.close();
      }
    };
  }, [stopAllAudio]);

  // Update audio parameters when config changes (only if playing)
  useEffect(() => {
    if (!isLoaded || !audioContext.current || !isPlaying) return;

    const currentTime = audioContext.current.currentTime;

    // Update binaural oscillators
    if (oscillators.current.leftOsc && oscillators.current.rightOsc) {
      oscillators.current.leftOsc.frequency.setValueAtTime(config.binaural.leftFreq, currentTime);
      oscillators.current.rightOsc.frequency.setValueAtTime(config.binaural.rightFreq, currentTime);
      
      if (gainNodes.current.leftGain && gainNodes.current.rightGain) {
        const binauralVol = config.binaural.volume * 0.5;
        gainNodes.current.leftGain.gain.setValueAtTime(binauralVol, currentTime);
        gainNodes.current.rightGain.gain.setValueAtTime(binauralVol, currentTime);
      }
    }

    // Update drone oscillators
    const droneFreqs = [config.drones.freq1, config.drones.freq2, config.drones.freq3];
    droneFreqs.forEach((freq, i) => {
      const osc = oscillators.current[`drone${i + 1}`];
      const gain = gainNodes.current[`drone${i + 1}Gain`];
      if (osc && gain) {
        osc.frequency.setValueAtTime(freq, currentTime);
        gain.gain.setValueAtTime(config.drones.volume * 0.33, currentTime);
      }
    });

    // Update noise volumes and filters
    const noiseVolumes = [config.noise.whiteVolume, config.noise.pinkVolume, config.noise.brownVolume];
    const noiseCutoffs = [config.noise.whiteCutoff, config.noise.pinkCutoff, config.noise.brownCutoff];
    const noiseTypes = ['white', 'pink', 'brown'];

    noiseTypes.forEach((type, i) => {
      const gain = gainNodes.current[`${type}Gain`];
      const filter = filters.current[`${type}Filter`];
      
      if (gain) {
        gain.gain.setValueAtTime(noiseVolumes[i], currentTime);
      }
      if (filter) {
        filter.frequency.setValueAtTime(noiseCutoffs[i], currentTime);
      }
    });

  }, [config, isLoaded, isPlaying]);

  // Start/stop audio based on playing state
  useEffect(() => {
    if (!isLoaded || !audioContext.current) return;

    const currentTime = audioContext.current.currentTime;

    if (isPlaying) {
      // Resume audio context if suspended
      if (audioContext.current.state === 'suspended') {
        audioContext.current.resume().then(() => {
          setAudioStatus('Audio activated!');
        });
      }

      // Stop any existing audio and create fresh nodes
      stopAllAudio();
      createAudioNodes();

      // Start all oscillators and noise sources
      Object.values(oscillators.current).forEach(osc => {
        try {
          osc.start(currentTime);
          console.log('Started oscillator');
        } catch (e) {
          console.warn('Could not start oscillator:', e);
        }
      });

      Object.values(noiseBuffers.current).forEach(source => {
        if (source) {
          try {
            source.start(currentTime);
            console.log('Started noise source');
          } catch (e) {
            console.warn('Could not start noise source:', e);
          }
        }
      });

      console.log('Audio playback started');
      setAudioStatus('Playing audio');
    } else {
      // Stop all audio
      stopAllAudio();
      console.log('Audio stopped');
      setAudioStatus('Audio ready!');
    }
  }, [isPlaying, isLoaded, stopAllAudio, createAudioNodes]);

  return (
    <div className="text-xs text-gray-400 p-2">
      <div>Audio Engine: {audioStatus}</div>
      {audioContext.current?.state === 'suspended' && (
        <div className="mt-1 text-yellow-400">
          ⚠️ Audio context suspended - click Play to activate
        </div>
      )}
      {isLoaded && (
        <div className="mt-1 text-green-400">
          ✓ Audio context ready, {isPlaying ? 'currently playing' : 'stopped'}
        </div>
      )}
    </div>
  );
}