# Journal des décisions

Le plus récent en haut. Chaque entrée : date, décision, raison. Une décision annulée donne lieu
à une nouvelle entrée ; on ne réécrit pas l'historique. Aucune donnée confidentielle ici
(coûts, plancher, fournisseurs) : elles vont dans `docs/interne/` (non versionné).

## 2026-12-10 — Valérian à Flaine tout l'hiver

- Valérian passe l'hiver à Flaine à partir du 13/12 (il travaille à l'UCPA). Zone prioritaire de prospection :
  Flaine et Arâches-la-Frasse (Les Carroz). La remise en main propre redevient possible dans cette zone
  (pot de 30 g à 20 €, sans port).

## 2026-12-08 — Règle du bon commercial

- Demande de Valérian après 0 réponse sur 15 emails distribués dans les Alpes : analyser la cause et en faire une règle.
- Règle du bon commercial en six points (chaud avant froid, écrire à une personne, demander une réponse et pas un
  achat, mardi–jeudi 9 h – 10 h 30, relancer par écrit sur un autre canal, juger sur 20 envois), précédée de « cibler d'abord les chefs-patrons
  indépendants » : `docs/commercial/strategie.md`, avec l'analyse des causes. « Appel seulement après une réponse » reste en vigueur. Appliquée par `/prospect-b2b`.
- Pot de 30 g : toujours payant (20 € + 6,90 € de port), y compris pour les tables étoilées (choix de Valérian le 08/12).

## 2026-12-08 — Un article de fond par semaine dans le journal

- Demande du fondateur : un article par semaine sur la morille (histoire, cuisine, science, en rotation) pour le
  référencement ; utile, original, fondé sur une recherche réelle et des sources citées.
- Validation : chaque article est présenté au fondateur avant publication ; il donne son avis, demande des
  corrections, puis autorise la publication. Publier = fusionner la PR (Vercel met en ligne).
- Mise en œuvre : skill `/article-hebdo`, agent `redacteur-journal` (sonnet) pour la recherche et le premier jet,
  vérification des faits par la session principale ; tâche planifiée chaque jeudi matin. Suivi :
  `docs/marketing/journal.md`. La page `/journal` (vide et en noindex) devient indexable.

## 2026-12-02 — Rangement des dossiers et index

- Décision du fondateur : ranger le projet pour qu'une session ou un agent qui reprend comprenne vite.
- Carte générale : `docs/INDEX.md` (versionné, sans nom ni chiffre). Index du dossier interne : `docs/interne/README.md`.
- Envois d'emails : un dossier par envoi, `docs/interne/envois/AAAA-MM-JJ-sujet/`, tant qu'il attend le feu vert ;
  après l'envoi, le dossier part dans `docs/interne/archives/envois/`. Rien n'est supprimé.
- `docs/etat-courant.md` ne garde dans « En cours » que ce qui reste ouvert ; les lignes closes vont dans la section
  « Historique » de `docs/interne/etat-courant-detail.md`.
- Inchangés : chemins cités par les skills et les tâches planifiées (`etat-courant.md`, `courrier/`, `relances/`,
  `revues/`, `sante/`, `prospection/`, `secrets.env`, `confidentiel.md`).

## 2026-11-30 — Vente au sachet de 250 g et livraison en Suisse

- Décision du fondateur : vente dès un sachet sous vide de 250 g (les sachets font 250 g). Nouveaux paliers :
  250 g à 450 €/kg (112,50 €), 500 g à 410 €/kg (205 €), 750 g à 380 €/kg (285 €). Inchangé dès 1 kg :
  350, 330 (3 kg), 310 (5 kg), 290 €/kg (10 kg). Pas de commande par 250 g au-delà : 1,25 kg, 2,75 kg, etc. sont possibles.
- Livraison en Suisse dès 250 g, aux mêmes prix qu'en France, avec un port de 15 € sous 1 kg et de 20 € dès 1 kg.
  Raison : demande d'un client suisse (30/11). Droits, TVA suisse et frais du transporteur à la charge du client.
- Interprétation retenue (à confirmer) : en France, le port reste inclus aussi sous 1 kg.
- Inchangés : précommande 2027 (1 à 15 kg, grille au kilo), déduction de l'échantillon dès 1 kg (350 € minimum).
- Mise en œuvre : `_shared/proPricing.ts`, `_shared/potAllocation.ts`, `create-pro-checkout`, `stripe-webhook`,
  migration `20261130090000_vente_au_sachet.sql` (colonnes kg à 2 décimales, minimum 0,25 kg).

## 2026-11-29 — Règles de ton des emails

- Décision du fondateur, pour tous les emails (prospection, relances, réponses) : ne plus dire que sa mère expédie
  les colis (pas professionnel) ; pas de mention « art. 293 B du CGI » dans les emails (elle reste obligatoire sur
  le site, les devis, les factures et les CGV) ; ne pas dire que la saison 2026 a été maigre ; aucune citation de client.
- À la place : « Les derniers retours de mes clients sont excellents. Si c'est la qualité que vous cherchez, vous ne serez pas déçu. »
- Appliqué à `CLAUDE.md`, aux skills `prospect-b2b` et `relances-dues`, à `docs/commercial/` (modèles) et à `docs/etat-courant.md`.
  `docs/commercial/vague1.md` est une archive : non modifiée.

## 2026-11-27 — Prospection uniquement depuis l'adresse pro

- Tout email de prospection, relance ou réponse à un prospect part de `valerian@morillesducanada.com` via Resend
  (`reply_to: contact@morillesducanada.com`), jamais du Gmail personnel du fondateur. Raison : demande de Valérian ;
  13 emails des 23–27/11 (Alpes, grossistes, relances) étaient partis de son Gmail perso. Gmail reste l'outil de lecture.

## 2026-11-27 — Précommande 2027 à la grille au kilo

- Décision du fondateur : la précommande saison 2027 suit les mêmes tarifs que la vente directe, c'est-à-dire la grille
  au kilo (350 €/kg dès 1 kg, 330 € dès 3 kg, 310 € dès 5 kg, 290 € dès 10 kg), au lieu de 300 €/kg fixe.
  Raison : cohérence entre la vente directe et la précommande.
- Inchangé : acompte de 50 % du montant à la commande, solde avant expédition, 1 à 15 kg par kilo entier, livraison
  garantie en octobre 2027, acompte remboursé s'il est impossible de fournir.
- Mise en œuvre : `_shared/catalog.ts` calcule le palier avec `_shared/proPricing.ts` (grille unique) ;
  `create-preorder-checkout` crée une ligne d'acompte à prix calculé sur le produit Stripe `prod_VLJz63xzroGcDj`
  (l'ancien prix fixe `price_1UKdLnEQBCcpAKNIOZmNqQ3A` à 150 € n'est plus utilisé).

## 2026-11-26 — Échantillon payant, déduit dès 1 kg

- Décision du fondateur : le pot de 30 g n'est plus offert. Il est vendu 20 € plus les frais de port. Pour une commande
  d'au moins 1 kg, le prix de l'échantillon est déduit (geste commercial).
- Mise en œuvre : bouton « Commander l'échantillon » sur /professionnels (edge function `create-sample-checkout`, société
  et SIRET obligatoires, livraison en France). Après paiement, `stripe-webhook` enregistre la commande
  (`order_type = 'pro_sample'`), crée un code Stripe à usage unique de 20 € (commande d'au moins 350 €, valable 365 jours)
  et l'envoie par email. `create-pro-checkout` accepte les codes. Sur devis : déduire les 20 € de la facture.
- La remise en main propre reste possible lors d'un passage (20 €, sans port). L'envoi postal, autrefois interdit à cause
  du risque d'usurpation d'identité pour obtenir des échantillons gratuits, est ouvert puisque l'échantillon est payé.
- Montant du port : 6,90 €, le tarif déjà facturé dans Stripe pour le pot de 30 g (vérifié le 2026-11-27 sur une session payée).
- Lien de paiement Stripe créé le 2026-11-27 pour l'envoi direct : https://buy.stripe.com/14A4gzc3X7Oba0f3hmbQY06 (aucun ancien lien d'échantillon n'existait).
- 2026-11-27 : deux moyens de paiement proposés partout, Stripe (simple et rapide) et virement sur facture (sans commission).

## 2026-11-26 — Fin de l'échantillon offert

- Le pot de 30 g n'est plus offert : il est vendu 20 € + frais de port. Si le client commande ensuite 1 kg ou plus,
  les 20 € sont déduits de la commande (geste commercial). Raison : plus de passages en main propre, et l'envoi
  postal gratuit coûte sans garantir de vente. Détail : `docs/business/offre.md`. Site à mettre à jour après validation.

## 2026-11-26 — Dégustation : plus de Chamonix, Maurienne en décembre

- Le fondateur a quitté Chamonix ; il est en Maurienne en décembre, puis circule entre les stations des Alpes sans
  dates fixes, et expédie depuis la Provence. Le site n'annonce plus « Chamonix à partir du 8 novembre ».
- Nouveau calendrier (`TASTING_TOUR`) : « Maurienne : en décembre 2026 » ; « Stations des Alpes : cet hiver, sans dates
  fixes : je vous préviens quand je passe près de chez vous ». Repris par la page pros, /zones-de-passage, les emails d'accusé de réception et llms.txt.
- Les 10 kg du partenaire sont confirmés : le stock affiché reste 23 kg.

## 2026-11-26 — Stock réel affiché sur le site

- Décision du fondateur : le site affiche le stock restant pour créer de l'urgence (« Plus que 23 kg disponibles
  cette saison »), en kilos (vente aux professionnels uniquement). Le chiffre doit toujours être le stock réel :
  une rareté inventée serait une pratique commerciale trompeuse.
- Stock déclaré le 2026-11-26 : 23 kg (9 kg + 4 kg en France, plus 10 kg cédables par un partenaire). Détail par
  propriétaire : `docs/interne/` (non versionné).
- Mise en œuvre : table `stock_morilles` (lecture publique, correction dans /admin), décomptée par un trigger SQL à
  chaque commande pro payée en ligne ; `create-pro-checkout` refuse une quantité supérieure au stock. Sous 25 kg :
  « Plus que N kg disponibles cette saison » ; à 0 : « Épuisé », commande en ligne fermée, lien vers la précommande 2027.
- La quantité maximale (commande en ligne et devis) suit le stock de référence `PRO_STOCK_KG` (23 kg) ; les ventes hors
  site (virement, main propre, liens de paiement) se corrigent à la main dans /admin.

## 2026-11-26 — Prospection des Alpes à distance, fichier d'état, tâches revues

- Stock communicable : 23 kg (détail par propriétaire dans `docs/interne/confidentiel.md`). Jumbos jamais vendus à part.
- Valérian est dans les Alpes (Maurienne en décembre) : prospection de toutes les Alpes françaises, un secteur par semaine,
  par écrit d'abord, appel seulement après une réponse, aucune visite ni échantillon par la poste.
- Ton : chaleureux et personnel, vouvoiement sauf si le client tutoie en premier.
- Nouveau fichier `docs/etat-courant.md` : état du moment, lu en premier par les tâches planifiées, mis à jour par toute
  session qui apprend un fait (règle demandée par Valérian : « fais-en un automatisme »).
- Tâches planifiées : démarrent en mode automatique (`permissions.defaultMode: auto` dans `~/.claude/settings.json`) ;
  « Nouveaux prospects » réécrite pour les Alpes.

## 2026-11-21 — SEO : rester réservé aux professionnels, pas de Merchant Center

- Décision du fondateur : le site reste réservé aux professionnels, même si la majorité des requêtes Google
  qui l'affichent viennent de particuliers (« morille de feu », « morille prix », « acheter morilles »).
- Conséquence : pas de compte Google Merchant Center ni d'onglet Shopping (public de particuliers). Le SEO vise
  les requêtes pros et le clic sur les pages à fortes impressions (prix au kilo, réhydratation, guide).
- Search Console au 2026-11-21 : fiches marchand sans erreur (1 avertissement `transitTime`, non renseigné faute
  de délai de transport validé) ; « produits absents de Shopping » = suggestion d'ouvrir Merchant Center, pas une erreur.

## 2026-10-14 — Objectif : vendre le stock avant le 8 novembre

- Valérian entre en formation de moniteur de ski le 8 novembre : après cette date, plus de temps pour la vente.
  La prospection passe en mode volume et à distance.
- Vente en gros : on demande leurs prix à 9 distributeurs et grossistes (`docs/interne/prospection/gros-2026-10.md`),
  pour un lot de 10 à 45 kg. Un grossiste écarté le 08/10 redevient une cible. Aucun prix donné en premier.
- Pas d'échantillon par la poste (environ 8 € d'envoi plus le pot et le produit, pour une vente non garantie).
- Pas d'épiceries fines : pas d'étiquette de vente au détail, seulement des sachets sous vide et des pots vides.
- Le frère de Valérian n'est pas disponible pour les visites.
- Jusqu'au 7 novembre : prospection autour d'Avignon (visites possibles). Si tout n'est pas vendu le 8 novembre :
  démarchage de toute la France par email, avec lien d'achat (préparatifs des fêtes de fin d'année), sans visite ni échantillon.

## 2026-10-12 — Mise en ligne : date du ProfilePage, relances WhatsApp

- Search Console (11/10) : « valeur de date et heure incorrecte pour dateModified » sur `/valerian-vilane` (non critique).
  Corrigé (`toIsoDateTime` dans `src/lib/seo/schema.ts`, commit 0e53720), mis en ligne le 12/10 avec l'accord du fondateur ;
  validation demandée dans la Search Console. Le premier aperçu Vercel a échoué sur « Git information retrieval failed »
  (aucun build) : un redéploiement a suffi.
- La fusion dans `main` est poussée par le fondateur lui-même (la session n'a pas le droit de déclencher la production).
- 6 relances WhatsApp (J+5 après l'email du 07/10) envoyées aux traiteurs et chefs à domicile avec mobile publié.
- La Chassagnette : refus, clôture envoyée par la tâche du matin.

## 2026-10-10 — Boîte contact@, réponses de clôture, modèles

- Une seule copie à contact@ par série d'envois (copie cachée du premier email), plus les réponses des prospects.
- Emails automatiques (DMARC, no-reply) : relevés par la tâche du matin dans `docs/interne/sante/dmarc.md`, puis
  mis à la corbeille Gmail. Depuis le 10/10, le DMARC envoie ses rapports à dmarc@morillesducanada.com (redirection
  IONOS vers Gmail seulement, sans boîte) : ils n'arrivent plus dans contact@.
- Refus explicite par email : la tâche du matin envoie une réponse de clôture polie (exception à « les tâches
  n'envoient rien ») et ferme la fiche avec le motif. Jamais de réponse à un « stop ».
- Modèles : Opus 5.5, Sonnet 5.5, Haiku 5.5 (alias `opus`, `sonnet`, `haiku`) ; travail mécanique des tâches confié à `haiku`.

## 2026-10-08 — WhatsApp en premier, tri des relances, rendez-vous

- WhatsApp devient le premier canal quand un mobile est publié pour l'établissement ; l'email vient ensuite (ou seul
  s'il n'y a pas de mobile). Premier constat (07/10) : 2 réponses sur 3 WhatsApp, 3 sur 36 emails ; mais les 2
  intéressés viennent de l'email. Bilan comparé (rendez-vous pour 10 contacts) vers le 22/10.
- Relances J+12 : les épiceries, fromagers, caves et charcuteries (12 fiches) passent en « perdu », hors cible.
  Seuls les restaurants, traiteurs et chefs sont relancés.
- Disponibilités de Valérian pour les rendez-vous : pas le mardi ni le vendredi (8 h – 16 h, paysagisme).
- Réponse aux tarifs : grille + coût par couvert (5 à 8 g par personne, chiffres du site) + lien vers la page prix.

## 2026-10-07 — Signature des emails

- Décision du fondateur : les emails se terminent par « Valérian Vilane / Fondateur, Morilles du Canada /
  07 82 16 27 08 / www.morillesducanada.com ». Appliquée aux 23 emails de la vague 4 encore programmés le 07/10
  (annulés et reprogrammés aux mêmes heures) ; les 13 déjà partis gardent l'ancienne signature.

## 2026-10-07 — Suppression du projet Vercel en double

- Emails « Production deployment failed for morillesducanada-main » : un ancien projet Vercel, relié au même dépôt,
  sans variable Supabase ni domaine public, échouait sur la protection du prérendu (aucune recette récupérée).
- Décision du fondateur : projet `morillesducanada-main` supprimé. Seul `morillesducanada-v2` construit le site.
  La protection du prérendu reste en place.

## 2026-10-07 — Fonctionnement en skills planifiés (tous les projets)

- Décision du fondateur : le travail récurrent est écrit en skills markdown et lancé par des tâches planifiées de l'app
  Claude. Les agents préparent, le fondateur valide les envois, la production et les prix. Calendrier dans `CLAUDE.md`.
- Nouveaux skills : `courrier-du-matin`, `relances-dues`, `sante-technique`. Clé Resend pour les tâches : `docs/interne/secrets.env`.

## 2026-10-07 — Deuxième alerte Supabase « Disk IO Budget »

- Cause : la tâche `process-email-queue` appelait la fonction d'envoi toutes les 5 minutes, même sans email en file
  (2 497 appels en 8,5 jours, chacun écrivant dans `cron.job_run_details` et `net._http_response`). Les tables sont minuscules
  (moins de 3 Mo) : le volume de données n'est pas en cause.
- Correction : la tâche n'appelle plus la fonction que si `pgmq.q_auth_emails` ou `pgmq.q_transactional_emails` contient un message
  (migration `20261007090000_email_queue_si_non_vide.sql`, appliquée en production).

## 2026-10-07 — Étiquette du pot de 30 g, date de durabilité, adresse, analyses

- Nouvelle étiquette du pot de 30 g au style du site (fichiers hors dépôt : `~/Documents/Morilles/etiquettes-2026/`),
  sans date ni lot ; mini-étiquette « lot + date de durabilité minimale » sous le pot, générée par `mini_etiquettes.py`,
  avec un registre des lots (`registre-lots.csv`).
- Date de durabilité minimale : 24 mois après la mise en pot. Ce n'est pas une durée légale (le règlement INCO impose
  d'indiquer une date, sa durée relève de l'exploitant) ; c'est le choix du fondateur.
- Adresse officielle de l'exploitant : 448 chemin de Patin, 84810 Aubignan (étiquettes, site, factures).
- Pas d'analyse en laboratoire (humidité, calibre, contaminants) avant le lancement des précommandes : aucun chiffre
  de ce type ne peut donc apparaître sur le site.

## 2026-10-07 — Audit SEO et GEO : corrections techniques et trois pages (validé par le fondateur)

- Maillage : bloc « Pour aller plus loin » dans le corps de l'accueil et de `/professionnels` (`src/components/FurtherReading.tsx`,
  liste dans `FURTHER_READING_PATHS`) ; liens sortants sur `/fiche-technique` et `/plaquette-pro` (masqués à l'impression).
- Soft 404 : la réécriture `/recettes/:slug` → `spa.html` est supprimée de `vercel.json`. Une recette absente du prérendu répond
  404 (`404.html`, `noindex`). Contrepartie : une recette ajoutée en base n'est joignable par son adresse directe qu'après un
  nouveau build ; le build de production échoue si aucune recette n'est récupérée (`scripts/prerender.mjs`).
- Titres ≤ 60 caractères et descriptions ≤ 155, vérifiés au build et par test (`fitTitle` n'ajoute « | Morilles du Canada » que si ça tient).
  Plus de « 45 kg » dans les métas. JSON-LD Recipe émis seulement avec une image. « Recettes de chefs » devient « recettes aux morilles de feu ».
- Trois pages prérendues, au sitemap et dans `llms.txt` : `/valerian-vilane` (Person, `Person.url` pointe dessus),
  `/morilles-sechees-traiteurs` (6e page de contenu, dans `articles.ts`), `/zones-de-passage` (lit `TASTING_TOUR`).

## 2026-10-07 — Démarchage : obtenir un rendez-vous, ne jamais visiter à l'improviste

- Règle du fondateur : « démarcher pour visiter oui, visiter pour démarcher non ». Une visite spontanée tombe
  toujours au mauvais moment. Le démarchage (téléphone, SMS, email, Instagram) a pour seul but d'obtenir un
  rendez-vous ; le pot de 30 g est remis lors de ce rendez-vous.
- Cibles prioritaires : restaurants de qualité, traiteurs et chefs à domicile. Fromagers et épiceries ne sont plus
  prospectés (3 refus sur 3 réponses le 06/10, tous venus de ce segment).
- Étiquettes : une étiquette permanente sans date ni lot, plus une mini-étiquette « lot + date de durabilité minimale »
  collée sous chaque pot. Les étiquettes Vistaprint de 2024 ne sont plus utilisables : date dépassée, mais aussi
  cuisson « au moins 5 minutes », nom et adresse de l'exploitant absents, superlatifs (« parmi les meilleures du marché »).
- Carnet de démarchage : statuts « RDV demandé » (relance à 4 jours) puis « RDV pris » et « Visité, pot remis ».

## 2026-10-06 — Emails de prospection : écrire comme une personne, pas comme un robot

- Retour du fondateur sur les relances J+5 : formule « répondez STOP », liens UTM visibles et précommande détaillée
  trahissaient l'envoi automatisé. Nouvelles règles d'écriture : `docs/commercial/emails-prospection.md`, section 0.
- La précommande 2027 n'est plus proposée à un prospect qui n'a pas encore eu le produit en main.
- Données structurées : image, délai d'expédition (sous 5 jours ouvrés, sans délai de transport promis) et politique
  de retour (pas de retour entre professionnels ; non-conformité remplacée ou remboursée) ajoutés aux Product.

## 2026-10-05 — « Échantillon en main propre » remplace « dégustation »

- Précision du fondateur : il n'y a pas de dégustation (réhydrater et cuisiner prend trop de temps). Il passe remettre
  en main propre un pot de 30 g de morilles séchées, avec une carte, au chef ou au directeur, et fait sa présentation
  commerciale. Le site, les emails et les relances disaient « dégustation » : tout est renommé « échantillon en main propre ».
- Identifiants techniques inchangés (`kind = "degustation"`, ancre `#degustation`, statut `degustation_planifiee`)
  pour ne pas casser les liens ni les données existantes.

## 2026-10-05 — Échantillon envoyé seulement après un appel

- Décision du fondateur : un pot de 30 g n'est envoyé par la poste qu'après un échange téléphonique avec le prospect
  (toujours un prospect contacté par nous, au cas par cas). Raison : éviter les demandes d'échantillon sans suite ;
  l'appel qualifie l'intérêt et c'est là que la vente se conclut. La remise en main propre lors d'une dégustation reste inchangée.

## 2026-10-05 — Le site parle à la première personne (« je »)

- Décision du fondateur : un seul narrateur, Valérian, à la première personne. Plus aucun « nous » (site FR et EN,
  pages, emails automatiques). Raison : il est seul, intermédiaire unique ; « nous » suggérait une équipe qui n'existe pas.
- Le nom « Valérian » reste à la troisième personne uniquement pour l'identifier (titres, légendes, libellés de contact,
  plaquette) et dans les contenus faits pour être cités hors contexte par les IA (`llms.txt`, réponses FAQ des articles,
  données structurées) : une phrase extraite doit garder son sujet.
- Nouvelle photo du fondateur (`src/assets/valerian-vilane-fondateur.webp`, 720×960, recadrée 3:4 ; version carrée
  `public/images/valerian-vilane-fondateur-morilles-du-canada.webp` déclarée comme `image` de la Person en JSON-LD).
- Titres en dégradé doré : marge interne pour ne plus couper le jambage des italiques (« f » de « professionnels »).

## 2026-10-05 — Emails : authentification vérifiée, réponses sécurisées

- Rapports DMARC (Google, Microsoft, 28/09 au 02/10) : 100 % des emails passent DMARC grâce à DKIM aligné.
  SPF non aligné sur le domaine principal : les enregistrements `send.morillesducanada.com` (MX et TXT Resend) sont
  absents du DNS. À rajouter chez IONOS avant de passer DMARC en `p=quarantine`.
- Les expéditeurs de prospection ne recevaient rien : redirection IONOS `valerian@morillesducanada.com` → contact@ créée le 05/10 ;
  les emails gardent `Reply-To: contact@`. Le sous-domaine `pro.` n'a pas de boîte : toujours mettre le Reply-To.
- contact@ est transféré vers le Gmail du fondateur (copie conservée chez IONOS).

## 2026-10-01 — SEO approfondi et GEO (être cité par les IA)

- Objectif du fondateur : être cité par ChatGPT, Claude, Perplexity et Gemini quand un professionnel cherche où acheter
  des morilles séchées. Plan hors site : `docs/marketing/seo-geo.md`.
- Site : robots.txt explicite pour les robots des moteurs et des IA (Disallow conservés) ; `llms.txt` et `llms-full.txt`
  générés au build ; 5 pages de contenu (acheter pour la restauration, prix au kilo, morille de feu ou de culture,
  réhydratation, épiceries fines) signées Valérian Vilane ; Organization (founder, knowsAbout, areaServed), Offer avec
  UnitPriceSpecification au kilo, FAQPage enrichie, dateModified ; IndexNow (`scripts/indexnow.mjs`, clé dans `public/`).
- Chiffres de marché : cités uniquement avec leur source (dossier de marché de septembre 2026), sans nommer de concurrent.
- `sameAs` volontairement vide : à remplir quand les profils publics réels existent (`SAME_AS_URLS`).

## 2026-10-01 — Échantillon remis en main propre uniquement

- Décision du fondateur : le pot de 30 g offert est **remis en main propre**, lors d'une dégustation, quand Valérian
  est dans la zone du prospect. Raison : on peut trop facilement usurper l'identité de plusieurs établissements
  pour obtenir plusieurs échantillons par la poste.
- Précision du même jour : un **envoi postal reste possible au cas par cas**, après échange avec Valérian, uniquement
  pour un établissement que nous avons démarché et qui répond. Le formulaire du site ne déclenche jamais d'envoi ;
  jamais « envoi gratuit sur simple demande ». Hors zones, le site dit : « contactez-nous, nous étudions chaque demande ».
- Calendrier : Avignon et Provence jusqu'au 7 novembre 2026 ; Chamonix et Mont-Blanc à partir du 8 novembre ;
  Maurienne (Val Cenis, Valloire) en décembre. Constante `TASTING_TOUR` (`supabase/functions/_shared/tasting.ts`).
- `/professionnels` : onglet « Dégustation en main propre » (ville, code postal, disponibilités ; plus d'adresse
  de livraison) et calendrier affiché. Ancre `#echantillon` conservée comme alias de `#degustation`.
- `submit-pro-lead` : type `degustation` (l'ancien type `echantillon`, envoyé par une page en cache, est accepté
  et traité comme une dégustation) ; emails d'alerte et d'accusé de réception réécrits (main propre, calendrier).
  La limite « un échantillon par SIRET / email » disparaît (plus d'envoi postal à limiter).
- Base : migration `20261001090000_pro_leads_degustation.sql` (colonne `availability`, type `degustation`, statuts
  `degustation_planifiee` et `echantillon_remis`). Les anciennes lignes (`echantillon`, `echantillon_envoye`) restent valides.
- Mis à jour : FAQ, plaquette pro, fiche technique, livraison, CGV (art. 11), mentions légales, docs/business/offre.md,
  textes de prospection (`docs/commercial/`). CGV : **à relire par le fondateur**.

## 2026-09-29 — Option pots en verre vides et commande en ligne

- Décision du fondateur : proposer, surtout aux épiceries, des **pots en verre vides, sans étiquette**
  (12, 30 et 45 g) avec la commande au kilo, à **1,50 € net le pot**, toutes tailles. Les morilles
  partent en sachets de 250 g, les pots à part ; l'épicerie remplit et étiquette.
- Stock de pots provisoire : 250 × 12 g, 250 × 30 g, 200 × 45 g ; tout dépassement refusé (site et serveur).
- Configurateur sur `/professionnels#commander` : 1 à 45 kg (pas de 0,5 kg), pots par format, un format
  complété automatiquement, reste en vrac ; paiement par une session Stripe calculée côté serveur
  (`create-pro-checkout`). Les quatre liens de paiement ne sont plus affichés sur le site.
- CGV (art. 3, 4, 5) mises à jour en conséquence, version du 29 septembre 2026 : **à relire par le fondateur**.
- Remplace « Épiceries fines : vrac sous vide uniquement » et « pots uniquement pour les échantillons » (2026-09-28).

## 2026-09-28 — Site 100 % professionnel

- Décision du fondateur : **le site ne vend plus qu'aux professionnels**. Raison : la vente aux
  consommateurs impose un médiateur de la consommation payant (art. L612-1 C. conso.), refusé.
- Conséquences : plus de panier, de pots ni de sous vide au détail ; `/produits` redirigé vers
  `/professionnels` ; `create-checkout` répond 410 ; compte client retiré du menu (`/auth` et
  `/admin` gardés pour le fondateur, en noindex) ; CGV professionnelles (sans rétractation ni
  médiateur, tribunaux d'Avignon) ; SIRET obligatoire au devis, à l'échantillon et à la précommande.
- Offre : 1 à 45 kg (pas de 0,5 kg), grille 350 / 330 / 310 / 290 €/kg, port inclus, France
  uniquement, expédition sous 5 jours ouvrés, sachets sous vide de 250 g.
- Commander : devis (réponse **sous 48 h ouvrées**, validé), liens de paiement Stripe, ou virement
  sur facture (Stripe ou coordonnées sur la facture ; aucun IBAN dans le code).
- Précommande 2027 : **pros uniquement**, SIRET obligatoire, port inclus en France.
- Épiceries fines : vrac sous vide uniquement, à reconditionner sous leur marque.
- Pots de 12, 30 et 45 g : en verre, refermables ; uniquement pour les échantillons (30 g).
- Goût « fumé » retiré partout ; photos : uniquement celles du dépôt.
- Avis Annabel, Brigitte, Nathalie : réels (vérifiés par le fondateur) ; gardés, discrets.

## 2026-09-28 — Audit PM (go / no-go prospection) : décisions du directeur

- Tout ce qui n'est pas validé est retiré : allergènes, valeurs nutritionnelles, DDM chiffrée,
  « date de péremption », « PA/PE », « origine traçable », « qualité constante », « stock
  constant », rendements chiffrés.
- « Sachet » → « pot en verre » pour 12, 30 et 45 g. Journal du cueilleur masqué (noindex, hors
  sitemap, liens retirés). Accueil allégé (« Pourquoi… différentes » et « Du sol brûlé à votre
  assiette » retirés). Mentions légales : EI, Aubignan, téléphone, Vercel, sous-traitants, CNIL.
- Plaquette lisible sur mobile, lisibilité AA (texte courant en 400, 15–16 px), galerie à 20 photos,
  image JPEG de 727 Ko remplacée par du WebP, vrai code 404.

## 2026-09-28 — Grille de prix unique : sous vide 1 kg à 350 €

(Remplacée le même jour par la décision « Site 100 % professionnel » : le détail est fermé.)


- Décision du fondateur : « Je ne peux pas proposer la même quantité à deux prix différents. »
  Le sous vide 1 kg passe de 420 € à **350 € pour tout le monde**, soit le prix du palier pro 1 kg.
- Grille publique unique : 100 g 59 €, 200 g 110 €, 500 g 240 €, 1 kg 350 € ; au-delà, sur devis
  ou lien de paiement : 3 kg et + 330 €/kg, 5 kg et + 310 €/kg, 10 kg et + 290 €/kg.
- Stripe : nouveau prix `price_1UKjo2EQBCcpAKNIMbIj8954` (350 €) ; l'ancien
  `price_1TMjZ3EQBCcpAKNIY6emeuWP` (420 €) sera archivé après le déploiement.

## 2026-09-28 — Emails transactionnels à l'identité de la marque

- Une mise en page unique pour tous les emails (`supabase/functions/_shared/emailLayout.ts`) :
  fond sombre chaud, or, texte crème, titres serif, logo, pied de page avec la mention fiscale
  sur les emails commerciaux. Aucun emoji dans les objets.

## 2026-09-28 — Incident Supabase : budget Disk IO épuisé

- Base injoignable environ 2 h. Cause : `cron.job_run_details` à 134 Mo (cron chaque minute, jamais purgé).
- Résolution : pause puis restauration du projet, purge du journal, cron des emails passé à 5 min,
  purge quotidienne programmée. Migration `20260928120000_cron_io_optimisation.sql`.
- Décision du fondateur : **rester sur le plan gratuit** et optimiser.

## 2026-09-28 — Relance du projet avec une équipe d'agents

**Stratégie**
- Objectif : écouler le stock actuel (≈ 45 kg) et lancer la précommande saison 2027.
- Positionnement premium sauvage ; le récit de cueillette est l'argument principal.
- Grossistes de volume exclus (prix d'achat incompatibles). Cibles : épiceries fines premium,
  traiteurs haut de gamme, tables gastronomiques. Pas de brasseries.

**Prix et conditions** (détail dans `docs/business/offre.md`)
- Grille pro : 1 kg 350 €/kg, 3 kg et plus 330, 5 kg et plus 310, 10 kg et plus 290.
- L'offre pro commence à 1 kg ; le 500 g reste un format grand public (lien pro 500 g désactivé).
- Pros : port inclus, France uniquement. Particuliers : Europe conservée.
- Port particuliers : France 6,90 € (offert dès 50 €), UE 9,90 € (offert dès 100 €).
- Précommande 2027 : 300 €/kg, acompte 50 %, 1 à 15 kg, livraison garantie en octobre 2027,
  remboursement intégral si impossible de fournir.
- Échantillon pro : pot de 30 g. Expédition sous 5 jours ouvrés.

**Récit et confidentialité**
- Faits : trois saisons de cueillette du fondateur (2022, 2023, 2024), Colombie-Britannique et Yukon ;
  réseau de cueilleurs sur place.
- Les partenaires au Canada ne sont jamais nommés ni montrés.
- Aucun document de douane publié.

**Opérations**
- Auto-entrepreneur, franchise de TVA, pas de comptable.
- Emails via Resend ; prospection depuis le sous-domaine `pro.morillesducanada.com`
  (DKIM, SPF, DMARC en place).

**Technique**
- Correctifs de sécurité (prix côté serveur, fonctions email authentifiées, email des avis masqué).
- Tunnel pro, précommande 2027, prérendu SEO, frais de port par zone.
- Projet documenté pour être repris par d'autres agents (`CLAUDE.md`, `docs/`, skills).
