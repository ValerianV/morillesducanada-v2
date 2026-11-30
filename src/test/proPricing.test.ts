import { describe, it, expect } from "vitest";
import {
  PRO_TIERS,
  PRO_STOCK_KG,
  maxOrderKg,
  stockStatus,
  formatStockLabel,
  PRO_MIN_KG,
  PRO_MAX_KG,
  PRO_KG_STEP,
  formatEurosLocale,
  formatKg,
  formatTierPrice,
  cheaperQuoteAtNextTier,
  isValidProQuantity,
  quote,
  shippingCents,
  isShippingCountry,
} from "@/lib/proPricing";

const plain = (s: string) => s.replace(/\s/g, " ");

describe("grille pro validée", () => {
  it("contient exactement les 7 paliers nets, dès un sachet de 250 g (décision du 2026-11-30)", () => {
    expect(PRO_TIERS.map((t) => [t.id, t.minKg, t.priceCents])).toEqual([
      ["250g", 0.25, 45000],
      ["500g", 0.5, 41000],
      ["750g", 0.75, 38000],
      ["1kg", 1, 35000],
      ["3kg", 3, 33000],
      ["5kg", 5, 31000],
      ["10kg", 10, 29000],
    ]);
    expect(PRO_MIN_KG).toBe(0.25);
    expect(PRO_MAX_KG).toBe(23);
    expect(PRO_KG_STEP).toBe(0.25);
  });

  it("n'expose jamais un prix au kilo inférieur à 290 €", () => {
    for (const t of PRO_TIERS) expect(t.priceCents).toBeGreaterThanOrEqual(29000);
  });

  it("stock de référence de 23 kg (déclaré le 2026-11-26)", () => {
    expect(PRO_STOCK_KG).toBe(23);
  });
});

describe("stock réel", () => {
  it("quantité maximale : arrondie au pas inférieur, plafonnée à 45 kg", () => {
    expect(maxOrderKg(23)).toBe(23);
    expect(maxOrderKg(12.7)).toBe(12.5);
    expect(maxOrderKg(12.8)).toBe(12.75);
    expect(maxOrderKg(80)).toBe(45);
    expect(maxOrderKg(0)).toBe(0);
    expect(maxOrderKg(-2)).toBe(0);
  });

  it("niveaux : disponible, plus que N kg, épuisé", () => {
    expect(stockStatus(40)).toEqual({ level: "available", kg: 40, maxKg: 40 });
    expect(stockStatus(23)).toEqual({ level: "low", kg: 23, maxKg: 23 });
    expect(stockStatus(0.8)).toEqual({ level: "low", kg: 0.75, maxKg: 0.75 });
    expect(stockStatus(0.2)).toEqual({ level: "soldOut", kg: 0, maxKg: 0 });
    expect(stockStatus(0)).toEqual({ level: "soldOut", kg: 0, maxKg: 0 });
  });

  it("libellés : jamais plus que le stock réel", () => {
    expect(formatStockLabel(stockStatus(23))).toBe("Plus que 23 kg disponibles cette saison");
    expect(formatStockLabel(stockStatus(12.7))).toBe("Plus que 12,5 kg disponibles cette saison");
    expect(formatStockLabel(stockStatus(40))).toBe("40 kg en stock");
    expect(formatStockLabel(stockStatus(0), "en")).toBe("Sold out");
  });
});

describe("quote(kg)", () => {
  it("vend dès un sachet de 250 g, par sachet de 250 g", () => {
    expect(quote(0.25)!.totalCents).toBe(11250);
    expect(quote(0.5)!.totalCents).toBe(20500);
    expect(quote(0.75)!.totalCents).toBe(28500);
    expect(isValidProQuantity(0.5)).toBe(true);
    expect(quote(1)!.totalCents).toBe(35000);
    expect(quote(1.25)!.totalCents).toBe(43750);
    expect(quote(1.5)!.totalCents).toBe(52500);
  });

  it.each([
    [0.25, "250g", 45000, 11250],
    [0.5, "500g", 41000, 20500],
    [0.75, "750g", 38000, 28500],
    [1, "1kg", 35000, 35000],
    [2.5, "1kg", 35000, 87500],
    [3, "3kg", 33000, 99000],
    [4.5, "3kg", 33000, 148500],
    [5, "5kg", 31000, 155000],
    [9.5, "5kg", 31000, 294500],
    [10, "10kg", 29000, 290000],
    [45, "10kg", 29000, 1305000],
  ])("%s kg → palier %s, %i c/kg, total %i c", (kg, tierId, unit, total) => {
    const q = quote(kg)!;
    expect(q.kg).toBe(kg);
    expect(q.tier.id).toBe(tierId);
    expect(q.unitPriceCents).toBe(unit);
    expect(q.totalCents).toBe(total);
  });

  it("rejette les quantités invalides", () => {
    for (const kg of [0, 0.1, 0.3, 0.7, 1.2, -1, 45.25, 45.5, 100, NaN, Infinity]) {
      expect(quote(kg), String(kg)).toBeNull();
    }
    expect(isValidProQuantity("5")).toBe(false);
    expect(isValidProQuantity(null)).toBe(false);
  });

  it("accepte plus de 20 kg (pas d'ancien plafond)", () => {
    expect(quote(20.5)).not.toBeNull();
    expect(quote(30)!.totalCents).toBe(870000);
  });

  it("signale le seuil plus avantageux quand le total baisse en passant de palier", () => {
    const drops: number[] = [];
    let previous = 0;
    for (let kg = 0.25; kg <= 45; kg += 0.25) {
      const q = quote(kg)!;
      if (q.totalCents < previous) drops.push(kg);
      previous = q.totalCents;
    }
    // Baisses de la grille validée : 4,75 kg (1 567,50 €) → 5 kg (1 550 €), 9,75 kg (3 022,50 €) → 10 kg (2 900 €).
    expect(drops).toEqual([5, 10]);
    expect(cheaperQuoteAtNextTier(4.75)!.kg).toBe(5);
    expect(cheaperQuoteAtNextTier(0.75)).toBeNull();
    expect(cheaperQuoteAtNextTier(9.5)!.kg).toBe(10);
    expect(cheaperQuoteAtNextTier(9)).toBeNull();
    expect(cheaperQuoteAtNextTier(2.5)).toBeNull();
    expect(cheaperQuoteAtNextTier(20)).toBeNull();
  });
});

describe("formatage", () => {
  it("formate en français", () => {
    expect(plain(formatEurosLocale(19000))).toBe("190 €");
    expect(plain(formatEurosLocale(155000))).toBe("1 550 €");
    expect(plain(formatEurosLocale(87550))).toBe("875,50 €");
    expect(plain(formatTierPrice(PRO_TIERS[0]))).toBe("450 €/kg");
    expect(plain(formatTierPrice(PRO_TIERS[3]))).toBe("350 €/kg");
    expect(plain(formatTierPrice(PRO_TIERS[6]))).toBe("290 €/kg");
    expect(plain(formatKg(0.25))).toBe("250 g");
    expect(plain(formatKg(1.25))).toBe("1,25 kg");
    expect(plain(formatKg(1))).toBe("1 kg");
    expect(plain(formatKg(2.5))).toBe("2,5 kg");
  });

  it("formate en anglais", () => {
    expect(formatEurosLocale(155000, "en")).toBe("€1,550");
    expect(formatKg(2.5, "en")).toBe("2.5 kg");
  });
});

describe("livraison France et Suisse (décision du 2026-11-30)", () => {
  it("France : port inclus quelle que soit la quantité", () => {
    expect(shippingCents("FR", 0.25)).toBe(0);
    expect(shippingCents("FR", 10)).toBe(0);
  });

  it("Suisse : 15 € sous 1 kg, 20 € dès 1 kg", () => {
    expect(shippingCents("CH", 0.25)).toBe(1500);
    expect(shippingCents("CH", 0.75)).toBe(1500);
    expect(shippingCents("CH", 1)).toBe(2000);
    expect(shippingCents("CH", 23)).toBe(2000);
  });

  it("n'accepte que la France et la Suisse", () => {
    expect(isShippingCountry("FR")).toBe(true);
    expect(isShippingCountry("CH")).toBe(true);
    expect(isShippingCountry("BE")).toBe(false);
    expect(isShippingCountry(undefined)).toBe(false);
  });
});
