/*
  Le lien du pied de page vers l'offre « Commerce fondateur », à part de
  lib/offre-fondateur.ts : le pied de page est un composant client, et il
  n'a pas à embarquer les textes complets de l'offre dans cinq langues.
  Le test tests/offre-fondateur.test.mjs vérifie que ces libellés sont ceux
  de `TEXTES_OFFRE[l].lienPied`.
*/
export const LIEN_PIED_OFFRE: Record<string, string> = {
  fr: "Offre fondateur (restaurants)",
  en: "Founding offer (restaurants)",
  es: "Oferta fundador (restaurantes)",
  de: "Gründerangebot (Restaurants)",
  pt: "Oferta fundador (restaurantes)",
};
