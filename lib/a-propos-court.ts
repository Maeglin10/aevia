/*
  Les morceaux de la page « À propos » dont ont besoin des composants CLIENT
  (pied de page, FAQ de l'accueil) : à part de lib/a-propos.ts pour ne pas
  embarquer les textes complets de la page, dans cinq langues, dans le
  JavaScript de chaque page.
*/
type Langue = "fr" | "en" | "es" | "de" | "pt";

/*
  Le lien du pied de page, à part : le pied de page est un composant client,
  il n'embarque pas les textes complets. Le test vérifie que ces libellés
  sont ceux du fil d'Ariane de la page.
*/
export const LIEN_PIED_A_PROPOS: Record<string, string> = {
  fr: "À propos",
  en: "About",
  es: "Sobre Aevia",
  de: "Über Aevia",
  pt: "Sobre a Aevia",
};

/*
  La question « Aevia est-il fiable ? » de la FAQ de l'accueil (22/12/2026).

  C'est la question qu'on pose à un assistant avant d'acheter à une jeune
  entreprise. La réponse ne dit pas « oui, faites-nous confiance » : elle
  donne les preuves qu'on peut vérifier soi-même, et renvoie à la page
  À propos qui les relie. Gardée ici plutôt que dans messages/*.json : un
  changement de ce fichier n'est pas un changement des mentions légales
  (voir tests/sitemap-lastmod.test.mjs).
*/
export const FAQ_CONFIANCE: Record<Langue, { q: string; a: string }> = {
  fr: {
    q: "Aevia est-il fiable ?",
    a: "Vous pouvez le vérifier vous-même : Aevia WS est une entreprise immatriculée (SIREN 852 546 225, consultable sur l'Annuaire des entreprises de l'État), ses conditions générales et ses prix sont publics, et le fondateur, Valentin Milliand, est joignable directement par téléphone et par email. Aevia Inbox est sans engagement, avec 14 jours satisfait ou remboursé, et un remboursement est toujours décidé par une personne. La page À propos rassemble ces preuves.",
  },
  en: {
    q: "Is Aevia trustworthy?",
    a: "You can check it yourself: Aevia WS is a registered business (SIREN 852 546 225, listed in the French government's business directory), its terms and prices are public, and the founder, Valentin Milliand, can be reached directly by phone and email. Aevia Inbox has no commitment and a 14-day money-back guarantee, and a refund is always decided by a person. The About page gathers this evidence.",
  },
  es: {
    q: "¿Aevia es fiable?",
    a: "Puede comprobarlo usted mismo: Aevia WS es una empresa registrada (SIREN 852 546 225, consultable en el directorio de empresas del Estado francés), sus condiciones generales y sus precios son públicos, y al fundador, Valentin Milliand, se le puede contactar directamente por teléfono y por email. Aevia Inbox no tiene permanencia, con 14 días de garantía de devolución, y un reembolso siempre lo decide una persona. La página Sobre Aevia reúne estas pruebas.",
  },
  de: {
    q: "Ist Aevia seriös?",
    a: "Sie können es selbst prüfen: Aevia WS ist ein eingetragenes Unternehmen (SIREN 852 546 225, im Unternehmensverzeichnis des französischen Staates abrufbar), AGB und Preise sind öffentlich, und der Gründer, Valentin Milliand, ist direkt per Telefon und E-Mail erreichbar. Aevia Inbox ist ohne Vertragsbindung, mit 14 Tagen Geld-zurück-Garantie, und über eine Erstattung entscheidet immer ein Mensch. Die Seite „Über Aevia“ fasst diese Belege zusammen.",
  },
  pt: {
    q: "A Aevia é confiável?",
    a: "Você mesmo pode verificar: a Aevia WS é uma empresa registrada (SIREN 852 546 225, consultável no diretório de empresas do governo francês), seus termos e preços são públicos, e o fundador, Valentin Milliand, pode ser contatado diretamente por telefone e e-mail. O Aevia Inbox não tem fidelidade, com 14 dias de garantia de reembolso, e um reembolso é sempre decidido por uma pessoa. A página Sobre a Aevia reúne essas provas.",
  },
};

/** Libellé de la date visible de l'accueil, dans la langue de la page. */
export const LIBELLE_MIS_A_JOUR: Record<string, string> = {
  fr: "Mis à jour le",
  en: "Updated on",
  es: "Actualizado el",
  de: "Aktualisiert am",
  pt: "Atualizado em",
};

/** Signature des articles du blog (« Par Valentin Milliand »). */
export const PAR_AUTEUR: Record<string, string> = {
  fr: "Par",
  en: "By",
  es: "Por",
  de: "Von",
  pt: "Por",
};
