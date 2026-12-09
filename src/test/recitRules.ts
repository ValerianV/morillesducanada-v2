// Garde-fou éditorial : faits autorisés par le fondateur uniquement, sans affirmation invérifiable.
export const FORBIDDEN = [
  /frère|brother/i,
  // Expédition : sous 5 jours ouvrés, jamais en 24/48 h (la réponse aux devis sous 48 h ouvrées est autorisée).
  /(exp[ée]di\w*|livr\w*|ship\w*|dispatch\w*)[^."]{0,40}(24|48|72) ?h/i,
  /\b24 ?h|24 hours/i,
  // Audit PM du 2026-09-28 : affirmations non validées par le fondateur.
  /fumé|smok/i,
  /triplent|triple in volume|×\s?[35]\b/i,
  /fruits à coque|tree nuts|valeurs nutritionnelles|nutritional values|PA\/PE|péremption/i,
  /origine traçable|qualité constante|stock constant/i,
  /or liquide|huile de truffe|truffle oil/i,
  /Colombie-Britannique & Yukon, Canada → France/,
  /Chine|chinois|China|Chinese/i,
  /monopole|monopoly|grossiste|wholesaler/i,
  /le soir même|same evening/i,
  /douane|customs/i,
  // Avignon n'est autorisé que pour le tribunal compétent des CGV (« ressort d'Avignon ») et pour la zone
  // de dégustation « Avignon et Provence » (décision du fondateur, 2026-10-01).
  /(?<!ressort d')Avignon(?! et Provence| and Provence)|Piolenc/i,
  /lot identifi|identified batch|traçabilité totale|full traceability/i,
];
