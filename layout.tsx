import type { Metadata } from 'next'
import '@coinbase/onchainkit/styles.css';
import './globals.css';
import { Providers } from './providers';
import FarcasterWrapper from "@/components/FarcasterWrapper";

export const metadata: Metadata = {
  title: "Ambient Portable - Binaural Sound Synthesizer",
  description: "Create unique binaural ambient soundscapes and mint them as NFTs on Base blockchain",
  openGraph: {
    title: "Ambient Portable - Binaural Sound Synthesizer",
    description: "Create unique binaural ambient soundscapes and mint them as NFTs on Base blockchain", 
    url: "https://conversation-rope-497.app.ohara.ai",
    siteName: "Ambient Portable",
    images: [
      {
        url: "https://conversation-rope-497.app.ohara.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ambient Portable - Binaural Sound Synthesizer",
      }
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ambient Portable - Binaural Sound Synthesizer",
    description: "Create unique binaural ambient soundscapes and mint them as NFTs on Base blockchain",
    images: ["https://conversation-rope-497.app.ohara.ai/og-image.png"],
  },
  other: {
    "fc:frame": "vNext",
    "fc:frame:image": "https://conversation-rope-497.app.ohara.ai/og-image.png",
    "fc:frame:button:1": "Open Ambient Portable",
    "fc:frame:button:1:action": "link",
    "fc:frame:button:1:target": "https://conversation-rope-497.app.ohara.ai"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <FarcasterWrapper>
            {children}
          </FarcasterWrapper>
        </Providers>
      </body>
    </html>
  );
}