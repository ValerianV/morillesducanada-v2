import { describe, it, expect } from "vitest";
import { JOURNAL, journalPath } from "@/lib/seo/journal";
import { ARTICLES, CONTENT_LINK_LABELS } from "@/lib/seo/articles";
import { STATIC_ROUTES } from "@/lib/seo/routes";
import { buildLlmsTxt } from "@/lib/seo/llms";
import { fitTitle, SITE_URL } from "@/lib/seo/site";
import { isNoindexPath } from "@/lib/seo/noindex";

// Garde-fous du journal hebdomadaire (skill /article-hebdo) : sourcé, sans promesse commerciale, bien balisé.
const words = (a: (typeof JOURNAL)[number]) =>
  JSON.stringify([a.lead, a.sections]).replace(/\\"|[{}[\]":,]/g, " ").split(/\s+/).filter(Boolean).length;
const iso = /^\d{4}-\d{2}-\d{2}$/;

describe("journal", () => {
  it("a des slugs uniques, distincts des pages de contenu", () => {
    const paths = JOURNAL.map((a) => journalPath(a.slug));
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) expect(ARTICLES.map((a) => a.path)).not.toContain(p);
    for (const a of JOURNAL) expect(a.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(JOURNAL.map((a) => [a.slug, a] as const))("%s : métadonnées valides", (_slug, a) => {
    expect(fitTitle(a.metaTitle).length).toBeLessThanOrEqual(60);
    expect(a.metaDescription.length).toBeGreaterThanOrEqual(70);
    expect(a.metaDescription.length).toBeLessThanOrEqual(155);
    expect(a.datePublished).toMatch(iso);
    expect(a.dateModified).toMatch(iso);
    expect(a.dateModified >= a.datePublished).toBe(true);
    expect(["histoire", "cuisine", "science"]).toContain(a.theme);
    expect(a.keywords.length).toBeGreaterThanOrEqual(3);
  });

  it.each(JOURNAL.map((a) => [a.slug, a] as const))("%s : article de fond, sourcé", (_slug, a) => {
    expect(a.sections.length).toBeGreaterThanOrEqual(4);
    expect(words(a)).toBeGreaterThanOrEqual(700);
    expect(a.sources.length).toBeGreaterThanOrEqual(3);
    for (const s of a.sources) {
      expect(s.url).toMatch(/^https:\/\/[^\s]+$/);
      expect(s.label.length).toBeGreaterThan(20);
    }
    expect(new Set(a.sources.map((s) => s.url)).size).toBe(a.sources.length);
    expect(new Set(a.sections.map((s) => s.id)).size).toBe(a.sections.length);
  });

  it.each(JOURNAL.map((a) => [a.slug, a] as const))("%s : photos décrites et légendées", (_slug, a) => {
    const images = [a.cover, ...a.sections.flatMap((s) => (s.image ? [s.image] : []))];
    expect(images.length).toBeGreaterThanOrEqual(2);
    for (const img of images) {
      expect(img.src).toBeTruthy();
      expect(img.width).toBeGreaterThan(0);
      expect(img.height).toBeGreaterThan(0);
      expect(img.alt.length).toBeGreaterThan(15);
      expect(img.caption.length).toBeGreaterThan(10);
    }
  });

  it.each(JOURNAL.map((a) => [a.slug, a] as const))("%s : aucun prix ni promesse commerciale dans le texte", (_slug, a) => {
    // Les prix vivent sur /professionnels (grille unique) : un article daté ne doit pas les figer.
    const text = JSON.stringify([a.lead, a.sections]);
    expect(text).not.toMatch(/€|euros?\b|\/kg|TVA|293 B/i);
    // Narrateur « je » (Valérian), jamais « nous » ; les citations entre guillemets français sont exclues.
    expect(text.replace(/«[^»]*»/g, "")).not.toMatch(/\bnous\b|\bnotre\b|\bnos\b/i);
  });

  it.each(JOURNAL.map((a) => [a.slug, a] as const))("%s : liens internes connus", (_slug, a) => {
    const known = new Set([...Object.keys(CONTENT_LINK_LABELS), ...STATIC_ROUTES.map((r) => r.path)]);
    for (const p of a.related) expect(known.has(p)).toBe(true);
    const inline = [...JSON.stringify(a.sections).matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1].split("#")[0]);
    for (const p of inline) expect(known.has(p)).toBe(true);
  });

  it("est indexable, dans le sitemap et dans llms.txt", () => {
    expect(isNoindexPath("/journal")).toBe(false);
    const routes = STATIC_ROUTES.map((r) => r.path);
    expect(routes).toContain("/journal");
    const llms = buildLlmsTxt();
    for (const a of JOURNAL) {
      expect(routes).toContain(journalPath(a.slug));
      expect(llms).toContain(`${SITE_URL}${journalPath(a.slug)}`);
    }
  });
});
