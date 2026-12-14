-- Music Organizer: schema inicial do banco de dados.
-- Execute este arquivo no SQL Editor do seu projeto Supabase.

create table if not exists public.tracks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  artist text not null,
  album text not null default 'Não informado',
  release_year integer,
  duration text,
  is_favorite boolean not null default false,
  version_label text,
  isrc text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tracks_user_id_idx on public.tracks(user_id);
create index if not exists tracks_user_title_idx on public.tracks(user_id, title);
create index if not exists tracks_user_isrc_idx on public.tracks(user_id, isrc) where isrc is not null;

alter table public.tracks enable row level security;

drop policy if exists "Users can view their own tracks" on public.tracks;
create policy "Users can view their own tracks"
  on public.tracks for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can add their own tracks" on public.tracks;
create policy "Users can add their own tracks"
  on public.tracks for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own tracks" on public.tracks;
create policy "Users can update their own tracks"
  on public.tracks for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own tracks" on public.tracks;
create policy "Users can delete their own tracks"
  on public.tracks for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists tracks_set_updated_at on public.tracks;
create trigger tracks_set_updated_at
before update on public.tracks
for each row execute procedure public.set_updated_at();
