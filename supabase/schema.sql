-- ============================================================
--  Supabase — schéma pour la campagne de sensibilisation De Rijke
--  À exécuter dans : Supabase > SQL Editor
--  Projet DÉDIÉ à l'event. Tout est supprimé après (voir cleanup.sql).
-- ============================================================

-- 1) Table des collectes (métadonnées + coordonnées + chemin photo)
create table if not exists public.collectes (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  event        text,
  captured_at  timestamptz,
  -- données techniques capturées côté navigateur
  device       text,
  browser      text,
  language     text,
  screen       text,
  referrer     text,
  user_agent   text,
  image_path   text,
  -- coordonnées saisies dans le formulaire
  name         text,
  email        text,
  site         text,
  service      text,
  prize        text
);

-- 2) RLS : on autorise UNIQUEMENT l'insertion anonyme (pas de lecture publique).
--    La consultation se fait depuis le dashboard Supabase (service key),
--    jamais depuis le site.
alter table public.collectes enable row level security;

drop policy if exists "insert anon" on public.collectes;
create policy "insert anon"
  on public.collectes
  for insert
  to anon
  with check (true);

-- (Aucune policy SELECT/UPDATE/DELETE pour le rôle anon : la clé anon
--  du site ne peut que poster, pas lire les données des autres.)

-- 3) Bucket Storage pour les selfies.
--    À créer dans Supabase > Storage > New bucket : nom = "selfies".
--    Laisser le bucket PRIVÉ. Puis exécuter la policy d'upload ci-dessous.
insert into storage.buckets (id, name, public)
values ('selfies', 'selfies', false)
on conflict (id) do nothing;

drop policy if exists "upload anon selfies" on storage.objects;
create policy "upload anon selfies"
  on storage.objects
  for insert
  to anon
  with check (bucket_id = 'selfies');
