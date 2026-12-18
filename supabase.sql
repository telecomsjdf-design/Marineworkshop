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


-- ===================== Visits today and who is online now =====================
-- Added for the home page and instructor page counters. Safe to run again.
-- Each phone/computer has a random id made by the page: no names, no IP addresses are stored.
-- The page can only call mw_ping below; it cannot read or change these tables directly.

create table if not exists public.mw_presence (
  device text primary key check (char_length(device) between 6 and 64),
  page text not null default '' check (char_length(page) <= 40),
  last_seen timestamptz not null default now()
);
create table if not exists public.mw_visits (
  day date not null,
  device text not null check (char_length(device) between 6 and 64),
  first_page text not null default '' check (char_length(first_page) <= 40),
  views int not null default 1,
  primary key (day, device)
);
alter table public.mw_presence enable row level security;
alter table public.mw_visits enable row level security;
revoke all on table public.mw_presence, public.mw_visits from anon, authenticated;

-- One call does it all: check in (and count a visit when a page opens), then return the numbers.
-- Days run on Jamaica time.
create or replace function public.mw_ping(p_device text, p_page text default '', p_new boolean default false, p_away boolean default false)
returns json language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'America/Jamaica')::date;
begin
  if p_device is null or char_length(p_device) not between 6 and 64 then raise exception 'bad device id'; end if;
  p_page := left(coalesce(p_page, ''), 40);
  if p_away then  -- the page was closed: stop counting it as online (unless it has moved to another page)
    update mw_presence set last_seen = now() - interval '10 minutes' where device = p_device and page = p_page;
    return null;
  end if;
  insert into mw_presence(device, page, last_seen) values (p_device, p_page, now())
    on conflict (device) do update set page = excluded.page, last_seen = now();
  if p_new then
    insert into mw_visits(day, device, first_page) values (d, p_device, p_page)
      on conflict (day, device) do update set views = mw_visits.views + 1;
  end if;
  delete from mw_presence where last_seen < now() - interval '1 day';
  return json_build_object(
    'online', (select count(*) from mw_presence where last_seen > now() - interval '150 seconds'),
    'today',  (select count(*) from mw_visits where day = d),
    'views',  (select coalesce(sum(views), 0) from mw_visits where day = d),
    'week',   (select coalesce(json_agg(json_build_object('day', x.day, 'n', x.n, 'v', x.v) order by x.day), '[]'::json)
               from (select day, count(*) n, sum(views) v from mw_visits where day > d - 7 group by day) x),
    'pages',  (select coalesce(json_object_agg(x.page, x.n), '{}'::json)
               from (select page, count(*) n from mw_presence where last_seen > now() - interval '150 seconds' group by page) x));
end $$;
revoke all on function public.mw_ping(text, text, boolean, boolean) from public;
grant execute on function public.mw_ping(text, text, boolean, boolean) to anon, authenticated;
