-- ⚠️  WARNING: This file contains DROP TABLE statements that WILL DELETE ALL DATA.
-- DO NOT run this against a production database unless you intend to reset everything.
-- For production, use incremental migration scripts instead.
--
-- 0. Clean slate (optional, drops existing tables to avoid conflicts)
DROP TABLE IF EXISTS public.reviews CASCADE;
DROP TABLE IF EXISTS public.notifications CASCADE;
DROP TABLE IF EXISTS public.invoices CASCADE;
DROP TABLE IF EXISTS public.time_entries CASCADE;
DROP TABLE IF EXISTS public.orders CASCADE;
DROP TABLE IF EXISTS public.clients CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- 1. Create Profiles Table (extends auth.users)
CREATE TABLE public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  full_name text,
  company text,
  role text default 'client',
  avatar_url text,
  payment_method text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
-- Turn on RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
-- Create Policy
CREATE POLICY "Users can view own profile." ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- 2. Create Clients Table
CREATE TABLE public.clients (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  email text,
  status text default 'Active',
  projects_count integer default 0,
  revenue numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own clients" ON public.clients FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own clients" ON public.clients FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own clients" ON public.clients FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users delete own clients" ON public.clients FOR DELETE USING (auth.uid() = user_id);

-- 3. Create Orders Table
CREATE TABLE public.orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  client_id uuid references public.clients on delete set null,
  title text not null,
  content_type text not null,
  word_count integer not null,
  status text default 'draft',
  priority text default 'medium',
  target_audience text,
  brief text,
  keywords text[],
  deadline timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own orders" ON public.orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own orders" ON public.orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own orders" ON public.orders FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users delete own orders" ON public.orders FOR DELETE USING (auth.uid() = user_id);

-- 4. Create Time Entries Table
CREATE TABLE public.time_entries (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  task text not null,
  client text not null,
  date text not null,
  duration text not null,
  billable boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
ALTER TABLE public.time_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own time entries" ON public.time_entries FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own time entries" ON public.time_entries FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own time entries" ON public.time_entries FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users delete own time entries" ON public.time_entries FOR DELETE USING (auth.uid() = user_id);

-- 5. Create Invoices Table
CREATE TABLE public.invoices (
  id text primary key,
  user_id uuid references auth.users on delete cascade not null,
  client_id uuid references public.clients on delete set null,
  date text not null,
  amount text not null,
  status text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own invoices" ON public.invoices FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own invoices" ON public.invoices FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own invoices" ON public.invoices FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users delete own invoices" ON public.invoices FOR DELETE USING (auth.uid() = user_id);

-- 6. Notifications Table
CREATE TABLE public.notifications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  message text not null,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own notifications" ON public.notifications FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own notifications" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users delete own notifications" ON public.notifications FOR DELETE USING (auth.uid() = user_id);

-- Trigger to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    new.id, 
    new.raw_user_meta_data->>'full_name', 
    'https://ui-avatars.com/api/?name=' || REPLACE(COALESCE(new.raw_user_meta_data->>'full_name', 'User'), ' ', '+') || '&background=random'
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Trigger to update client projects_count
CREATE OR REPLACE FUNCTION public.update_client_projects_count()
RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.client_id IS NOT NULL THEN
      UPDATE public.clients SET projects_count = projects_count + 1 WHERE id = NEW.client_id;
    END IF;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.client_id IS NOT NULL THEN
      UPDATE public.clients SET projects_count = projects_count - 1 WHERE id = OLD.client_id;
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.client_id IS DISTINCT FROM NEW.client_id THEN
      IF OLD.client_id IS NOT NULL THEN
        UPDATE public.clients SET projects_count = projects_count - 1 WHERE id = OLD.client_id;
      END IF;
      IF NEW.client_id IS NOT NULL THEN
        UPDATE public.clients SET projects_count = projects_count + 1 WHERE id = NEW.client_id;
      END IF;
    END IF;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS on_order_changed ON public.orders;
CREATE TRIGGER on_order_changed
  AFTER INSERT OR UPDATE OR DELETE ON public.orders
  FOR EACH ROW EXECUTE PROCEDURE public.update_client_projects_count();

-- Trigger to update client revenue
CREATE OR REPLACE FUNCTION public.update_client_revenue()
RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.client_id IS NOT NULL AND NEW.status = 'Paid' THEN
      UPDATE public.clients SET revenue = revenue + CAST(REGEXP_REPLACE(NEW.amount, '[^0-9.]', '', 'g') AS numeric) WHERE id = NEW.client_id;
    END IF;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.client_id IS NOT NULL AND OLD.status = 'Paid' THEN
      UPDATE public.clients SET revenue = revenue - CAST(REGEXP_REPLACE(OLD.amount, '[^0-9.]', '', 'g') AS numeric) WHERE id = OLD.client_id;
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    -- Remove old amount if it was paid
    IF OLD.client_id IS NOT NULL AND OLD.status = 'Paid' THEN
      UPDATE public.clients SET revenue = revenue - CAST(REGEXP_REPLACE(OLD.amount, '[^0-9.]', '', 'g') AS numeric) WHERE id = OLD.client_id;
    END IF;
    -- Add new amount if it is paid
    IF NEW.client_id IS NOT NULL AND NEW.status = 'Paid' THEN
      UPDATE public.clients SET revenue = revenue + CAST(REGEXP_REPLACE(NEW.amount, '[^0-9.]', '', 'g') AS numeric) WHERE id = NEW.client_id;
    END IF;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS on_invoice_changed ON public.invoices;
CREATE TRIGGER on_invoice_changed
  AFTER INSERT OR UPDATE OR DELETE ON public.invoices
  FOR EACH ROW EXECUTE PROCEDURE public.update_client_revenue();

-- 7. Create Reviews Table
CREATE TABLE public.reviews (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- 1. Anyone can view reviews
CREATE POLICY "Reviews are viewable by everyone" ON public.reviews
    FOR SELECT USING (true);

-- 2. Authenticated users can insert their own reviews
CREATE POLICY "Users can insert their own reviews" ON public.reviews
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 3. Users can update their own reviews
CREATE POLICY "Users can update their own reviews" ON public.reviews
    FOR UPDATE USING (auth.uid() = user_id);

-- 4. Users can delete their own reviews
CREATE POLICY "Users can delete their own reviews" ON public.reviews
    FOR DELETE USING (auth.uid() = user_id);
