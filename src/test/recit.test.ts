import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fr } from "@/i18n/fr";
import { en } from "@/i18n/en";
import { buildLlmsFullTxt, buildLlmsTxt } from "@/lib/seo/llms";
import { ARTICLES } from "@/lib/seo/articles";
import { JOURNAL } from "@/lib/seo/journal";
import { FORBIDDEN } from "./recitRules";

const sources = [
  ["fr.ts", JSON.stringify(fr)],
  ["en.ts", JSON.stringify(en)],
  ...[
    "src/pages/PlaquettePro.tsx",
    "src/pages/GuideMorellesDeFeu.tsx",
    "src/pages/FicheTechnique.tsx",
    "src/pages/CGV.tsx",
    "src/pages/Livraison.tsx",
    "src/components/ContactSection.tsx",
  ].map(
    (path) => [path, readFileSync(path, "utf8")],
  ),
  ["llms.txt (généré)", buildLlmsTxt()],
  ["llms-full.txt (généré)", buildLlmsFullTxt()],
  ...ARTICLES.map((a) => [`${a.path} (page de contenu)`, JSON.stringify(a)] as const),
  ...JOURNAL.map((a) => [`journal/${a.slug}`, JSON.stringify(a)] as const),
] as const;

describe("récit de marque", () => {
  it.each(sources)("%s ne contient aucune affirmation retirée", (_name, text) => {
    for (const pattern of FORBIDDEN) expect(text).not.toMatch(pattern);
  });

  it("raconte les trois saisons de Valérian en Colombie-Britannique et au Yukon", () => {
    const about = JSON.stringify(fr.about);
    expect(about).toContain("2022, 2023 et 2024");
    expect(about).toContain("Colombie-Britannique et au Yukon");
    expect(about).toContain("réseau de cueilleurs");
  });

  it("explique « Sauvage ou cultivée ? » sans nommer de pays", () => {
    expect(fr.wildVsCultivated.title).toBe("Sauvage ou cultivée\u00a0?");
    expect(fr.wildVsCultivated.cultivated.join(" ")).toContain("en serre ou en plein champ");
    expect(en.wildVsCultivated.wild.length).toBe(fr.wildVsCultivated.wild.length);
  });
});
