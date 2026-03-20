-- Run this in your Supabase SQL editor (https://supabase.com)
-- Takes ~10 seconds to set up your entire database

create table if not exists proposals (
  id          text primary key default gen_random_uuid()::text,
  created_at  timestamptz default now(),

  -- Freelancer info
  freelancer_name  text not null,
  freelancer_type  text not null,
  rate             text not null,

  -- Content
  job_description  text not null,
  proposal_text    text not null,

  -- Tracking
  opens   integer default 0,
  status  text default 'sent' check (status in ('sent', 'opened', 'accepted', 'declined'))
);

-- Allow anyone to read proposals (for shareable links)
alter table proposals enable row level security;

create policy "Public read"
  on proposals for select
  using (true);

create policy "Public insert"
  on proposals for insert
  with check (true);

create policy "Public update opens"
  on proposals for update
  using (true);
