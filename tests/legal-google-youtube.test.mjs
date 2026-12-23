/*
  Pages légales : ce que la vérification OAuth de Google compare à notre écran
  de consentement.

  Constat du 2026-12-10 : la politique de confidentialité affirmait, dans les
  cinq langues, « ne demandons aucun périmètre sensible ou restreint ». C'était
  faux — l'app Aevia Inbox (projet Google Cloud `aevia-ws`) demande quatre
  portées sensibles — et une politique qui contredit l'écran de consentement
  fait refuser la vérification.

  Ces tests gardent trois choses :
   1. l'affirmation fausse ne revient pas ;
   2. la liste publiée est EXACTEMENT celle de la console (ajouter ou retirer
      une portée dans la console sans toucher à la politique casse ce test —
      c'est voulu : les deux doivent bouger ensemble) ;
   3. les mentions exigées par les YouTube API Services Developer Policies
      (III.A) sont présentes, avec de vrais liens, dans les deux pages.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const LEGAL = join(RACINE, "app", "[locale]", "legal");
const { PRIVACY_CONTENT } = await import("../app/[locale]/legal/privacy/content.ts");
const { TERMS_CONTENT } = await import("../app/[locale]/legal/terms/content.ts");

const LANGUES = ["fr", "en", "es", "de", "pt"];

/** Relevé dans la console Google Cloud (écran de consentement) le 2026-12-10. */
const PORTEES_CONSOLE = [
  "analytics.readonly",
  "calendar.events",
  "drive.file",
  "webmasters.readonly",
  "youtube.readonly",
  "youtube.upload",
].map((p) => `https://www.googleapis.com/auth/${p}`);

test("les deux pages existent dans les cinq langues", () => {
  assert.deepEqual(Object.keys(PRIVACY_CONTENT).sort(), [...LANGUES].sort());
  assert.deepEqual(Object.keys(TERMS_CONTENT).sort(), [...LANGUES].sort());
});

test("plus aucune langue n'affirme qu'aucune portée sensible n'est demandée", () => {
  const FAUX = [
    /aucun périmètre/i,
    /no sensitive( or restricted)? scope/i,
    /ningún ámbito/i,
    /kein(en)? sensib/i,
    /(nenhum|qualquer) âmbito/i,
  ];
  for (const l of LANGUES) {
    const texte = JSON.stringify(PRIVACY_CONTENT[l]);
    for (const motif of FAUX) assert.doesNotMatch(texte, motif, l);
  }
});

test("la liste des portées Google publiée est exactement celle de la console", () => {
  for (const l of LANGUES) {
    const { scopes38 } = PRIVACY_CONTENT[l].s3;
    assert.deepEqual(scopes38.map((s) => s.scope).sort(), PORTEES_CONSOLE, l);
    for (const s of scopes38) {
      assert.ok(s.use.length > 40, `${l} ${s.scope} : usage non décrit`);
      assert.ok(s.category, `${l} ${s.scope} : catégorie absente`);
    }
    // Quatre sensibles, deux non sensibles : deux libellés distincts par langue.
    const categories = scopes38.map((s) => s.category);
    assert.equal(new Set(categories).size, 2, l);
    assert.equal(categories.filter((c) => c === categories[0]).length, 4, l);
  }
});

test("la section YouTube API Services est complète dans chaque langue", () => {
  for (const l of LANGUES) {
    const { h39, yt } = PRIVACY_CONTENT[l].s3;
    assert.match(h39, /YouTube API Services/, l);
    assert.match(yt.uses, /YouTube API Services/, l);
    assert.equal(yt.dataItems.length, 3, l);
    for (const cle of ["termsLabel", "privacyLabel", "use", "share", "revokePre", "revokeLabel", "contact"]) {
      assert.ok(yt[cle]?.trim(), `${l} : ${cle} vide`);
    }
    assert.match(yt.revokePost, /https:\/\/security\.google\.com\/settings\/security\/permissions/, l);
    // Les deux délais des règles YouTube : 7 jours (déconnexion), 30 jours (révocation côté Google).
    assert.match(yt.retention, /\b7\b/, l);
    assert.match(yt.retention, /\b30\b/, l);
    // Et la ligne correspondante du tableau des durées de conservation.
    assert.ok(PRIVACY_CONTENT[l].s5.rows.some(([cat]) => /YouTube/.test(cat)), l);
  }
});

test("les CGU font accepter les Conditions d'utilisation de YouTube, dans chaque langue", () => {
  for (const l of LANGUES) {
    const y = TERMS_CONTENT[l].s6.youtube;
    assert.match(y.pre, /YouTube/, l);
    assert.ok(y.label.trim() && y.privacyLabel.trim(), l);
    assert.match(y.mid, /https:\/\/www\.youtube\.com\/t\/terms/, l);
  }
});

test("les pages rendent ces mentions avec de vrais liens", () => {
  const confidentialite = readFileSync(join(LEGAL, "privacy", "page.tsx"), "utf8");
  for (const lien of [
    'href="https://www.youtube.com/t/terms"',
    'href="https://policies.google.com/privacy"',
    'href="https://security.google.com/settings/security/permissions"',
    "c.s3.scopes38.map",
    "c.s3.yt.retention",
  ]) {
    assert.ok(confidentialite.includes(lien), `confidentialité : ${lien}`);
  }
  const cgu = readFileSync(join(LEGAL, "terms", "page.tsx"), "utf8");
  assert.ok(cgu.includes('href="https://www.youtube.com/t/terms"'), "CGU : lien YouTube");
  assert.ok(cgu.includes("c.s6.youtube.pre"), "CGU : clause YouTube non rendue");
});

test("les deux pages portent la date de cette mise à jour", () => {
  for (const l of LANGUES) {
    // La politique a été remise à jour le 13/12 (clauses TikTok, Shopify,
    // Amazon, Meta… — voir legal-plateformes.test.mjs), puis le 14/12 (Amazon
    // et Mercado Libre séparés), puis le 22/12 (mesure de nos propres
    // publicités, voir conversions-aevia.test.mjs), puis le 23/12
    // (sous-traitants, voir legal-sous-traitants.test.mjs). Les CGU, du 10/12,
    // passent au 23/12 : l'adresse du siège y renvoie aux mentions légales.
    assert.match(PRIVACY_CONTENT[l].lastUpdated, /23.*2026/, l);
    assert.match(TERMS_CONTENT[l].lastUpdated, /23.*2026/, l);
  }
});
