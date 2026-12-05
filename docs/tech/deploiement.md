# Déploiement — runbook

Toute mise en production est **validée par le fondateur**. Ordre impératif :
secrets → base de données → edge functions → site. Le front récent parle un format que les
anciennes fonctions ne comprennent pas : **ne jamais déployer le site avant les fonctions.**

## 0. Pré-requis

- Branche à livrer : build, tsc, vitest et `deno check` verts (voir `CLAUDE.md`).
- Accès Supabase opérationnel (MCP authentifié ou dashboard).

## 1. Secrets et vault

```bash
supabase secrets list --project-ref oeweykyazadobobjncfg
```
Doivent exister : voir `docs/tech/acces.md`. `SEND_EMAIL_HOOK_SECRET` se copie depuis
Dashboard → Authentication → Hooks → Send Email. **Le poser AVANT de déployer `auth-email-hook`**,
sinon les emails d'inscription et de réinitialisation échouent.

```sql
select name, left(decrypted_secret, 3) from vault.decrypted_secrets where name = 'SUPABASE_SERVICE_ROLE_KEY';
-- doit renvoyer 'eyJ'
select proname, position('eozbnwvirdilwslqnkab' in prosrc) > 0 as ancien_projet
from pg_proc where proname like 'notify_%';
-- si ancien_projet = true : régénérer la clé service_role, puis mettre à jour le vault
```

## 2. Migrations

**Ne pas lancer `supabase db push` si `supabase migration list` montre des migrations Lovable
non appliquées** : elles contiennent l'URL de l'ancien projet. Appliquer à la main, dans l'ordre
(SQL Editor ou `psql`), puis marquer comme appliquées :

| Ordre | Fichier | Objet |
|---|---|---|
| 1 | `20260928090000_notification_dedup.sql` | déduplication des notifications |
| 2 | `20260928090100_reviews_hide_email.sql` | email des avis invisible publiquement |
| 3 | `20260928090200_triggers_new_project.sql` | triggers vers le bon projet, clé lue dans le vault |
| 4 | `20260928100000_pro_leads.sql` | table des leads pros |
| 5 | `20260928110000_pre_orders_2027.sql` | précommande 2027 |
| 6 | `20260928120000_cron_io_optimisation.sql` | cron emails toutes les 5 min + purge du journal cron (**déjà appliquée à la main en production le 2026-09-28** : la marquer comme appliquée) |
| 7 | `20260928130000_siret_professionnels.sql` | colonnes `siret` (pro_leads, pre_orders), un échantillon par SIRET. **Avant** submit-pro-lead et stripe-webhook |
| 8 | `20260928130100_recettes_sans_fume.sql` | textes des recettes sans « fumé » ni superlatifs (données) |
| 9 | `20260929090000_orders_pro_pots.sql` | colonnes `orders` (type, société, SIRET, téléphone, kg, pots, vrac). **Avant** stripe-webhook : sinon toute commande échoue à l'insertion |
| 10 | `20261001090000_pro_leads_degustation.sql` | dégustation en main propre : colonne `availability`, type `degustation`, nouveaux statuts. **Avant** submit-pro-lead |
| 11 | `20261007090000_email_queue_si_non_vide.sql` | budget d'E/S disque : `process-email-queue` n'appelle la fonction que si une file contient un email. Appliquée le 07/10/2026 |
| 12 | `20261126090000_stock_morilles.sql` | stock réel affiché sur le site (table `stock_morilles`, 23 kg au départ) + trigger de décompte sur `orders`. **Avant** create-pro-checkout et le site : sinon le site garde le stock de référence et le paiement n'est pas plafonné |
| 13 | `20261205090000_file_emails_privee.sql` | file d'emails réservée au serveur (retire `EXECUTE` à anon/authenticated sur `enqueue_email`, `read_email_batch`, `delete_email`, `move_to_dlq` et le trigger de stock). **Appliquée le 2026-12-05** |

```bash
supabase migration repair --status applied 20260928090000 20260928090100 20260928090200 20260928100000 20260928110000 20260928120000 20260928130000 20260928130100 20260929090000 20261001090000 20261007090000 20261126090000 20261205090000 --project-ref oeweykyazadobobjncfg
```
Toutes les migrations sont idempotentes (rejouables sans effet de bord).

## 3. Edge functions

```bash
supabase functions deploy create-checkout create-preorder-checkout create-pro-checkout stripe-webhook submit-pro-lead \
  notify-order-status notify-contact auth-email-hook generate-invoice --project-ref oeweykyazadobobjncfg
```
`submit-pro-lead` et `create-*` : `verify_jwt = false` (voir `supabase/config.toml`).

## 4. Site (Vercel)

- Réglages projet : build command `npm run build` (inclut le prérendu), output `dist`,
  variables `VITE_SUPABASE_URL` et `VITE_SUPABASE_PUBLISHABLE_KEY` disponibles **au build**.
- Pousser la branche → vérifier la **preview** → fusionner dans `main` → production automatique.
- Domaine : `morillesducanada.com` doit rediriger en **308** vers `www`.

## 5. Contrôles après déploiement

```bash
ANON=<clé anon publique>
# vente au détail fermée → 410
curl -s -o /dev/null -w "%{http_code}\n" -X POST https://oeweykyazadobobjncfg.supabase.co/functions/v1/create-checkout \
  -H "apikey: $ANON" -H "Authorization: Bearer $ANON" -H 'Content-Type: application/json' -d '{}'
# /produits → 301 vers /professionnels ; adresse inconnue → 404
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://www.morillesducanada.com/produits
curl -s -o /dev/null -w "%{http_code}\n" https://www.morillesducanada.com/page-inexistante
curl -s -o /dev/null -w "%{http_code}\n" https://www.morillesducanada.com/recettes/slug-inexistant   # 404 attendu
# notify-order-status sans admin → 401/403
curl -s -X POST https://oeweykyazadobobjncfg.supabase.co/functions/v1/notify-order-status \
  -H "Authorization: Bearer $ANON" -d '{"type":"order","id":"x"}'
# auth-email-hook sans signature → 401
curl -s -X POST https://oeweykyazadobobjncfg.supabase.co/functions/v1/auth-email-hook -d '{}'
# email des avis illisible → erreur de permission
curl -s "https://oeweykyazadobobjncfg.supabase.co/rest/v1/reviews?select=email" -H "apikey: $ANON"
# prérendu présent
curl -s https://www.morillesducanada.com/professionnels | grep -c canonical
```

Puis : un devis test et une demande de dégustation avec SIRET (arrivée sur contact@, reply-to correct,
ligne dans l'admin avec le SIRET et les disponibilités ; accusé de réception avec le calendrier), une précommande test (champs Société et SIRET obligatoires dans
Stripe, SIRET enregistré dans `pre_orders`). Côté Stripe : ajouter les champs personnalisés `company`
et `siret` aux quatre liens de paiement, puis archiver les anciens prix de détail (voir `offre.md`).

## 6. Après la mise en ligne

Google Search Console : propriété de domaine, soumettre `/sitemap.xml`, demander l'indexation
de `/`, `/professionnels`, `/precommande-2027` et des 5 pages de contenu. Idem Bing Webmaster Tools.
Rich Results Test sur `/professionnels`, `/precommande-2027` et une page de contenu (Article, FAQPage).

**IndexNow (Bing, Yandex ; ChatGPT Search s'appuie sur Bing)** : à lancer APRÈS le déploiement en production,
jamais avant (le fichier de clé doit être en ligne). Le script lit le sitemap en ligne et soumet toutes les URL.

```bash
node scripts/indexnow.mjs --dry-run   # liste les URL, n'envoie rien
node scripts/indexnow.mjs             # soumet (HTTP 200 ou 202 attendu)
node scripts/indexnow.mjs --urls /professionnels,/cgv   # seulement certaines pages
```

La clé est le nom du fichier `public/<clé>.txt` (publique par conception). Erreurs : 403 = fichier de clé absent du site
en ligne (déployer d'abord) ; 422 = URL hors du domaine ; 429 = trop de soumissions, réessayer plus tard.
Contrôle : `curl -s https://www.morillesducanada.com/<clé>.txt` renvoie la clé.

**Contrôles SEO et GEO** :

```bash
curl -s https://www.morillesducanada.com/robots.txt | grep -c "^User-agent"   # 13 (12 robots + *)
curl -s https://www.morillesducanada.com/llms.txt | head -5
curl -s https://www.morillesducanada.com/llms-full.txt | grep -c "^### "
curl -s https://www.morillesducanada.com/sitemap.xml | grep -c "<loc>"          # 26
curl -s https://www.morillesducanada.com/prix-morilles-sechees-kilo-professionnels | grep -c '"@type":"Article"'
```

Détail du plan hors site (Search Console, Bing, fiche Google, avis, test mensuel des IA) : `docs/marketing/seo-geo.md`.

## Retour arrière

- Site : Vercel → Deployments → « Promote to production » sur le déploiement précédent.
- Fonctions : redéployer depuis le commit précédent (`git checkout <sha> -- supabase/functions/<nom>`).
- Migrations : additives et idempotentes ; ne pas supprimer de colonne en urgence.
