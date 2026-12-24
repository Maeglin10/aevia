/*
  Lu comme un robot, sans JavaScript (audit du 24/12/2026) : un fil d'Ariane
  sur chaque page de contenu, et des articles qui se lient tous entre eux.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const { filAriane, jsonLdIndexBlog } = await import("../lib/fil-ariane.ts");
const { articlesLies, NOMBRE_ARTICLES_LIES } = await import("../lib/articles-lies.ts");
const { BLOG_POSTS, localesForPost } = await import("../lib/blog-posts.ts");
const { default: sitemap } = await import("../app/sitemap.ts");
const lire = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const LANGUES = ["fr", "en", "es", "de", "pt"];

test("articles liés : chacun reçoit autant de liens, aucun ne se lie à lui-même", () => {
  for (const l of LANGUES) {
    const recus = new Map(BLOG_POSTS.filter((p) => localesForPost(p).includes(l)).map((p) => [p.slug, 0]));
    for (const slug of recus.keys()) {
      const lies = articlesLies(slug, l).map((p) => p.slug);
      assert.equal(new Set(lies).size, NOMBRE_ARTICLES_LIES, `${l} ${slug}`);
      assert.ok(!lies.includes(slug), `${l} ${slug} se lie à lui-même`);
      for (const s of lies) recus.set(s, recus.get(s) + 1); // NaN si l'article n'existe pas dans la langue
    }
    // La même rubrique d'abord : le premier article lié la partage, sauf en fin de rubrique.
    const memes = [...recus.keys()].filter((s) => {
      const de = (x) => BLOG_POSTS.find((p) => p.slug === x).category;
      return de(articlesLies(s, l)[0].slug) === de(s);
    }).length;
    assert.equal(memes, recus.size - new Set([...recus.keys()].map((s) => BLOG_POSTS.find((p) => p.slug === s).category)).size, l);
    for (const [slug, n] of recus) assert.equal(n, NOMBRE_ARTICLES_LIES, `${l} ${slug}`);
  }
  // Un article réservé au français, ouvert sous /de : des suggestions en allemand.
  const fr = BLOG_POSTS.find((p) => !localesForPost(p).includes("de"));
  for (const p of articlesLies(fr.slug, "de")) assert.ok(localesForPost(p).includes("de"));
  assert.match(lire("app/[locale]/blog/[slug]/page.tsx"), /articlesLies\(post\.slug, locale\)/);
});

test("fil d'Ariane : de l'accueil de la langue à l'adresse de la page", () => {
  const f = filAriane("de", [{ nom: "Blog", chemin: "/blog" }]);
  assert.deepEqual(f.itemListElement.map((e) => [e.position, e.name, e.item]), [
    [1, "Startseite", "https://aevia.services/de"],
    [2, "Blog", "https://aevia.services/de/blog"],
  ]);
  const plan = new Set(sitemap().map((e) => e.url));
  for (const l of LANGUES) {
    const fil = jsonLdIndexBlog(l, [])["@graph"].find((n) => n["@type"] === "BreadcrumbList");
    assert.ok(plan.has(fil.itemListElement.at(-1).item), l);
  }
  assert.match(lire("app/[locale]/founder-offer/page.tsx"), /<FilAriane locale=\{locale\}.*CHEMIN_OFFRE/);
  assert.match(lire("app/[locale]/amazon-mercado-libre/page.tsx"), /<FilAriane locale=\{locale\}.*CHEMIN_MARKETPLACES/);
  // Comparatifs et documentation : le composant, avec des adresses du plan de site.
  assert.match(lire("app/[locale]/vs/[competitor]/layout.tsx"), /<FilAriane/);
  for (const p of ["", "/inbox", "/launch", "/security"]) {
    const src = lire(`app/[locale]/docs${p}/page.tsx`);
    assert.match(src, /<FilAriane locale="fr"/, p);
    for (const [, chemin] of src.match(/<FilAriane.*/)[0].matchAll(/chemin: "([^"]+)"/g))
      assert.ok(plan.has(`https://aevia.services/fr${chemin}`), chemin);
  }
});

test("index du blog : les articles affichés, avec une adresse du plan de site", () => {
  const plan = new Set(sitemap().map((e) => e.url));
  const blog = jsonLdIndexBlog("fr", BLOG_POSTS)["@graph"][0];
  assert.equal(blog["@type"], "Blog");
  assert.equal(blog.blogPost.length, BLOG_POSTS.length);
  for (const p of blog.blogPost) assert.ok(plan.has(p.url), p.url);
  assert.match(lire("app/[locale]/blog/page.tsx"), /jsonLdIndexBlog\(locale, posts\)/);
});
