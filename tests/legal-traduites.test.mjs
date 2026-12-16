/*
  Pages juridiques traduites (revue Fable, point 8, 14/12/2026).

  Confidentialité, CGU/CGV et cookies existent dans les cinq langues
  (content.ts). Chaque langue doit avoir SON titre, sa canonique, ses
  hreflang (x-default = français), être indexable et figurer au plan de
  site. Avant : titre français, canonique unique vers /fr, `noindex`
  ailleurs.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { metadataLegale, LANGUES_LEGALES } = await import("../lib/meta-legale.ts");
const { default: sitemap } = await import("../app/sitemap.ts");
const CONTENUS = {
  privacy: (await import("../app/[locale]/legal/privacy/content.ts")).PRIVACY_CONTENT,
  terms: (await import("../app/[locale]/legal/terms/content.ts")).TERMS_CONTENT,
  cookies: (await import("../app/[locale]/legal/cookies/content.ts")).COOKIES_CONTENT,
};
const D = { fr: "d", en: "d", es: "d", de: "d", pt: "d" };

test("chaque langue a son titre, sa canonique, ses hreflang et reste indexable", () => {
  for (const [page, contenu] of Object.entries(CONTENUS)) {
    for (const l of LANGUES_LEGALES) {
      const m = metadataLegale(page, l, contenu[l].title, D);
      assert.equal(m.title.absolute, `${contenu[l].title} | Aevia`, `${page}/${l}`);
      assert.ok(m.title.absolute.length <= 60, `${page}/${l} : titre de ${m.title.absolute.length} caractères`);
      assert.equal(m.alternates.canonical, `https://aevia.services/${l}/legal/${page}`);
      assert.equal(m.alternates.languages["x-default"], `https://aevia.services/fr/legal/${page}`);
      assert.equal(Object.keys(m.alternates.languages).length, 6);
      assert.equal(m.robots, undefined, `${page}/${l} : pas de noindex`);
      assert.equal(m.openGraph.locale, { fr: "fr_FR", en: "en_US", es: "es_ES", de: "de_DE", pt: "pt_BR" }[l]);
    }
    const src = readFileSync(new URL(`../app/[locale]/legal/${page}/page.tsx`, import.meta.url), "utf8");
    assert.match(src, new RegExp(`metadataLegale\\("${page}", locale,`), page);
    assert.doesNotMatch(src, /index: false/, page);
    // Une description par langue, chacune sous 155 caractères.
    const descr = [...src.matchAll(/^\s{2}(fr|en|es|de|pt): "([^"]+)",$/gm)];
    assert.equal(descr.length, 5, page);
    for (const [, l, d] of descr) assert.ok(d.length <= 155, `${page}/${l} : ${d.length}`);
  }
});

test("le plan de site contient les cinq langues de chaque page juridique", () => {
  const urls = new Set(sitemap().map((e) => e.url));
  for (const page of ["privacy", "terms", "cookies", "mentions"]) {
    for (const l of LANGUES_LEGALES) assert.ok(urls.has(`https://aevia.services/${l}/legal/${page}`), `${l}/${page}`);
  }
});
