'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { sdk } from '@farcaster/miniapp-sdk';

import AudioEngine from '@/components/audio/AudioEngine';
import BinauralControls from '@/components/controls/BinauralControls';
import DroneControls from '@/components/controls/DroneControls';
import NoiseControls from '@/components/controls/NoiseControls';
import NFTMinter from '@/components/nft/NFTMinter';

import { createDefaultConfig } from '@/lib/audioConfig';
import type { AmbientConfig } from '@/app/types/audio';

export default function Home() {
  const [config, setConfig] = useState<AmbientConfig>(createDefaultConfig);
  const [isPlaying, setIsPlaying] = useState(false);
  const [masterVolume, setMasterVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);


  useEffect(() => {
    // Initialize Farcaster SDK
    sdk.actions.ready();
  }, []);

  const handlePlay = async () => {
    if (!isPlaying) {
      try {
        // Request audio permissions if needed
        if (typeof window !== 'undefined' && window.AudioContext) {
          const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          if (audioContext.state === 'suspended') {
            await audioContext.resume();
          }
        }
        setIsPlaying(true);
      } catch (error) {
        console.error('Error starting audio:', error);
      }
    } else {
      setIsPlaying(false);
    }
  };



  const handleConfigChange = (newConfig: Partial<AmbientConfig>) => {
    setConfig(prev => ({
      ...prev,
      ...newConfig,
      timestamp: Date.now(),
    }));

  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const resetToDefault = () => {
    setConfig(createDefaultConfig());
  };

  const effectiveMasterVolume = isMuted ? 0 : masterVolume;

  return (
    <main className="min-h-screen bg-[#222] text-[#eee] p-4 pt-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#eee] mb-2">
            Ambient Portable
          </h1>
          <p className="text-gray-400 text-lg mb-4">
            Binaural Ambient Sound Synthesizer
          </p>
          <p className="text-gray-500 text-sm">
            Create unique soundscapes and mint them as NFTs on Base
          </p>
        </div>

        {/* Master Controls */}
        <div className="bg-[#333] border border-gray-600 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button
                onClick={handlePlay}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Play
                  </>
                )}
              </Button>
              
              <div className="flex items-center gap-2">
                <Button
                  onClick={toggleMute}
                  variant="outline"
                  size="sm"
                  className="border-gray-500 text-[#eee] hover:bg-[#444]"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </Button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={masterVolume}
                  onChange={(e) => setMasterVolume(parseFloat(e.target.value))}
                  className="w-24 accent-blue-600"
                />
                <span className="text-sm text-gray-400 min-w-12">
                  {(effectiveMasterVolume * 100).toFixed(0)}%
                </span>
              </div>
            </div>
            
            <div>
              <Button
                onClick={resetToDefault}
                variant="outline"
                className="border-gray-500 text-[#eee] hover:bg-[#444]"
              >
                Reset
              </Button>
            </div>
          </div>
        </div>

        {/* Audio Engine (Hidden) */}
        <AudioEngine config={config} isPlaying={isPlaying} />

        {/* Control Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="space-y-6">
            <BinauralControls
              config={config.binaural}
              onChange={(binaural) => handleConfigChange({ binaural })}
            />
            
            <DroneControls
              config={config.drones}
              onChange={(drones) => handleConfigChange({ drones })}
            />
          </div>
          
          <div className="space-y-6">
            <NoiseControls
              config={config.noise}
              onChange={(noise) => handleConfigChange({ noise })}
            />
            
            <NFTMinter
              config={config}
              onMintSuccess={(tokenId) => {
                console.log('NFT minted with token ID:', tokenId);
              }}
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-[#333] border border-gray-600 rounded-lg p-6 text-center">
          <h3 className="text-lg font-semibold text-[#eee] mb-3">
            How to Use Ambient Portable
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-400">
            <div>
              <div className="text-blue-400 font-medium mb-1">1. Create</div>
              <p>Adjust binaural beats, drones, and noise to craft your perfect ambient soundscape</p>
            </div>
            <div>
              <div className="text-green-400 font-medium mb-1">2. Play</div>
              <p>Use headphones for the best binaural experience and let the sounds guide your mind</p>
            </div>
            <div>
              <div className="text-purple-400 font-medium mb-1">3. Mint</div>
              <p>Save your unique configuration as an NFT on Base to share and replay anytime</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-600">
            <p className="text-xs text-gray-500">
              ⚠️ Use headphones for optimal binaural beat experience • Start with low volumes
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}