import { describe, expect, it } from "vitest";
import { fr } from "@/i18n/fr";
import { en } from "@/i18n/en";

// Une chaîne entre guillemets ne remplace pas ${...} : le texte brut s'afficherait sur le site.
function strings(value: unknown, path: string, out: Array<[string, string]>) {
  if (typeof value === "string") out.push([path, value]);
  else if (Array.isArray(value)) value.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) strings(v, `${path}.${k}`, out);
}

describe("textes i18n", () => {
  it.each([
    ["fr", fr],
    ["en", en],
  ])("%s : aucun ${...} non remplacé", (_locale, dict) => {
    const all: Array<[string, string]> = [];
    strings(dict, "", all);
    expect(all.filter(([, s]) => s.includes("${")).map(([p]) => p)).toEqual([]);
  });
});
