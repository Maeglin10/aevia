/*
  GEO du 22/12/2026 : page À propos, auteur nommé, dates visibles, flux RSS,
  fichiers de découverte pour les IA.

  Ce que ces tests figent :
  - la page À propos dit la même chose dans les cinq langues (mêmes nombres
    que le français), et ses prix sont ceux de la FAQ de l'accueil ;
  - aucune adresse postale hors des mentions légales ;
  - la date affichée, le `dateModified` du JSON-LD et le `lastmod` du plan
    de site sortent de la même constante ;
  - la personne déclarée auteur est la même entité partout (`@id`) ;
  - le flux RSS liste les bons articles, échappés.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const A = await import("../lib/a-propos.ts");
const F = await import("../lib/fondateur.ts");
const C = await import("../lib/a-propos-court.ts");
const { DATES_PAR_FAMILLE } = await import("../lib/dates-contenu.ts");
const { default: sitemap } = await import("../app/sitemap.ts");
const { fluxRss, echapperXml } = await import("../lib/rss.ts");
const { BLOG_POSTS, localesForPost, localizePost } = await import("../lib/blog-posts.ts");
const D = await import("../lib/decouverte-ia.ts");

const lire = (chemin) => readFileSync(new URL(`../${chemin}`, import.meta.url), "utf8");
const messagesFr = JSON.parse(lire("messages/fr.json"));

/** Nombres d'un texte, séparateurs de milliers retirés (1 499, 1,499, 1.499 → 1499). */
function nombres(valeur) {
  const texte = JSON.stringify(valeur)
    .replace(/https?:\/\/[^"\s)]+/g, " ")
    .replace(/(\d)[\s  .,](?=\d{3}\b)/g, "$1");
  return [...new Set(texte.match(/\d+/g) ?? [])].sort();
}

test("À propos : les cinq langues portent exactement les nombres du français", () => {
  const fr = nombres(A.textesAPropos("fr").sections.concat({ c: A.textesAPropos("fr").chapeau }));
  for (const l of A.LANGUES_A_PROPOS) {
    const t = A.textesAPropos(l);
    assert.deepEqual(nombres(t.sections.concat({ c: t.chapeau })), fr, l);
  }
});

test("À propos : les prix cités sont ceux de la FAQ de l'accueil", () => {
  const faq = JSON.stringify(messagesFr.faq.items).replace(/(\d)\s(?=\d{3}\b)/g, "$1");
  const page = JSON.stringify(A.textesAPropos("fr").sections).replace(/(\d)\s(?=\d{3}\b)/g, "$1");
  for (const prix of ["399 €", "1499 €", "20 €", "79 €", "999 €", "100 €", "14 jours", "99 €", "48 heures", "5 à 7 jours"]) {
    assert.ok(page.includes(prix), `page À propos sans « ${prix} »`);
    assert.ok(faq.includes(prix), `FAQ de l'accueil sans « ${prix} » : la page cite un prix que l'accueil n'affiche pas`);
  }
  // Le haut de la grille Security : 2 490 € (llms.txt du hub, pack complet).
  assert.match(lire("app/llms.txt/route.ts"), /1490 à 2490€/);
});

test("À propos : aucune adresse postale, aucun domaine étranger à la marque", () => {
  const tout = JSON.stringify(A.LANGUES_A_PROPOS.map((l) => A.textesAPropos(l))) + JSON.stringify(C);
  assert.doesNotMatch(tout, /Théodore|Monod|rue |aevia\.io/i);
});

test("À propos : JSON-LD daté, personne identique au fondateur du layout, sameAs réels", () => {
  const layout = lire("app/layout.tsx");
  for (const l of A.LANGUES_A_PROPOS) {
    const g = A.jsonLdAPropos(l)["@graph"];
    const page = g.find((n) => n["@type"] === "AboutPage");
    assert.equal(page.dateModified, A.DATE_A_PROPOS);
    assert.equal(page.url, A.urlAPropos(l));
    const personne = g.find((n) => n["@type"] === "Person");
    assert.deepEqual(personne, F.personneFondateur(l), "même nœud que le founder du layout");
    assert.match(layout, /founder: personneFondateur\(langue\)/);
    assert.ok(personne.sameAs.includes(A.LINKEDIN) && personne.sameAs.includes(A.GITHUB));
    assert.ok(g.some((n) => n["@type"] === "BreadcrumbList"));
  }
});

test("À propos : au plan de site, dans les cinq langues, à sa date", () => {
  const entrees = sitemap();
  for (const l of A.LANGUES_A_PROPOS) {
    const e = entrees.find((x) => x.url === A.urlAPropos(l));
    assert.ok(e, `${l} absente du plan de site`);
    assert.equal(new Date(e.lastModified).toISOString().slice(0, 10), A.DATE_A_PROPOS);
  }
});

test("pied de page : lien vers /<langue>/about, libellé = fil d'Ariane de la page", () => {
  assert.match(lire("components/SiteFooter.tsx"), /href=\{`\/\$\{langue\}\/about`\}/);
  for (const l of A.LANGUES_A_PROPOS) {
    assert.equal(C.LIEN_PIED_A_PROPOS[l], A.textesAPropos(l).fil.page, l);
  }
});

test("accueil : date visible, dateModified et lastmod lisent la même constante", () => {
  const faq = lire("components/HomeFaq.tsx");
  const schema = lire("components/HomeProductsSchema.tsx");
  assert.match(faq, /DATES_PAR_FAMILLE\.accueil/);
  assert.match(faq, /<time dateTime=\{jour\}>/);
  assert.match(schema, /dateModified: DATES_PAR_FAMILLE\.accueil/);
  const fr = sitemap().find((e) => e.url === "https://aevia.services/fr");
  assert.equal(new Date(fr.lastModified).toISOString().slice(0, 10), DATES_PAR_FAMILLE.accueil);
});

test("FAQ « Aevia est-il fiable ? » : mêmes nombres dans les cinq langues, preuves vérifiables", () => {
  const fr = nombres(C.FAQ_CONFIANCE.fr);
  for (const l of Object.keys(C.FAQ_CONFIANCE)) assert.deepEqual(nombres(C.FAQ_CONFIANCE[l]), fr, l);
  assert.match(C.FAQ_CONFIANCE.fr.a, /852 546 225/);
  assert.match(C.FAQ_CONFIANCE.fr.a, /14 jours satisfait ou remboursé/);
  assert.match(lire("components/HomeFaq.tsx"), /FAQ_CONFIANCE\[/);
});

test("articles : auteur = la personne du fondateur, signée en clair", () => {
  const layout = lire("app/[locale]/blog/[slug]/layout.tsx");
  assert.match(layout, /author: personneFondateur\(locale\)/);
  assert.doesNotMatch(layout, /author: \{ "@type": "Organization"/);
  assert.match(lire("app/[locale]/blog/[slug]/page.tsx"), /rel="author"[\s\S]{0,200}Valentin Milliand/);
});

test("RSS : un flux par langue, seulement les articles traduits, texte échappé", () => {
  for (const l of ["fr", "en", "de"]) {
    const attendus = BLOG_POSTS.filter((p) => localesForPost(p).includes(l));
    const xml = fluxRss(l, attendus.map((p) => localizePost(p, l)));
    assert.equal((xml.match(/<item>/g) ?? []).length, attendus.length, l);
    assert.match(xml, new RegExp(`<atom:link href="https://aevia.services/${l}/rss.xml"`));
    for (const p of attendus) assert.ok(xml.includes(`https://aevia.services/${l}/blog/${p.slug}</link>`), `${l}/${p.slug}`);
    assert.doesNotMatch(xml.replace(/&(amp|lt|gt|quot|apos);/g, ""), /&/, "esperluette non échappée");
  }
  assert.equal(echapperXml(`a & <b> "c" 'd'`), "a &amp; &lt;b&gt; &quot;c&quot; &apos;d&apos;");
  assert.ok(BLOG_POSTS.filter((p) => localesForPost(p).includes("en")).length < BLOG_POSTS.length, "des articles sont réservés au français");
  assert.match(lire("app/layout.tsx"), /application\/rss\+xml/);
});

test("découverte IA : prix Inbox exacts, À propos et RSS déclarés", () => {
  const faq = JSON.stringify(D.FAQ);
  assert.match(faq, /De 79 € à 999 € par mois/);
  assert.match(faq, /100 € de frais de mise en service/);
  // Le 22/12, la phrase « démarre à 79 €… avec 14 jours d'essai » a été bannie
  // parce qu'elle taisait le haut de la grille et la garantie. L'essai, lui, n'a
  // jamais été retiré : il est exigé, avec la garantie et les 100 €.
  assert.doesNotMatch(faq, /démarre à 79/);
  const prix = D.FAQ.find((f) => f.question === "Combien coûte Aevia Inbox ?").answer;
  assert.match(prix, /100 € de frais de mise en service.*14 jours d'essai gratuit dès l'inscription.*14 jours satisfait ou remboursé après le premier paiement/);
  assert.doesNotMatch(faq, /sans carte|sans frais de mise en service/i);
  assert.match(D.AI_TXT, /About: https:\/\/aevia\.services\/fr\/about/);
  assert.match(D.AI_TXT, /RSS: https:\/\/aevia\.services\/fr\/rss\.xml/);
  assert.ok(D.FAQ.some((f) => f.question === C.FAQ_CONFIANCE.fr.q));
});

/*
  2026-12-22 — correction de Valentin : son profil est
  /in/valentin-milliand-16205a13b/. L'adresse courte /in/valentin-milliand
  (pied de page, sameAs du fondateur, page À propos) mène à quelqu'un d'autre
  ou à rien : un sameAs faux attache l'entité au mauvais profil.
*/
test("LinkedIn : le vrai profil partout, jamais l'adresse courte", () => {
  assert.equal(A.LINKEDIN, "https://www.linkedin.com/in/valentin-milliand-16205a13b/");
  for (const f of ["lib/fondateur.ts", "components/SiteFooter.tsx", "lib/a-propos.ts", "lib/decouverte-ia.ts"]) {
    const s = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.doesNotMatch(s, /linkedin\.com\/in\/valentin-milliand(?!-16205a13b)/, f);
  }
  const pied = readFileSync(new URL("../components/SiteFooter.tsx", import.meta.url), "utf8");
  assert.ok(pied.includes(A.LINKEDIN), "le pied de page pointe vers le vrai profil");
});

/* Relecture du 22/12 : une seule convention d'@id de page sur les 4 sites, « #webpage ». */
test("@id des pages : convention #webpage (À propos, accueil, places de marché)", () => {
  const graphe = JSON.stringify(A.jsonLdAPropos("fr"));
  assert.match(graphe, /about#webpage"/);
  assert.doesNotMatch(graphe, /#page"/);
  for (const f of ["components/HomeProductsSchema.tsx", "lib/marketplaces.ts", "lib/a-propos.ts"]) {
    const s = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.doesNotMatch(s, /#page`/, f);
  }
});
