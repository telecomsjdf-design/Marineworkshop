-- Run once in Supabase: SQL editor > New query > paste > Run
create table if not exists public.quiz_scores (
  id bigint generated always as identity primary key,
  device text not null,
  name text not null check (char_length(name) between 1 and 18),
  role text not null check (role in ('Engineer','Technician')),
  score int not null check (score between 0 and 15),
  secs int not null check (secs between 30 and 7200),
  created_at timestamptz not null default now()
);
alter table public.quiz_scores enable row level security;
create policy "anyone can read scores" on public.quiz_scores for select using (true);
create policy "anyone can add a score" on public.quiz_scores for insert with check (true);
