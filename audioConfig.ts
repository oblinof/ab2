import type { AmbientConfig, BinauraConfig, DroneConfig, NoiseConfig } from '@/app/types/audio';

export const createDefaultConfig = (): AmbientConfig => ({
  binaural: {
    leftFreq: 842,
    rightFreq: 841,
    volume: 0.3,
  },
  drones: {
    freq1: 110,
    freq2: 165,
    freq3: 330,
    volume: 0.2,
    delayTime: 0.25,
    delayFeedback: 0.3,
  },
  noise: {
    whiteVolume: 0.1,
    pinkVolume: 0.15,
    brownVolume: 0.2,
    whiteCutoff: 8000,
    pinkCutoff: 5000,
    brownCutoff: 3000,
    delayTime: 0.4,
    delayFeedback: 0.2,
  },
  timestamp: Date.now(),
  id: generateId(),
});



export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function exportConfig(config: AmbientConfig): string {
  return JSON.stringify(config, null, 2);
}

export function importConfig(jsonString: string): AmbientConfig | null {
  try {
    const parsed = JSON.parse(jsonString);
    if (isValidConfig(parsed)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function isValidConfig(obj: any): obj is AmbientConfig {
  return obj && 
    typeof obj === 'object' &&
    obj.binaural && 
    obj.drones && 
    obj.noise &&
    typeof obj.timestamp === 'number' &&
    typeof obj.id === 'string';
}