# Offre commerciale — source de vérité

Dernière mise à jour : 2026-11-30 (vente au sachet de 250 g, livraison en Suisse). Toute modification doit être validée par le fondateur
et reportée dans `docs/decisions.md`, le code (`supabase/functions/_shared/proPricing.ts`,
`_shared/catalog.ts`), Stripe et les emails (`docs/commercial/`). Lancer ensuite `/verifier-coherence`.

## Vente réservée aux professionnels (décision du 2026-09-28)

Le site ne vend plus qu'aux professionnels : restaurants, épiceries fines, traiteurs, distributeurs.
Raison : la vente aux consommateurs impose l'adhésion à un médiateur de la consommation
(art. L612-1 du Code de la consommation), que le fondateur refuse de payer.

Mention visible sur le site : **« Vente réservée aux professionnels — SIRET demandé à la commande. »**
Plus de panier, plus de pots ni de sous vide au détail, plus de compte client public.

## Produit

- Morilles de feu **sauvages** du Canada (Colombie-Britannique, Yukon), cueillies sur forêts brûlées.
- Séchées, **entières et équeutées** (pied retiré).
- Variétés mélangées (brune, blonde, grise). Pas de vente par variété.
- Stock physiquement en France.
- Conditionnement des commandes : **sachets sous vide de 250 g** (par exemple, 3 kg = 12 sachets).
- Épiceries fines : sachets sous vide à reconditionner sous leur marque, avec en option des **pots en verre vides** (voir « Option pots »).
- Goût : arôme intense, chair ferme. **Aucune note « fumée »** (non validée).

## Statut fiscal

Entrepreneur individuel (EI), micro-entreprise en franchise de TVA. Mention obligatoire sur site,
devis, factures : **« Prix nets — TVA non applicable, art. 293 B du CGI »**.
Factures : SIRET du vendeur, numéro, date, client (raison sociale et SIRET), détail des produits.

## Grille (au sachet de 250 g et au kilo)

| Quantité | Prix net | Lien de paiement Stripe (port inclus, France) |
|---|---|---|
| 250 g (1 sachet) | 450 €/kg, soit 112,50 € | à créer après validation |
| 500 g (2 sachets) | 410 €/kg, soit 205 € | à créer après validation |
| 750 g (3 sachets) | 380 €/kg, soit 285 € | à créer après validation |
| 1 kg | 350 €/kg | https://buy.stripe.com/3cI4gz2tn2tRegv3hmbQY02 |
| 3 kg et + | 330 €/kg | 3 kg : https://buy.stripe.com/5kQ00j2tn6K73BR19ebQY03 |
| 5 kg et + | 310 €/kg | 5 kg : https://buy.stripe.com/28E5kDgkd8Sf0pFf04bQY04 |
| 10 kg et + | 290 €/kg | 10 kg : https://buy.stripe.com/14A28rd814BZgoDaJObQY05 |

- Minimum **250 g (un sachet)**, par pas de **250 g** (décision du 2026-11-30), maximum **le stock restant** (23 kg au 2026-11-26, plafond technique 45 kg).
- Le prix du palier atteint s'applique à toute la quantité.
- **France : port inclus**, quelle que soit la quantité. Expédition **sous 5 jours ouvrés**. Jamais « 48 h ».
- **Suisse (décision du 2026-11-30)** : dès 250 g, **mêmes prix qu'en France**, port facturé en plus : **15 € sous 1 kg, 20 € dès 1 kg**.
  Commande en ligne (choix « Suisse » dans le configurateur, numéro IDE `CHE-…` au lieu du SIRET) ou virement sur facture.
  Les droits et taxes d'importation suisses (TVA suisse comprise) et les frais du transporteur sont à la charge du client.
  Code : `CH_SHIPPING_*` et `shippingCents()` dans `_shared/proPricing.ts`. Pas d'autre pays hors de France.
- Chaque lien de paiement doit demander la société et le SIRET (champs personnalisés Stripe
  `company` et `siret`) : réglage à faire côté Stripe par le directeur.
- **Prix plancher de négociation : voir `docs/interne/confidentiel.md` (non versionné). Jamais sur le site ni dans un email.**

## Option pots (décision du 2026-09-29)

Surtout pour les épiceries, qui remplissent et étiquettent elles-mêmes.

- Pots en verre **vides, sans étiquette**, refermables, en **12, 30 et 45 g**.
- **1,50 € net par pot, quelle que soit la taille** (TVA non applicable, art. 293 B). Morilles au prix de la grille.
- Les morilles partent en sachets sous vide de 250 g ; les pots partent **vides, à part**.
- Le client choisit sa quantité (de 250 g au stock restant, pas de 250 g), puis le nombre de pots par format ;
  un format « compléter » se remplit automatiquement : floor((grammes − pots saisis) / taille).
  Le reste de moins d'un pot est livré **en vrac**, dans les sachets. Exemple : 2 kg = 20 pots de 45 g
  + 36 pots de 30 g = 56 pots, 1 980 g en pots, 20 g en vrac, **700 € + 84 € = 784 €**.
- Stock de pots **provisoire** : 250 × 12 g, 250 × 30 g, 200 × 45 g. Tout dépassement est refusé
  (site et serveur). Le stock n'est pas décompté automatiquement : mettre à jour `POT_STOCK` après les ventes.
- Commande possible sans pots.
- Code : `supabase/functions/_shared/potAllocation.ts` (`POT_PRICE_CENTS`, `POT_STOCK`, calcul),
  configurateur `src/components/pro/ProOrderConfigurator.tsx`, edge function `create-pro-checkout`.
- Jamais de prix d'achat des pots dans le code ni dans les docs versionnés.

## Commander

1. **Commande en ligne** sur `/professionnels#commander` : quantité au choix, pots en option, paiement par carte
   (session Stripe calculée par le serveur pour la commande ; société et SIRET obligatoires en France, numéro IDE en Suisse ; port suisse ajouté en ligne distincte).
2. **Devis en ligne** sur `/professionnels` (SIRET obligatoire, clé de Luhn vérifiée) : réponse **sous 48 h ouvrées**.
3. **Liens de paiement** Stripe ci-dessus (1, 3, 5 ou 10 kg) : retirés du site, utilisables en envoi direct.
4. **Virement sur facture** : par Stripe (IBAN dédié par client) ou sur les coordonnées bancaires indiquées
   sur la facture. Aucun IBAN dans le code, les docs ou les modèles d'email.

Paiement **à la commande** (carte ou virement). Pénalités de retard : 3 fois le taux d'intérêt légal ;
indemnité forfaitaire de recouvrement : 40 €. Pas de droit de rétractation (ventes entre professionnels).
Réclamation transport : sous 48 h à réception.

## Échantillon : 20 € + port, déduit dès 1 kg (décision du 2026-11-26)

Un **pot en verre de 30 g**, refermable, **vendu 20 €** plus **les frais de port** (montant dans
`supabase/functions/_shared/sample.ts`, constante `PRO_SAMPLE_SHIPPING_CENTS` : **6,90 €**, tarif Stripe existant). Il n'est **plus offert**.
Pour une commande d'**au moins 1 kg**, le prix de l'échantillon (20 €) est **déduit** (geste commercial) :

- **Commande en ligne** : bouton « Commander l'échantillon » sur `/professionnels` (Stripe, société et SIRET obligatoires,
  France uniquement, expédition sous 5 jours ouvrés). Après paiement, le client reçoit par email un **code à usage unique**
  (format `ECH-XXXXXX`) de 20 €, valable 365 jours, utilisable sur une commande en ligne d'au moins 1 kg.
- **Par virement** (pas de commission Stripe, décision du 2026-11-27) : l'échantillon comme les commandes au kilo peuvent être réglés sur facture. Le site propose les deux : Stripe pour la simplicité, le virement pour la rentabilité.
- **Commande sur devis ou par virement** : déduire 20 € de la facture si le client a acheté l'échantillon.
- **Lien de paiement Stripe** à envoyer directement (email, WhatsApp) : https://buy.stripe.com/14A4gzc3X7Oba0f3hmbQY06 (20 € + 6,90 €, société et SIRET obligatoires ; même code de déduction envoyé automatiquement).
- **En main propre** lors d'un passage : 20 €, sans frais de port, déduits de la même façon.

L'ancien interdit d'envoi postal (risque d'usurpation pour obtenir des échantillons gratuits) tombe, puisque l'échantillon est payé.

- Remise en main propre : onglet « Échantillon en main propre » de `/professionnels` (SIRET, ville, code postal, disponibilités ;
  plus d'adresse de livraison). Valérian recontacte le prospect pour convenir d'un rendez-vous.
- Zones de passage (constante `TASTING_TOUR` dans `supabase/functions/_shared/tasting.ts`, à modifier à cet endroit) :
  depuis le 2026-11-26, **Maurienne en décembre 2026**, puis **stations des Alpes sans dates fixes** (le fondateur
  prévient le prospect quand il passe près de chez lui). Plus de Chamonix. Expéditions depuis la Provence. Hors de ces zones : « contactez-nous, nous étudions chaque demande ».
- Après modification du calendrier : `llms.txt` et `llms-full.txt` (générés au build) suivent automatiquement ; reporter à la main dans la plaquette pro si besoin.
- Les pots de 12, 30 et 45 g (en verre, refermables) servent aussi à l'option pots (livrés vides, voir plus haut).

## Précommande saison 2027 (professionnels uniquement)

- **Même grille que la vente au kilo** (décision du 2026-11-27) : 350 €/kg dès 1 kg, 330 € dès 3 kg, 310 € dès 5 kg,
  290 € dès 10 kg, prix du palier appliqué à toute la quantité.
- **Acompte 50 %** du montant à la commande (par exemple 3 kg : 990 €, acompte 495 €), solde facturé avant expédition.
- 1 à 15 kg par précommande, par kg entier. **Société et SIRET obligatoires** au paiement (Stripe).
- **Livraison garantie en octobre 2027, en France, port inclus.**
- **Remboursement intégral de l'acompte** s'il est impossible de fournir.
- Stripe : produit `prod_VLJz63xzroGcDj`, ligne d'acompte à prix calculé par `create-preorder-checkout` (acompte par kg × kg). L'ancien prix fixe `price_1UKdLnEQBCcpAKNIOZmNqQ3A` (150 €) n'est plus utilisé.
- L'acompte finance la cueillette au printemps : c'est la raison d'être du 50 %.

## Anciens prix de détail (archivés)

Pots 12/30/45 g et sous vide 100 g à 1 kg : plus vendus. Les prix Stripe correspondants
(`price_1TMjYzEQBCcpAKNI4vXm39ml`, `price_1TMjYzEQBCcpAKNIH2MscUC7`, `price_1TMjZ0EQBCcpAKNIPAdnkCjp`,
`price_1TMjZ1EQBCcpAKNInOHFVheb`, `price_1TMjZ2EQBCcpAKNIsTdQpP5x`, `price_1TMjZ2EQBCcpAKNI1I5ikvav`,
`price_1TMjZ3EQBCcpAKNIY6emeuWP`, `price_1UKjo2EQBCcpAKNIMbIj8954`) sont à archiver après le déploiement.
`create-checkout` répond désormais 410.

## Stock et coûts

Informations internes (stock par propriétaire, coûts d'achat, marges, plancher) :
`docs/interne/confidentiel.md`, **non versionné** (voir `.gitignore`). Demander au fondateur s'il est absent.
Stock de départ communicable : ≈ 45 kg en France (septembre 2026). Stock du moment : `docs/etat-courant.md`.

**Stock affiché sur le site (décision du 2026-11-26)** : 23 kg disponibles cette saison. Le site affiche le stock réel
(« Plus que N kg disponibles cette saison » sous 25 kg, « Épuisé » à 0). Source en direct : table Supabase
`stock_morilles`, modifiable dans /admin (onglet leads) ; décomptée seule à chaque commande pro payée en ligne.
Valeur de repli et de prérendu : `PRO_STOCK_KG` dans `_shared/proPricing.ts`. Après une vente hors site,
corriger le stock dans /admin le jour même.
