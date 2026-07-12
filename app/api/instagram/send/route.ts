import { NextResponse } from 'next/server';
import { sendInstagramMessage } from '@/lib/instagram';

export async function POST(req: Request) {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const { recipientId, message, igId } = await req.json();

  if (!token) {
    return NextResponse.json({ error: 'Instagram Access Token not configured' }, { status: 500 });
  }

  if (!recipientId || !message || !igId) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
  }

  try {
    const result = await sendInstagramMessage(igId, recipientId, message, token);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
