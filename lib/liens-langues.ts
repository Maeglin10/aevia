/*
  La même page dans les autres langues, en vrais liens (01/01/2027).

  Mesuré ce jour en lisant le HTML du serveur : le sélecteur de langue est un
  bouton, aucune page française ne liait l'anglais, l'espagnol, l'allemand ni
  le portugais. Depuis l'accueil /fr (indexé), 246 pages étaient à quatre
  clics ou plus, et seulement par un détour accidentel. Le pied de page porte
  donc un lien par langue, qui marche aussi sans JavaScript.

  Un lien ne mène jamais à une version `noindex` : une page qui n'existe pas
  dans une langue renvoie à l'accueil de cette langue. Module sans import des
  articles : le pied de page est un composant client.
  tests/maillage.test.mjs compare ces règles au plan de site, URL par URL.
*/
export const LANGUES_PIED = [
  { code: "fr", libelle: "Français" },
  { code: "en", libelle: "English" },
  { code: "es", libelle: "Español" },
  { code: "de", libelle: "Deutsch" },
  { code: "pt", libelle: "Português" },
] as const;

export const LIBELLE_LANGUES: Record<string, string> = {
  fr: "Langues", en: "Languages", es: "Idiomas", de: "Sprachen", pt: "Idiomas",
};

/** Articles écrits pour le public français seulement (`seulementEnFrancais`). */
const ARTICLES_FR_SEUL = [
  "audit-securite-site-web-marseille-ia",
  "creer-site-internet-bourg-en-bresse-ia",
  "mentions-obligatoires-carte-restaurant",
  "service-client-ia-lyon-automatisation-pme",
];

/** Les langues où ce chemin (sans préfixe de langue) est une page indexable. */
function languesDuChemin(reste: string): readonly string[] {
  if (/^\/docs(\/|$)/.test(reste)) return ["fr"];
  if (reste.startsWith("/vs/")) return ["fr", "en"];
  if (ARTICLES_FR_SEUL.some((slug) => reste === `/blog/${slug}`)) return ["fr"];
  return LANGUES_PIED.map((l) => l.code);
}

export function liensLangues(chemin: string, langue: string): { code: string; libelle: string; href: string }[] {
  const reste = chemin.replace(/^\/(fr|en|es|de|pt)(?=\/|$)/, "").replace(/\/+$/, "");
  const servies = languesDuChemin(reste);
  return LANGUES_PIED.filter((l) => l.code !== langue).map(({ code, libelle }) => ({
    code,
    libelle,
    href: `/${code}${servies.includes(code) ? reste : ""}`,
  }));
}
