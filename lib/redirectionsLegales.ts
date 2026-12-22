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

/*
  Le flux RSS du blog vit à /<langue>/rss.xml (app/[locale]/rss.xml/route.ts).

  Relevé en production le 22/12/2026 : `aevia.services/rss` répondait 307
  vers `/fr/rss` (le middleware de langue ajoute la langue à tout chemin sans
  point), et `/fr/rss` répondait 404. `/rss.xml` et `/feed.xml`, eux, ne
  passent pas par le middleware (chemin avec un point) : 404 direct. Ce sont
  pourtant les adresses qu'un lecteur de flux essaie en premier.

  - /<langue>/rss, /<langue>/feed, /<langue>/feed.xml → /<langue>/rss.xml ;
  - /rss et /feed (sans langue) : le middleware ajoute la langue du visiteur,
    puis la règle ci-dessus mène au flux dans SA langue ;
  - /rss.xml et /feed.xml (sans langue, hors middleware) → /fr/rss.xml, la
    langue par défaut du hub (x-default).
*/
export function redirectionsRss(): Redirection[] {
  const langues = LANGUES_HUB.join("|");
  return [
    { source: `/:langue(${langues})/:flux(rss|feed|feed\\.xml)`, destination: "/:langue/rss.xml", permanent: true },
    { source: "/:flux(rss\\.xml|feed\\.xml)", destination: "/fr/rss.xml", permanent: true },
  ];
}
