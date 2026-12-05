# État du moment — Morilles du Canada

**À lire en premier** par chaque tâche planifiée et chaque session, avant les skills.
**À mettre à jour** par toute session qui apprend un fait ou une décision (stock, zone, canal, ton, envoi fait),
dans la même session, en remplaçant la ligne périmée et en datant le changement. Les décisions durables vont aussi
dans `docs/decisions.md`. Chiffres confidentiels (stock par propriétaire, prix d'achat, plancher) :
`docs/interne/confidentiel.md`, jamais ici.

Dernière mise à jour : 2026-12-05 (soir : premier envoi à un restaurant de Bordeaux).

## Où écrire quoi

| Fait | Fichier |
|---|---|
| État du moment (ce fichier) | `docs/etat-courant.md` |
| Décision durable | `docs/decisions.md` |
| Prospect, envoi, réponse, relance due | carnet https://claude.ai/artifact/R9M8EhDc4rVHk6GQ5UQFiT (collection `prospects`) |
| Confidentiel (stock par propriétaire, coûts) | `docs/interne/confidentiel.md` (non versionné) |
| Leçon tirée d'un résultat | `docs/commercial/apprentissages.md` |
| Prompts des tâches planifiées | `~/.claude/scheduled-tasks/<id>/SKILL.md` |

## Situation

- Clientèle : **professionnels uniquement** (restaurants, traiteurs, chefs à domicile ; grossistes pour un lot).
- Stock communicable : **23 kg** de morilles de feu séchées (2026-11-26, confirmé en base le 30/11). Vérifier ce fichier avant de citer un chiffre.
  Les « jumbos » ne sont jamais vendus à part (lot non trié).
- Valérian est en formation de moniteur de ski et se déplace entre stations des Alpes : **Maurienne en décembre 2026**.
  Aucune visite, aucun rendez-vous sur place.
- **Échantillon** (2026-11-26) : plus aucun pot offert. Le pot de 30 g est vendu 20 € + frais de port ; si le client
  commande ensuite 1 kg ou plus, les 20 € sont déduits de la commande. Port de l'échantillon : 6,90 €.
- Expédition depuis la Provence (Aubignan), sous 5 jours ouvrés.
- **Grille (décision du 2026-11-30)** : vente dès un sachet sous vide de 250 g, par pas de 250 g. 250 g à 450 €/kg (112,50 €),
  500 g à 410 €/kg (205 €), 750 g à 380 €/kg (285 €) ; puis 350 €/kg dès 1 kg, 330 dès 3 kg, 310 dès 5 kg, 290 dès 10 kg.
  France : port offert pour toute quantité (confirmé par Valérian le 30/11).
- **Suisse (décision du 2026-11-30)** : livraison dès 250 g, mêmes prix qu'en France, port 15 € sous 1 kg et 20 € dès 1 kg.
  Droits et TVA d'importation suisses à la charge du client. Pas d'autre pays. En ligne sur le site et Stripe depuis le 30/11 (PR #9 et #10).

## Prospection

- Zone : toutes les Alpes françaises, un secteur par semaine (liste dans la tâche « Nouveaux prospects »).
- Canal : **écrit d'abord** (email ; WhatsApp avec les contacts déjà en échange sur WhatsApp) ; **appel seulement après une réponse**.
- Ton : chaleureux et personnel, comme un message tapé par Valérian ; **vouvoiement**, sauf si le client tutoie en premier.
  Signature email en 4 lignes (voir `docs/decisions.md`, 2026-10-07).
- Relances : écrites, dans le même fil, à J+5 puis J+12 (dates `relance_j5` et `relance_j12` du carnet).
- **Règles de ton de tous les emails** (décision du 2026-11-29) :
  1. Ne jamais dire que la mère de Valérian expédie les colis.
  2. Pas de mention « art. 293 B du CGI » dans les emails de prospection, de relance et de réponse ; elle reste
     obligatoire sur les factures, les devis, les CGV et le site.
  3. Ne pas dire que la saison 2026 a été maigre.
  4. Aucune citation de client.
  5. À la place : « Les derniers retours de mes clients sont excellents. Si c'est la qualité que vous cherchez, vous ne serez pas déçu. »
- **Règles en vigueur** (décisions du 2026-11-27) : prospection et relances toujours depuis valerian@morillesducanada.com
  via Resend, jamais l'adresse Gmail personnelle ; toujours proposer deux moyens de paiement (Stripe et virement) ;
  positionnement premium pour des passionnés de cuisine et de champignons ; précommande 2027 aux mêmes prix que la vente
  directe (350 €/kg dès 1 kg, 330 dès 3 kg, 310 dès 5 kg, 290 dès 10 kg ; acompte de 50 %) ; le site parle toujours au « je ».

## En cours

Noms des prospects et détail : carnet de démarchage et `docs/interne/etat-courant-detail.md` (non versionné).
Lignes closes : même fichier, section « Historique ». Garder ici seulement ce qui reste ouvert.

### En attente du feu vert de Valérian (scripts prêts dans `docs/interne/envois/`)

- 2026-12-03 : 3 dernières relances (J+12) des grossistes, textes dans `docs/interne/relances/2026-12-03.md` (pas de script).
- 2026-12-05 : colis suisse **expédié** (commande 44B72975 en « shipped » le 05/12) ; reste à noter l'encaissement
  de la facture F20261201 (skill `facture`) si ce n'est pas fait. Prochain numéro libre : F20261202.
- 2026-11-30 : **faille ouverte** sur la file d'emails (rapport santé du 29/11, revérifiée le 30/11) : correctif en attente du feu vert.

### Prochaines échéances

- 2026-12-04 : relances J+5 des 4 restaurants des Alpes écrits le 29/11 NON parties ; 3 textes prêts dans `docs/interne/relances/2026-12-05.md` (Choral, Yoann Conte, Bois Barbu), Les Playes au 15/12. Grossistes J+12 (03/12) toujours en attente du feu vert.
- 2026-12-08 et 2026-12-09 : relances J+12 des envois du 26/11 et du 27/11 (date `relance_j12` du carnet).
- 2026-12-10 : relance J+5 du restaurant de Bordeaux écrit le 05/12 (carnet `bdx-01`), dans le même fil.

### Derniers faits

- 2026-12-05 vers 19 h 46 : premier email à un restaurant de Bordeaux (hors Alpes, recommandation personnelle de Valérian), via Resend depuis valerian@, lancé par Valérian dans son Terminal (le mode auto de Claude Code bloque l'exécution des scripts d'envoi). Offre : pot 30 g ou 1 kg direct à 350 € port compris. Carnet `bdx-01`, relance J+5 le 10/12.
- 2026-12-05 (courrier) : commande suisse passée en « expédiée » ; aucune réponse de prospect, aucun rebond (14 emails Resend délivrés depuis le 02/12), aucun lead pro.
- 2026-12-03 (courrier) : commande suisse payée ; carnet à jour pour les 11 relances du 02/12 (statut `relance_1`, `relance_j12` 08/12 ou 09/12) ; 2 relances partent le 04/12 à 9 h 30 (envoi programmé) ; aucune réponse de prospect, aucun rebond, aucun lead pro.
- 2026-12-02 vers 21 h 46 : 11 relances Alpes envoyées par Resend (9 J+5 + Hameau Albert 1er et Bois Prin, avancées du 04/12), statut 200 (`envois/2026-12-02-relances` et `2026-12-04-relances/envoi.log`) ; mail au client suisse parti.
- 2026-12-02 (courrier) : aucune réponse de prospect, aucun rebond, aucun lead pro. Pas de paiement du client suisse signalé.
- 2026-11-30 (revue) : sur 7 jours, aucune commande ni précommande 2027 ; aucun lead pro sur 14 jours ; aucune réponse humaine aux 16 emails des Alpes.
- 2026-11-30 : vente au sachet (250/500/750 g) et livraison en Suisse en ligne (PR #9 et #10 fusionnées, base et fonctions déployées).
- 2026-11-26 : une restauratrice d'Avignon a répondu, Valérian lui a répondu ; un client d'Avignon relancé sur WhatsApp.
- 2026-12-03 : Raphaël Sorensen a PAYÉ par carte (lien Stripe 250 g Suisse) le 03/12 à 8 h 56 : 127,50 €, commande 44b72975 « paid » dans /admin, adresse à Chez-le-Bart (CH). Email de confirmation de commande envoyé (email_send_log « sent » 09 h 00). À faire : expédier, puis passer la commande en « Expédiée » avec le n° de suivi (email de suivi automatique).
- 2026-12-05 : colis de Raphaël Sorensen (250 g, Suisse) EXPÉDIÉ, Colissimo n° CW560180215FR (suivi enregistré sur la commande 44b72975). Email d'expédition PAS encore parti : le déclencheur SQL notify_order_status_change reçoit 401 (clé service du vault périmée). Envoi : clic « Expédiée » dans /admin, ou script docs/interne/prospection/envoi_expedition_raphael_2026-12-05.py.
- 2026-12-05 19 h 20 : email d'expédition envoyé à Raphaël (commande passée « Expédiée » par Valérian dans /admin ; email_send_log « sent »). Vente Suisse close côté envoi.
- 2026-12-05 : panne des emails de statut automatiques réparée (déclencheur SQL en 401). notify-order-status v15 déployée avec le feu vert de Valérian ; PR #12 à fusionner. Un changement de statut fait hors de /admin envoie de nouveau l'email au client.
