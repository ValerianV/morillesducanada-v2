-- Ferme la file d'emails au public (contrôle /sante-technique du 2026-11-29, feu vert du fondateur).
--
-- Les fonctions SECURITY DEFINER de la file (pgmq) étaient exécutables par anon et authenticated :
-- avec la clé publique du site, un tiers pouvait mettre en file un email (destinataire, expéditeur,
-- objet, HTML libres) que process-email-queue envoie via Resend, ou lire et vider la file.
-- La migration 20260313202653_email_infra.sql ne retirait le droit qu'à PUBLIC.
-- Seuls les appelants serveur (edge functions, clé service_role) gardent l'accès.
--
-- Même correction pour le trigger de décompte du stock, dont le REVOKE de
-- 20261126090000_stock_morilles.sql n'était pas effectif en base. Un trigger s'exécute
-- sans vérifier le droit EXECUTE de l'utilisateur qui insère : le décompte n'est pas touché.
--
-- Idempotente : peut être rejouée sans erreur.

REVOKE EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.delete_email(text, bigint) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.stock_morilles_on_pro_order() FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.delete_email(text, bigint) TO service_role;
GRANT EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) TO service_role;

ALTER FUNCTION public.enqueue_email(text, jsonb) SET search_path = public, pgmq;
ALTER FUNCTION public.read_email_batch(text, integer, integer) SET search_path = public, pgmq;
ALTER FUNCTION public.delete_email(text, bigint) SET search_path = public, pgmq;
ALTER FUNCTION public.move_to_dlq(text, text, bigint, jsonb) SET search_path = public, pgmq;
