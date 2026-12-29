-- Accounts and library claims (Phase 6). Passwords are scrypt hashes.
create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists account_libraries (
  account_id uuid not null references accounts(id) on delete cascade,
  library_id uuid not null references libraries(id) on delete cascade,
  claimed_at timestamptz not null default now(),
  primary key (account_id, library_id)
);
