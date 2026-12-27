/*
  Le lien vers la page « Aevia est-il fiable ? », à part de lib/fiabilite.ts :
  la FAQ de l'accueil est un composant client et n'embarque pas les textes
  complets de la page dans cinq langues.
*/
export const CHEMIN_FIABILITE = "is-aevia-legit";

export const LIEN_FIABILITE: Record<string, string> = {
  fr: "Aevia est-il fiable ? Les preuves à vérifier",
  en: "Is Aevia legit? The evidence to check",
  es: "¿Es fiable Aevia? Las pruebas que puede comprobar",
  de: "Ist Aevia seriös? Die Belege zum Nachprüfen",
  pt: "A Aevia é confiável? As provas para verificar",
};
