// Journal : un article de fond par semaine (histoire, cuisine, science), rédigé par la tâche
// hebdomadaire `/article-hebdo` et publié seulement après validation du fondateur.
// Règles éditoriales : .claude/skills/article-hebdo/SKILL.md. Chaque fait vient d'une source citée.
import type { ArticleBlock } from "@/lib/seo/articles";

export type JournalTheme = "histoire" | "cuisine" | "science";

export const JOURNAL_THEME_LABELS: Record<JournalTheme, string> = {
  histoire: "Histoire",
  cuisine: "Cuisine",
  science: "Science",
};

export interface JournalSource {
  // Référence lisible : auteurs, titre, revue ou éditeur, année.
  label: string;
  // Page consultée par l'agent (https uniquement).
  url: string;
}

// Photo terrain de Valérian (src/assets), jamais de photo montrant un partenaire au Canada.
export interface JournalImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface JournalSection {
  id: string;
  // Intertitre (H2), formulé comme la question qu'un lecteur se pose.
  h2: string;
  // Réponse directe, une à trois phrases : c'est ce que les moteurs de réponse extraient.
  answer: string;
  blocks?: ArticleBlock[];
  // Photo affichée à la fin de la section.
  image?: JournalImage;
}

export interface JournalArticle {
  slug: string;
  theme: JournalTheme;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  // Photo de tête, reprise pour le partage (Open Graph) et le JSON-LD.
  cover: JournalImage;
  datePublished: string;
  dateModified: string;
  keywords: string[];
  sections: JournalSection[];
  sources: JournalSource[];
  // Chemins internes proposés en fin d'article.
  related: string[];
}

export const journalPath = (slug: string) => `/journal/${slug}`;
