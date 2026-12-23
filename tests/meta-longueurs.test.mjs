/*
  Longueur des titres et descriptions (revue Fable, point 14, 14/12/2026).

  Au-delà d'environ 60 caractères pour le <title> et 155 pour la
  description, Google tronque ; nos titres de comparatifs (69 à 82) et la
  description de l'offre fondateur (187 à 196) étaient coupés en plein
  milieu. Pages couvertes : accueil, offre fondateur, comparatifs, index du
  blog, les trois articles piliers du 13/12 (metaTitle / metaDescription).
  Les articles plus anciens ne sont pas encore couverts (rapport).
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const T_MAX = 60;
const D_MAX = 155;
const lire = (c) => readFileSync(new URL(`../${c}`, import.meta.url), "utf8");
const O = await import("../lib/offre-fondateur.ts");
const { VS_PAGES } = await import("../lib/vs-content.ts");
const B = await import("../lib/blog-posts.ts");

function controle(nom, titre, description) {
  assert.ok(titre.length <= T_MAX, `${nom} : titre de ${titre.length} caractères « ${titre} »`);
  if (description !== undefined) assert.ok(description.length <= D_MAX, `${nom} : description de ${description.length} caractères`);
}

/** Valeurs `  xx: '…'` ou `  xx: "…"` d'un objet nommé dans un fichier source. */
function table(source, nom) {
  const debut = source.indexOf(`const ${nom}`);
  const fin = source.indexOf("\n};", debut);
  return Object.fromEntries([...source.slice(debut, fin).matchAll(/^\s{2}(fr|en|es|de|pt): (['"])(.+)\2,$/gm)].map((m) => [m[1], m[3]]));
}

test("offre fondateur : titre ≤ 60, description ≤ 155, cinq langues", () => {
  for (const l of O.LANGUES_OFFRE) controle(`offre/${l}`, O.TEXTES_OFFRE[l].titreMeta, O.TEXTES_OFFRE[l].descriptionMeta);
});

test("comparatifs : titre ≤ 60, description ≤ 155", () => {
  for (const e of VS_PAGES) for (const [l, c] of Object.entries(e.copy)) controle(`vs/${e.slug}/${l}`, c.metaTitle, c.metaDescription);
});

test("accueil : titre ≤ 60, description ≤ 155, cinq langues", () => {
  const src = lire("app/[locale]/layout.tsx");
  const titres = table(src, "HUB_TITLES");
  const descr = table(src, "HUB_DESCS");
  assert.equal(Object.keys(titres).length, 5);
  assert.equal(Object.keys(descr).length, 5);
  for (const l of Object.keys(titres)) controle(`accueil/${l}`, titres[l], descr[l]);
});

test("index du blog : titre ≤ 60, description ≤ 155", () => {
  const src = lire("app/[locale]/blog/layout.tsx");
  const blocs = [...src.matchAll(/^\s{2}(fr|en|es|de|pt): \{\n\s+title: "([^"]+)",\n\s+description:\n\s+"([^"]+)",/gm)];
  assert.equal(blocs.length, 5);
  for (const [, l, t, d] of blocs) controle(`blog/${l}`, t, d);
});

test("articles piliers du 13/12 : metaTitle ≤ 60 et metaDescription ≤ 155 dans chaque langue", () => {
  const piliers = ["assistant-ia-whatsapp-restaurant", "chatbot-ia-shopify", "repondre-automatiquement-instagram-boutique"];
  for (const slug of piliers) {
    const post = B.getBlogPost(slug);
    for (const l of B.localesForPost(post)) {
      const p = B.localizePost(post, l);
      assert.ok(p.metaTitle && p.metaDescription, `${slug}/${l} : méta absente`);
      controle(`${slug}/${l}`, p.metaTitle, p.metaDescription);
    }
  }
  const layout = lire("app/[locale]/blog/[slug]/layout.tsx");
  assert.match(layout, /const titreMeta = titreCourt\(post\.metaTitle \?\? post\.title\);/);
  assert.match(layout, /title: titreMeta,\n\s+description: descriptionMeta,/);
});

test("un article traduit n'hérite jamais de la méta française", () => {
  const post = B.getBlogPost("chatbot-ia-shopify");
  const en = B.localizePost(post, "en");
  assert.notEqual(en.metaTitle, post.metaTitle);
  const sansMeta = { ...post, i18n: { en: { title: "T", excerpt: "E", content: "C" } } };
  assert.equal(B.localizePost(sansMeta, "en").metaTitle, undefined);
});
