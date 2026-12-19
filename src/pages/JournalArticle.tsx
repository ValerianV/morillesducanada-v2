import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JournalLatest from "@/components/JournalLatest";
import { Block, renderInline } from "@/components/ArticleBlocks";
import { CONTENT_LINK_LABELS } from "@/lib/seo/articles";
import { JOURNAL_THEME_LABELS, journalPath, type JournalArticle as JournalArticleDef, type JournalImage } from "@/lib/seo/journal";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { FOUNDER_NAME, absoluteUrl, fitTitle } from "@/lib/seo/site";

const dateFr = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const Photo = ({ image, eager = false }: { image: JournalImage; eager?: boolean }) => (
  <figure className="my-8">
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="w-full h-auto max-h-[80vh] object-contain rounded-sm bg-card/40"
    />
    <figcaption className="mt-2 text-sm text-foreground/70">{image.caption}</figcaption>
  </figure>
);

const JournalArticle = ({ article }: { article: JournalArticleDef }) => {
  const path = journalPath(article.slug);
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={fitTitle(article.metaTitle)}
        description={article.metaDescription}
        path={path}
        type="article"
        image={{ url: article.cover.src, width: article.cover.width, height: article.cover.height, alt: article.cover.alt }}
        jsonLd={[
          {
            ...articleSchema({
              path,
              headline: article.h1,
              description: article.metaDescription,
              datePublished: article.datePublished,
              dateModified: article.dateModified,
              keywords: article.keywords,
            }),
            image: absoluteUrl(article.cover.src),
            articleSection: JOURNAL_THEME_LABELS[article.theme],
            citation: article.sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })),
          },
          breadcrumbSchema([
            { name: "Journal", path: "/journal" },
            { name: article.h1, path },
          ]),
        ]}
      />
      <Navbar />

      <main className="pt-28 pb-20">
        <article className="container mx-auto px-5 sm:px-6 max-w-3xl">
          <Link to="/journal" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-10 text-sm tracking-wider uppercase">
            <ArrowLeft className="w-4 h-4" /> Journal
          </Link>

          <header className="mb-12">
            <p className="text-sm tracking-[0.25em] uppercase text-primary mb-4">Journal · {JOURNAL_THEME_LABELS[article.theme]}</p>
            <h1 className="font-serif text-4xl md:text-5xl font-light leading-tight mb-6">{article.h1}</h1>
            <p className="text-xl text-foreground leading-relaxed">{renderInline(article.lead)}</p>
            <p className="mt-6 text-sm text-foreground/75">
              Par {FOUNDER_NAME}, fondateur de Morilles du Canada et ancien cueilleur de morilles de feu. Publié le{" "}
              <time dateTime={article.datePublished}>{dateFr(article.datePublished)}</time>
              {article.dateModified !== article.datePublished && (
                <>
                  , mis à jour le <time dateTime={article.dateModified}>{dateFr(article.dateModified)}</time>
                </>
              )}
              .
            </p>
            <Photo image={article.cover} eager />
          </header>

          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="mb-12 scroll-mt-28">
              <h2 className="font-serif text-2xl md:text-3xl font-light mb-4">{section.h2}</h2>
              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed font-medium">{renderInline(section.answer)}</p>
                {section.blocks?.map((block, i) => <Block key={i} block={block} />)}
              </div>
              {section.image && <Photo image={section.image} />}
            </section>
          ))}

          <section className="mt-16 pt-8 border-t border-gold/15" aria-labelledby="sources-title">
            <h2 id="sources-title" className="font-serif text-xl mb-4">Sources</h2>
            <ol className="list-decimal pl-6 space-y-2 text-sm text-foreground/80 leading-relaxed">
              {article.sources.map((source) => (
                <li key={source.url}>
                  {source.label}{" "}
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 break-all">
                    Consulter
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <aside className="mt-16 p-8 bg-gradient-card rounded-sm border border-primary/10 text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-light mb-3">Morilles de feu pour les professionnels</h2>
            <p className="text-foreground/85 mb-6 max-w-lg mx-auto">
              Morilles de feu sauvages du Canada, entières et équeutées, au kilo, en stock en France. Vente réservée aux
              professionnels : SIRET demandé à la commande.
            </p>
            <Link
              to="/professionnels"
              className="inline-block px-10 py-4 bg-primary text-primary-foreground font-medium tracking-widest uppercase text-sm rounded-sm hover:bg-primary/90 transition-colors"
            >
              Tarifs et devis
            </Link>
          </aside>

          {article.related.length > 0 && (
            <section className="mt-12" aria-labelledby="related-title">
              <h2 id="related-title" className="font-serif text-xl mb-4">À lire aussi</h2>
              <ul className="space-y-2 text-lg">
                {article.related.map((p) => (
                  <li key={p}>
                    <Link to={p} className="text-primary hover:text-gold-light underline underline-offset-4">
                      {CONTENT_LINK_LABELS[p] ?? p}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <JournalLatest id="autres-articles" title="Dans le journal" excludeSlug={article.slug} className="mt-16 pt-8 border-t border-gold/15" />
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default JournalArticle;
