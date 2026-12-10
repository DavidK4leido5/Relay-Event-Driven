create table if not exists relay_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists relay_events_created_at_idx
  on relay_events (created_at desc);
