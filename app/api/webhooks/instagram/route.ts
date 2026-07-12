import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  // O "verify_token" você define no painel do Facebook Developers
  const VERIFY_TOKEN = 'instacrm_token_123';

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }
  
  return new Response('Verification failed', { status: 403 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Processar atualizações de mensagens do Instagram
    if (body.object === 'instagram' && body.entry) {
      for (const entry of body.entry) {
        const messaging = entry.messaging;
        if (messaging) {
          for (const messageEvent of messaging) {
            const senderId = messageEvent.sender.id;
            const messageText = messageEvent.message?.text;
            
            if (messageText) {
              // Atualizar ou Criar contato automaticamente no Supabase ao receber mensagem
              await supabase.from('ig_contacts').upsert({
                ig_id: senderId,
                last_interaction: new Date().toISOString(),
                status: 'Engaged'
              }, { onConflict: 'ig_id' });
              
              // Opcional: Salvar a mensagem no histórico
              await supabase.from('ig_messages').insert({
                conv_id: entry.id,
                ig_id: senderId,
                message: messageText
              });
            }
          }
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook Error:', error);
    return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
  }
}
