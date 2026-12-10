-- Qiyadi capstone scoring: database setup (Supabase / Postgres)
-- The table is locked: nobody can read or write it directly through the public API.
-- Judges save scores through submit_score (checks the event code).
-- Organizers read results through get_results (checks the admin code).
-- The real codes are set in app_settings, which is also locked.

create extension if not exists pgcrypto;

create table if not exists public.app_settings (
  key text primary key,
  value text not null
);
alter table public.app_settings enable row level security;

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  judge_name text not null check (char_length(judge_name) between 2 and 80),
  group_no smallint not null check (group_no between 1 and 3),
  scores smallint[] not null check (array_length(scores, 1) = 7),
  strongest text check (char_length(strongest) <= 1500),
  improve text check (char_length(improve) <= 1500),
  notes text[],
  device_id text
);
alter table public.submissions enable row level security;
revoke all on public.submissions from anon, authenticated;
revoke all on public.app_settings from anon, authenticated;

create or replace function public.check_code(p_code text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from app_settings where key = 'event_code' and value = upper(trim(coalesce(p_code, ''))));
$$;

create or replace function public.submit_score(
  p_code text, p_judge text, p_group int, p_scores int[],
  p_strongest text default '', p_improve text default '', p_notes text[] default null, p_device text default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare new_id uuid; s int;
begin
  if not public.check_code(p_code) then raise exception 'invalid event code'; end if;
  if p_group not between 1 and 3 then raise exception 'invalid group'; end if;
  if p_scores is null or array_length(p_scores, 1) <> 7 then raise exception 'seven scores are required'; end if;
  foreach s in array p_scores loop
    if s is null or s < 0 or s > 4 then raise exception 'scores must be 0 to 4'; end if;
  end loop;
  if char_length(trim(coalesce(p_judge, ''))) < 2 then raise exception 'judge name is required'; end if;
  insert into submissions (judge_name, group_no, scores, strongest, improve, notes, device_id)
  values (left(trim(p_judge), 80), p_group, p_scores::smallint[], left(coalesce(p_strongest, ''), 1500),
          left(coalesce(p_improve, ''), 1500), p_notes, left(p_device, 80))
  returning id into new_id;
  return new_id;
end $$;

create or replace function public.get_results(p_admin text)
returns setof public.submissions language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from app_settings where key = 'admin_code' and value = trim(coalesce(p_admin, ''))) then
    raise exception 'invalid admin code';
  end if;
  return query select * from submissions order by created_at;
end $$;

create or replace function public.admin_delete(p_admin text, p_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from app_settings where key = 'admin_code' and value = trim(coalesce(p_admin, ''))) then
    raise exception 'invalid admin code';
  end if;
  delete from submissions where id = p_id;
  return found;
end $$;

revoke all on function public.check_code(text) from public;
revoke all on function public.submit_score(text, text, int, int[], text, text, text[], text) from public;
revoke all on function public.get_results(text) from public;
revoke all on function public.admin_delete(text, uuid) from public;
grant execute on function public.check_code(text) to anon, authenticated;
grant execute on function public.submit_score(text, text, int, int[], text, text, text[], text) to anon, authenticated;
grant execute on function public.get_results(text) to anon, authenticated;
grant execute on function public.admin_delete(text, uuid) to anon, authenticated;

-- Set the codes (change them here; the event code is not case sensitive)
-- insert into app_settings values ('event_code', 'YOURCODE'), ('admin_code', 'YourAdminCode')
--   on conflict (key) do update set value = excluded.value;
