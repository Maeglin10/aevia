import type { MetadataRoute } from "next";

/*
  `x-default` dans le plan de site (23/12/2026) : les pages le déclarent dans
  leur HTML, le plan de site ne le disait pas. Posé en un seul endroit, sur
  chaque entrée qui a une version française, plutôt que famille par famille.
*/
export function avecXDefault(entrees: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return entrees.map((e) => {
    const langues = e.alternates?.languages;
    if (!langues?.fr) return e;
    return { ...e, alternates: { ...e.alternates, languages: { ...langues, "x-default": langues.fr } } };
  });
}
