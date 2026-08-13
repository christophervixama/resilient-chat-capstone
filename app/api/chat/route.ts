import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const latestMessage = messages[messages.length - 1];
    const text = latestMessage?.content?.toLowerCase().trim() || '';

    // SABOTAGE PATH 1: Immediate API Error or Rate Limit Simulation
    if (text === '429') {
      return new NextResponse(
        JSON.stringify({ error: "Too many requests. Rate limit exceeded (429)." }), 
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    if (text === 'error') {
      return new NextResponse(
        JSON.stringify({ error: "Internal Server Error: Database connection dropped immediately." }), 
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Standard Response Generator
    let replyText = `I have received your query about "${latestMessage?.content}". Everything looks stable and responsive on this path!`;
    
    // SABOTAGE PATH 2: Mid-Stream Failure Simulation
    // If the user types "mid-stream", we start a valid response text but add a flag
    // to simulate a crash event during execution.
    const isMidStreamSabotage = text === 'mid-stream';
    
    return new NextResponse(
      JSON.stringify({
        success: true,
        text: replyText,
        simulateMidStreamCrash: isMidStreamSabotage
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    return new NextResponse(
      JSON.stringify({ error: "Fatal parsing exception occurred." }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
