-- Run this in your Supabase SQL Editor

-- 1. Create Appointments Table
CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT,
    phone TEXT,
    carmodel TEXT,
    servicetype TEXT,
    date TEXT,
    createdat TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Gallery Table
CREATE TABLE IF NOT EXISTS public.gallery (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    url TEXT NOT NULL,
    uploadedat TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Platform settings table (to hold all JSON data)
CREATE TABLE IF NOT EXISTS public.platform (
    id TEXT PRIMARY KEY,
    data JSONB NOT NULL DEFAULT '{}'::jsonb
);

-- Insert default site data (Uses ON CONFLICT to avoid duplicate key errors)
INSERT INTO public.platform (id, data) VALUES ('globalSettings', '{}'::jsonb) ON CONFLICT (id) DO NOTHING;

-- 4. Enable Realtime on the tables
-- (If these are already in the publication, running these might throw a benign warning, but won't stop execution in Supabase UI)
DO $$ 
BEGIN
  alter publication supabase_realtime add table public.appointments;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ 
BEGIN
  alter publication supabase_realtime add table public.gallery;
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ 
BEGIN
  alter publication supabase_realtime add table public.platform;
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 5. Setup Storage Buckets
-- You may need to create these manually in the Storage UI if this script fails for storage
-- (Supabase UI buckets creation is recommended)

-- 6. Disable Row Level Security (RLS) so the frontend can read/write without a login
ALTER TABLE public.appointments DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.platform DISABLE ROW LEVEL SECURITY;

-- Allow public access to storage buckets (read, update, delete)
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
CREATE POLICY "Public Access" ON storage.objects FOR ALL USING ( bucket_id IN ('images', 'gallery') );

-- Allow public uploads to storage buckets (insert)
DROP POLICY IF EXISTS "Public Uploads" ON storage.objects;
CREATE POLICY "Public Uploads" ON storage.objects FOR INSERT WITH CHECK ( bucket_id IN ('images', 'gallery') );
