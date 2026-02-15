-- Create the bookmarks table
create table bookmarks (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  url text not null,
  description text,
  category text default 'All',
  favicon_url text
);

-- Enable Row Level Security (RLS)
alter table bookmarks enable row level security;

-- Create policies
-- 1. Users can view their own bookmarks
create policy "Users can view own bookmarks"
  on bookmarks for select
  using (auth.uid() = user_id);

-- 2. Users can insert their own bookmarks
create policy "Users can insert own bookmarks"
  on bookmarks for insert
  with check (auth.uid() = user_id);

-- 3. Users can update their own bookmarks
create policy "Users can update own bookmarks"
  on bookmarks for update
  using (auth.uid() = user_id);

-- 4. Users can delete their own bookmarks
create policy "Users can delete own bookmarks"
  on bookmarks for delete
  using (auth.uid() = user_id);

-- Enable Realtime for this table
alter publication supabase_realtime add table bookmarks;
