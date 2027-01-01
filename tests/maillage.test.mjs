/*
  Audit SEO du 23/12/2026 : liens entrants, x-default du plan de site,
  langues non servies, balises citées dans un article.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const C = await import("../lib/comparatifs-court.ts");
const { VS_PAGES, languesIndexablesVs } = await import("../lib/vs-content.ts");
const { CHEMIN_MARKETPLACES } = await import("../lib/marketplaces.ts");
const { corrigerPrefixeLangue } = await import("../lib/langue-url.ts");
const { formaterLigne } = await import("../lib/blog-format.ts");
const { default: sitemap } = await import("../app/sitemap.ts");
const lire = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const LANGUES = ["fr", "en", "es", "de", "pt"];

test("pied de page : tous les comparatifs indexables de la langue, et eux seuls", () => {
  for (const l of LANGUES) {
    const attendus = VS_PAGES.filter((e) => languesIndexablesVs(e).includes(l));
    assert.deepEqual(
      C.liensComparatifs(l),
      attendus.map((e) => ({ href: `/${l}/vs/${e.slug}`, texte: `Aevia vs ${e.competitorName}` })),
      l,
    );
  }
  assert.equal(C.LIEN_MARKETPLACES.chemin, CHEMIN_MARKETPLACES);
  const pied = lire("components/SiteFooter.tsx");
  assert.match(pied, /comparatifs\.map\(/);
  assert.match(pied, /\$\{langue\}\/\$\{LIEN_MARKETPLACES\.chemin\}/);
});

test("plan de site : chaque URL a ses hreflang et un x-default vers le français", () => {
  for (const e of sitemap()) {
    const langues = e.alternates?.languages;
    assert.ok(langues?.fr, `${e.url} sans hreflang`);
    assert.equal(langues["x-default"], langues.fr, e.url);
    assert.ok(Object.values(langues).includes(e.url), `${e.url} absente de ses hreflang`);
  }
});

test("langue non servie : préfixe retiré ; variante régionale : langue servie", () => {
  const f = (p) => corrigerPrefixeLangue(p, LANGUES);
  assert.deepEqual(f("/it"), { langue: null, reste: "/" });
  assert.deepEqual(f("/it/contact"), { langue: null, reste: "/contact" });
  assert.deepEqual(f("/zh-CN"), { langue: null, reste: "/" });
  assert.deepEqual(f("/pt-br/blog"), { langue: "pt", reste: "/blog" });
  for (const p of ["/", "/fr", "/fr/blog", "/vs/intercom", "/contact", "/items", "/legal/terms"]) assert.equal(f(p), null, p);
});

test("aucune page du hub ne porte un nom pris pour une langue", () => {
  for (const nom of [...readdirSync(new URL("../app", import.meta.url)), ...readdirSync(new URL("../app/[locale]", import.meta.url))]) {
    assert.equal(corrigerPrefixeLangue(`/${nom}`, LANGUES), null, nom);
  }
});

test("article : une balise citée s'affiche, elle ne s'exécute pas", () => {
  const html = formaterLigne("**Chargez** avec `defer` sur `<script>` et `<img>`, [guide](https://a.b/c?x=1&y=2)", "fr");
  assert.doesNotMatch(html, /<script|<img/);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /<strong[^>]*>Chargez<\/strong>/);
  assert.match(html, /href="https:\/\/a\.b\/c\?x=1&amp;y=2"/);
  assert.doesNotMatch(lire("app/[locale]/blog/[slug]/page.tsx"), /__html: (?!formaterLigne\()/);
});
