-- Marine Workshop leaderboard. Run once in Supabase: SQL Editor > New query > paste all of this > Run.
-- Safe to run again: it only creates what is missing.

create table if not exists public.quiz_scores (
  id bigint generated always as identity primary key,
  device text not null,
  name text not null check (char_length(name) between 1 and 18),
  role text not null check (role in ('Engineer','Technician')),
  score int not null check (score between 0 and 15),
  secs int not null check (secs between 30 and 7200),
  created_at timestamptz not null default now()
);

-- Row Level Security: visitors may read scores and add a score, nothing else (no editing or deleting).
alter table public.quiz_scores enable row level security;
drop policy if exists "anyone can read scores" on public.quiz_scores;
drop policy if exists "anyone can add a score" on public.quiz_scores;
create policy "anyone can read scores" on public.quiz_scores for select to anon, authenticated using (true);
create policy "anyone can add a score" on public.quiz_scores for insert to anon, authenticated with check (true);

-- Newer Supabase projects don't expose new tables to the website automatically, so grant exactly what the page needs.
grant select, insert on table public.quiz_scores to anon, authenticated;
do $$ declare s text := pg_get_serial_sequence('public.quiz_scores', 'id');
begin if s is not null then execute format('grant usage on sequence %s to anon, authenticated', s); end if; end $$;

-- Keeps the top-5 lookups quick as the table grows.
create index if not exists quiz_scores_role_rank on public.quiz_scores (role, score desc, secs asc);
