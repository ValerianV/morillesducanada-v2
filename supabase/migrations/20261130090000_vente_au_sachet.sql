-- Vente dès un sachet sous vide de 250 g (décision du fondateur, 2026-11-30).
--
-- * Les quantités passent au pas de 0,25 kg : les colonnes en kg gardent désormais 2 décimales
--   (numeric(5,1) arrondissait 0,25 kg à 0,3 kg et faussait le décompte du stock).
-- * Commande et devis possibles dès 0,25 kg (contraintes orders_kg_range et pro_leads_kg_check).
-- * Aucune vue ne dépend de ces colonnes (vérifié le 2026-11-30).
--
-- Idempotente : peut être rejouée sans erreur (ALTER TYPE vers le même type ne change rien).

ALTER TABLE public.orders ALTER COLUMN kg TYPE numeric(6, 2);
ALTER TABLE public.stock_morilles ALTER COLUMN remaining_kg TYPE numeric(6, 2);
ALTER TABLE public.pro_leads ALTER COLUMN kg TYPE numeric(6, 2);

ALTER TABLE public.orders DROP CONSTRAINT IF EXISTS orders_kg_range;
ALTER TABLE public.orders
  ADD CONSTRAINT orders_kg_range CHECK (kg IS NULL OR (kg >= 0.25 AND kg <= 45));

ALTER TABLE public.pro_leads DROP CONSTRAINT IF EXISTS pro_leads_kg_check;
ALTER TABLE public.pro_leads
  ADD CONSTRAINT pro_leads_kg_check CHECK (kg IS NULL OR (kg >= 0.25 AND kg <= 45));
