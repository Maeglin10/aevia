/*
  Comparatifs indexables (revue Fable, points 7 et 15, arbitrage du 14/12).

  - Point 7 : les versions anglaises ajoutées le 13/12 reprenaient des prix
    concurrents relevés en juillet 2026. Sans nouveau relevé daté, elles ne
    sont pas publiées pour les moteurs : `noindex`, hors plan de site, hors
    hreflang. Trengo (relevé le 13/12/2026, sources citées) est indexable.
  - Point 15 : /es, /de, /pt/vs/* servent le texte français en repli :
    `noindex` et hors plan de site.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { VS_PAGES, languesIndexablesVs } = await import("../lib/vs-content.ts");
const { default: sitemap } = await import("../app/sitemap.ts");

test("hors français, seule une version aux prix relevés à une date écrite est indexable", () => {
  // 15/12/2026 : les cinq comparatifs de juillet ont été relevés à nouveau
  // (prixVerifiesLe 2026-12-15) ; tous ont désormais fr ET en indexables.
  const attendu = Object.fromEntries(VS_PAGES.map((e) => [e.slug, ["fr", "en"]]));
  assert.deepEqual(Object.fromEntries(VS_PAGES.map((e) => [e.slug, languesIndexablesVs(e)])), attendu);
  for (const e of VS_PAGES) {
    for (const l of languesIndexablesVs(e).filter((x) => x !== "fr")) {
      const c = e.copy[l];
      assert.match(c.prixVerifiesLe, /^\d{4}-\d{2}-\d{2}$/, `${e.slug}/${l}`);
      assert.ok(c.prixVerifiesLe >= "2026-12-01", `${e.slug}/${l} : relevé trop ancien`);
      assert.match(c.sourcesNote, /(December|décembre) \d{1,2},? 2026|\d{1,2} décembre 2026/, `${e.slug}/${l} : sources datées`);
    }
  }
});

test("le plan de site ne contient que les comparatifs indexables", () => {
  const vs = sitemap().filter((x) => x.url.includes("/vs/")).map((x) => x.url.replace("https://aevia.services", "")).sort();
  const attendu = VS_PAGES.flatMap((e) => languesIndexablesVs(e).map((l) => `/${l}/vs/${e.slug}`)).sort();
  assert.deepEqual(vs, attendu);
  assert.ok(!vs.some((u) => /^\/(es|de|pt)\/vs\//.test(u)), "repli français dans le plan de site");
  for (const e of VS_PAGES) {
    if (!e.copy.en?.prixVerifiesLe) assert.ok(!vs.includes(`/en/vs/${e.slug}`), `anglais non relevé dans le plan de site : ${e.slug}`);
  }
  for (const x of sitemap().filter((x) => x.url.includes("/vs/"))) {
    for (const href of Object.values(x.alternates?.languages ?? {})) {
      assert.ok(attendu.includes(href.replace("https://aevia.services", "")), `hreflang vers ${href}`);
    }
  }
});

test("le layout met en noindex toute langue non indexable et n'annonce qu'elles en hreflang", () => {
  const l = readFileSync(new URL("../app/[locale]/vs/[competitor]/layout.tsx", import.meta.url), "utf8");
  assert.match(l, /robots: indexables\.includes\(locale as Locale\) \? undefined : \{ index: false, follow: true \}/);
  assert.match(l, /\.\.\.indexables\.map\(\(l\) => \[l, `\$\{BASE\}\/\$\{l\}\/vs\/\$\{competitor\}`\]\)/);
});
