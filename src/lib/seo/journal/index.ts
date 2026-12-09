// Liste des articles du journal, du plus récent au plus ancien.
// Pour ajouter un article : créer `AAAA-MM-JJ-<slug>.ts` dans ce dossier et l'importer ici, en tête.
import type { JournalArticle } from "./types";
import pourquoiMorillesApresIncendie from "./2026-12-09-pourquoi-morilles-poussent-apres-incendie";

export * from "./types";

export const JOURNAL: JournalArticle[] = [pourquoiMorillesApresIncendie].sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished),
);

export function getJournalArticle(slug: string): JournalArticle | undefined {
  return JOURNAL.find((a) => a.slug === slug);
}
