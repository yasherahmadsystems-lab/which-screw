create table public.shared_rigs (
  id uuid primary key default gen_random_uuid(),
  preset_id text not null check (preset_id in ('competitive', 'cinematic', 'stream')),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  created_at timestamptz not null default now()
);

create table public.rig_request_quota (
  action text primary key check (action in ('share', 'advise')),
  minute_start timestamptz not null,
  day_start date not null,
  minute_count integer not null,
  day_count integer not null
);

alter table public.shared_rigs enable row level security;
alter table public.rig_request_quota enable row level security;
revoke all on public.shared_rigs, public.rig_request_quota from public, anon, authenticated, service_role;
grant select, insert on public.shared_rigs to service_role;
grant select, insert, update on public.rig_request_quota to service_role;

-- One row per action serializes quota reservations across all edge regions.
create function public.reserve_rig_request(requested_action text)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  current_minute timestamptz := date_trunc('minute', statement_timestamp());
  current_day date := (statement_timestamp() at time zone 'UTC')::date;
  minute_limit integer;
  day_limit integer;
  reserved boolean;
begin
  if requested_action = 'advise' then
    minute_limit := 8;
    day_limit := 50;
  elsif requested_action = 'share' then
    minute_limit := 60;
    day_limit := 500;
  else
    return false;
  end if;
  insert into public.rig_request_quota as quota
    (action, minute_start, day_start, minute_count, day_count)
  values (requested_action, current_minute, current_day, 1, 1)
  on conflict (action) do update set
    minute_count = case when quota.minute_start = current_minute then quota.minute_count + 1 else 1 end,
    day_count = case when quota.day_start = current_day then quota.day_count + 1 else 1 end,
    minute_start = current_minute,
    day_start = current_day
  where (quota.minute_start < current_minute or (quota.minute_start = current_minute and quota.minute_count < minute_limit))
    and (quota.day_start < current_day or (quota.day_start = current_day and quota.day_count < day_limit))
  returning true into reserved;
  return coalesce(reserved, false);
end;
$$;

revoke all on function public.reserve_rig_request(text) from public, anon, authenticated;
grant execute on function public.reserve_rig_request(text) to service_role;
