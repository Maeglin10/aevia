/*
  Les pages légales vivent sous /[locale]/legal/<page>. Les adresses courtes
  (/privacy, /fr/privacy, …) répondaient 404 : `/privacy` passait par le
  middleware de langue, qui l'envoyait vers `/fr/privacy`, page inexistante
  (relevé en production le 16/12/2026). Ce sont pourtant les adresses qu'un
  humain tape, ou qu'un formulaire de plateforme (Google, Meta, TikTok,
  Shopify) garde parfois en mémoire.

  Ici, et pas dans next.config.ts : ce fichier n'est pas importable sous
  `node --test` (le greffon next-intl charge @swc/core), celui-ci l'est.
*/
export const PAGES_LEGALES = ["privacy", "terms", "cookies", "mentions"] as const;
export const LANGUES_HUB = ["fr", "en", "es", "de", "pt"] as const;

export type Redirection = { source: string; destination: string; permanent: boolean };

export function redirectionsLegales(): Redirection[] {
  const pages = PAGES_LEGALES.join("|");
  const langues = LANGUES_HUB.join("|");
  return [
    // /fr/privacy → /fr/legal/privacy (la langue est gardée)
    {
      source: `/:langue(${langues})/:page(${pages})`,
      destination: "/:langue/legal/:page",
      permanent: true,
    },
    // /privacy → /legal/privacy ; le middleware ajoute ensuite la langue du visiteur
    {
      source: `/:page(${pages})`,
      destination: "/legal/:page",
      permanent: true,
    },
  ];
}
