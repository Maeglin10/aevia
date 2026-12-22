/*
  Lot d'articles du 22/12/2026 (lib/articles-1222/) : dix articles écrits sur
  des requêtes dont la demande est mesurée (saisie semi-automatique de Google)
  et dont la page de résultats est prenable.

  Ce test échoue si :
  - un article du lot manque, change de date (date fixe, jamais new Date()) ou
    tombe sous 1 200 mots en français ;
  - un article ne mène pas à au moins 3 pages « argent » (tarifs, solutions,
    audit, offre fondateur) ou ne pose pas au moins 5 questions de FAQ ;
  - un lien /fr/blog/… mène à un article inexistant ;
  - un titre ou une description pour les moteurs dépasse 60 / 155 caractères,
    dans n'importe quelle langue ;
  - « aevia.io » ou l'adresse postale apparaît (elle ne vit que dans les
    mentions légales) ;
  - le plan de site oublie une de leurs URL ;
  - l'accueil ne les met plus en avant, ou l'index du blog ne mène plus aux
    pages de prix des trois produits ;
  - le blog n'est plus classé du plus récent au plus ancien.

    npm test
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { BLOG_POSTS, localizePost, localesForPost } = await import("../lib/blog-posts.ts");
const { default: sitemap } = await import("../app/sitemap.ts");
const { liensProduitsIndexBlog } = await import("../lib/besoins.ts");
const lire = (c) => readFileSync(new URL(`../${c}`, import.meta.url), "utf8");

const LOT = [
  "message-absence-whatsapp-business-exemples",
  "reponse-automatique-instagram-messenger-exemples",
  "site-non-securise-que-faire",
  "site-pirate-que-faire",
  "mails-arrivent-dans-les-spams",
  "tester-securite-site-web-gratuit",
  "menu-restaurant-qr-code-gratuit",
  "prix-site-internet-restaurant",
  "repondeur-telephonique-ia-gratuit",
  "mentions-obligatoires-carte-restaurant",
];
const ARGENT = /^(https:\/\/inbox\.aevia\.services\/[a-z-]+\/(pricing|solutions)|https:\/\/launch\.aevia\.services|https:\/\/security\.aevia\.services|\/[a-z]{2}\/founder-offer)/;
const slugs = new Set(BLOG_POSTS.map((p) => p.slug));
const articles = LOT.map((s) => BLOG_POSTS.find((p) => p.slug === s));

test("les dix articles du lot existent, datés du 22/12/2026", () => {
  articles.forEach((p, i) => {
    assert.ok(p, LOT[i]);
    assert.equal(p.date, "2026-12-22", p.slug);
  });
});

for (const p of articles.filter(Boolean)) {
  test(`${p.slug} : longueur, liens argent, FAQ, liens internes`, () => {
    const mots = p.content.replace(/\]\([^)]*\)/g, "]").split(/\s+/).filter(Boolean).length;
    assert.ok(mots >= 1200, `${mots} mots`);
    const liens = [...p.content.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
    assert.ok(new Set(liens.filter((l) => ARGENT.test(l))).size >= 3, "moins de 3 pages argent");
    for (const l of liens.filter((x) => x.startsWith("/fr/blog/"))) assert.ok(slugs.has(l.split("/")[3]), l);
    assert.ok((p.faq?.length ?? 0) >= 5, "FAQ trop courte");
  });

  test(`${p.slug} : méta ≤ 60 / 155 et aucun texte interdit, dans chaque langue`, () => {
    for (const l of localesForPost(p)) {
      const a = localizePost(p, l);
      assert.ok((a.metaTitle ?? a.title).length <= 60, `${l} titre`);
      assert.ok((a.metaDescription ?? a.excerpt).length <= 155, `${l} description`);
    }
    const tout = JSON.stringify(p);
    assert.doesNotMatch(tout, /aevia\.io/);
    assert.doesNotMatch(tout, /\b01000\b|Bourg-en-Bresse/);
  });

  test(`${p.slug} : dans le plan de site, dans chacune de ses langues`, () => {
    const urls = new Set(sitemap().map((e) => e.url));
    for (const l of localesForPost(p)) assert.ok(urls.has(`https://aevia.services/${l}/blog/${p.slug}`), l);
  });
}

test("l'espagnol existe pour les articles traduits du lot", () => {
  for (const p of articles.filter((a) => !a.seulementEnFrancais)) assert.ok(p.i18n?.es, p.slug);
});

test("l'accueil met le lot en avant", () => {
  const accueil = lire("app/[locale]/page.tsx");
  for (const s of LOT) assert.ok(accueil.includes(`"${s}"`), s);
});

test("l'accueil garde deux pages piliers du 13/12 parmi les neuf cartes", () => {
  const accueil = lire("app/[locale]/page.tsx");
  const debut = accueil.indexOf("const SLUGS_EN_AVANT = [");
  const slugsAccueil = [...accueil.slice(debut, accueil.indexOf("];", debut)).matchAll(/^\s+"([a-z0-9-]+)",$/gm)].map((m) => m[1]);
  for (const langue of ["fr", "es"]) {
    const neuf = slugsAccueil
      .map((s) => BLOG_POSTS.find((p) => p.slug === s))
      .filter((p) => p && localesForPost(p).includes(langue))
      .slice(0, 9)
      .map((p) => p.slug);
    assert.ok(neuf.includes("assistant-ia-whatsapp-restaurant"), langue);
    assert.ok(neuf.includes("chatbot-ia-shopify"), langue);
    assert.ok(neuf.filter((s) => LOT.includes(s)).length >= 6, langue);
  }
});

test("l'index du blog mène aux pages de prix des trois produits, dans la langue du lecteur", () => {
  assert.deepEqual(
    liensProduitsIndexBlog("es").map((x) => x.href),
    ["https://inbox.aevia.services/es/pricing", "https://launch.aevia.services/pricing", "https://security.aevia.services/"],
  );
  assert.equal(liensProduitsIndexBlog("de")[0].href, "https://inbox.aevia.services/en/pricing");
  assert.equal(liensProduitsIndexBlog("pt")[0].href, "https://inbox.aevia.services/pt-br/pricing");
  assert.match(lire("app/[locale]/blog/page.tsx"), /liensProduitsIndexBlog\(locale\)/);
});

test("le blog est classé du plus récent au plus ancien", () => {
  for (let i = 1; i < BLOG_POSTS.length; i++) assert.ok(BLOG_POSTS[i - 1].date >= BLOG_POSTS[i].date, BLOG_POSTS[i].slug);
});
