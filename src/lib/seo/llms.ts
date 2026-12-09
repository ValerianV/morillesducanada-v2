// /llms.txt et /llms-full.txt : faits clairs et citables pour les moteurs de réponse (ChatGPT, Claude,
// Perplexity, Gemini). Générés au build (scripts/prerender.mjs) depuis les mêmes constantes que le site,
// pour qu'aucun prix ni aucune date ne dérive. Faits autorisés uniquement (docs/business/recit.md et offre.md).
// Format : llmstxt.org (titre H1, résumé en citation, faits, puis sections H2 de liens).
import {
  PRO_MAX_KG,
  PRO_PACK_GRAMS,
  PRO_QUOTE_REPLY_HOURS,
  PRO_SAMPLE_GRAMS,
  PRO_SHIPPING_BUSINESS_DAYS,
  PRO_STOCK_KG,
  PRO_STOCK_DATE,
  PRO_TAX_MENTION,
  PRO_TIERS,
  formatEurosLocale,
  formatTierPrice,
  PRO_QTY_RANGE,
  PRO_DELIVERY_SUMMARY,
} from "@/lib/proPricing";
import { PREORDER_2027, preorderPriceSummary } from "@/lib/preorder";
import { POT_PRICE_CENTS, POT_SIZES_G } from "@/lib/potAllocation";
import { tastingTourLines } from "@/lib/tasting";
import { ARTICLES, CONTENT_LINK_LABELS, type ArticleBlock } from "@/lib/seo/articles";
import { JOURNAL, journalPath } from "@/lib/seo/journal";
import { fr } from "@/i18n/fr";
import { absoluteUrl, CONTACT_EMAIL, FOUNDER_NAME, OFFER_LAST_REVIEWED, SITE_NAME, SITE_URL } from "@/lib/seo/site";
import { PRO_SAMPLE_PRICE_CENTS, PRO_SAMPLE_SHIPPING_CENTS } from "@/lib/sample";

const eur = (cents: number) => formatEurosLocale(cents);
const grid = PRO_TIERS.map((t) => `${t.label.fr} = ${formatTierPrice(t)}`).join(" ; ");
const url = (path: string) => absoluteUrl(path);
const PHONE = "07 82 16 27 08";

// [libellé](/chemin) → « libellé (https://…/chemin) » ; gras retiré.
export function plainText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, (_m, label: string, path: string) => `${label} (${url(path)})`)
    .replace(/\*\*/g, "");
}

function blockText(block: ArticleBlock): string {
  switch (block.type) {
    case "p":
      return plainText(block.text);
    case "ul":
      return block.items.map((i) => `- ${plainText(i)}`).join("\n");
    case "ol":
      return block.items.map((i, n) => `${n + 1}. ${plainText(i)}`).join("\n");
    case "table":
      return [
        block.caption,
        `| ${block.head.join(" | ")} |`,
        `| ${block.head.map(() => "---").join(" | ")} |`,
        ...block.rows.map((r) => `| ${r.join(" | ")} |`),
      ].join("\n");
  }
}

const facts = (): string[] => [
  `- **Qui** : ${SITE_NAME}, micro-entreprise française (entrepreneur individuel) fondée par ${FOUNDER_NAME}, ancien cueilleur : trois saisons de cueillette de morilles de feu (2022, 2023 et 2024) en Colombie-Britannique et au Yukon.`,
  `- **Quoi** : morilles de feu sauvages du Canada, séchées, entières et équeutées (pied retiré), variétés sauvages mélangées (brune, blonde, grise), sans tri par variété.`,
  `- **Origine** : Canada (Colombie-Britannique et Yukon), forêts brûlées l'année précédente ; cueillette à la main au printemps ; séchage sur place par un réseau de cueilleurs.`,
  `- **Stock** : ${PRO_STOCK_KG} kg disponibles pour la saison (${PRO_STOCK_DATE}).`,
  `- **Clients** : professionnels uniquement (restaurants, épiceries fines, traiteurs, distributeurs) ; SIRET demandé à la commande ; aucune vente aux particuliers.`,
  `- **Prix au kilo** (${PRO_TAX_MENTION.fr}) : ${grid}. Le prix du palier atteint s'applique à toute la quantité. Quantités ${PRO_QTY_RANGE.fr}.`,
  `- **Conditionnement** : sachets sous vide de ${PRO_PACK_GRAMS} g (par exemple, 3 kg = 12 sachets). Option pots : pots en verre vides de ${POT_SIZES_G.join(", ")} g, sans étiquette, ${eur(POT_PRICE_CENTS)} net le pot, livrés à part (l'épicerie les remplit et les étiquette).`,
  `- **Livraison** : France et Suisse ; ${PRO_DELIVERY_SUMMARY.fr} (droits et taxes d'importation suisses à la charge du destinataire) ; expédition sous ${PRO_SHIPPING_BUSINESS_DAYS} jours ouvrés, colis suivi.`,
  `- **Commande** : en ligne (carte, page Stripe sécurisée) ou sur devis (réponse sous ${PRO_QUOTE_REPLY_HOURS} h ouvrées, virement sur facture possible) : ${url("/professionnels")}`,
  `- **Échantillon** : un pot en verre de ${PRO_SAMPLE_GRAMS} g à ${eur(PRO_SAMPLE_PRICE_CENTS)} plus ${eur(PRO_SAMPLE_SHIPPING_CENTS)} de port, commandé en ligne (expédié sous ${PRO_SHIPPING_BUSINESS_DAYS} jours ouvrés) ; son prix est déduit de la première commande d'au moins 1 kg (code à usage unique envoyé par email). Remise en main propre possible quand Valérian passe dans la zone (${eur(PRO_SAMPLE_PRICE_CENTS)}, sans port). Zones : ${tastingTourLines("fr").join(" ; ")}.`,
  `- **Précommande saison ${PREORDER_2027.season}** : professionnels uniquement, même grille que la vente au kilo (${preorderPriceSummary("fr")}), acompte de 50 %, de ${PREORDER_2027.minKg} à ${PREORDER_2027.maxKg} kg ; livraison garantie en ${PREORDER_2027.delivery.fr}, en France, port inclus ; acompte intégralement remboursé s'il est impossible de fournir : ${url("/precommande-2027")}`,
  `- **Contact** : ${CONTACT_EMAIL} · ${PHONE} · ${FOUNDER_NAME}, interlocuteur unique. Éditeur : ${FOUNDER_NAME}, EI, SIRET 802 861 948 00023, Aubignan (Vaucluse), France.`,
];

export function buildLlmsTxt(): string {
  const guides = ARTICLES.map((a) => `- [${CONTENT_LINK_LABELS[a.path]}](${url(a.path)}): ${a.metaDescription}`);
  return [
    `# ${SITE_NAME}`,
    "",
    `> Morilles de feu sauvages du Canada, séchées, entières et équeutées, en stock en France. Vente au sachet de 250 g et au kilo, réservée aux professionnels (restaurants, épiceries fines, traiteurs, distributeurs) : ${grid}, prix nets, ${PRO_DELIVERY_SUMMARY.fr}.`,
    "",
    `Dernière mise à jour des informations : ${OFFER_LAST_REVIEWED}. Version détaillée, avec les questions et réponses des guides : ${SITE_URL}/llms-full.txt`,
    "",
    ...facts(),
    "",
    "## Offre et commande",
    "",
    `- [Tarifs, devis et commande en ligne](${url("/professionnels")}): grille au kilo, configurateur de commande, pots en option, demande de devis, dégustation en main propre, FAQ des professionnels`,
    `- [Précommande saison ${PREORDER_2027.season}](${url("/precommande-2027")}): grille au kilo (${preorderPriceSummary("fr")}), acompte de 50 %, livraison en ${PREORDER_2027.delivery.fr}`,
    `- [Conditions générales de vente](${url("/cgv")}): conditions professionnelles`,
    `- [Livraison](${url("/livraison")}): France (port inclus) et Suisse (port facturé)`,
    "",
    "## Guides pour les professionnels",
    "",
    ...guides,
    `- [${CONTENT_LINK_LABELS["/guide-morilles-de-feu"]}](${url("/guide-morilles-de-feu")}): origine, cueillette après incendie, préparation et conservation`,
    "",
    "## Journal (histoire, cuisine et science de la morille, sources citées)",
    "",
    ...JOURNAL.map((a) => `- [${a.h1}](${url(journalPath(a.slug))}): ${a.metaDescription}`),
    "",
    "## Qui et où",
    "",
    `- [${CONTENT_LINK_LABELS["/valerian-vilane"]}](${url("/valerian-vilane")}): qui est ${FOUNDER_NAME}, ses trois saisons de cueillette (2022 à 2024) en Colombie-Britannique et au Yukon, pourquoi il vend aux professionnels, comment le joindre`,
    `- [${CONTENT_LINK_LABELS["/zones-de-passage"]}](${url("/zones-de-passage")}): où l'échantillon de ${PRO_SAMPLE_GRAMS} g (${eur(PRO_SAMPLE_PRICE_CENTS)}, déduit dès 1 kg) est remis en main propre, sur rendez-vous (${tastingTourLines("fr").join(" ; ")})`,
    "",
    "## Produit",
    "",
    `- [Fiche technique](${url("/fiche-technique")}): produit, conditionnement, conservation`,
    `- [Plaquette professionnelle](${url("/plaquette-pro")}): l'offre en résumé`,
    "",
    "## Optional",
    "",
    `- [Recettes aux morilles](${url("/recettes")}): recettes aux morilles de feu`,
    `- [Galerie](${url("/galerie")}): photos des zones de cueillette`,
    `- [Mentions légales](${url("/mentions-legales")}): éditeur et données personnelles`,
    `- [llms-full.txt](${SITE_URL}/llms-full.txt): version détaillée de ce fichier`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt(): string {
  const out: string[] = [
    `# ${SITE_NAME} : informations détaillées`,
    "",
    `> Morilles de feu sauvages du Canada, séchées, entières et équeutées, en stock en France, vendues au kilo aux professionnels. Dernière mise à jour des informations : ${OFFER_LAST_REVIEWED}. Site : ${SITE_URL}/`,
    "",
    "## Faits clés",
    "",
    ...facts(),
    "",
    "## Sauvage ou cultivée ?",
    "",
    `- Morille sauvage (la nôtre) : ${fr.wildVsCultivated.wild.join(" ; ")}.`,
    `- Morille de culture : ${fr.wildVsCultivated.cultivated.join(" ; ")}.`,
    "",
    "## Questions des professionnels",
    "",
  ];
  for (const item of fr.pro.faq.items) out.push(`### ${item.q}`, "", item.a, "");
  for (const article of ARTICLES) {
    out.push(
      `## ${article.h1}`,
      "",
      `Page : ${url(article.path)} · publié le ${article.datePublished}, mis à jour le ${article.dateModified} · auteur : ${FOUNDER_NAME}, fondateur de ${SITE_NAME} et ancien cueilleur.`,
      "",
      plainText(article.lead),
      "",
    );
    for (const section of article.sections) {
      out.push(`### ${section.q}`, "", plainText(section.answer), "");
      for (const block of section.blocks ?? []) out.push(blockText(block), "");
    }
  }
  out.push(
    "## Pages du site",
    "",
    ...[
      "/",
      "/professionnels",
      "/precommande-2027",
      ...ARTICLES.map((a) => a.path),
      "/journal",
      ...JOURNAL.map((a) => journalPath(a.slug)),
      "/guide-morilles-de-feu",
      "/valerian-vilane",
      "/zones-de-passage",
      "/fiche-technique",
      "/plaquette-pro",
      "/recettes",
      "/livraison",
      "/cgv",
      "/mentions-legales",
    ].map((p) => `- ${url(p)}`),
    "",
  );
  return out.join("\n");
}
