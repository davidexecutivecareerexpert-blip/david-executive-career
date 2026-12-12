-- Run this in the Supabase SQL editor.
--
-- IMPORTANT (security):
--  1. In Supabase Dashboard > Authentication > Providers > Email, DISABLE "Allow new users to sign up".
--  2. Create your admin user manually under Authentication > Users.
--  The policies below treat ANY signed-in user as an admin, so open sign-ups would expose your leads.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  current_title text,
  target_title text,
  linkedin text,
  selected_package text,
  status text not null default 'New Dossier' check (
    status in (
      'New Dossier',
      'Reviewing Resume',
      'Consultation Scheduled',
      'Proposal Sent',
      'Retained',
      'Archived'
    )
  ),
  notes text,
  resume_name text,
  resume_path text,
  created_at timestamptz not null default now()
);
alter table public.leads enable row level security;

create policy "public can submit leads" on public.leads
  for insert to anon, authenticated with check (status = 'New Dossier');
create policy "admin can read leads" on public.leads for select to authenticated using (true);
create policy "admin can update leads" on public.leads for update to authenticated using (true) with check (true);
create policy "admin can delete leads" on public.leads for delete to authenticated using (true);

create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;

create policy "public can read content" on public.site_content for select to anon, authenticated using (true);
create policy "admin can insert content" on public.site_content for insert to authenticated with check (true);
create policy "admin can update content" on public.site_content for update to authenticated using (true) with check (true);
create policy "admin can delete content" on public.site_content for delete to authenticated using (true);

-- Private bucket for uploaded resumes
insert into storage.buckets (id, name, public) values ('resumes', 'resumes', false) on conflict (id) do nothing;

create policy "public can upload resumes" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'resumes');
create policy "admin can read resumes" on storage.objects
  for select to authenticated using (bucket_id = 'resumes');
create policy "admin can delete resumes" on storage.objects
  for delete to authenticated using (bucket_id = 'resumes');
