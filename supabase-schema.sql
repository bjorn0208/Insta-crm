-- SQL Schema for InstaCRM

-- Create contacts table
CREATE TABLE IF NOT EXISTS public.ig_contacts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  ig_id TEXT UNIQUE NOT NULL,
  username TEXT,
  name TEXT,
  avatar_url TEXT,
  followers_count TEXT DEFAULT '0',
  status TEXT DEFAULT 'New Lead',
  last_interaction TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create messages history table
CREATE TABLE IF NOT EXISTS public.ig_messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  conv_id TEXT,
  ig_id TEXT REFERENCES public.ig_contacts(ig_id) ON DELETE CASCADE,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Set Row Level Security (RLS) - Note: In a production environment with authenticated accounts,
-- you would want stricter RLS policies here. For a simple integration, we'll allow anon access 
-- if used entirely from the server interface.
ALTER TABLE public.ig_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ig_messages ENABLE ROW LEVEL SECURITY;

-- Creating simple access policies allowing all operations (for server/anon interactions in this applet)
-- In production, replace `true` with proper auth validation like `auth.uid() = user_id`
CREATE POLICY "Enable all operations on ig_contacts" ON public.ig_contacts FOR ALL USING (true);
CREATE POLICY "Enable all operations on ig_messages" ON public.ig_messages FOR ALL USING (true);
