'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Volume2, Trash2, Copy } from 'lucide-react';
import type { AmbientConfig } from '@/app/types/audio';

interface NFTItem {
  tokenId: string;
  name: string;
  description: string;
  ambientConfig: AmbientConfig;
  created: string;
  beatFreq: number;
}

interface NFTInventoryProps {
  onLoadConfig: (config: AmbientConfig) => void;
}

export default function NFTInventory({ onLoadConfig }: NFTInventoryProps) {
  const [nfts, setNfts] = useState<NFTItem[]>([]);
  const [selectedNFT, setSelectedNFT] = useState<string | null>(null);

  // Load NFTs from localStorage
  useEffect(() => {
    const loadNFTs = () => {
      const items: NFTItem[] = [];
      
      // Get all localStorage keys that start with 'ambient-config-'
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('ambient-config-')) {
          try {
            const data = localStorage.getItem(key);
            if (data) {
              const metadata = JSON.parse(data);
              if (metadata.ambientConfig) {
                const tokenId = key.replace('ambient-config-', '');
                items.push({
                  tokenId,
                  name: metadata.name || `Ambient #${tokenId.slice(-6)}`,
                  description: metadata.description || 'No description',
                  ambientConfig: metadata.ambientConfig,
                  created: metadata.ambientConfig.timestamp ? new Date(metadata.ambientConfig.timestamp).toLocaleDateString() : 'Unknown',
                  beatFreq: Math.abs(metadata.ambientConfig.binaural.rightFreq - metadata.ambientConfig.binaural.leftFreq)
                });
              }
            }
          } catch (error) {
            console.warn(`Failed to parse NFT data for key ${key}:`, error);
          }
        }
      }
      
      // Sort by timestamp (newest first)
      items.sort((a, b) => {
        const timeA = a.ambientConfig.timestamp || 0;
        const timeB = b.ambientConfig.timestamp || 0;
        return timeB - timeA;
      });
      
      setNfts(items);
    };

    loadNFTs();
    
    // Listen for storage changes (when new NFTs are minted)
    const handleStorageChange = () => {
      loadNFTs();
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLoadNFT = (nft: NFTItem) => {
    onLoadConfig(nft.ambientConfig);
    setSelectedNFT(nft.tokenId);
    
    // Show feedback
    const audio = new Audio();
    audio.volume = 0.1;
    try {
      // Create a brief tone to indicate loading
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      // Fallback: just log
      console.log('NFT configuration loaded:', nft.name);
    }
  };

  const handleDeleteNFT = (nft: NFTItem) => {
    if (confirm(`Delete "${nft.name}" from inventory? This cannot be undone.`)) {
      localStorage.removeItem(`ambient-config-${nft.tokenId}`);
      setNfts(prev => prev.filter(item => item.tokenId !== nft.tokenId));
      if (selectedNFT === nft.tokenId) {
        setSelectedNFT(null);
      }
    }
  };

  const handleCopyTokenId = (tokenId: string) => {
    navigator.clipboard.writeText(tokenId);
    // Brief visual feedback could be added here
  };

  if (nfts.length === 0) {
    return (
      <Card className="bg-[#222] border-gray-600">
        <CardHeader>
          <CardTitle className="text-[#eee] text-lg flex items-center gap-2">
            <Volume2 className="w-5 h-5" />
            NFT Inventory
          </CardTitle>
          <p className="text-gray-400 text-sm">
            Your minted ambient soundscapes
          </p>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="text-gray-500 text-sm">
              <Volume2 className="w-8 h-8 mx-auto mb-2 opacity-50" />
              No NFTs found
              <br />
              <span className="text-xs">Mint your first ambient soundscape!</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-[#222] border-gray-600">
      <CardHeader>
        <CardTitle className="text-[#eee] text-lg flex items-center gap-2">
          <Volume2 className="w-5 h-5" />
          NFT Inventory
          <Badge variant="secondary" className="ml-auto bg-blue-900 text-blue-100">
            {nfts.length}
          </Badge>
        </CardTitle>
        <p className="text-gray-400 text-sm">
          Click any NFT to load its configuration
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {nfts.map((nft) => (
            <div
              key={nft.tokenId}
              className={`p-3 rounded-lg border transition-all cursor-pointer ${
                selectedNFT === nft.tokenId
                  ? 'bg-blue-900 border-blue-500'
                  : 'bg-[#333] border-gray-600 hover:border-gray-500 hover:bg-[#3a3a3a]'
              }`}
              onClick={() => handleLoadNFT(nft)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-[#eee] text-sm truncate flex items-center gap-2">
                    {selectedNFT === nft.tokenId && <Play className="w-3 h-3 text-green-400" />}
                    {nft.name}
                  </h4>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                    {nft.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    <Badge variant="outline" className="text-xs bg-transparent border-blue-400 text-blue-300">
                      {nft.beatFreq.toFixed(1)}Hz beat
                    </Badge>
                    <Badge variant="outline" className="text-xs bg-transparent border-purple-400 text-purple-300">
                      {nft.created}
                    </Badge>
                  </div>
                  
                  {/* Configuration preview */}
                  <div className="mt-2 text-xs text-gray-500 space-y-0.5">
                    <div>🎵 {nft.ambientConfig.binaural.leftFreq}Hz / {nft.ambientConfig.binaural.rightFreq}Hz</div>
                    <div>🔊 Drones: {nft.ambientConfig.drones.freq1}, {nft.ambientConfig.drones.freq2}, {nft.ambientConfig.drones.freq3}Hz</div>
                    <div>📻 Noise: W:{(nft.ambientConfig.noise.whiteVolume * 100).toFixed(0)}% P:{(nft.ambientConfig.noise.pinkVolume * 100).toFixed(0)}% B:{(nft.ambientConfig.noise.brownVolume * 100).toFixed(0)}%</div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-1 ml-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyTokenId(nft.tokenId);
                    }}
                    className="h-6 w-6 p-0 text-gray-400 hover:text-[#eee]"
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteNFT(nft);
                    }}
                    className="h-6 w-6 p-0 text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {selectedNFT && (
          <div className="mt-3 pt-3 border-t border-gray-600">
            <p className="text-xs text-green-400 text-center">
              ✓ Configuration loaded! Adjust controls or press Play
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}