/*
  Les pages profondes des trois produits, depuis la page que Google visite.

  Mesuré le 13/11 par l'inspection d'URL : `aevia.services/fr` et `/en` sont
  indexées et explorées ; les pages solutions d'Inbox, le guide des prix de
  Launch et les guides de Security sont « inconnues de Google » ou
  « détectées, non indexées ». Un lien depuis une page qu'il explore est le
  signal qui leur manque.

  Relevé le 20/11 : ces pages n'existaient qu'en français, et l'accueil
  espagnol les annonçait « (en francés) ». Elles existent désormais dans la
  langue du lecteur, et chaque lien mène à SA version :
  - Inbox : /fr, /en, /es, /pt-br (le portugais du hub est brésilien) ;
    l'Inbox n'a pas d'allemand, le lecteur germanophone va vers l'anglais, et
    le lien le dit ;
  - Launch : /<langue>/prix-site-internet, et la démo du thème restaurant
    s'ouvre dans la langue passée par `?lang=` ;
  - Security : /<langue>/guides.
  Le français garde partout son URL historique. Le test
  tests/langues-articles.test.mjs vérifie qu'aucun lien d'une page non
  française ne mène vers du français.
*/
export const LANGUE_INBOX: Record<string, string> = { fr: "fr", en: "en", es: "es", pt: "pt-br", de: "en" };
/** La langue (code du hub) de la page Inbox vers laquelle on envoie. */
const langueAtteinteInbox = (l: string) => (l === "de" ? "en" : l);
/**
 * L'accueil d'Aevia Inbox, dans la langue du lecteur (01/01/2027).
 *
 * Tous les liens du hub visaient la racine `https://inbox.aevia.services`, qui
 * répond 307 vers une langue : Google la dit « inconnue » et n'avait pas relu
 * l'accueil `/fr` depuis le 05/09. On vise la page qui doit sortir sur la
 * requête « Aevia Inbox », sans saut.
 */
export const accueilInbox = (langue: string) => `https://inbox.aevia.services/${LANGUE_INBOX[langue] ?? "en"}`;
const prefixe = (l: string) => (l === "fr" ? "" : `/${l}`);

export type CibleBesoin = { href: string; langue: string };
export const BESOINS: ((langue: string) => CibleBesoin)[] = [
  (l) => ({ href: `https://inbox.aevia.services/${LANGUE_INBOX[l] ?? "en"}/solutions/standard-telephonique-ia`, langue: langueAtteinteInbox(l) }),
  (l) => ({ href: `https://inbox.aevia.services/${LANGUE_INBOX[l] ?? "en"}/solutions/reservation-restaurant`, langue: langueAtteinteInbox(l) }),
  (l) => ({ href: `https://inbox.aevia.services/${LANGUE_INBOX[l] ?? "en"}/solutions/whatsapp-business`, langue: langueAtteinteInbox(l) }),
  (l) => ({ href: `https://inbox.aevia.services/${LANGUE_INBOX[l] ?? "en"}/pricing`, langue: langueAtteinteInbox(l) }),
  (l) => ({ href: `https://launch.aevia.services${prefixe(l)}/prix-site-internet`, langue: l }),
  (l) => ({ href: `https://launch.aevia.services/themes/restaurant${l === "fr" ? "" : `?lang=${l}`}`, langue: l }),
  (l) => ({ href: `https://security.aevia.services${prefixe(l)}/guides/dmarc`, langue: l }),
  (l) => ({ href: `https://security.aevia.services${prefixe(l)}/guides`, langue: l }),
];

/**
 * Les trois liens produit du pied de page (components/SiteFooter.tsx), dans la
 * langue du lecteur. Ici et pas dans le composant : le contrôle des liens
 * externes (tests/liens-externes.test.mjs) les vérifie avec ceux de l'accueil.
 */
export function liensProduitsPied(langue: string): { href: string; cle: "templateShort" | "securityDns" | "inboxSupport" | "inboxAccueil" }[] {
  return [
    // Le nom du produit comme texte du lien, depuis chaque page du hub.
    { href: accueilInbox(langue), cle: "inboxAccueil" },
    { href: "https://launch.aevia.services/themes/modeles", cle: "templateShort" },
    { href: `https://security.aevia.services${prefixe(langue)}/guides`, cle: "securityDns" },
    { href: `https://inbox.aevia.services/${LANGUE_INBOX[langue] ?? "en"}/solutions`, cle: "inboxSupport" },
  ];
}

/**
 * Les pages de prix des trois produits, en tête de l'index du blog (22/12/2026).
 * Avant, l'index ne menait à aucune page produit : un robot arrivé par le blog
 * repartait sans jamais voir un prix.
 */
export function liensProduitsIndexBlog(langue: string): { href: string; cle: "inboxTarifs" | "launchTarifs" | "securityAudit" }[] {
  return [
    { href: `https://inbox.aevia.services/${LANGUE_INBOX[langue] ?? "en"}/pricing`, cle: "inboxTarifs" },
    { href: "https://launch.aevia.services/pricing", cle: "launchTarifs" },
    // L'accueil de Security n'a pas de préfixe de langue (/es, /de… = 404 le 22/12).
    { href: "https://security.aevia.services/", cle: "securityAudit" },
  ];
}
