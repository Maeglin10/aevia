/*
  Liens du pied de page vers les comparatifs et la page Amazon / Mercado Libre
  (23/12/2026) : ces 17 pages du plan de site n'avaient aucun lien entrant.
  À part de lib/vs-content.ts : le pied de page est un composant client, il
  n'embarque pas les textes des comparatifs. tests/maillage.test.mjs vérifie
  que cette liste est celle des comparatifs indexables, langue par langue.
*/
export const LIBELLE_COMPARATIFS: Record<string, string> = { fr: "Comparatifs", en: "Comparisons" };

const COMPARATIFS = [
  { slug: "intercom", nom: "Intercom" },
  { slug: "zendesk", nom: "Zendesk" },
  { slug: "hubspot", nom: "HubSpot" },
  { slug: "manychat", nom: "Manychat" },
  { slug: "respond-io", nom: "Respond.io" },
  { slug: "trengo", nom: "Trengo" },
];

/** Vide dans une langue sans comparatif : /es, /de et /pt servent le français en `noindex`. */
export const liensComparatifs = (langue: string) =>
  LIBELLE_COMPARATIFS[langue]
    ? COMPARATIFS.map(({ slug, nom }) => ({ href: `/${langue}/vs/${slug}`, texte: `Aevia vs ${nom}` }))
    : [];

export const LIEN_MARKETPLACES = { chemin: "amazon-mercado-libre", texte: "Amazon & Mercado Libre" };
