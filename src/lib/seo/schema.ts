// Données structurées schema.org (JSON-LD). Fonctions pures, testées dans src/test/seo.test.ts.
// Aucun AggregateRating/Review : les rares avis publiés viennent de particuliers, avant le passage
// à la vente aux professionnels ; ils ne sont pas balisés.
// Site réservé aux professionnels : plus d'Offer de détail, seulement l'offre au kilo et la précommande.
import {
  PRO_MAX_KG,
  PRO_PACK_GRAMS,
  PRO_SHIPPING_BUSINESS_DAYS,
  PRO_STOCK_KG,
  PRO_TAX_MENTION,
  PRO_TIERS,
  PRO_KG_STEP,
  shippingCents,
  type ShippingCountry,
} from "@/lib/proPricing";
import { PREORDER_2027, PREORDER_TIERS, preorderPriceSummary } from "@/lib/preorder";
import { POT_PRICE_CENTS, POT_SIZES_G } from "@/lib/potAllocation";
import {
  absoluteUrl,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  DEFAULT_OG_IMAGE,
  FOUNDER_NAME,
  FOUNDER_PATH,
  LOGO_URL,
  SAME_AS_URLS,
  SITE_NAME,
  SITE_URL,
} from "./site";

export type JsonLd = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/#valerian-vilane`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const IN_STOCK = "https://schema.org/InStock";
const NEW_CONDITION = "https://schema.org/NewCondition";
const BUSINESS_CUSTOMER = "http://purl.org/goodrelations/v1#Business";

const euros = (value: number) => value.toFixed(2);
const orgRef = { "@id": ORG_ID };

const KNOWS_ABOUT = [
  "Morilles de feu",
  "Morilles séchées",
  "Cueillette de champignons sauvages",
  "Champignons séchés pour la restauration",
  "Morille sauvage et morille de culture",
];

// Auteur et fondateur : Valérian Vilane. Faits du récit de marque uniquement (docs/business/recit.md).
export function founderPerson(): JsonLd {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER_NAME,
    jobTitle: "Fondateur de Morilles du Canada",
    description:
      "Fondateur de Morilles du Canada et ancien cueilleur de morilles de feu : trois saisons, de 2022 à 2024, en Colombie-Britannique et au Yukon.",
    worksFor: orgRef,
    url: absoluteUrl(FOUNDER_PATH),
    image: `${SITE_URL}/images/valerian-vilane-fondateur-morilles-du-canada.webp`,
    knowsAbout: KNOWS_ABOUT,
  };
}

export function organizationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 300, height: 300 },
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    description:
      "Morilles sauvages du Canada séchées, entières et équeutées, en stock en France. Vente au kilo réservée aux professionnels.",
    address: { "@type": "PostalAddress", addressLocality: "Aubignan", addressRegion: "Vaucluse", addressCountry: "FR" },
    founder: founderPerson(),
    knowsAbout: KNOWS_ABOUT,
    ...(SAME_AS_URLS.length > 0 ? { sameAs: [...SAME_AS_URLS] } : {}),
    areaServed: { "@type": "Country", name: "France" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      availableLanguage: ["French", "English"],
    },
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: "fr-FR",
    publisher: orgRef,
  };
}

export interface ProfilePageInput {
  path: string;
  name: string;
  description: string;
  dateModified: string;
}

// Google attend une date et une heure avec fuseau pour un ProfilePage : une date seule (« 2026-10-07 ») est signalée
// « valeur de date et heure incorrecte » dans la Search Console. Midi UTC garde le même jour à Paris.
export function toIsoDateTime(date: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T12:00:00+00:00` : date;
}

// Page « qui suis-je » : le fondateur (Person, même @id que l'auteur des articles) est l'entité principale.
export function profilePageSchema(page: ProfilePageInput): JsonLd {
  const url = absoluteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#webpage`,
    url,
    name: page.name,
    description: page.description,
    inLanguage: "fr-FR",
    dateModified: toIsoDateTime(page.dateModified),
    isPartOf: { "@id": WEBSITE_ID },
    publisher: orgRef,
    mainEntity: founderPerson(),
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface WebPageInput {
  path: string;
  name: string;
  description: string;
  dateModified: string;
}

// Page d'offre ou de présentation : dateModified lisible par les moteurs de réponse.
export function webPageSchema(page: WebPageInput): JsonLd {
  const url = absoluteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.name,
    description: page.description,
    inLanguage: "fr-FR",
    dateModified: page.dateModified,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: orgRef,
  };
}

export interface ArticleInput {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  keywords?: readonly string[];
}

// Article signé : auteur Person (fondateur et ancien cueilleur), éditeur Organization.
export function articleSchema(article: ArticleInput): JsonLd {
  const url = absoluteUrl(article.path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.headline,
    description: article.description,
    inLanguage: "fr-FR",
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: DEFAULT_OG_IMAGE.url,
    author: founderPerson(),
    publisher: { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, logo: { "@type": "ImageObject", url: LOGO_URL } },
    isPartOf: { "@id": WEBSITE_ID },
    ...(article.keywords?.length ? { keywords: article.keywords.join(", ") } : {}),
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLd {
  const trail = [{ name: "Accueil", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageSchema(items: readonly { q: string; a: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

const cents = (value: number) => euros(value / 100);

// Faits validés uniquement (docs/business/offre.md) : port inclus en France, expédition sous
// PRO_SHIPPING_BUSINESS_DAYS jours ouvrés. Aucun délai de transport n'est promis, d'où l'absence de transitTime.
const DELIVERY_TIME: JsonLd = {
    "@type": "ShippingDeliveryTime",
    handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: PRO_SHIPPING_BUSINESS_DAYS, unitCode: "DAY" },
    businessDays: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((d) => `https://schema.org/${d}`),
    },
};
const shippingTo = (country: ShippingCountry, rateCents: number): JsonLd => ({
  "@type": "OfferShippingDetails",
  shippingRate: { "@type": "MonetaryAmount", value: cents(rateCents), currency: "EUR" },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: country },
  deliveryTime: DELIVERY_TIME,
});
// France : port inclus. Suisse (depuis le 2026-11-30) : 15 € sous 1 kg, 20 € dès 1 kg.
const SHIPPING_DETAILS: JsonLd = shippingTo("FR", 0);
const shippingDetailsFor = (kg: number): JsonLd[] => [shippingTo("FR", 0), shippingTo("CH", shippingCents("CH", kg))];

// Vente entre professionnels d'une denrée alimentaire : pas de retour ; un produit non conforme signalé
// sous 48 h est remplacé ou remboursé (CGV, article 8 ; page /livraison).
const RETURN_POLICY: JsonLd = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "FR",
  returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
  merchantReturnLink: absoluteUrl("/livraison"),
};

const PRODUCT_IMAGES = [DEFAULT_OG_IMAGE.url, `${SITE_URL}/images/morilles-trio-charbon.webp`];

// Offre professionnelle au kilo : une Offer par palier de la grille src/lib/proPricing.ts.
export function proOfferSchema(): JsonLd {
  const offers = PRO_TIERS.map((tier, i) => {
    const next = PRO_TIERS[i + 1];
    const maxKg = next ? next.minKg - PRO_KG_STEP : PRO_MAX_KG;
    return {
      "@type": "Offer",
      name: `Palier ${tier.label.fr}`,
      price: cents(tier.priceCents),
      priceCurrency: "EUR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: cents(tier.priceCents),
        priceCurrency: "EUR",
        unitCode: "KGM",
        unitText: "kg",
        valueAddedTaxIncluded: false,
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "KGM" },
        eligibleQuantity: { "@type": "QuantitativeValue", minValue: tier.minKg, maxValue: maxKg, unitCode: "KGM" },
      },
      eligibleQuantity: { "@type": "QuantitativeValue", minValue: tier.minKg, maxValue: maxKg, unitCode: "KGM" },
      eligibleCustomerType: BUSINESS_CUSTOMER,
      shippingDetails: shippingDetailsFor(tier.minKg),
      hasMerchantReturnPolicy: RETURN_POLICY,
      availability: IN_STOCK,
      itemCondition: NEW_CONDITION,
      inventoryLevel: { "@type": "QuantitativeValue", value: PRO_STOCK_KG, unitCode: "KGM" },
      url: absoluteUrl("/professionnels"),
      seller: orgRef,
      areaServed: [
        { "@type": "Country", name: "France" },
        { "@type": "Country", name: "Suisse" },
      ],
    };
  });

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absoluteUrl("/professionnels")}#offre-pro`,
    name: "Morilles séchées au sachet et au kilo — offre professionnelle",
    description: `Morilles sauvages du Canada, séchées, entières et équeutées, variétés mélangées. ${PRO_STOCK_KG} kg en stock en France, sachets sous vide de ${PRO_PACK_GRAMS} g, expédition sous ${PRO_SHIPPING_BUSINESS_DAYS} jours ouvrés, port inclus en France, livraison possible en Suisse. En option, pots en verre vides de ${POT_SIZES_G.join(", ")} g, sans étiquette, à ${euros(POT_PRICE_CENTS / 100).replace(".", ",")} € le pot. Vente réservée aux professionnels. ${PRO_TAX_MENTION.fr}.`,
    brand: { "@type": "Brand", name: SITE_NAME },
    category: "Champignons séchés",
    countryOfOrigin: { "@type": "Country", name: "Canada" },
    image: PRODUCT_IMAGES,
    url: absoluteUrl("/professionnels"),
    offers,
  };
}

// Précommande saison 2027 : même grille au kilo que la vente directe (une offre par palier),
// disponibilité « PreOrder », livraison en octobre 2027.
export function preorderSchema(): JsonLd {
  const offers = PREORDER_TIERS.map((tier, i) => {
    const price = euros(tier.priceCents / 100);
    const next = PREORDER_TIERS[i + 1];
    return {
      "@type": "Offer",
      name: `Palier ${tier.label.fr}`,
      price,
      priceCurrency: "EUR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "EUR",
        unitCode: "KGM",
        unitText: "kg",
        valueAddedTaxIncluded: false,
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "KGM" },
      },
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        minValue: tier.minKg,
        maxValue: next ? next.minKg - 1 : PREORDER_2027.maxKg,
        unitCode: "KGM",
      },
      availability: "https://schema.org/PreOrder",
      availabilityStarts: "2027-10-01",
      eligibleCustomerType: BUSINESS_CUSTOMER,
      areaServed: { "@type": "Country", name: "France" },
      itemCondition: NEW_CONDITION,
      shippingDetails: SHIPPING_DETAILS,
      hasMerchantReturnPolicy: RETURN_POLICY,
      url: absoluteUrl("/precommande-2027"),
      seller: orgRef,
    };
  });
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absoluteUrl("/precommande-2027")}#precommande`,
    name: `Morilles sauvages du Canada séchées — précommande saison ${PREORDER_2027.season}`,
    description: `Morilles sauvages du Canada, séchées, saison ${PREORDER_2027.season}. Grille au kilo : ${preorderPriceSummary("fr")}. Acompte de 50 % à la commande, de ${PREORDER_2027.minKg} à ${PREORDER_2027.maxKg} kg, livraison garantie en ${PREORDER_2027.delivery.fr}, port inclus en France. Réservée aux professionnels. ${PRO_TAX_MENTION.fr}.`,
    brand: { "@type": "Brand", name: SITE_NAME },
    category: "Champignons séchés",
    countryOfOrigin: { "@type": "Country", name: "Canada" },
    image: PRODUCT_IMAGES,
    url: absoluteUrl("/precommande-2027"),
    offers,
  };
}

export function lowestProPricePerKg(): number {
  return Math.min(...PRO_TIERS.map((t) => t.priceCents)) / 100;
}

export interface RecipeSchemaInput {
  slug: string;
  title: string;
  description: string;
  chef_name: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  image_url: string | null;
  ingredients: { quantity: string; unit: string; name: string }[];
  steps: { step: number; title: string; description: string }[];
  tags: string[] | null;
  created_at?: string | null;
}

// Google exige une image pour les résultats enrichis Recipe, et le balisage doit décrire ce que la page montre :
// sans image de recette, aucun JSON-LD Recipe n'est émis (le fil d'Ariane reste).
export function recipeSchema(recipe: RecipeSchemaInput): JsonLd | null {
  if (!recipe.image_url) return null;
  const url = absoluteUrl(`/recettes/${recipe.slug}`);
  const prep = Number(recipe.prep_time) || 0;
  const cook = Number(recipe.cook_time) || 0;
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    "@id": `${url}#recipe`,
    name: recipe.title,
    description: recipe.description,
    url,
    image: [absoluteUrl(recipe.image_url)],
    author: { "@type": "Person", name: recipe.chef_name },
    publisher: orgRef,
    ...(recipe.created_at ? { datePublished: recipe.created_at.slice(0, 10) } : {}),
    prepTime: `PT${prep}M`,
    cookTime: `PT${cook}M`,
    totalTime: `PT${prep + cook}M`,
    recipeYield: `${recipe.servings} portions`,
    recipeIngredient: recipe.ingredients.map((ing) =>
      `${ing.quantity ?? ""}${ing.unit ? ` ${ing.unit}` : ""} ${ing.name}`.trim(),
    ),
    recipeInstructions: recipe.steps.map((step) => ({
      "@type": "HowToStep",
      position: step.step,
      name: step.title,
      text: step.description,
    })),
    ...(recipe.tags?.length ? { keywords: recipe.tags.join(", ") } : {}),
  };
}

// Sérialisation sûre dans une balise <script> (pas de « </script> » possible dans une valeur).
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
