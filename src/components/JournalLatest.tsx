import { Link } from "react-router-dom";
import { JOURNAL, JOURNAL_THEME_LABELS, journalPath } from "@/lib/seo/journal";

const dateFr = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

interface JournalLatestProps {
  // Identifiant du titre (aria-labelledby), unique dans la page.
  id: string;
  title?: string;
  // Nombre d'articles affichés, du plus récent au plus ancien.
  limit?: number;
  // Article à ne pas proposer (celui qu'on est en train de lire).
  excludeSlug?: string;
  className?: string;
}

// Derniers articles du journal : relie le journal depuis l'accueil, les guides et les autres articles
// (audit du 2026-12-19 : le journal n'était lié que depuis le pied de page). Articles en français uniquement.
const JournalLatest = ({ id, title = "Derniers articles du journal", limit = 3, excludeSlug, className = "" }: JournalLatestProps) => {
  const articles = JOURNAL.filter((a) => a.slug !== excludeSlug).slice(0, limit);
  if (articles.length === 0) return null;

  return (
    <section lang="fr" aria-labelledby={id} className={className}>
      <h2 id={id} className="font-serif text-2xl md:text-3xl font-light text-foreground mb-6">
        {title}
      </h2>
      <ul className="space-y-6">
        {articles.map((article) => (
          <li key={article.slug}>
            <p className="text-sm tracking-[0.2em] uppercase text-primary mb-1">
              {JOURNAL_THEME_LABELS[article.theme]} · <time dateTime={article.datePublished}>{dateFr(article.datePublished)}</time>
            </p>
            <Link
              to={journalPath(article.slug)}
              className="font-serif text-xl md:text-2xl font-light text-foreground hover:text-primary transition-colors"
            >
              {article.h1}
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/journal" className="inline-block mt-6 text-primary hover:text-gold-light underline underline-offset-4">
        Tous les articles du journal
      </Link>
    </section>
  );
};

export default JournalLatest;
