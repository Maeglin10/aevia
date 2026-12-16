/*
  Offre « Commerce fondateur » (13/12/2026) : une annonce publique qui
  reprend la clause de l'article 6 des CGV d'Inbox. Une offre publiée qui
  dérive du contrat est une promesse fausse ; ces tests figent les faits.

  - Chaque langue porte exactement les nombres du français (pas un de plus).
  - Aucun prix de formule ne change : ceux de la page sont ceux des
    comparatifs (`INBOX_TARIFS`), source unique.
  - Les mots qui disent « un seul avantage » et « non cumulable » sont là.
  - Les pages, le plan de site, le pied de page et llms.txt y mènent.
  - Le comparatif HubSpot ne prétend plus « pas de frais d'onboarding ».
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const O = await import("../lib/offre-fondateur.ts");
const { LIEN_PIED_OFFRE } = await import("../lib/offre-fondateur-lien.ts");
const { VS_PAGES } = await import("../lib/vs-content.ts");

const lire = (chemin) => readFileSync(new URL(`../${chemin}`, import.meta.url), "utf8");

/**
 * Tous les nombres d'un texte, séparateurs de milliers retirés (2 000, 2,000,
 * 2.000 → 2000). Un séparateur n'est accepté que suivi de trois chiffres : une
 * énumération « 199, 399 » reste deux nombres.
 */
function nombres(valeur) {
  const texte = JSON.stringify(valeur);
  return (texte.match(/\d+(?:[ .,  ]\d{3}(?!\d))*/g) ?? [])
    .map((n) => n.replace(/[ .,  ]/g, ""))
    .sort();
}

test("les cinq langues existent et portent les mêmes nombres que le français", () => {
  assert.deepEqual([...O.LANGUES_OFFRE], ["fr", "en", "es", "de", "pt"]);
  const ref = nombres(O.TEXTES_OFFRE.fr);
  for (const l of O.LANGUES_OFFRE) {
    // Les dates s'écrivent en lettres : seul le jour et l'année restent.
    assert.deepEqual(nombres(O.TEXTES_OFFRE[l]), ref, `nombres de ${l}`);
  }
});

test("les faits chiffrés sont ceux de la clause et de la décision", () => {
  assert.deepEqual(
    { ...O.FAITS_OFFRE },
    {
      garantieJours: 30,
      garantieStandardJours: 14,
      placesParVille: 10,
      miseEnServiceEur: 100,
      launchEssentielEur: 599,
      maintenanceLaunchEurMois: 20,
    },
  );
  const fr = JSON.stringify(O.TEXTES_OFFRE.fr);
  for (const attendu of ["30 jours", "14 jours", "10 places", "100 €", "599 €", "20 €/mois"]) {
    assert.ok(fr.includes(attendu), `le français dit « ${attendu} »`);
  }
});

/*
  Le « prix garanti 12 mois » n'est pas dans l'article 6 des CGV et n'a pas
  reçu de feu vert : retiré le 13/12/2026. L'offre publique = l'article 6.
  Ce test interdit son retour dans la page, le JSON-LD, llms et les articles.
*/
test("aucun « prix garanti 12 mois » : l'offre publique s'en tient à l'article 6", () => {
  const promesse = /\b12\s*(mois|months|meses|Monate)\b|douze mois|twelve months|price lock|locked for|Preisgarantie|garantierter Gründerpreis|prix fondateur garanti|precio fundador|preço de fundador/i;
  const textes = {
    offre: JSON.stringify(O.TEXTES_OFFRE),
    jsonLd: JSON.stringify(O.LANGUES_OFFRE.map((l) => O.jsonLdOffre(l))),
    llmsSections: O.sectionsLlms(),
    llms: lire("app/llms.txt/route.ts"),
    llmsFull: lire("app/llms-full.txt/route.ts"),
    whatsapp: lire("lib/articles-1213/assistant-whatsapp-restaurant.ts").replace(/\/\*[\s\S]*?\*\//g, ""),
    shopify: lire("lib/articles-1213/chatbot-shopify.ts"),
    instagram: lire("lib/articles-1213/instagram-boutique.ts"),
  };
  for (const [nom, t] of Object.entries(textes)) assert.doesNotMatch(t, promesse, nom);
  for (const l of O.LANGUES_OFFRE) assert.equal(O.TEXTES_OFFRE[l].avantages.length, 2, l);
});

test("les prix affichés sont ceux de la grille des comparatifs (aucun prix ne change)", () => {
  const grille = VS_PAGES[0].copy.fr.pricingAevia;
  const page = O.TEXTES_OFFRE.fr.formules;
  assert.deepEqual(
    page.map((f) => [f.plan, f.prix, f.note]),
    grille.map((g) => [g.plan, g.price, g.note]),
  );
  const en = O.TEXTES_OFFRE.en.formules;
  const grilleEn = VS_PAGES[0].copy.en.pricingAevia;
  assert.deepEqual(en.map((f) => [f.plan, f.prix, f.note]), grilleEn.map((g) => [g.plan, g.price, g.note]));
});

test("un seul avantage, non cumulable, non convertible — dans chaque langue", () => {
  const motifs = {
    fr: [/un seul/i, /ne se cumulent pas/i, /argent/i],
    en: [/only one/i, /cannot be combined/i, /cash/i],
    es: [/solo una/i, /no son acumulables/i, /dinero/i],
    de: [/nur einen/i, /nicht kombinierbar/i, /geld/i],
    pt: [/só uma/i, /não são cumulativas/i, /dinheiro/i],
  };
  for (const [l, liste] of Object.entries(motifs)) {
    const t = JSON.stringify(O.TEXTES_OFFRE[l]);
    for (const m of liste) assert.match(t, m, `${l} : ${m}`);
  }
});

// Propriétés de l'Offer vérifiées une à une sur schema.org/Offer.
const ProprietesOffer = new Set(["@type", "@id", "name", "description", "url", "validFrom", "category", "areaServed", "seller", "itemOffered", "priceSpecification"]);

test("le JSON-LD est une Offer datée, bornée, rattachée à l'organisation, avec sa FAQ", () => {
  for (const l of O.LANGUES_OFFRE) {
    const g = O.jsonLdOffre(l)["@graph"];
    const offre = g.find((n) => n["@type"] === "Offer");
    const faq = g.find((n) => n["@type"] === "FAQPage");
    assert.equal(offre.validFrom, "2026-12-13");
    // Rien dans le produit ne porte une disponibilité limitée (arbitrage du 14/12).
    assert.equal(offre.availability, undefined);
    // `eligibleCustomerType` attend un BusinessEntityType (GoodRelations) ;
    // schema.org/Business n'en est pas un : propriété retirée (point 11).
    assert.equal(offre.eligibleCustomerType, undefined);
    assert.deepEqual(Object.keys(offre).filter((k) => !ProprietesOffer.has(k)), [], "propriétés hors liste");
    assert.equal(offre.seller["@id"], "https://aevia.services/#organization");
    assert.equal(offre.url, `https://aevia.services/${l}/founder-offer`);
    assert.equal(offre.priceSpecification.minPrice, 79);
    assert.equal(offre.priceSpecification.maxPrice, 999);
    assert.equal(faq.mainEntity.length, O.TEXTES_OFFRE[l].faq.length);
  }
});

test("la page est un composant serveur, avec canonique, hreflang et JSON-LD", () => {
  const page = lire("app/[locale]/founder-offer/page.tsx");
  assert.doesNotMatch(page, /^"use client"/m);
  assert.match(page, /canonical: urlOffre\(locale\)/);
  assert.match(page, /application\/ld\+json/);
  assert.match(page, /"x-default": urlOffre\("fr"\)/);
});

test("accueil, pied de page, plan de site et llms.txt mènent à l'offre", () => {
  assert.match(lire("app/[locale]/page.tsx"), /CHEMIN_OFFRE/);
  assert.match(lire("components/SiteFooter.tsx"), /founder-offer/);
  assert.match(lire("app/sitemap.ts"), /urlOffre\(locale\)/);
  assert.match(lire("app/llms.txt/route.ts"), /sectionsLlms\(\)/);
  assert.match(lire("app/llms-full.txt/route.ts"), /sectionsLlms\(\)/);
  for (const l of O.LANGUES_OFFRE) assert.equal(LIEN_PIED_OFFRE[l], O.TEXTES_OFFRE[l].lienPied);
  const llms = O.sectionsLlms();
  assert.match(llms, /Commerce fondateur/);
  assert.match(llms, /30 jours/);
  assert.match(llms, /en préparation/);
});

test("Shopify App Store : jamais annoncée comme publiée", () => {
  const tout = JSON.stringify([O.TEXTES_OFFRE, O.TEXTES_PRET]) + O.sectionsLlms();
  assert.doesNotMatch(tout, /disponible sur le Shopify App Store|available on the Shopify App Store|publiée sur le Shopify/i);
  for (const l of O.LANGUES_OFFRE) assert.match(O.TEXTES_PRET[l].ecommerce.join(" "), /Shopify App Store/);
});

test("comparatif HubSpot : la mise en service de 100 € est dite, plus de « pas de frais d'onboarding »", () => {
  const hubspot = VS_PAGES.find((p) => p.slug === "hubspot");
  const fr = JSON.stringify(hubspot.copy.fr);
  const en = JSON.stringify(hubspot.copy.en);
  assert.doesNotMatch(fr, /pas de frais d'onboarding/i);
  assert.doesNotMatch(en, /no onboarding fees/i);
  assert.match(hubspot.copy.fr.positioningAevia, /100 €/);
  assert.match(hubspot.copy.en.positioningAevia, /€100/);
});

test("le bouton « Voir les tarifs Aevia » mène à la page Tarifs, pas au contact", () => {
  const page = lire("app/[locale]/vs/[competitor]/page.tsx");
  assert.match(page, /const tarifs = `https:\/\/inbox\.aevia\.services\/\$\{lang\}\/pricing`/);
  assert.match(page, /href=\{tarifs\}[\s\S]{0,300}\{copy\.ctaPrimary\}/);
});

test("aucune mention d'aevia.io ni du compte @aeviaio", () => {
  for (const f of ["app/[locale]/layout.tsx", "app/layout.tsx", "app/llms.txt/route.ts", "app/llms-full.txt/route.ts", "lib/offre-fondateur.ts"]) {
    assert.doesNotMatch(lire(f), /aevia\.io\b|@aeviaio|@aevia_io/, f);
  }
});

/*
  Shopify (arbitrage du 14/12/2026) : la connexion se met en place avec le
  commerçant au démarrage ; l'application Shopify App Store est en
  préparation. Plus de « incluse dans la formule Business (399 €) », plus de
  « Starter/Growth/Pro ne lisent pas les commandes », plus de « prêt
  aujourd'hui ». Le test lit chaque phrase qui parle de Shopify.
*/
test("Shopify : mise en place au démarrage, jamais rattachée à la formule Business", () => {
  const sansCommentaires = (t) => t.replace(/\/\*[\s\S]*?\*\//g, "");
  const sources = {
    offre: JSON.stringify([O.TEXTES_OFFRE, O.TEXTES_PRET]) + O.sectionsLlms(),
    llms: lire("app/llms.txt/route.ts"),
    llmsFull: lire("app/llms-full.txt/route.ts"),
    pilier: sansCommentaires(lire("lib/articles-1213/chatbot-shopify.ts")),
    whatsappBoutique: sansCommentaires(lire("lib/blog-posts-2026.ts")) + lire("lib/blog-i18n/de-4.ts") + lire("lib/blog-i18n/pt-4.ts"),
  };
  for (const [nom, t] of Object.entries(sources)) {
    const phrases = t.split(/(?<=[.!?;])\s+|\n/).filter((p) => /Shopify/.test(p));
    for (const p of phrases) {
      assert.doesNotMatch(p, /(?<!Founding )\bBusiness\b(?! Profile)/, `${nom} : « ${p.slice(0, 120)} »`);
      assert.doesNotMatch(p, /sans lire les commandes|without reading orders|sin leer los pedidos|ohne Bestellungen zu lesen|sem ler os pedidos/i, nom);
    }
    assert.doesNotMatch(t, /prêt aujourd'hui|ready today|listo hoy|heute einsatzbereit|pronto hoje/i, nom);
  }
  for (const l of O.LANGUES_OFFRE) {
    assert.match(O.TEXTES_PRET[l].ecommerce.join(" "), /démarrage|when you start|al empezar|beim Start|no início/, l);
  }
});

/*
  Suivi de commande (revue Fable, point 5) : partout où le hub le promet aux
  IA ou à l'accueil, il dit la vérification réelle du code
  (`trouverCommandeProuvee`) : numéro de commande ET e-mail ou téléphone de
  la commande. Un numéro seul livrerait l'adresse d'un client à n'importe qui.
*/
test("suivi de commande : numéro ET e-mail ou téléphone, partout où il est promis", () => {
  const fr = [O.sectionsLlms(), lire("app/llms.txt/route.ts"), lire("app/llms-full.txt/route.ts"), JSON.stringify(O.TEXTES_PRET.fr), JSON.stringify(O.TEXTES_OFFRE.fr)].join("\n");
  const phrases = fr.split(/(?<=[.!?])\s+|\n|","/).filter((p) => /suivi (de|d'une) commande/i.test(p));
  assert.ok(phrases.length >= 4, `trop peu de phrases trouvées (${phrases.length})`);
  for (const p of phrases) assert.match(p, /numéro de commande et de l'e-mail ou du téléphone/, p.slice(0, 160));
  const motifs = { en: /order number and the order's email or phone/, es: /número de pedido y el correo o el teléfono/, de: /Bestellnummer und der E-Mail-Adresse oder Telefonnummer/, pt: /número do pedido e o e-mail ou o telefone/ };
  for (const [l, m] of Object.entries(motifs)) assert.match(O.TEXTES_PRET[l].ecommerce.join(" "), m, l);
});

/*
  Offre sans mécanisme (revue Fable, point 10, arbitrage du 14/12/2026) :
  aucun code promo ni compteur de places ne porte l'offre. Le seul parcours
  est d'écrire ou d'appeler AVANT de souscrire ; un abonnement pris seul en
  ligne n'y donne pas droit. Le site offert est un site vitrine de niveau
  Launch Essentiel : la réservation en ligne relève de Launch Pro, non
  comprise (lib/geo/faitsAevia.ts de skylaunch).
*/
test("offre fondateur : parcours unique par contact, site Launch Essentiel sans réservation", () => {
  const pasSeul = {
    fr: /ne donne pas droit à l'offre/,
    en: /does not qualify for the offer/,
    es: /no da derecho a la oferta/,
    de: /berechtigt nicht zum Angebot/,
    pt: /não dá direito à oferta/,
  };
  const sansResa = {
    fr: /réservation en ligne relève de la formule Launch Pro et n'est pas comprise/,
    en: /Online booking belongs to the Launch Pro plan and is not included/,
    es: /reservas en línea corresponden al plan Launch Pro y no están incluidas/,
    de: /Online-Reservierungen gehören zum Tarif Launch Pro und sind nicht enthalten/,
    pt: /reservas online fazem parte do plano Launch Pro e não estão incluídas/,
  };
  for (const l of O.LANGUES_OFFRE) {
    const t = O.TEXTES_OFFRE[l];
    assert.match(t.comment[0], /\+33 7 43 75 19 80/, l);
    assert.match(t.comment.join(" "), pasSeul[l], l);
    assert.match(t.choix[1].texte, sansResa[l], l);
    assert.equal("boutonTarifs" in t, false, `${l} : plus de bouton tarifs dans l'en-tête`);
  }
  const tout = JSON.stringify(O.TEXTES_OFFRE) + O.sectionsLlms();
  assert.doesNotMatch(tout, /à la souscription|when you subscribe,|al contratar,|beim Abschluss wählen|na assinatura,/i);
  assert.doesNotMatch(tout, /jusqu'à la formule Essentiel|up to (and including )?the Essentiel plan|hasta el plan Essentiel|bis (einschließlich|zum) Tarif Essentiel|até o plano Essentiel/);
  assert.doesNotMatch(tout, /Réserver une place|Book a place|Reservar una plaza|Platz reservieren|Reservar uma vaga/);
  assert.match(O.sectionsLlms(), /Launch Pro/);
  assert.match(O.sectionsLlms(), /ne donne pas droit à l'offre/);
  assert.doesNotMatch(lire("app/[locale]/founder-offer/page.tsx"), /boutonTarifs/);
});
