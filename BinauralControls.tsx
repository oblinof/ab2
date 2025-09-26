'use client';

import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { BinauraConfig } from '@/app/types/audio';

interface BinauralControlsProps {
  config: BinauraConfig;
  onChange: (config: BinauraConfig) => void;
}

export default function BinauralControls({ config, onChange }: BinauralControlsProps) {
  const updateConfig = (key: keyof BinauraConfig, value: number): void => {
    onChange({ ...config, [key]: value });
  };

  return (
    <Card className="bg-[#222] border-gray-600">
      <CardHeader>
        <CardTitle className="text-[#eee] text-lg">Binaural Oscillators</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="left-freq" className="text-[#eee] text-sm">Left Frequency (Hz)</Label>
          <div className="flex items-center gap-3 mt-1">
            <Slider
              id="left-freq"
              min={20}
              max={20000}
              step={1}
              value={[config.leftFreq]}
              onValueChange={(value: number[]) => updateConfig('leftFreq', value[0])}
              className="flex-1"
            />
            <Input
              type="number"
              min="20"
              max="20000"
              value={config.leftFreq}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('leftFreq', Number(e.target.value))}
              className="w-20 bg-[#333] border-gray-500 text-[#eee]"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="right-freq" className="text-[#eee] text-sm">Right Frequency (Hz)</Label>
          <div className="flex items-center gap-3 mt-1">
            <Slider
              id="right-freq"
              min={20}
              max={20000}
              step={1}
              value={[config.rightFreq]}
              onValueChange={(value: number[]) => updateConfig('rightFreq', value[0])}
              className="flex-1"
            />
            <Input
              type="number"
              min="20"
              max="20000"
              value={config.rightFreq}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('rightFreq', Number(e.target.value))}
              className="w-20 bg-[#333] border-gray-500 text-[#eee]"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="volume" className="text-[#eee] text-sm">Volume</Label>
          <div className="flex items-center gap-3 mt-1">
            <Slider
              id="volume"
              min={0}
              max={1}
              step={0.01}
              value={[config.volume]}
              onValueChange={(value: number[]) => updateConfig('volume', value[0])}
              className="flex-1"
            />
            <Input
              type="number"
              min="0"
              max="1"
              step="0.01"
              value={config.volume.toFixed(2)}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('volume', Number(e.target.value))}
              className="w-16 bg-[#333] border-gray-500 text-[#eee]"
            />
          </div>
        </div>
        
        <div className="text-xs text-gray-400 mt-2">
          Beat frequency: {Math.abs(config.rightFreq - config.leftFreq).toFixed(1)} Hz
        </div>
      </CardContent>
    </Card>
  );
}