'use client';

import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { NoiseConfig } from '@/app/types/audio';

interface NoiseControlsProps {
  config: NoiseConfig;
  onChange: (config: NoiseConfig) => void;
}

export default function NoiseControls({ config, onChange }: NoiseControlsProps) {
  const updateConfig = (key: keyof NoiseConfig, value: number): void => {
    onChange({ ...config, [key]: value });
  };

  return (
    <Card className="bg-[#222] border-gray-600">
      <CardHeader>
        <CardTitle className="text-[#eee] text-lg">Noise Generators</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* White Noise */}
        <div className="border-b border-gray-600 pb-4">
          <h4 className="text-[#eee] font-medium mb-3">White Noise</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="white-volume" className="text-[#eee] text-sm">Volume</Label>
              <div className="flex items-center gap-2 mt-1">
                <Slider
                  id="white-volume"
                  min={0}
                  max={1}
                  step={0.01}
                  value={[config.whiteVolume]}
                  onValueChange={(value: number[]) => updateConfig('whiteVolume', value[0])}
                  className="flex-1"
                />
                <Input
                  type="number"
                  min="0"
                  max="1"
                  step="0.01"
                  value={config.whiteVolume.toFixed(2)}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('whiteVolume', Number(e.target.value))}
                  className="w-16 bg-[#333] border-gray-500 text-[#eee]"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="white-cutoff" className="text-[#eee] text-sm">Low-pass Cutoff (Hz)</Label>
              <div className="flex items-center gap-2 mt-1">
                <Slider
                  id="white-cutoff"
                  min={100}
                  max={20000}
                  step={10}
                  value={[config.whiteCutoff]}
                  onValueChange={(value: number[]) => updateConfig('whiteCutoff', value[0])}
                  className="flex-1"
                />
                <Input
                  type="number"
                  min="100"
                  max="20000"
                  value={config.whiteCutoff}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('whiteCutoff', Number(e.target.value))}
                  className="w-20 bg-[#333] border-gray-500 text-[#eee]"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Pink Noise */}
        <div className="border-b border-gray-600 pb-4">
          <h4 className="text-[#eee] font-medium mb-3">Pink Noise</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="pink-volume" className="text-[#eee] text-sm">Volume</Label>
              <div className="flex items-center gap-2 mt-1">
                <Slider
                  id="pink-volume"
                  min={0}
                  max={1}
                  step={0.01}
                  value={[config.pinkVolume]}
                  onValueChange={(value: number[]) => updateConfig('pinkVolume', value[0])}
                  className="flex-1"
                />
                <Input
                  type="number"
                  min="0"
                  max="1"
                  step="0.01"
                  value={config.pinkVolume.toFixed(2)}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('pinkVolume', Number(e.target.value))}
                  className="w-16 bg-[#333] border-gray-500 text-[#eee]"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="pink-cutoff" className="text-[#eee] text-sm">Low-pass Cutoff (Hz)</Label>
              <div className="flex items-center gap-2 mt-1">
                <Slider
                  id="pink-cutoff"
                  min={100}
                  max={20000}
                  step={10}
                  value={[config.pinkCutoff]}
                  onValueChange={(value: number[]) => updateConfig('pinkCutoff', value[0])}
                  className="flex-1"
                />
                <Input
                  type="number"
                  min="100"
                  max="20000"
                  value={config.pinkCutoff}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('pinkCutoff', Number(e.target.value))}
                  className="w-20 bg-[#333] border-gray-500 text-[#eee]"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Brown Noise */}
        <div className="border-b border-gray-600 pb-4">
          <h4 className="text-[#eee] font-medium mb-3">Brown Noise</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="brown-volume" className="text-[#eee] text-sm">Volume</Label>
              <div className="flex items-center gap-2 mt-1">
                <Slider
                  id="brown-volume"
                  min={0}
                  max={1}
                  step={0.01}
                  value={[config.brownVolume]}
                  onValueChange={(value: number[]) => updateConfig('brownVolume', value[0])}
                  className="flex-1"
                />
                <Input
                  type="number"
                  min="0"
                  max="1"
                  step="0.01"
                  value={config.brownVolume.toFixed(2)}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('brownVolume', Number(e.target.value))}
                  className="w-16 bg-[#333] border-gray-500 text-[#eee]"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="brown-cutoff" className="text-[#eee] text-sm">Low-pass Cutoff (Hz)</Label>
              <div className="flex items-center gap-2 mt-1">
                <Slider
                  id="brown-cutoff"
                  min={100}
                  max={20000}
                  step={10}
                  value={[config.brownCutoff]}
                  onValueChange={(value: number[]) => updateConfig('brownCutoff', value[0])}
                  className="flex-1"
                />
                <Input
                  type="number"
                  min="100"
                  max="20000"
                  value={config.brownCutoff}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateConfig('brownCutoff', Number(e.target.value))}
                  className="w-20 bg-[#333] border-gray-500 text-[#eee]"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Noise Delay */}
        <div>
          <h4 className="text-[#eee] font-medium mb-3">Noise Delay</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="noise-delay-time" className="text-[#eee] text-sm">Delay Time (s)</Label>
              <div className="flex items-center gap-2 mt-1">
                <Slider
                  id="noise-delay-time"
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
              <Label htmlFor="noise-delay-feedback" className="text-[#eee] text-sm">Delay Feedback</Label>
              <div className="flex items-center gap-2 mt-1">
                <Slider
                  id="noise-delay-feedback"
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
          </div>
        </div>
      </CardContent>
    </Card>
  );
}