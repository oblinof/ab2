// Audio configuration types for Ambient Portable
export interface BinauraConfig {
  leftFreq: number;
  rightFreq: number;
  volume: number;
}

export interface DroneConfig {
  freq1: number;
  freq2: number;
  freq3: number;
  volume: number;
  delayTime: number;
  delayFeedback: number;
}

export interface NoiseConfig {
  whiteVolume: number;
  pinkVolume: number;
  brownVolume: number;
  whiteCutoff: number;
  pinkCutoff: number;
  brownCutoff: number;
  delayTime: number;
  delayFeedback: number;
}

export interface AmbientConfig {
  binaural: BinauraConfig;
  drones: DroneConfig;
  noise: NoiseConfig;
  timestamp: number;
  id: string;
}

export type NoiseType = 'white' | 'pink' | 'brown';