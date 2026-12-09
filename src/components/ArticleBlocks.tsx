// Rendu partagé des pages de contenu et du journal : paragraphes, listes, tableaux,
// liens [libellé](/chemin ou https://…) et gras **texte**.
import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { ArticleBlock } from "@/lib/seo/articles";

const INLINE = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;

// Texte avec liens [libellé](/chemin) et gras **texte**.
export function renderInline(text: string): ReactNode {
  return text.split(INLINE).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    // Lien externe (source citée) : nouvel onglet, sans transmettre le référent.
    if (link && /^https?:\/\//.test(link[2])) {
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-gold-light underline underline-offset-4">
          {link[1]}
        </a>
      );
    }
    if (link) {
      return (
        <Link key={i} to={link[2]} className="text-primary hover:text-gold-light underline underline-offset-4">
          {link[1]}
        </Link>
      );
    }
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) return <strong key={i} className="text-foreground">{bold[1]}</strong>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-lg text-foreground/85 leading-relaxed">{renderInline(block.text)}</p>;
    case "ul":
      return (
        <ul className="list-disc pl-6 space-y-2 text-lg text-foreground/85 leading-relaxed">
          {block.items.map((item) => (
            <li key={item}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal pl-6 space-y-2 text-lg text-foreground/85 leading-relaxed">
          {block.items.map((item) => (
            <li key={item}>{renderInline(item)}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-base border-collapse">
            <caption className="text-left text-sm text-foreground/75 mb-2">{block.caption}</caption>
            <thead>
              <tr className="border-b border-gold/30">
                {block.head.map((h) => (
                  <th key={h} scope="col" className="text-left font-medium text-foreground py-2 pr-4">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-b border-gold/10 align-top">
                  {row.map((cell, i) => (
                    <td key={i} className={`py-2 pr-4 ${i === 0 ? "text-foreground" : "text-foreground/85"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}
