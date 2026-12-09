---
name: article-hebdo
description: Tâche hebdomadaire (jeudi matin) — rechercher, rédiger et proposer au fondateur un article de fond sur la morille (histoire, cuisine ou science) pour le journal du site, sourcé et vérifié, publié seulement après son feu vert.
---

# /article-hebdo

But : un article de fond par semaine dans le journal (`/journal`), pour le référencement (Google) et les moteurs
de réponse (ChatGPT, Perplexity, Claude). Un article utile, original et vrai vaut mieux qu'un article long.
Décision du fondateur : 2026-12-08 (`docs/decisions.md`).

## Règles non négociables

- **Rien n'est publié sans le feu vert de Valérian.** Publier = fusionner la PR dans `main` (Vercel met en ligne).
  Il lit l'article, donne son avis, demande des changements, puis écrit « publie » (ou équivalent explicite).
- **Chaque fait vient d'une source consultée cette semaine** (page ouverte avec WebFetch, pas un souvenir).
  Aucun chiffre, date, citation ou nom sans source listée en bas de l'article. Ce qui est incertain est dit incertain.
- Sources préférées : articles scientifiques et leurs résumés, organismes publics (ANSES, USDA Forest Service,
  gouvernements canadiens, universités), archives et bibliothèques (Gallica, BHL), livres de référence.
  Éviter les blogs, les sites de vente et les contenus générés. Au moins 4 sources, dont 2 primaires.
- Récit de marque : `docs/business/recit.md` (faits autorisés sur Valérian, interdits). Les mots bloqués par
  `src/test/recitRules.ts` le sont aussi dans le journal (ex. « fumé », « Chine », « grossiste », « douane »).
- Pas de prix, de promesse commerciale, de stock ni de délai dans un article (ils vivent sur `/professionnels`).
- Narrateur « je » (Valérian), vouvoiement, sobre, sans superlatifs creux ni emojis. Expériences personnelles :
  seulement les faits de `recit.md` ou ce que Valérian a dit lui-même ; sinon, lui poser la question.
- Photos : une photo de tête (`cover`) et 2 à 4 photos de section, prises dans les photos terrain de Valérian
  (`src/assets/morels/`, `src/assets/landscape-*.webp`, et toute nouvelle photo qu'il fournit). Jamais de photo
  trouvée sur le web, jamais de partenaire visible. Légende factuelle : ne pas inventer de lieu ni de date.
- Originalité : pas de reprise d'un article existant. Apporter un angle (synthèse de plusieurs sources, chiffres
  remis en perspective, lien avec la morille de feu du Canada) et ne pas répéter un sujet de `docs/marketing/journal.md`.

## Étapes

1. **Préparer** : lire `docs/marketing/journal.md` (thèmes publiés, idées, leçons) et `docs/business/recit.md`.
   Thème = le suivant dans la rotation **histoire → cuisine → science**. Choisir un sujet de la réserve ou un meilleur,
   avec une intention de recherche réelle (question qu'un chef, un épicier ou un curieux tape).
2. **Rechercher et rédiger** : confier à l'agent `redacteur-journal` (modèle sonnet) avec un brief court :
   thème, sujet, slug, budget (10 recherches web et 15 pages lues au plus). Il rend le fichier de l'article et un tableau
   « affirmation → source ».
3. **Vérifier** (session principale, pas l'agent) : relire chaque affirmation contre le tableau ; rouvrir les sources
   des chiffres et des citations ; supprimer ce qui n'est pas prouvé. Contrôler l'orthographe et le ton.
4. **Contrôles** : `npx tsc --noEmit -p tsconfig.app.json`, `npx vitest run`, `npm run build`.
5. **PR** : branche à jour depuis `main`, commit `content(journal): <titre>`, PR avec le tableau des sources dans la
   description. Lien de prévisualisation Vercel quand il existe.
6. **Présenter à Valérian** : titre, angle, résumé en 5 lignes, lien de prévisualisation, version lisible (.md) jointe,
   et une ou deux questions précises là où son expérience de cueilleur rendrait l'article plus original.
7. **Réviser** selon ses remarques (une PR, des commits successifs). Sur son « publie » : mettre `datePublished` et
   `dateModified` au jour de publication, fusionner la PR, vérifier la page en ligne, puis noter l'article dans
   `docs/marketing/journal.md`. IndexNow (`node scripts/indexnow.mjs`) se lance depuis le Mac.
8. **Sans réponse** : ne rien publier. Rappeler une fois au bout de 3 jours ; l'article suivant peut être préparé,
   la PR précédente reste en attente.

## Apprendre (dernière étape, règle du 2026-10-10)

Après chaque publication, ajouter une ligne datée dans « Leçons » de `docs/marketing/journal.md` : ce que Valérian
a corrigé (ton, faits, angle) et ce qu'il faut faire autrement. Chaque mois, comparer dans Search Console les
impressions des articles du journal et ajuster la réserve de sujets vers ce qui est cherché.
