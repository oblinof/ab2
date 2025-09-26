import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Log the webhook data for debugging
    console.log('Farcaster webhook received:', body);
    
    // Handle different webhook events
    if (body.type === 'cast.created') {
      // Handle new cast events
      console.log('New cast created:', body.data);
    }
    
    if (body.type === 'follow') {
      // Handle follow events
      console.log('New follow:', body.data);
    }
    
    // Return success response
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Ambient Portable webhook endpoint',
    app: 'Ambient Portable - Binaural Sound Synthesizer',
    status: 'active'
  });
}