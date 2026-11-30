import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/context";
import {
  PRO_ONLY_MENTION,
  PRO_TAX_MENTION,
  PRO_TIERS,
  formatEurosLocale,
  formatKg,
  formatTierPrice,
  quote,
  type ProTier,
} from "@/lib/proPricing";

// Grille pro (source : supabase/functions/_shared/proPricing.ts), présentée en deux blocs légers :
// au sachet de 250 g (moins de 1 kg) et au kilo. Hors de /professionnels, renvoie vers le configurateur.
const PACK_TIERS = PRO_TIERS.filter((tier) => tier.minKg < 1);
const KILO_TIERS = PRO_TIERS.filter((tier) => tier.minKg >= 1);

const TierRow = ({ tier, isKilo }: { tier: ProTier; isKilo: boolean }) => {
  const { locale } = useI18n();
  const example = quote(tier.minKg);
  return (
    <li className="flex items-baseline justify-between gap-4 py-3 border-b border-gold/10 last:border-0">
      <span className="text-foreground">
        {isKilo ? `${locale === "en" ? "From" : "Dès"} ${formatKg(tier.minKg, locale)}` : tier.label[locale]}
        {!isKilo && example && (
          <span className="block text-sm text-foreground/70">{formatEurosLocale(example.totalCents, locale)}</span>
        )}
        {isKilo && example && (
          <span className="block text-sm text-foreground/70">
            {formatKg(example.kg, locale)} = {formatEurosLocale(example.totalCents, locale)}
          </span>
        )}
      </span>
      <span className="font-serif text-2xl text-primary whitespace-nowrap">{formatTierPrice(tier, locale)}</span>
    </li>
  );
};

const PriceGroup = ({ title, hint, tiers, isKilo }: { title: string; hint: string; tiers: readonly ProTier[]; isKilo: boolean }) => (
  <div className="p-5 border border-gold/20 rounded-sm bg-card/40">
    <h3 className="font-serif text-xl text-foreground">{title}</h3>
    <p className="mt-1 text-sm text-foreground/75">{hint}</p>
    <ul className="mt-3">
      {tiers.map((tier) => (
        <TierRow key={tier.id} tier={tier} isKilo={isKilo} />
      ))}
    </ul>
  </div>
);

const ProPriceTable = ({ showOrderLink = true }: { showOrderLink?: boolean }) => {
  const { t, locale } = useI18n();

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        <PriceGroup title={t("pro.pricing.packGroup")} hint={t("pro.pricing.packGroupHint")} tiers={PACK_TIERS} isKilo={false} />
        <PriceGroup title={t("pro.pricing.kiloGroup")} hint={t("pro.pricing.kiloGroupHint")} tiers={KILO_TIERS} isKilo />
      </div>

      <ul className="mt-5 flex flex-wrap gap-2 text-sm">
        <li className="px-3 py-1.5 border border-gold/25 rounded-full text-foreground">{t("pro.pricing.shippingFR")}</li>
        <li className="px-3 py-1.5 border border-gold/25 rounded-full text-foreground">{t("pro.pricing.shippingCH")}</li>
      </ul>

      <p className="mt-4 text-base text-foreground">{PRO_TAX_MENTION[locale]}.</p>
      <p className="mt-1 text-base text-foreground/85">
        {t("pro.pricing.intro")} {t("pro.pricing.minNote")}
      </p>
      <p className="mt-1 text-base text-foreground/85">{t("pro.pricing.packaging")}</p>
      <p className="mt-1 text-base text-foreground/85">{PRO_ONLY_MENTION[locale]}</p>
      <p className="mt-1 text-sm text-foreground/70">{t("pro.pricing.shippingCHNote")}</p>

      {showOrderLink && (
        <div className="mt-6 p-5 border border-gold/20 rounded-sm bg-secondary/20 sm:flex sm:items-center sm:justify-between gap-6">
          <div>
            <p className="font-serif text-xl text-foreground">{t("pro.pricing.payTitle")}</p>
            <p className="mt-1 text-base text-foreground/85">{t("pro.pricing.payText")}</p>
          </div>
          <Link
            to="/professionnels#commander"
            className="mt-4 sm:mt-0 shrink-0 inline-block px-6 py-3 border border-primary/60 text-foreground font-medium tracking-wider uppercase text-sm rounded-sm hover:border-primary hover:text-primary transition-colors"
          >
            {t("pro.pricing.payCta")}
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProPriceTable;
