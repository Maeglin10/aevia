/*
  /privacy et /fr/privacy répondaient 404 en production (16/12/2026) : les pages
  légales vivent sous /[locale]/legal/<page>.

  Ce test échoue si :
  - une page légale redirigée n'existe plus sous app/[locale]/legal/ ;
  - les langues redirigées ne sont plus celles de i18n/routing.ts ;
  - next.config.ts n'applique plus redirectionsLegales().

    npm test
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { PAGES_LEGALES, LANGUES_HUB, redirectionsLegales } = await import("../lib/redirectionsLegales.ts");

test("chaque page redirigée existe sous app/[locale]/legal/", () => {
  for (const page of PAGES_LEGALES) {
    assert.ok(
      existsSync(path.join(RACINE, "app", "[locale]", "legal", page, "page.tsx")),
      `app/[locale]/legal/${page}/page.tsx manquante`,
    );
  }
});

test("les langues redirigées sont celles du routage", () => {
  const routage = readFileSync(path.join(RACINE, "i18n", "routing.ts"), "utf8");
  const ligne = routage.match(/locales:\s*\[([^\]]*)\]/);
  assert.ok(ligne, "locales introuvables dans i18n/routing.ts");
  const locales = [...ligne[1].matchAll(/'([a-z]{2})'/g)].map((m) => m[1]);
  assert.deepEqual([...LANGUES_HUB].sort(), locales.sort());
});

test("les deux formes d'adresse courte sont redirigées en permanent vers /legal/", () => {
  const r = redirectionsLegales();
  const avecLangue = r.find((x) => x.source.startsWith("/:langue("));
  const sansLangue = r.find((x) => x.source.startsWith("/:page("));
  assert.equal(avecLangue?.destination, "/:langue/legal/:page");
  assert.equal(sansLangue?.destination, "/legal/:page");
  for (const x of r) {
    assert.equal(x.permanent, true);
    for (const page of PAGES_LEGALES) assert.ok(x.source.includes(page), `${page} absente de ${x.source}`);
  }
});

test("next.config.ts applique redirectionsLegales()", () => {
  const conf = readFileSync(path.join(RACINE, "next.config.ts"), "utf8");
  assert.match(conf, /\.\.\.redirectionsLegales\(\)/);
});
