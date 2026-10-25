-- ─────────────────────────────────────────────────────────────
-- Fatima's portfolio — database schema (Supabase / Postgres)
-- Run this ONCE in: Supabase dashboard → SQL Editor → New query → Run
-- ─────────────────────────────────────────────────────────────

-- 1) Guestbook notes ------------------------------------------------
create table if not exists public.guestbook_notes (
  id          bigint generated always as identity primary key,
  name        text        not null check (char_length(name) between 1 and 24),
  message     text        not null check (char_length(message) between 1 and 90),
  color       smallint    not null default 0 check (color between 0 and 4),
  doodle      smallint    not null default 0 check (doodle between 0 and 3),
  rotation    real        not null default 0 check (rotation between -6 and 6),
  ip_hash     text,                                   -- anonymous, used only for spam limits
  is_visible  boolean     not null default true,      -- set to false to hide a note
  created_at  timestamptz not null default now()
);

create index if not exists guestbook_notes_created_at_idx on public.guestbook_notes (created_at desc);
create index if not exists guestbook_notes_ip_hash_idx    on public.guestbook_notes (ip_hash, created_at);

-- 2) Secret-room explorers (stars in the sky) ------------------------
create table if not exists public.explorers (
  id          bigint generated always as identity primary key,
  name        text        not null check (char_length(name) between 1 and 20),
  x           real        not null check (x between 0 and 100),
  y           real        not null check (y between 0 and 100),
  ip_hash     text,
  is_visible  boolean     not null default true,
  created_at  timestamptz not null default now()
);

create index if not exists explorers_created_at_idx on public.explorers (created_at desc);
create index if not exists explorers_ip_hash_idx    on public.explorers (ip_hash, created_at);

-- 3) Security ---------------------------------------------------------
-- Row Level Security ON with NO policies = nobody can read/write these tables
-- with the public "anon" key. Only our server (service-role key, kept secret
-- in environment variables) can — and it always validates input first.
alter table public.guestbook_notes enable row level security;
alter table public.explorers       enable row level security;
