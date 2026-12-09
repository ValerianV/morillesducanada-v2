import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { JOURNAL, JOURNAL_THEME_LABELS, journalPath } from "@/lib/seo/journal";
import { breadcrumbSchema } from "@/lib/seo/schema";

const dateFr = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const Journal = () => (
  <div className="min-h-screen bg-background">
    <Seo
      title="Journal de la morille de feu | Morilles du Canada"
      description="Histoire, cuisine et science de la morille : un article de fond chaque semaine, fondé sur des sources vérifiables."
      path="/journal"
      jsonLd={breadcrumbSchema([{ name: "Journal", path: "/journal" }])}
    />
    <Navbar />
    <main className="pt-32 pb-24">
      <div className="container mx-auto px-5 sm:px-6 max-w-3xl">
        <header className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">Journal</p>
          <h1 className="font-serif text-4xl md:text-5xl font-light">La morille, histoire, cuisine et science</h1>
          <p className="mt-6 text-lg text-foreground/85 leading-relaxed">
            Chaque semaine, un article de fond sur la morille. Chaque fait est relié à sa source, citée en bas de page.
          </p>
        </header>

        <ul className="space-y-10">
          {JOURNAL.map((article) => (
            <li key={article.slug} className="border-b border-gold/15 pb-10">
              <p className="text-sm tracking-[0.2em] uppercase text-primary mb-2">
                {JOURNAL_THEME_LABELS[article.theme]} · <time dateTime={article.datePublished}>{dateFr(article.datePublished)}</time>
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-light mb-3">
                <Link to={journalPath(article.slug)} className="hover:text-primary transition-colors">
                  {article.h1}
                </Link>
              </h2>
              <p className="text-lg text-foreground/85 leading-relaxed">{article.lead}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
    <Footer />
  </div>
);

export default Journal;
