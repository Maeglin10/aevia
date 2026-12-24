/*
  Politique de confidentialité du hub : les clauses que TikTok, Shopify,
  Amazon, Mercado Libre, LinkedIn, Microsoft et Meta lisent.

  Constat du 2026-12-13 (curl de aevia.services/en/legal/privacy) : aucune
  mention de TikTok, Shopify, Amazon, Mercado Libre ni OpenAI, et aucune
  instruction de suppression des données pour Meta. « LinkedIn » n'y
  apparaissait que par le lien du pied de page, pas dans la politique. Une
  plateforme qui lit cette page pendant sa revue y trouvait une politique muette
  sur ses propres données.

  Ces tests gardent :
   1. la présence de chaque section, dans les cinq langues ;
   2. les liens qui comptent (politique de TikTok, page de suivi Meta) ;
   3. l'honnêteté des engagements chiffrés : la politique ne promet que ce que
      le code d'Aevia Inbox fait. Le délai de 30 jours après livraison des
      données d'acheteur Amazon n'est écrit nulle part dans le code (aucune
      purge des commandes marketplace) : il ne doit pas apparaître ici tant
      qu'une purge testée n'existe pas.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const PAGE = join(RACINE, "app", "[locale]", "legal", "privacy", "page.tsx");
const { PRIVACY_CONTENT } = await import("../app/[locale]/legal/privacy/content.ts");

const LANGUES = ["fr", "en", "es", "de", "pt"];

/**
 * La page de suivi d'une demande de suppression Meta vit sur Inbox
 * (`skybot-inbox-ui/src/app/[locale]/data-deletion`), dont les langues sont
 * fr, en, es, pt et pt-br : pas d'allemand, on renvoie donc vers l'anglais.
 */
const SUIVI_META = {
  fr: "https://inbox.aevia.services/fr/data-deletion",
  en: "https://inbox.aevia.services/en/data-deletion",
  es: "https://inbox.aevia.services/es/data-deletion",
  de: "https://inbox.aevia.services/en/data-deletion",
  pt: "https://inbox.aevia.services/pt/data-deletion",
};

const texte = (l) => JSON.stringify(PRIVACY_CONTENT[l]);

test("chaque langue nomme les plateformes connectées et OpenAI", () => {
  for (const l of LANGUES) {
    const t = texte(l);
    for (const nom of ["TikTok", "Shopify", "Amazon", "Mercado Libre", "OpenAI", "LinkedIn", "Microsoft"]) {
      assert.ok(t.includes(nom), `${l} : ${nom} absent`);
    }
  }
});

test("section IA : fournisseurs nommés, aucun entraînement", () => {
  for (const l of LANGUES) {
    const { h310, ai } = PRIVACY_CONTENT[l].s3;
    assert.ok(h310?.trim(), `${l} : titre IA absent`);
    const tout = [ai.lead, ...ai.items, ai.noTraining].join(" ");
    for (const nom of ["Anthropic", "OpenAI", "Gemini"]) assert.ok(tout.includes(nom), `${l} : ${nom}`);
    assert.ok(ai.noTraining.length > 80, `${l} : clause de non-entraînement trop courte`);
    // OpenAI figure aussi parmi les sous-traitants (section 6) et les transferts (section 7).
    assert.ok(PRIVACY_CONTENT[l].s6.processors.some((p) => /OpenAI/.test(p.name)), `${l} : OpenAI hors section 6`);
    assert.match(PRIVACY_CONTENT[l].s7.p1a, /OpenAI/, l);
  }
});

test("section TikTok : données lues, brouillon, révocation, lien vers la politique de TikTok", () => {
  for (const l of LANGUES) {
    const { h311, tiktok } = PRIVACY_CONTENT[l].s3;
    assert.match(h311, /TikTok/, l);
    assert.equal(tiktok.dataItems.length, 3, l);
    assert.match(tiktok.dataItems.join(" "), /open_id/, l);
    for (const cle of ["intro", "content", "use", "revoke", "privacyPre", "privacyLabel"]) {
      assert.ok(tiktok[cle]?.trim(), `${l} : tiktok.${cle} vide`);
    }
  }
  const page = readFileSync(PAGE, "utf8");
  assert.ok(page.includes('href="https://www.tiktok.com/legal/privacy-policy"'), "lien politique TikTok");
});

test("section Shopify : services, données, transferts, contact, effacement shop/redact", () => {
  for (const l of LANGUES) {
    const { h312, shopify } = PRIVACY_CONTENT[l].s3;
    assert.match(h312, /Shopify/, l);
    for (const cle of ["intro", "services", "dataLead", "use", "transfers", "noContact", "deletion", "contact"]) {
      assert.ok(shopify[cle]?.trim(), `${l} : shopify.${cle} vide`);
    }
    assert.ok(shopify.dataItems.length >= 3, l);
    // Ce que fait le code : jeton effacé à la désinstallation, effacement à
    // réception de shop/redact, que Shopify envoie 48 h après.
    assert.match(shopify.deletion, /shop\/redact/, l);
    assert.match(shopify.deletion, /\b48\b/, l);
  }
});

test("section Amazon et Mercado Libre : usage limité, pas de marketing, aucun délai non tenu", () => {
  for (const l of LANGUES) {
    const { h313, marketplaces } = PRIVACY_CONTENT[l].s3;
    assert.match(h313, /Amazon/, l);
    assert.match(h313, /Mercado Libre/, l);
    for (const cle of ["intro", "sharing", "deletion"]) {
      assert.ok(marketplaces[cle]?.trim(), `${l} : marketplaces.${cle} vide`);
    }
    for (const b of [marketplaces.amazon, marketplaces.mercadoLibre]) {
      assert.ok(b.titre && b.intro && b.dataItems.length >= 2 && b.points.length >= 2, l);
    }
    // Aucune purge à J+30 après livraison dans le code d'Inbox : pas de délai chiffré.
    assert.doesNotMatch(marketplaces.deletion, /\b30\b/, `${l} : délai de 30 jours promis sans purge`);
  }
});

test("section LinkedIn et Microsoft présente", () => {
  for (const l of LANGUES) {
    const { h314, linkedinMicrosoft } = PRIVACY_CONTENT[l].s3;
    assert.match(h314, /LinkedIn/, l);
    assert.match(h314, /Microsoft/, l);
    assert.ok(linkedinMicrosoft.items.length >= 3, l);
  }
});

test("instructions de suppression Meta ouvertes à tous, avec l'adresse de suivi d'Inbox", () => {
  for (const l of LANGUES) {
    const m = PRIVACY_CONTENT[l].s8.metaDeletion;
    assert.ok(m.heading.trim() && m.lead.trim(), l);
    assert.ok(m.steps.length >= 3, `${l} : étapes manquantes`);
    assert.equal(m.statusUrl, SUIVI_META[l], l);
    assert.ok(m.statusPre.trim() && m.emailPre.trim(), l);
  }
  const page = readFileSync(PAGE, "utf8");
  for (const rendu of [
    "c.s3.ai.noTraining",
    "c.s3.tiktok.revoke",
    "c.s3.shopify.deletion",
    "c.s3.marketplaces.deletion",
    "c.s3.linkedinMicrosoft.items",
    "c.s8.metaDeletion.steps",
    "href={c.s8.metaDeletion.statusUrl}",
  ]) {
    assert.ok(page.includes(rendu), `page : ${rendu} non rendu`);
  }
});

test("la politique porte une date postérieure au 14 décembre 2026 (Amazon et Mercado Libre séparés)", () => {
  // 14/12 : Amazon et Mercado Libre séparés ; 22/12 : mesure de nos propres publicités ;
  // 23/12 : sous-traitants ajoutés.
  for (const l of LANGUES) assert.match(PRIVACY_CONTENT[l].lastUpdated, /24.*2026/, l);
});

/*
  Amazon et Mercado Libre SÉPARÉS et alignés sur le code (revue Fable,
  point 2, arbitrage du 14/12/2026 ; skybot-inbox, branche
  marketplace/2026-12-13, docs/chantiers/marketplace/etat-2026-12-13.md) :
  - Amazon : Listings + Orders SANS données personnelles restreintes (pas de
    RDT), aucune API de lecture des messages (relais e-mail seulement),
    réponse automatique refusée par le code (400, `relais_amazon`).
  - Mercado Libre : annonces, questions, messages après-vente, commandes,
    réclamations ; l'acheteur n'est connu que par son identifiant numérique
    (`buyer.id`) ; réponses de l'IA désactivées par défaut ; réclamations
    toujours à un humain.
  L'ancienne clause commune promettait « le nom de l'acheteur lorsque la
  plateforme le fournit » et « les messages que vos acheteurs vous
  adressent » pour les deux plateformes : faux pour Amazon.
*/
test("Amazon et Mercado Libre : deux blocs séparés, chacun fidèle au code", () => {
  const motifs = {
    fr: { aucunePII: /Aucune donnée personnelle d'acheteur/, aucuneAuto: /Aucune réponse automatique/, idNum: /identifiant numérique/, humain: /toujours transmis à une personne/, defaut: /désactivées par défaut/ },
    en: { aucunePII: /No buyer personal data/, aucuneAuto: /No automatic reply/, idNum: /numeric Mercado Libre ID/, humain: /always handed to a person/, defaut: /off by default/ },
    es: { aucunePII: /Ningún dato personal del comprador/, aucuneAuto: /Ninguna respuesta automática/, idNum: /identificador numérico/, humain: /siempre a una persona/, defaut: /desactivadas por defecto/ },
    de: { aucunePII: /Keine personenbezogenen Käuferdaten/, aucuneAuto: /Keine automatische Antwort/, idNum: /numerische Mercado-Libre-Kennung/, humain: /immer an einen Menschen/, defaut: /standardmäßig ausgeschaltet/ },
    pt: { aucunePII: /Nenhum dado pessoal do comprador/, aucuneAuto: /Nenhuma resposta automática/, idNum: /identificador numérico/, humain: /sempre transmitidos a uma pessoa/, defaut: /desativadas por padrão/ },
  };
  for (const l of LANGUES) {
    const { amazon, mercadoLibre } = PRIVACY_CONTENT[l].s3.marketplaces;
    const a = JSON.stringify(amazon);
    const m = JSON.stringify(mercadoLibre);
    assert.match(amazon.titre, /Amazon/, l);
    assert.equal(mercadoLibre.titre, "Mercado Libre", l);
    assert.doesNotMatch(a, /Mercado Libre/, `${l} : le bloc Amazon parle de Mercado Libre`);
    assert.doesNotMatch(m, /Amazon/, `${l} : le bloc Mercado Libre parle d'Amazon`);
    assert.match(a, motifs[l].aucunePII, l);
    assert.match(a, motifs[l].aucuneAuto, l);
    assert.match(a, /FBA/, l);
    assert.match(m, motifs[l].idNum, l);
    assert.match(m, motifs[l].humain, l);
    assert.match(m, motifs[l].defaut, l);
    // Plus de « nom de l'acheteur lorsque la plateforme le fournit ».
    const tout = JSON.stringify(PRIVACY_CONTENT[l].s3.marketplaces);
    assert.doesNotMatch(tout, /lorsque la plateforme le fournit|where the platform provides it|cuando la plataforma lo|sofern die Plattform|quando a plataforma o/, l);
    // Rien n'est soumis aux plateformes : jamais « disponible » ni « validé ».
    assert.doesNotMatch(tout, /disponible sur|available on|validée par|approved by/i, l);
  }
  const page = readFileSync(PAGE, "utf8");
  assert.match(page, /id="amazon-mercado-libre"/);
  assert.match(page, /\["amazon", c\.s3\.marketplaces\.amazon\]/);
  assert.match(page, /\["mercado-libre", c\.s3\.marketplaces\.mercadoLibre\]/);
});
