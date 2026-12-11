-- ============================================================
--  Supabase — NETTOYAGE après l'événement
--  À exécuter une fois le talk terminé pour purger toutes les données.
-- ============================================================

-- 1) Vider la table des collectes
truncate table public.collectes restart identity;

-- 2) Supprimer tous les fichiers du bucket selfies
delete from storage.objects where bucket_id = 'selfies';

-- 3) (Optionnel) supprimer complètement le projet Supabase depuis
--    Settings > General > Delete project, pour ne rien laisser traîner.
