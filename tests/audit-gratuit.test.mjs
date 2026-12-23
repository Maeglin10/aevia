/*
  Ce que donne l'audit de sécurité SANS compte (23/12/2026) : une note sur 100
  et les principaux problèmes. Le rapport complet, ses recommandations et son
  PDF demandent un compte gratuit (API Security : GET /audit/:id/pdf derrière
  AeviaAuthGuard). Le hub promettait encore tout sans compte, cinq langues.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const lire = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const { BLOG_POSTS, localesForPost, localizePost } = await import("../lib/blog-posts.ts");
const COMPTE = { fr: /compte gratuit/, en: /free account/, es: /cuenta gratuita/, de: /kostenlose[mns] Konto/, pt: /conta gratuita/ };
const PRINCIPAUX = { fr: /principaux problèmes/, en: /main issues/, es: /principales problemas/, de: /wichtigsten gefundenen Probleme/, pt: /principais problemas/ };
const INTERDITS =
  /liste des corrections|Les corrections à faire|rapport PDF à télécharger|un rapport clair|list of fixes|fixes to make|downloadable PDF|a clear report|lista de correcciones|correcciones a hacer|PDF descargable|un informe claro|Liste der Korrekturen|nötigen Korrekturen|PDF-Bericht zum|verständlichen Bericht|lista de correções|correções a fazer|PDF para baixar|um relatório claro/i;
const COMPLET = /\bPDF\b|rapport complet|full report|informe completo|vollständigen? Bericht|relatório completo|recommandations?|recommendations?|recomendaciones|Empfehlungen|recomendações/i;

for (const l of ["fr", "en", "es", "de", "pt"]) {
  test(`${l} : l'accueil dit la note et les principaux problèmes, le reste avec un compte`, () => {
    const brut = lire(`messages/${l}.json`);
    assert.doesNotMatch(brut, INTERDITS);
    const m = JSON.parse(brut);
    const faq = m.faq.items.find((x) => /HSTS/.test(x.a)).a;
    const { security_desc, security_f2, security_f3 } = m.products;
    for (const t of [security_desc, faq]) assert.match(t, PRINCIPAUX[l], t);
    for (const phrase of [security_f2, security_f3, ...`${security_desc} ${faq}`.split(/(?<=\.)\s/)]) {
      if (COMPLET.test(phrase)) assert.match(phrase, COMPTE[l], phrase);
    }
  });
}

test("llms.txt, llms-full.txt et la documentation : rapport IA et PDF avec un compte", () => {
  for (const f of ["app/llms.txt/route.ts", "app/llms-full.txt/route.ts"]) {
    const t = lire(f);
    assert.doesNotMatch(t, /rapport rédigé par IA \(Claude/, f);
    assert.match(t, /Avec un compte gratuit : le rapport complet,? rédigé par IA/, f);
  }
  const doc = lire("app/[locale]/docs/security/page.tsx").replace(/\s+/g, " ");
  assert.match(doc, /Avec un compte gratuit, le rapport complet ajoute/);
  assert.match(doc, /Avec un compte gratuit, une fois l&apos;audit terminé/);
});

test("articles : les recommandations d'Aevia Security sont liées au compte", () => {
  let vus = 0;
  for (const p of BLOG_POSTS) {
    for (const l of localesForPost(p)) {
      for (const ligne of localizePost(p, l).content.split("\n")) {
        if (/Aevia Security/.test(ligne) && /recommandations concrètes|concrete recommendations|recomendaciones concretas|konkrete Empfehlungen|recomendações concretas/i.test(ligne)) {
          vus++;
          assert.match(ligne, COMPTE[l], `${p.slug}/${l}`);
        }
      }
    }
  }
  assert.ok(vus >= 5);
});
