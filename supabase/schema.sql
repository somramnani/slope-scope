-- Run this in the Supabase SQL editor before setting Supabase environment variables.
-- The app falls back to lib/catalog.ts until this database is populated.

create extension if not exists "pgcrypto";

create table if not exists public.resorts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  state text not null check (state in ('NY', 'NJ')),
  region text not null,
  latitude numeric(8,5) not null,
  longitude numeric(8,5) not null,
  official_url text not null,
  tagline text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cameras (
  id uuid primary key default gen_random_uuid(),
  resort_id uuid not null references public.resorts(id) on delete cascade,
  label text not null,
  source_url text not null,
  source_name text not null,
  display_mode text not null check (display_mode in ('embed', 'official-link')),
  embed_url text,
  status text not null default 'link-only' check (status in ('verified', 'link-only', 'offline')),
  source_checked_at timestamptz not null,
  created_at timestamptz not null default now(),
  constraint verified_embed_requires_url check (status <> 'verified' or display_mode <> 'embed' or embed_url is not null)
);

create table if not exists public.operations_sources (
  id uuid primary key default gen_random_uuid(),
  resort_id uuid not null references public.resorts(id) on delete cascade,
  source_name text not null,
  source_url text not null,
  adapter_type text not null check (adapter_type in ('official-api', 'manual', 'official-link')),
  permission_reviewed_at timestamptz,
  is_enabled boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.operations_snapshots (
  id uuid primary key default gen_random_uuid(),
  resort_id uuid not null references public.resorts(id) on delete cascade,
  source_id uuid references public.operations_sources(id) on delete set null,
  observed_at timestamptz not null,
  lifts_open integer check (lifts_open >= 0),
  lifts_total integer check (lifts_total >= 0),
  trails_open integer check (trails_open >= 0),
  trails_total integer check (trails_total >= 0),
  snowfall_24h_in numeric(5,2) check (snowfall_24h_in >= 0),
  source_payload jsonb,
  created_at timestamptz not null default now()
);

create index if not exists cameras_resort_id_idx on public.cameras(resort_id);
create index if not exists operations_sources_resort_id_idx on public.operations_sources(resort_id);
create index if not exists operations_snapshots_resort_observed_idx on public.operations_snapshots(resort_id, observed_at desc);

alter table public.resorts enable row level security;
alter table public.cameras enable row level security;
alter table public.operations_sources enable row level security;
alter table public.operations_snapshots enable row level security;

-- Public clients never receive write access. The Next.js server reads with the service role;
-- retain these policies only if you later decide to query with the public anon key.
create policy "Published resorts are readable" on public.resorts for select using (is_published = true);
create policy "Cameras for published resorts are readable" on public.cameras for select using (exists (select 1 from public.resorts where resorts.id = cameras.resort_id and resorts.is_published = true));
create policy "Sources for published resorts are readable" on public.operations_sources for select using (exists (select 1 from public.resorts where resorts.id = operations_sources.resort_id and resorts.is_published = true));
create policy "Snapshots for published resorts are readable" on public.operations_snapshots for select using (exists (select 1 from public.resorts where resorts.id = operations_snapshots.resort_id and resorts.is_published = true));
