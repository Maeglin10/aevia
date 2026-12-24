import type { Metadata } from "next";
import { ogLocale } from "@/lib/og-locale";
import { carteTwitter, imageOg } from "@/lib/og-image";

/*
  Métadonnées des pages juridiques traduites (revue Fable, point 8,
  14/12/2026).

  Confidentialité, CGU/CGV et cookies sont traduites dans les cinq langues
  (content.ts de chaque page) depuis novembre ; leurs métadonnées disaient
  le contraire : titre français, canonique unique vers /fr et `noindex`
  ailleurs. Un Allemand qui cherchait « Aevia Datenschutzerklärung » ne
  pouvait pas tomber sur la version allemande. Chaque langue a maintenant
  son titre (celui de la page), sa description, sa canonique et ses
  hreflang (x-default = français), et reste indexable.
*/
export const LANGUES_LEGALES = ["fr", "en", "es", "de", "pt"] as const;
export type LangueLegale = (typeof LANGUES_LEGALES)[number];

const BASE = "https://aevia.services";

export const langueLegale = (locale: string): LangueLegale =>
  (LANGUES_LEGALES as readonly string[]).includes(locale) ? (locale as LangueLegale) : "fr";

export const urlLegale = (page: string, l: LangueLegale) => `${BASE}/${l}/legal/${page}`;

export function metadataLegale(
  page: "privacy" | "terms" | "cookies",
  locale: string,
  titrePage: string,
  descriptions: Record<LangueLegale, string>
): Metadata {
  const l = langueLegale(locale);
  const titre = `${titrePage} | Aevia`;
  return {
    title: { absolute: titre },
    description: descriptions[l],
    alternates: {
      canonical: urlLegale(page, l),
      languages: {
        ...Object.fromEntries(LANGUES_LEGALES.map((x) => [x, urlLegale(page, x)])),
        "x-default": urlLegale(page, "fr"),
      },
    },
    openGraph: {
      title: titre,
      description: descriptions[l],
      url: urlLegale(page, l),
      locale: ogLocale(l),
      images: [imageOg(l)],
    },
    twitter: carteTwitter(titre, descriptions[l], imageOg(l)),
  };
}
