// Version lisible (.md) d'un article du journal, pour la relecture du fondateur.
// Usage : npx vite-node scripts/journal-apercu.ts <slug> > apercu.md
import { getJournalArticle, JOURNAL_THEME_LABELS, journalPath } from "../src/lib/seo/journal";
import type { ArticleBlock } from "../src/lib/seo/articles";

const slug = process.argv[2];
const a = slug ? getJournalArticle(slug) : undefined;
if (!a) {
  console.error(`Article introuvable : ${slug ?? "(aucun slug)"}`);
  process.exit(1);
}
const block = (b: ArticleBlock): string => {
  if (b.type === "p") return b.text;
  if (b.type === "ul") return b.items.map((i) => `- ${i}`).join("\n");
  if (b.type === "ol") return b.items.map((i, n) => `${n + 1}. ${i}`).join("\n");
  return [`*${b.caption}*`, "", `| ${b.head.join(" | ")} |`, `|${b.head.map(() => "---").join("|")}|`, ...b.rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
};
const out = [
  `# ${a.h1}`,
  "",
  `*${JOURNAL_THEME_LABELS[a.theme]} · https://www.morillesducanada.com${journalPath(a.slug)} · publication prévue le ${a.datePublished}*`,
  "",
  `**Titre Google** : ${a.metaTitle}  `,
  `**Description Google** : ${a.metaDescription}`,
  "",
  a.lead,
  "",
  `*[Photo : ${a.cover.caption}]*`,
  "",
];
for (const s of a.sections) {
  out.push(`## ${s.h2}`, "", `**${s.answer}**`, "");
  for (const b of s.blocks ?? []) out.push(block(b), "");
  if (s.image) out.push(`*[Photo : ${s.image.caption}]*`, "");
}
out.push("## Sources", "", ...a.sources.map((s, i) => `${i + 1}. ${s.label} ${s.url}`), "");
console.log(out.join("\n"));
