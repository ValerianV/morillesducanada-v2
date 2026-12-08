# Stratégie commerciale

Depuis le 2026-09-28, **le site est réservé aux professionnels** (SIRET demandé à la commande) :
aucune vente aux particuliers. Voir `docs/business/offre.md`.

**Situation actuelle (zone, stock, canaux, ton) : `docs/etat-courant.md`, prioritaire sur ce document.**

## Cibles (par priorité)

| Segment | Qui | Pourquoi | Volume typique |
|---|---|---|---|
| B | Épiceries fines premium, crèmeries | Stock de fêtes en oct.–nov. ; achètent le vrac sous vide (sachets de 250 g) et le reconditionnent sous leur marque | 1–5 kg, parfois 5–15 kg |
| D | Traiteurs et fabricants haut de gamme (pâté en croûte, boudin blanc, fromages aux morilles) | Consommation régulière et volumes de fêtes | 5–15 kg |
| C | Tables gastronomiques / étoilées ayant la morille à la carte, chefs « cueillette » | Sensibles au récit, payent le mieux, achètent peu | 1–3 kg |
| A | Distributeurs premium pour chefs | Rares, doivent revendre cher | variable |

**Exclus** : grossistes de volume, brasseries, bouchons, restauration à prix moyen,
industriels (Picard, Thiriet, Saint Jean…). Hors France : pas de pros tant qu'une solution TVA/douane
n'est pas définie.

Écouler ≈ 45 kg demande 10 à 15 clients pros qui commandent réellement.

## Fichiers

- `prospects.csv` — base de prospects (contacts **publics** professionnels uniquement ;
  jamais d'email personnel deviné). Colonnes : nom, segment, ville, site, contact_public,
  type_contact, fit, priorite, volume_estime, source_url.
- `emails-prospection.md` — séquences par segment (J0, J+5, J+12), script d'appel, règles.
- `vague1.md` — première vague prête (10 emails, segments B et D, priorité 1).

## Processus

1. `/prospect-b2b` prépare une vague (10–30 prospects), personnalisée à partir d'un fait
   vérifiable sur l'établissement (carte, rayon, produit).
2. **Validation du fondateur** sur la vague entière avant tout envoi.
3. Envoi via Resend depuis `valerian@pro.morillesducanada.com` (sous-domaine dédié,
   ne pas utiliser le domaine principal pour la prospection), `reply-to: contact@morillesducanada.com`.
   Rythme : ≤ 20 emails/jour au démarrage. Désinscription « STOP » honorée immédiatement.
4. Les prospects sans email public : appel du fondateur (script dans `emails-prospection.md`).
5. Relances J+5 et J+12, puis arrêt.
6. Chaque réponse → statut dans `prospects.csv` (colonne à ajouter) ; chaque lead du site → table `pro_leads`.
7. Revue hebdomadaire `/suivi-commercial`.

## Cadre légal (B2B, CNIL)

Prospection B2B par email autorisée si le message concerne l'activité professionnelle du destinataire,
identifie clairement l'expéditeur et propose une désinscription simple.

## Offre à mettre en avant

Stock disponible (argument fêtes) + pot de 30 g vendu 20 € + port, déduit d'une commande de 1 kg ou plus (depuis le 2026-11-26, voir `docs/business/offre.md`) + sachets sous vide de 250 g
+ devis sous 48 h ouvrées + précommande 2027 (réservée aux pros) dans les relances.
Prix : voir `docs/business/offre.md`. Ne jamais citer le prix plancher.

## Règle de démarchage (2026-10-07)

**On démarche pour obtenir un rendez-vous ; on ne visite jamais sans rendez-vous.** Le pot de 30 g est remis pendant
le rendez-vous. Cibles : restaurants de qualité, traiteurs, chefs à domicile ; pas de fromagers ni d'épiceries.

Ordre des canaux pour un prospect (décision du 2026-10-08 : WhatsApp en premier) :
1. **WhatsApp** si un mobile est publié comme numéro de l'établissement (modèle : `demande-rdv.md`, section 2).
2. **Email court** si une adresse professionnelle est publiée et qu'il n'y a pas de mobile (modèle : section 3),
   ou 4 jours après un WhatsApp resté sans réponse (jamais le même jour).
3. **Téléphone** (15 h – 17 h, par le fondateur) pour les numéros fixes et les priorités 1 sans réponse.
4. **Instagram** en dernier recours.

Règles WhatsApp (décision du 2026-10-07) : envoi par WhatsApp Web dans le Chrome du fondateur, uniquement des numéros
publiés pour l'établissement, un seul message par prospect, jamais de relance WhatsApp sans réponse, 10 messages par jour
au plus, chaque liste validée par le fondateur avant envoi. Le numéro personnel du fondateur est en jeu : un prospect
qui signale le message peut faire bloquer le compte.

Créneaux de rendez-vous à proposer : jamais le mardi ni le vendredi entre 8 h et 16 h (Valérian travaille en
paysagisme). Proposer deux créneaux précis, en tenant compte des jours de fermeture du prospect.

## Règle du bon commercial (2026-12-08)

Constat : 0 réponse humaine sur 15 emails distribués dans les Alpes (26/11 – 08/12), relance comprise, contre 7 à 9 %
de réponses en Provence en octobre. Causes probables, de la plus forte à la plus faible (confiance entre parenthèses) :

1. **Mauvaise cible pour un email froid** : 10 prospects sur 16 étaient des tables étoilées, d'exception ou d'hôtel.
   En Provence, ce type d'établissement n'avait déjà rien répondu (0 sur 15) ; seuls les chefs-patrons indépendants
   ont dit oui (moyenne).
2. **Mauvaise boîte** : les 16 adresses étaient génériques (`contact@`, `info@`, adresse de réservation d'une chaîne).
   Elles sont lues par la réception ou un service, pas par le chef qui décide (moyenne).
3. **Mauvais moment** : fin novembre et début décembre, les stations ouvrent ; 3 établissements étaient fermés
   jusqu'au 4 ou au 14 décembre, les autres préparaient leur ouverture (moyenne).
4. **Un seul canal** : email seul, alors que la règle du 2026-10-08 met WhatsApp en premier quand un mobile est publié.
   En Provence, un WhatsApp après un email sans réponse avait donné 3 réponses sur 6 en 2 heures (moyenne).
5. **Une demande trop lourde pour un inconnu** : le premier message demande de payer 26,90 € avant tout échange.
   En Provence, les intéressés avaient dit oui à un rendez-vous, pas à un achat (faible).
6. **Fil cassé** : 7 premiers emails sont partis de l'adresse Gmail personnelle, la relance d'une autre adresse (faible).

L'échantillon est petit : au taux de Provence, on attendait environ 1 réponse. La délivrabilité n'est pas en cause
d'après Resend (15 sur 16 « delivered », SPF, DKIM et DMARC en ordre), mais « delivered » ne prouve pas l'arrivée en
boîte de réception.

**Règle du bon commercial** (Valérian, 2026-12-08). Elle passe avant l'ordre des canaux ci-dessus ; la règle
« appel seulement après une réponse » reste en vigueur. Chaque vague la vérifie, et le rapport de vague signale tout point non tenu, avec sa raison.

**Cibler d'abord les chefs-patrons indépendants ; les tables étoilées et les restaurants d'hôtel passent après (0 réponse sur 15 en Provence, 0 sur 16 dans les Alpes).**

1. **Chaud avant froid** : chaque vague commence par des recommandations. À chaque client content, demander le nom
   d'un ou deux chefs qu'il connaît, et la permission de le citer.
2. **Écrire à une personne** : le nom du chef en première ligne, et une adresse qu'il lit lui-même (adresse nominative,
   mobile, Instagram). `info@` ou `contact@` seulement en dernier recours. Au moins 7 prospects sur 10 sont des
   chefs-patrons indépendants ou des traiteurs ; étoilés, palaces et hôtels de chaîne, 3 sur 10 au plus.
3. **Demander une réponse, pas un achat** : une seule question, à laquelle on répond oui en trois secondes
   (« Je vous envoie la grille et le coût par couvert ? »). Un fait vérifié sur sa carte en ouverture.
4. **Le moment** : du mardi au jeudi, de 9 h à 10 h 30. Jamais pendant une semaine de réouverture, ni entre Noël et
   le Nouvel An, ni le jour de fermeture du restaurant.
5. **Relancer par un autre canal écrit** : WhatsApp en priorité (3 réponses sur 6 en 2 h en Provence), sinon Instagram.
   Pas de deuxième mail identique. L'appel reste réservé aux contacts qui ont déjà répondu.
6. **Juger sur 20 envois au moins** : une seule variable change d'une vague à l'autre ; noter pour chaque vague le
   canal, le nombre d'envois et les réponses. Avant une vague depuis une adresse ou un outil nouveau, un envoi test vers
   une boîte Gmail et une boîte Outlook vérifie l'arrivée en boîte principale.

Échantillon (décision du 2026-12-08) : le pot de 30 g reste toujours payant (20 € + 6,90 € de port), y compris pour les
tables étoilées. On teste le canal, le chef nommé et le moment, pas la gratuité.

## Suivi : le carnet de démarchage est la seule source de vérité

- Carnet : https://claude.ai/artifact/R9M8EhDc4rVHk6GQ5UQFiT (base de l'artifact, collection `prospects`). Statuts : À contacter → RDV demandé → RDV pris →
  Visité, pot remis → Client, ou Pas intéressé / STOP. Chaque envoi, réponse et visite y est noté le jour même.
- Export de sauvegarde : `docs/interne/prospection/carnet-export-AAAA-MM-JJ.csv` (non versionné, données de contact).
- `docs/commercial/prospects.csv` et `vagueN.md` sont des archives du 28/09 au 01/10 : ne plus les mettre à jour.
