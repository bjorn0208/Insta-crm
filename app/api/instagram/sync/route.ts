import { NextResponse } from 'next/server';
import { fetchInstagramData } from '@/lib/instagram';
import { supabase } from '@/lib/supabase';

export async function POST() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    return NextResponse.json({ error: 'Instagram Access Token not configured' }, { status: 500 });
  }

  try {
    const data = await fetchInstagramData(token);
    
    // Process and store in Supabase if needed
    // For now, return the data to the client to show "Real Data"
    
    // Attempting to sync contacts and profile to Supabase
    if (data.type === 'business' && data.conversations) {
      const contacts = data.conversations.map((conv: any) => {
        const otherParticipant = conv.participants.data.find((p: any) => p.id !== data.profile.id);
        return {
          ig_id: otherParticipant?.id,
          username: otherParticipant?.username || otherParticipant?.name,
          last_interaction: conv.updated_time,
          avatar_url: `https://picsum.photos/seed/${conv.id}/40/40`, // IG API does not provide avatar in threads easily without extra calls
          followers_count: '0'
        };
      });

      try {
        // Salva os contatos no banco
        await supabase.from('ig_contacts').upsert(contacts, { onConflict: 'ig_id' });
      } catch (err) {
        console.warn('Erro ao salvar no Supabase:', err);
      }
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
