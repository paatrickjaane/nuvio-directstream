-- Stored profiles (Phase 2b). Each profile belongs to a library and
-- carries its own settings. The profile id (p_...) is a capability,
-- like the library token, and appears in /u/<profile-id>/manifest.json.
create table if not exists profiles (
  id text primary key,
  library_id uuid not null references libraries(id) on delete cascade,
  name text not null default 'Main',
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_library_idx on profiles (library_id, created_at);
