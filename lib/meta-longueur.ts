/*
  Longueur des <title> et des descriptions (audit du 23/12/2026).

  83 titres d'articles dépassaient 70 caractères et 120 descriptions 170 : le
  moteur coupe alors où il veut. On raccourcit la MÉTADONNÉE seulement ; le
  titre affiché (H1) et le chapeau de l'article ne changent pas.
*/
export const TITRE_MAX = 70;
export const DESCRIPTION_MAX = 170;

// Mots-outils qui ne peuvent pas terminer un texte coupé (cinq langues).
const MOTS_OUTILS = new Set(
  ("à a au aux avec ce ces chez comment dans de des du en et la le les leur mais ne on ou où par pas plus pour que quand qui sa sans ses si son sous sur un une vos votre vous " +
    "an and are as at by for from how in into is it its no not of on or our so that the to what when which while with without you your " +
    "al como con cómo cuando del el ella es está las lo los más mi muy ni o para pero por porque qué se según sin su sus tu tus una y " +
    "am auf aus bei bis das dass dem den der die ein eine einem einen einer es für ihr ihre ihrem ihren im ist mit nach nicht ob oder ohne sie sich so und vom von vor was wenn wie zu zum zur " +
    "ao aos as com da das do dos e em isso mais mas na nas no nos não os para pela pelo por quando sem seu seus sua suas um uma você à às").split(" "),
);

function coupeAuMot(texte: string, max: number): string {
  let coupe = texte.slice(0, max); // une place reste pour « … »
  coupe = coupe.slice(0, coupe.lastIndexOf(" "));
  for (;;) {
    coupe = coupe.replace(/[\s,;:.!?¿¡(«“„"'’–—-]+$/u, "");
    const espace = coupe.lastIndexOf(" ");
    if (espace < 0 || !MOTS_OUTILS.has(coupe.slice(espace + 1).toLowerCase().replace(/^[^\p{L}]+/u, ""))) return `${coupe}…`;
    coupe = coupe.slice(0, espace);
  }
}

/** La plus longue partie du titre qui finit sur un séparateur et tient dans `max`. */
function avantSeparateur(titre: string, separateur: RegExp, max: number): string {
  let partie = "";
  for (const m of titre.matchAll(separateur)) {
    const debut = titre.slice(0, m.index) + (m[0].startsWith("?") ? "?" : "");
    if (debut.length <= max) partie = debut;
  }
  return partie;
}

/** Titre : la partie avant « : », « — », « ? » puis « , » si elle se suffit, sinon coupe au mot. */
export function titreCourt(titre: string, max = TITRE_MAX): string {
  if (titre.length <= max) return titre;
  const forte = avantSeparateur(titre, /\s?:\s|\s[\u2013\u2014]\s|\?\s/g, max);
  if (forte.length >= 35) return forte;
  const virgule = avantSeparateur(titre, /,\s/g, max);
  return virgule.length >= 40 ? virgule : coupeAuMot(titre, max);
}

/** Description : les phrases entières qui tiennent, sinon coupe au mot. */
export function descriptionCourte(texte: string, max = DESCRIPTION_MAX): string {
  if (texte.length <= max) return texte;
  let phrases = "";
  for (const m of texte.matchAll(/(?<!\d)[.!?](?=\s)/g)) {
    const partie = texte.slice(0, m.index + 1);
    if (partie.length <= max) phrases = partie;
  }
  return phrases.length >= 100 ? phrases : coupeAuMot(texte, max);
}
