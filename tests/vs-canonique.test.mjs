/*
  Les pages comparatives /<langue>/vs/<concurrent> n'ont de texte qu'en
  français ; les autres langues affichent ce texte en repli. Mesuré le
  2026-12-13 : chacune se déclarait canonique et indexable (quatre duplicata
  français par comparatif). Une langue sans texte désigne la version qui
  existe ; une langue qui a son texte garde sa propre canonique.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const { VS_PAGES, canoniqueVs } = await import("../lib/vs-content.ts");

test("une langue sans texte renvoie vers la version française", () => {
  for (const entry of VS_PAGES) {
    const langues = Object.keys(entry.copy);
    for (const l of ["fr", "en", "es", "de", "pt"]) {
      const attendu = `https://aevia.services/${langues.includes(l) ? l : "fr"}/vs/${entry.slug}`;
      assert.equal(canoniqueVs(entry.slug, l, langues), attendu, `${l}/${entry.slug}`);
    }
  }
});

test("une langue qui a son texte garde sa propre canonique", () => {
  assert.equal(canoniqueVs("x", "en", ["fr", "en"]), "https://aevia.services/en/vs/x");
});

test("le layout des comparatifs passe par canoniqueVs, pas par l'URL demandée", () => {
  const l = readFileSync(new URL("../app/[locale]/vs/[competitor]/layout.tsx", import.meta.url), "utf8");
  assert.match(l, /canoniqueVs\(competitor, locale, Object\.keys\(entry\.copy\)\)/);
  assert.doesNotMatch(l, /const url = `\$\{BASE\}\/\$\{locale\}\/vs/);
});
