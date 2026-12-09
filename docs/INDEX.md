# Index — où trouver quoi

Carte du projet pour un agent ou une session qui reprend le travail. Ce fichier ne contient aucun chiffre :
il renvoie vers la source de vérité de chaque sujet. Ordre de lecture : `CLAUDE.md` → `docs/etat-courant.md` → ce fichier
→ seulement les documents utiles à la tâche.

## Reprendre le travail

| Besoin | Où |
|---|---|
| Règles du projet (non négociables, conventions, skills) | `CLAUDE.md` |
| État du moment (stock, zone, canaux, ton, envois en cours) | `docs/etat-courant.md` (lu en premier par toutes les tâches) |
| Détail nominatif de l'état du moment | `docs/interne/etat-courant-detail.md` (non versionné) |
| Décisions du fondateur, datées | `docs/decisions.md` |
| Backlog d'amélioration | `docs/amelioration-continue.md` |
| Index du dossier interne (envois, archives) | `docs/interne/README.md` (non versionné) |

## Règles commerciales

| Règle | Source |
|---|---|
| Prix, paliers, sachet de 250 g, livraison France et Suisse | `docs/business/offre.md` (grille) · code : `supabase/functions/_shared/proPricing.ts` |
| Échantillon (pot de 30 g payant, déduit dès 1 kg) | `docs/business/offre.md`, section « Échantillon » |
| Paiement : toujours proposer Stripe et virement | `docs/business/offre.md`, section « Commander » |
| Précommande saison 2027 | `docs/business/offre.md`, section « Précommande » · code : `_shared/catalog.ts` |
| Plancher de négociation, coûts, stock par propriétaire | `docs/interne/confidentiel.md` (non versionné, jamais sur le site ni dans un email) |
| Récit de marque, faits autorisés et interdits | `docs/business/recit.md` |
| Voix de Valérian, ton des emails, tutoiement en miroir | `docs/decisions.md` (2026-11-29 « Règles de ton », 2026-10-07 « Signature ») · `docs/commercial/argumentaire.md` |
| Marché et positionnement prix | `docs/business/marche.md` |

## Prospection et suivi commercial

| Besoin | Où |
|---|---|
| Carnet de démarchage (prospects, envois, réponses, relances dues) | artifact https://claude.ai/artifact/R9M8EhDc4rVHk6GQ5UQFiT (collection `prospects`) |
| Sauvegardes CSV du carnet | `docs/interne/prospection/carnet-export-AAAA-MM-JJ.csv` |
| Stratégie, cibles, modèles d'emails | `docs/commercial/strategie.md`, `demande-rdv.md`, `emails-prospection.md`, `argumentaire.md` |
| Leçons tirées des résultats | `docs/commercial/apprentissages.md` |
| Courrier du matin (réponses, rebonds, brouillons) | `docs/interne/courrier/AAAA-MM-JJ.md` |
| Relances dues du jour | `docs/interne/relances/AAAA-MM-JJ.md` |
| Revue commerciale hebdomadaire | `docs/interne/revues/AAAA-MM-JJ.md` |
| Leads du site | table Supabase `pro_leads` |

## Envois d'emails (Resend)

| Besoin | Où |
|---|---|
| Envoi validé ou en attente du feu vert | `docs/interne/envois/AAAA-MM-JJ-sujet/` (script + contenu + log) |
| Envois déjà faits | `docs/interne/archives/envois/AAAA-MM-JJ-sujet/` |
| Clé API Resend | `docs/interne/secrets.env` (jamais recopiée, jamais affichée) |

Règle : un script d'envoi vit dans `envois/` tant qu'il n'est pas parti. Après l'envoi, son dossier part dans
`archives/envois/` et le carnet est mis à jour.

## Factures et comptabilité

| Besoin | Où |
|---|---|
| Factures émises (PDF) et numérotation | `~/Documents/Factures Autoentreprise/` (Mac du fondateur) · skill global `facture` |
| Dernier numéro utilisé | `docs/etat-courant.md` (ligne du dernier envoi de facture) |

## Technique

| Besoin | Où |
|---|---|
| Architecture | `docs/tech/architecture.md` |
| Déploiement (runbook) | `docs/tech/deploiement.md` · skill `/deployer` |
| Accès et services externes (sans secret) | `docs/tech/acces.md` |
| Leçons techniques | `docs/tech/apprentissages.md` |
| Santé hebdomadaire (site, Supabase, Resend, DMARC) | `docs/interne/sante/AAAA-MM-JJ.md`, `docs/interne/sante/dmarc.md` |
| SEO et GEO | `docs/marketing/seo-geo.md` · code : `src/lib/seo/`, `scripts/indexnow.mjs` |
| Journal (article hebdomadaire) | `docs/marketing/journal.md` · skill `/article-hebdo` · code : `src/lib/seo/journal/` |
| Scripts du site (images, prérendu, IndexNow) | `scripts/` |

## Audits et études (historique)

`docs/audits/` (design, dev, marché, SEO ; un dossier ou fichier daté par audit) et
`docs/business/etude-marche-2026-09.md`.

## Hors du dépôt

| Quoi | Où |
|---|---|
| Prompts des tâches planifiées | `~/.claude/scheduled-tasks/<id>/SKILL.md` (Mac du fondateur) |
| Fichiers partagés du projet Claude (fiches de relance, carte de remerciement, captures) | `/mnt/project-files/`, index dans son `README.md` |
| Second cerveau (règles transverses, notes de capitalisation) | `~/second-cerveau/` |
