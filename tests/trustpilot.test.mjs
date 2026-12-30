/*
  Trustpilot (23/12/2026) : un lien texte dans cinq langues et un `sameAs`.
  Ni script, ni widget, ni note : le profil n'a aucun avis à ce jour.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const T = await import("../lib/avis-trustpilot.ts");
const lire = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const sansCommentaires = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

test("sameAs de l'Organization : Trustpilot ajouté, les autres gardés", () => {
  assert.equal(T.TRUSTPILOT, "https://fr.trustpilot.com/review/aevia.services");
  const layout = lire("app/layout.tsx");
  const sameAs = /\n  sameAs: \[([\s\S]*?)\n  \],/.exec(layout)[1];
  assert.match(sansCommentaires(sameAs), /\bTRUSTPILOT,/);
  for (const u of ["share.google/olhxyISOJZjAame0Q", "annuaire-entreprises.data.gouv.fr", "pappers.fr", "societe.com", "github.com/Maeglin10", "launch.aevia", "inbox.aevia", "security.aevia"]) assert.ok(sameAs.includes(u), u);
});

test("pied de page : lien texte dans chaque langue, nouvel onglet, sans flèche ni chiffre", () => {
  const textes = ["fr", "en", "es", "de", "pt"].map((l) => T.LIEN_TRUSTPILOT[l]);
  assert.equal(new Set(textes).size, 5);
  for (const t of textes) {
    assert.match(t, /Trustpilot$/);
    assert.doesNotMatch(t, /[\d★⭐→↗›»]/u, t);
  }
  const lien = /<a\s+href=\{TRUSTPILOT\}[\s\S]*?<\/a>/.exec(lire("components/SiteFooter.tsx"))?.[0];
  assert.ok(lien, "lien absent du pied de page");
  assert.match(lien, /target="_blank"/);
  assert.match(lien, /rel="noopener"/);
  assert.match(lien, /\{LIEN_TRUSTPILOT\[langue\] \?\? LIEN_TRUSTPILOT\.fr\}/);
  assert.doesNotMatch(lien, /Icon|Arrow|svg|img/i);
});

test("aucun script, widget ni note Trustpilot", () => {
  for (const f of ["app/layout.tsx", "app/[locale]/layout.tsx", "components/SiteFooter.tsx", "next.config.ts"]) {
    assert.doesNotMatch(sansCommentaires(lire(f)), /widget\.trustpilot|trustpilot-widget|tp\.widget|aggregateRating|ratingValue|reviewCount/i, f);
  }
});
