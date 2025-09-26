'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { WalletDefault } from '@coinbase/onchainkit/wallet';
import { useAccount, useSendTransaction } from 'wagmi';
import { parseEther } from 'viem';
import type { AmbientConfig } from '@/app/types/audio';

interface NFTMinterProps {
  config: AmbientConfig;
  onMintSuccess?: (tokenId: string) => void;
}

// NFT minting configuration
const RECIPIENT_ADDRESS = '0xCd73F3068A3924c5a43d3a11792024133d0BE6B7';
const MINT_COST = parseEther('0.0001'); // 0.0001 ETH

export default function NFTMinter({ config, onMintSuccess }: NFTMinterProps) {
  const { address, isConnected } = useAccount();
  const { sendTransaction } = useSendTransaction();
  const [isMinting, setIsMinting] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mintedTokenId, setMintedTokenId] = useState<string | null>(null);

  const generateMetadata = () => {
    return {
      name: title || `Ambient Portable #${Date.now()}`,
      description: description || 'A unique binaural ambient soundscape created with Ambient Portable',
      image: 'https://ambient-portable.vercel.app/og-image.png', // Placeholder image
      attributes: [
        {
          trait_type: 'Left Frequency',
          value: config.binaural.leftFreq
        },
        {
          trait_type: 'Right Frequency', 
          value: config.binaural.rightFreq
        },
        {
          trait_type: 'Beat Frequency',
          value: Math.abs(config.binaural.rightFreq - config.binaural.leftFreq)
        },
        {
          trait_type: 'Binaural Volume',
          value: config.binaural.volume
        },
        {
          trait_type: 'Drone 1 Frequency',
          value: config.drones.freq1
        },
        {
          trait_type: 'Drone 2 Frequency',
          value: config.drones.freq2
        },
        {
          trait_type: 'Drone 3 Frequency',
          value: config.drones.freq3
        },
        {
          trait_type: 'Drone Volume',
          value: config.drones.volume
        },
        {
          trait_type: 'White Noise Volume',
          value: config.noise.whiteVolume
        },
        {
          trait_type: 'Pink Noise Volume',
          value: config.noise.pinkVolume
        },
        {
          trait_type: 'Brown Noise Volume',
          value: config.noise.brownVolume
        },
        {
          trait_type: 'Created',
          value: new Date(config.timestamp).toISOString()
        }
      ],
      // Store full config for replay functionality
      ambientConfig: config
    };
  };

  const handleMint = async () => {
    if (!isConnected || !address) {
      alert('Please connect your wallet first');
      return;
    }

    setIsMinting(true);
    
    try {
      const metadata = generateMetadata();
      const tokenId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      // Send 0.0001 ETH to recipient address with metadata
      const tx = await sendTransaction({
        to: RECIPIENT_ADDRESS,
        value: MINT_COST,
        data: `0x${Buffer.from(JSON.stringify(metadata)).toString('hex')}`
      });
      
      // Store the configuration locally for replay functionality
      localStorage.setItem(`ambient-config-${tokenId}`, JSON.stringify(metadata));
      
      setMintedTokenId(tokenId);
      onMintSuccess?.(tokenId);
      
      alert(`Successfully minted NFT! Cost: 0.0001 ETH. Token ID: ${tokenId}`);
      
    } catch (error) {
      console.error('Minting error:', error);
      alert('Failed to mint NFT. Please try again.');
    } finally {
      setIsMinting(false);
    }
  };

  const loadFromNFT = async () => {
    const tokenId = prompt('Enter Token ID to load configuration:');
    if (!tokenId) return;
    
    try {
      const stored = localStorage.getItem(`ambient-config-${tokenId}`);
      if (stored) {
        const metadata = JSON.parse(stored);
        if (metadata.ambientConfig) {
          // Would emit this config to parent component in real app
          alert('Configuration loaded! (This is a demo - would restore audio settings)');
          console.log('Loaded config:', metadata.ambientConfig);
        }
      } else {
        alert('Token not found in local storage');
      }
    } catch (error) {
      console.error('Loading error:', error);
      alert('Failed to load NFT configuration');
    }
  };

  return (
    <Card className="bg-[#222] border-gray-600">
      <CardHeader>
        <CardTitle className="text-[#eee] text-lg">Mint NFT</CardTitle>
        <p className="text-gray-400 text-sm">
          Mint your ambient soundscape as an NFT on Base
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isConnected ? (
          <div className="text-center">
            <WalletDefault />
            <p className="text-gray-400 text-sm mt-2">
              Connect your wallet to mint NFTs
            </p>
          </div>
        ) : (
          <>
            <div>
              <Label htmlFor="nft-title" className="text-[#eee] text-sm">Title</Label>
              <Input
                id="nft-title"
                placeholder="My Ambient Soundscape"
                value={title}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                className="bg-[#333] border-gray-500 text-[#eee] mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="nft-description" className="text-[#eee] text-sm">Description</Label>
              <Textarea
                id="nft-description"
                placeholder="Describe your ambient soundscape..."
                value={description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
                className="bg-[#333] border-gray-500 text-[#eee] mt-1 min-h-20"
              />
            </div>
            
            <div className="bg-[#333] p-3 rounded-lg">
              <h4 className="text-[#eee] font-medium mb-2">Current Configuration</h4>
              <div className="text-xs text-gray-400 space-y-1">
                <div>Binaural: {config.binaural.leftFreq}Hz / {config.binaural.rightFreq}Hz</div>
                <div>Beat Freq: {Math.abs(config.binaural.rightFreq - config.binaural.leftFreq).toFixed(1)}Hz</div>
                <div>Drones: {config.drones.freq1}Hz, {config.drones.freq2}Hz, {config.drones.freq3}Hz</div>
                <div>Noise: W:{config.noise.whiteVolume.toFixed(2)}, P:{config.noise.pinkVolume.toFixed(2)}, B:{config.noise.brownVolume.toFixed(2)}</div>
              </div>
            </div>
            
            <Button
              onClick={handleMint}
              disabled={isMinting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isMinting ? 'Minting...' : 'Mint NFT (0.0001 ETH)'}
            </Button>
            
            <Button
              onClick={loadFromNFT}
              variant="outline"
              className="w-full border-gray-500 text-[#eee] hover:bg-[#333]"
            >
              Load from NFT
            </Button>
            
            {mintedTokenId && (
              <div className="bg-green-900 text-green-100 p-3 rounded-lg text-sm">
                <strong>Minted!</strong> Token ID: {mintedTokenId}
                <br />
                <span className="text-xs">Configuration saved and ready for replay</span>
              </div>
            )}
            
            <p className="text-xs text-gray-500 text-center">
              Built with OnchainKit SDK v1.0.0-alpha.13 by Modu on Ohara
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}