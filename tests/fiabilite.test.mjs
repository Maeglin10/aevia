/*
  Page « Aevia est-il fiable ? » et fiches d'annuaires (28/12/2026).

  Ce que ces tests figent :
  - la FAQPage est le texte affiché, mot pour mot, et la page est un composant
    serveur ;
  - les cinq langues portent les mêmes nombres et les mêmes liens de preuve ;
  - ce que la page affirme est écrit dans les CGV et la politique de
    confidentialité (14 jours, Francfort, Amsterdam, Stripe) ;
  - l'essai gratuit de 14 jours d'Inbox, la garantie et la mise en service sont
    dits dans les cinq langues ; aucune note, aucun client revendiqué, aucune
    adresse postale ;
  - le `sameAs` ne reçoit que des fiches lues, datées.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const F = await import("../lib/fiabilite.ts");
const C = await import("../lib/fiabilite-court.ts");
const A = await import("../lib/fiches-annuaires.ts");
const { textesAPropos } = await import("../lib/a-propos.ts");
const { default: sitemap } = await import("../app/sitemap.ts");
const lire = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const LANGUES = ["fr", "en", "es", "de", "pt"];
const nombres = (t) => (t.match(/\d+/g) ?? []).sort();
const tout = (l) => JSON.stringify(F.textesFiabilite(l));

test("JSON-LD FAQPage = questions affichées, page rendue par le serveur", () => {
  const page = lire("app/[locale]/is-aevia-legit/page.tsx");
  assert.doesNotMatch(page, /^["']use client["']/m);
  assert.match(page, /\{x\.q\}[\s\S]*\{x\.r\}/);
  for (const l of LANGUES) {
    const t = F.textesFiabilite(l);
    const faq = F.jsonLdFiabilite(l)["@graph"].find((n) => n["@type"] === "FAQPage");
    assert.deepEqual(faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]), t.questions.map((q) => [q.q, q.r]));
    assert.equal(faq.url, F.urlFiabilite(l));
    assert.equal(faq.dateModified, F.DATE_FIABILITE);
  }
});

test("cinq langues : mêmes nombres et mêmes preuves que le français, textes distincts", () => {
  const cibles = (l) => F.textesFiabilite(l).questions.map((q) => (q.liens ?? []).map((x) => x.href.replace(/\/(fr|en|es|de|pt|pt-br)\//, "/")));
  const chiffres = (l) => F.textesFiabilite(l).questions.map((q) => nombres(q.q + q.r));
  for (const l of LANGUES) {
    assert.deepEqual(chiffres(l), chiffres("fr"), l);
    assert.deepEqual(cibles(l), cibles("fr"), l);
    const t = F.textesFiabilite(l);
    assert.ok(`${t.titreMeta} | Aevia`.length <= 60, `${l} : titre trop long`);
    assert.ok(t.descriptionMeta.length <= 155, `${l} : description de ${t.descriptionMeta.length}`);
  }
  assert.equal(new Set(LANGUES.map((l) => F.textesFiabilite(l).h1)).size, 5);
});

test("chaque affirmation se retrouve dans les pages juridiques", () => {
  const cgv = lire("app/[locale]/legal/terms/content.ts");
  const vie = lire("app/[locale]/legal/privacy/content.ts");
  assert.match(cgv, /Dans les 14 premiers jours suivant la première souscription : remboursement intégral/);
  assert.match(cgv, /résilier son abonnement à tout moment/);
  for (const fait of [/région de Francfort, Allemagne/, /centre de données d'Amsterdam/, /traités exclusivement par Stripe/, /PCI DSS niveau 1/, /DPA\) est disponible sur demande à privacy@aevia\.services/]) assert.match(vie, fait);
  const fr = tout("fr");
  for (const mot of ["14 jours", "Francfort", "Amsterdam", "Stripe", "PCI DSS niveau 1", "privacy@aevia.services", "852 546 225"]) assert.ok(fr.includes(mot), mot);
});

test("rien d'inventé : ni note, ni clientèle, ni adresse postale", () => {
  for (const l of LANGUES) {
    const t = tout(l) + JSON.stringify(F.jsonLdFiabilite(l));
    assert.doesNotMatch(t, /aggregateRating|ratingValue|reviewCount|★|\d[\d.,]* ?\/ ?5\b/i, l);
    assert.doesNotMatch(t, /\d+\s*(clients|customers|clientes|Kunden)|nos clients|our customers|nuestros clientes|unsere Kunden|nossos clientes/i, l);
    assert.doesNotMatch(t, /Théodore|Monod|\brue\b/i, l);
  }
});

test("fiches : lues et datées, versées dans le sameAs, aucune adresse d'espace vendeur", () => {
  assert.deepEqual(A.URLS_FICHES, [
    "https://www.g2.com/products/aevia/reviews",
    "https://www.capterra.com/p/10321720/Aevia/",
    "https://www.getapp.com/all-software/a/aevia/",
    "https://www.softwareadvice.com/product/829264-Aevia/",
    "https://alternativeto.net/software/aevia/about/",
    "https://www.crunchbase.com/organization/aevia-f965",
    "https://www.saashub.com/aevia-services",
    "https://www.uneed.best/tool/aevia",
  ]);
  assert.match(lire("lib/fiches-annuaires.ts"), /vérifiées manuellement 2026-12-28 \(anti-robot 403\)/);
  for (const f of A.FICHES_ANNUAIRES) {
    assert.match(f.verifieeLe, /^2026-\d\d-\d\d$/);
    assert.doesNotMatch(f.url, /\/\/(my|vendors?|app|admin)\.|[?&]|vercel\.app/);
  }
  // Les fiches à avis, et elles seules, sont liées depuis la réponse sur les avis.
  for (const l of LANGUES) {
    const liens = F.textesFiabilite(l).questions.flatMap((q) => q.liens ?? []).map((x) => x.href);
    for (const f of A.FICHES_ANNUAIRES) assert.equal(liens.includes(f.url), f.visible, `${l} ${f.nom}`);
    assert.ok(liens.some((u) => u.includes("trustpilot.com")), l);
  }
  assert.match(/\n  sameAs: \[([\s\S]*?)\n  \],/.exec(lire("app/layout.tsx"))[1], /^\s+\.\.\.URLS_FICHES,$/m);
});

test("page trouvable : plan de site, À propos, FAQ de l'accueil, llms.txt", () => {
  const entrees = sitemap();
  for (const l of LANGUES) {
    const e = entrees.find((x) => x.url === `https://aevia.services/${l}/is-aevia-legit`);
    assert.ok(e, l);
    assert.equal(new Date(e.lastModified).toISOString().slice(0, 10), F.DATE_FIABILITE);
    assert.equal(e.alternates.languages.en, F.urlFiabilite("en"));
    assert.ok(textesAPropos(l).sections.some((s) => s.liens?.some((x) => x.href === `/${l}/${C.CHEMIN_FIABILITE}`)), l);
    assert.ok(C.LIEN_FIABILITE[l]);
  }
  assert.match(lire("components/HomeFaq.tsx"), /href=\{`\/\$\{langue\}\/\$\{CHEMIN_FIABILITE\}`\}/);
  assert.match(lire("app/llms.txt/route.ts"), /\/en\/is-aevia-legit/);
});

test("FAQ de l'accueil : essai gratuit, garantie et 100 € ensemble, dans les cinq langues", () => {
  const essai = {
    fr: /14 jours d'essai gratuit dès l'inscription.*14 jours satisfait ou remboursé/,
    en: /14-day free trial from sign-up.*14-day money-back/,
    es: /14 días de prueba gratis desde el registro.*14 días de garantía/,
    de: /14 Tage kostenlos testen ab der Anmeldung.*14 Tagen Geld-zurück/,
    pt: /14 dias de teste grátis a partir do cadastro.*14 dias de garantia/,
  };
  for (const l of LANGUES) {
    const { items } = JSON.parse(lire(`messages/${l}.json`)).faq;
    const a = items.find((x) => /999/.test(x.a)).a;
    assert.match(a, essai[l], l);
    assert.match(a, /€100|100 €/, l);
    assert.doesNotMatch(JSON.stringify(items), /sans carte|no card|without a card|sin tarjeta|ohne Kreditkarte|sem cartão|no setup fee/i, l);
  }
});

test("contact : un <title> propre à chaque langue", () => {
  const titres = [...lire("lib/contact-textes.ts").matchAll(/^\s+titreMeta: "(.+)",$/gm)].map((m) => m[1]);
  assert.equal(titres.length, 5);
  assert.equal(new Set(titres).size, 5, "deux langues partagent leur titre");
  for (const t of titres) assert.ok(t.length <= 60, t);
});

/*
  28/12 : la première version disait qu'Inbox n'avait pas d'essai gratuit.
  C'est faux : la page Tarifs l'affiche et l'inscription crée un compte
  TRIAL de 14 jours. L'essai, la garantie et les frais vont ensemble.
*/
test("essai gratuit 14 jours : page, FAQPage et llms.txt, avec la garantie et les 100 €", () => {
  const essai = {
    fr: /^Oui\. .*gratuitement pendant 14 jours dès l'inscription/,
    en: /^Yes\. .*14-day free trial from sign-up/,
    es: /^Sí\. .*gratis durante 14 días desde el registro/,
    de: /^Ja\. .*ab der Anmeldung 14 Tage kostenlos testen/,
    pt: /^Sim\. .*14 dias de teste grátis a partir do cadastro/,
  };
  for (const l of LANGUES) {
    const faq = F.jsonLdFiabilite(l)["@graph"].find((n) => n["@type"] === "FAQPage");
    const r = faq.mainEntity.map((q) => q.acceptedAnswer.text).filter((t) => essai[l].test(t));
    assert.equal(r.length, 1, l);
    assert.deepEqual(nombres(r[0]), ["100", "14", "14"], l);
    assert.doesNotMatch(tout(l), /sans carte|no card|without a card|sin tarjeta|ohne Kreditkarte|sem cartão|no setup fee|sans frais/i, l);
  }
  assert.match(lire("app/llms.txt/route.ts"), /is-aevia-legit\) : .*14 jours d'essai gratuit dès l'inscription.*100 € de mise en service/);
});
