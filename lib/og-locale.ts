/*
  `og:locale` de chaque page (revue Fable, point 13, 14/12/2026).

  Next fusionne les métadonnées clé par clé, sans descendre dans les objets :
  une page qui déclare son propre `openGraph` REMPLACE celui du layout de
  langue, `locale` compris. Les pages offre fondateur, Amazon/Mercado Libre,
  contact, mentions, comparatifs et documentation n'avaient donc plus aucun
  `og:locale`. Chaque `openGraph` de page passe désormais par cette table.
*/
export const OG_LOCALE = {
  fr: "fr_FR",
  en: "en_US",
  es: "es_ES",
  de: "de_DE",
  pt: "pt_BR",
} as const;

/** Langue du TEXTE servi (une page en repli français dit `fr_FR`). */
export function ogLocale(langue: string): string {
  return (OG_LOCALE as Record<string, string>)[langue] ?? OG_LOCALE.fr;
}
