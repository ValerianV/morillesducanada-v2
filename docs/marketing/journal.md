# Journal du site : suivi des articles hebdomadaires

Un article de fond par semaine sur la morille, publié dans `/journal` après le feu vert du fondateur.
Procédure : skill `/article-hebdo` (`.claude/skills/article-hebdo/SKILL.md`), agent `redacteur-journal`.
Code : `src/lib/seo/journal/` (un fichier par article), page `src/pages/JournalArticle.tsx`, tests `src/test/journal.test.ts`.

## Rotation des thèmes

histoire → cuisine → science → histoire… Le prochain thème suit le dernier article de la liste ci-dessous.

## Articles

| Date | Thème | Titre | Chemin | État |
|---|---|---|---|---|
| 2027-01-01 | cuisine | Morilles et vin jaune : d'où vient cet accord, et comment le réussir ? | `/journal/morilles-vin-jaune-histoire-accord` | publié (PR #19) |
| 2026-12-19 | histoire | Comment est née la cueillette commerciale des morilles de feu en Amérique du Nord ? | `/journal/histoire-cueillette-commerciale-morilles-de-feu` | publié (PR #17) |
| 2026-12-09 | science | Pourquoi les morilles poussent-elles après un incendie ? | `/journal/pourquoi-morilles-poussent-apres-incendie` | publié (PR #15) |

## Réserve de sujets (à vérifier par la recherche, rien n'est acquis)

Histoire
- D'où vient le nom « morille », et comment les botanistes l'ont classée (de Linné au genre *Morchella*).
- La morille dans la cuisine bourgeoise française : premières recettes imprimées (Gallica).
- Le feu et les champignons : pratiques anciennes et autochtones de brûlage en Amérique du Nord.
- Comment est née la cueillette commerciale des morilles de feu au Canada et en Alaska.

Cuisine
- Morilles et vin jaune : pourquoi cet accord est devenu un classique du Jura.
- L'eau de trempage : ce qu'elle contient et comment l'utiliser en sauce.
- Pourquoi les morilles doivent toujours être bien cuites (sources : ANSES, Tox Info Suisse).
- Morilles séchées ou fraîches : ce que le séchage change au goût et à la texture.

Science
- Le syndrome neurologique lié à la consommation de morilles : ce que disent les autorités sanitaires.
- Combien d'espèces de morilles ? Ce que l'ADN a changé à leur classification.
- La morille vit-elle avec les arbres ou de leur bois mort ? Le débat sur son mode de vie.
- D'où vient l'arôme de la morille : les composés identifiés par les chimistes.

Attention : `src/test/recitRules.ts` interdit certains mots sur tout le site (par exemple « Chine »). Un sujet qui
oblige à les employer doit d'abord être validé par le fondateur.

## Leçons

- 2026-12-08 : premier article (science). Les études de terrain donnent des chiffres solides ; les mécanismes restent
  des hypothèses : le dire clairement plutôt que trancher.
- 2026-12-08, relecture de Valérian sur le premier article :
  - Ton : trop formel et lourd. Raconter une histoire, phrases courtes, partir du terrain ; moins de chiffres en rafale.
  - Faits : une seule étude (Yosemite) ne vaut pas règle générale. Valérian a vu beaucoup de morilles sur des tapis
    d'aiguilles tombées des arbres brûlés après l'incendie (pas des zones épargnées), et des groupes sur sol complètement brûlé. Toujours confronter une étude au terrain.
  - Vérifier les chiffres de synthèse avec la source la plus récente (espèces : Richard et al. 2015, pas seulement Kuo 2012).
  - Vécu de Valérian réutilisable : jamais retourné sur un feu la 2e année ; les cueilleurs qui l'ont fait trouvaient
    moins de 10 % des morilles de la 1re année, jamais rentable pour un professionnel.

