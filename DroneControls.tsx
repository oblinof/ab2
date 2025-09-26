'use client';

import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { DroneConfig } from '@/app/types/audio';

interface DroneControlsProps {
  config: DroneConfig;
  onChange: (config: DroneConfig) => void;
}

export default function DroneControls({ config, onChange }: DroneControlsProps) {
  const updateConfig = (key: keyof DroneConfig, value: number): void => {
    onChange({ ...config, [key]: value });
  };

  return (
    <Card className="bg-[#222] border-gray-600">
      <CardHeader>
        <CardTitle className="text-[#eee] text-lg">Drone Oscillators</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="drone1-freq" className="text-[#eee] text-sm">Drone 1 Frequency (Hz)</Label>
          <div className="flex items-center gap-3 mt-1">
            <Slider
              id="drone1-freq"
              min={20}
              max={20000}
              step={1}
              value={[config.freq1]}
              onValueChange={(value: number[]) => updateConfig('freq1', value[0])}
              className="flex-1"
            />
            <Input
              type="number"
              min="20"
              max="20000"
              value={config.freq1}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('freq1', Number(e.target.value))}
              className="w-20 bg-[#333] border-gray-500 text-[#eee]"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="drone2-freq" className="text-[#eee] text-sm">Drone 2 Frequency (Hz)</Label>
          <div className="flex items-center gap-3 mt-1">
            <Slider
              id="drone2-freq"
              min={20}
              max={20000}
              step={1}
              value={[config.freq2]}
              onValueChange={(value: number[]) => updateConfig('freq2', value[0])}
              className="flex-1"
            />
            <Input
              type="number"
              min="20"
              max="20000"
              value={config.freq2}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('freq2', Number(e.target.value))}
              className="w-20 bg-[#333] border-gray-500 text-[#eee]"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="drone3-freq" className="text-[#eee] text-sm">Drone 3 Frequency (Hz)</Label>
          <div className="flex items-center gap-3 mt-1">
            <Slider
              id="drone3-freq"
              min={20}
              max={20000}
              step={1}
              value={[config.freq3]}
              onValueChange={(value: number[]) => updateConfig('freq3', value[0])}
              className="flex-1"
            />
            <Input
              type="number"
              min="20"
              max="20000"
              value={config.freq3}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('freq3', Number(e.target.value))}
              className="w-20 bg-[#333] border-gray-500 text-[#eee]"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="drone-volume" className="text-[#eee] text-sm">Master Volume</Label>
          <div className="flex items-center gap-3 mt-1">
            <Slider
              id="drone-volume"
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
        
        <div>
          <Label htmlFor="drone-delay-time" className="text-[#eee] text-sm">Delay Time (s)</Label>
          <div className="flex items-center gap-3 mt-1">
            <Slider
              id="drone-delay-time"
              min={0}
              max={1}
              step={0.01}
              value={[config.delayTime]}
              onValueChange={(value: number[]) => updateConfig('delayTime', value[0])}
              className="flex-1"
            />
            <Input
              type="number"
              min="0"
              max="1"
              step="0.01"
              value={config.delayTime.toFixed(2)}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('delayTime', Number(e.target.value))}
              className="w-16 bg-[#333] border-gray-500 text-[#eee]"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="drone-delay-feedback" className="text-[#eee] text-sm">Delay Feedback</Label>
          <div className="flex items-center gap-3 mt-1">
            <Slider
              id="drone-delay-feedback"
              min={0}
              max={1}
              step={0.01}
              value={[config.delayFeedback]}
              onValueChange={(value: number[]) => updateConfig('delayFeedback', value[0])}
              className="flex-1"
            />
            <Input
              type="number"
              min="0"
              max="1"
              step="0.01"
              value={config.delayFeedback.toFixed(2)}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('delayFeedback', Number(e.target.value))}
              className="w-16 bg-[#333] border-gray-500 text-[#eee]"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}