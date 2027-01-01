import { LANGUE_INBOX } from "./besoins";
import { liensComparatifs } from "./comparatifs-court";

/*
  D'un article à la page d'Aevia Inbox qui traite le même sujet (01/01/2027).

  Mesuré dans le HTML du serveur : 18 articles sur la téléphonie, WhatsApp ou
  la boîte partagée ne menaient qu'à l'accueil d'Inbox, à ses tarifs, ou à rien.
  Une ligne sous l'article donne la page qui répond au sujet, pas une liste de
  liens : une page solution (deux au plus), et le comparatif quand l'article
  compare justement ces outils.

  N'y mettre que les articles qui ne lient pas déjà la page dans leur texte
  (tests/maillage.test.mjs le vérifie).
*/
export const SOLUTIONS_INBOX = [
  "standard-telephonique-ia",
  "whatsapp-business",
  "instagram-messenger",
  "reservation-restaurant",
  "boite-mail-partagee",
] as const;
export type SolutionInbox = (typeof SOLUTIONS_INBOX)[number];

export const SOLUTIONS_PAR_ARTICLE: Record<string, SolutionInbox[]> = {
  "agent-vocal-ia-garage-automobile": ["standard-telephonique-ia"],
  "agent-vocal-ia-prise-rendez-vous": ["standard-telephonique-ia"],
  "prise-rendez-vous-ia-cabinet-dentaire": ["standard-telephonique-ia"],
  "combien-coute-agent-telephonique-ia": ["standard-telephonique-ia"],
  "ne-plus-manquer-appels-clients-commerce": ["standard-telephonique-ia"],
  "standard-telephonique-ia-restaurant": ["standard-telephonique-ia", "reservation-restaurant"],
  "standard-telephonique-ia-vs-secretariat-telephonique": ["standard-telephonique-ia"],
  "agence-immobiliere-demandes-de-visite": ["standard-telephonique-ia"],
  "whatsapp-business-guide-pme": ["whatsapp-business"],
  "whatsapp-business-api-ou-application-difference": ["whatsapp-business"],
  "assistant-ia-whatsapp-restaurant": ["whatsapp-business"],
  "chatbot-vs-agent-ia-conversationnel-difference": ["whatsapp-business"],
  "service-client-multilingue-ia-international": ["whatsapp-business"],
  "repondre-automatiquement-instagram-boutique": ["instagram-messenger"],
  "reservations-restaurant-instagram-whatsapp": ["instagram-messenger"],
  "gestion-messages-clients-multicanal": ["boite-mail-partagee"],
  "ia-support-client-pme": ["boite-mail-partagee"],
  "sav-boutique-en-ligne-seul": ["boite-mail-partagee"],
  "alternatives-trengo-respond-io": ["boite-mail-partagee"],
};

const COMPARATIFS_PAR_ARTICLE: Record<string, string[]> = {
  "alternatives-trengo-respond-io": ["trengo", "respond-io"],
};

export const LIBELLES_SOLUTIONS: Record<string, Record<SolutionInbox, string>> = {
  fr: {
    "standard-telephonique-ia": "le standard téléphonique IA d'Aevia Inbox",
    "whatsapp-business": "l'agent IA d'Aevia Inbox sur WhatsApp Business",
    "instagram-messenger": "répondre sur Instagram et Messenger avec Aevia Inbox",
    "reservation-restaurant": "les réservations de restaurant avec Aevia Inbox",
    "boite-mail-partagee": "la boîte mail partagée d'Aevia Inbox",
  },
  en: {
    "standard-telephonique-ia": "AI phone answering with Aevia Inbox",
    "whatsapp-business": "the Aevia Inbox AI agent on WhatsApp Business",
    "instagram-messenger": "replying on Instagram and Messenger with Aevia Inbox",
    "reservation-restaurant": "restaurant bookings with Aevia Inbox",
    "boite-mail-partagee": "the Aevia Inbox shared mailbox",
  },
  es: {
    "standard-telephonique-ia": "la centralita telefónica con IA de Aevia Inbox",
    "whatsapp-business": "el agente de IA de Aevia Inbox en WhatsApp Business",
    "instagram-messenger": "responder en Instagram y Messenger con Aevia Inbox",
    "reservation-restaurant": "las reservas de restaurante con Aevia Inbox",
    "boite-mail-partagee": "el buzón de correo compartido de Aevia Inbox",
  },
  // Inbox n'existe pas en allemand : le lien mène à l'anglais, et le dit.
  de: {
    "standard-telephonique-ia": "die KI-Telefonzentrale von Aevia Inbox (auf Englisch)",
    "whatsapp-business": "der KI-Agent von Aevia Inbox für WhatsApp Business (auf Englisch)",
    "instagram-messenger": "Antworten auf Instagram und Messenger mit Aevia Inbox (auf Englisch)",
    "reservation-restaurant": "Restaurant-Reservierungen mit Aevia Inbox (auf Englisch)",
    "boite-mail-partagee": "das gemeinsame E-Mail-Postfach von Aevia Inbox (auf Englisch)",
  },
  pt: {
    "standard-telephonique-ia": "a central telefônica com IA do Aevia Inbox",
    "whatsapp-business": "o agente de IA do Aevia Inbox no WhatsApp Business",
    "instagram-messenger": "responder no Instagram e no Messenger com o Aevia Inbox",
    "reservation-restaurant": "as reservas de restaurante com o Aevia Inbox",
    "boite-mail-partagee": "o e-mail compartilhado do Aevia Inbox",
  },
};

export const LIBELLE_ALLER_PLUS_LOIN: Record<string, string> = {
  fr: "Pour aller plus loin :",
  en: "To go further:",
  es: "Para ir más lejos:",
  de: "Mehr dazu:",
  pt: "Para saber mais:",
};

export type LienProduit = { href: string; texte: string; hrefLang: string };

export function lienSolution(slug: SolutionInbox, langue: string): LienProduit {
  const l = LANGUE_INBOX[langue] ?? "en";
  return {
    href: `https://inbox.aevia.services/${l}/solutions/${slug}`,
    texte: (LIBELLES_SOLUTIONS[langue] ?? LIBELLES_SOLUTIONS.en)[slug],
    hrefLang: l === "pt-br" ? "pt-BR" : l,
  };
}

/** Les liens affichés sous l'article ; vide quand le sujet n'est pas traité par Inbox. */
export function liensProduitArticle(slug: string, langue: string): LienProduit[] {
  const comparatifs = COMPARATIFS_PAR_ARTICLE[slug] ?? [];
  return [
    ...(SOLUTIONS_PAR_ARTICLE[slug] ?? []).map((s) => lienSolution(s, langue)),
    // Vide hors du français et de l'anglais : les comparatifs n'existent que là.
    ...liensComparatifs(langue)
      .filter((c) => comparatifs.some((x) => c.href.endsWith(`/vs/${x}`)))
      .map((c) => ({ ...c, hrefLang: langue })),
  ];
}

/*
  Sous chaque comparatif (/vs, composant client) : la page solution la plus
  proche et, pour Trengo et respond.io, l'article qui les compare. Le titre de
  l'article est recopié ici pour ne pas embarquer tous les articles dans le
  navigateur ; le test vérifie que l'article existe.
*/
const SOLUTION_PAR_COMPARATIF: Record<string, SolutionInbox> = {
  intercom: "boite-mail-partagee",
  zendesk: "boite-mail-partagee",
  hubspot: "boite-mail-partagee",
  manychat: "instagram-messenger",
  "respond-io": "whatsapp-business",
  trengo: "whatsapp-business",
};
const ARTICLE_ALTERNATIVES = {
  slug: "alternatives-trengo-respond-io",
  texte: {
    fr: "cinq alternatives à Trengo et respond.io comparées",
    en: "five alternatives to Trengo and respond.io compared",
  },
};

export function liensSousComparatif(concurrent: string, langue: "fr" | "en"): LienProduit[] {
  const solution = SOLUTION_PAR_COMPARATIF[concurrent];
  return [
    ...(solution ? [lienSolution(solution, langue)] : []),
    ...(["trengo", "respond-io"].includes(concurrent)
      ? [{ href: `/${langue}/blog/${ARTICLE_ALTERNATIVES.slug}`, texte: ARTICLE_ALTERNATIVES.texte[langue], hrefLang: langue }]
      : []),
  ];
}

export const LIBELLE_A_LIRE: Record<"fr" | "en", string> = { fr: "À lire aussi :", en: "See also:" };
