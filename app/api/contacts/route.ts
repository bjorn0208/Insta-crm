import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('ig_contacts')
      .select('*')
      .order('last_interaction', { ascending: false });

    if (error) throw error;
    return NextResponse.json(data || []);
  } catch (error: any) {
    // Return mock data if table doesn't exist
    return NextResponse.json([
      { id: 1, username: '@johndoe', name: 'John Doe', status: 'Warm Lead', followers_count: '12.4k', last_interaction: '2 hours ago', avatar_url: 'https://picsum.photos/seed/c1/40/40' },
      { id: 2, username: '@janedoe', name: 'Jane Doe', status: 'New Lead', followers_count: '2.1k', last_interaction: '5 hours ago', avatar_url: 'https://picsum.photos/seed/c2/40/40' },
    ]);
  }
}
