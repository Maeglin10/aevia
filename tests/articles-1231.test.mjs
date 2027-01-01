/*
  Lot du 31/12/2026 (lib/articles-1231/) : quatre guides d'achat pour Aevia
  Inbox. La parité entre langues est vérifiée par langues-articles.test.mjs.

  Ce test échoue si :
  - un guide manque, change de date, ou n'existe plus dans les cinq langues ;
  - un guide ne mène plus à la page Tarifs d'Inbox et à une page solution, ou
    pointe vers un article inexistant ;
  - un guide n'est plus relié aux autres guides du lot ;
  - une source officielle citée disparaît, ou un titre dépasse 60 / 155 ;
  - le comparatif cesse de dire que nous sommes juge et partie, ou tait nos
    limites (aucun avis public) ;
  - une syntaxe que le rendu du blog ne connaît pas (« > ») revient ;
  - le plan de site oublie un guide ;
  - l'accueil ne met plus en avant le guide d'entrée du lot.

    npm test
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { BLOG_POSTS, localizePost, localesForPost } = await import("../lib/blog-posts.ts");
const { default: sitemap } = await import("../app/sitemap.ts");

const SOURCES = {
  "meta-business-agent-whatsapp": [
    "https://faq.whatsapp.com/1153795669452207",
    "https://faq.whatsapp.com/1326310392254030",
    "https://faq.whatsapp.com/291930066973116",
    "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    "https://developers.facebook.com/documentation/meta-business-agent/overview",
  ],
  "automatiser-whatsapp-business": [
    "https://faq.whatsapp.com/5957850900902049",
    "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
  ],
  "prise-rendez-vous-whatsapp": ["https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview"],
  "alternatives-trengo-respond-io": [
    "https://respond.io/pricing",
    "https://trengo.com/pricing",
    "https://crisp.chat/fr/pricing/",
    "https://www.eesel.ai/pricing",
  ],
};
const LOT = Object.keys(SOURCES);
const LANGUES = ["de", "en", "es", "fr", "pt"];
const INBOX = { fr: "fr", en: "en", es: "es", de: "en", pt: "pt-br" };
const slugs = new Set(BLOG_POSTS.map((p) => p.slug));
const urls = new Set(sitemap().map((e) => e.url));

for (const slug of LOT) {
  const p = BLOG_POSTS.find((x) => x.slug === slug);
  test(`${slug} : existe, daté du 31/12/2026, en cinq langues`, () => {
    assert.ok(p);
    assert.equal(p.date, "2026-12-31");
    assert.deepEqual([...localesForPost(p)].sort(), LANGUES);
  });

  for (const l of LANGUES) {
    test(`${slug} (${l}) : liens, sources, méta, FAQ, plan de site`, () => {
      const a = localizePost(p, l);
      const liens = [...a.content.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
      assert.ok(liens.includes(`https://inbox.aevia.services/${INBOX[l]}/pricing`), "page Tarifs");
      if (slug !== "alternatives-trengo-respond-io")
        assert.ok(liens.some((x) => x.startsWith(`https://inbox.aevia.services/${INBOX[l]}/solutions/`)), "page solution");
      for (const x of liens.filter((x) => x.startsWith("/"))) {
        assert.ok(x.startsWith(`/${l}/blog/`), x);
        assert.ok(slugs.has(x.split("/")[3]), x);
      }
      assert.ok(liens.some((x) => LOT.some((s) => s !== slug && x === `/${l}/blog/${s}`)), "lien vers le lot");
      for (const s of SOURCES[slug]) assert.ok(liens.includes(s), s);
      assert.ok((a.metaTitle ?? a.title).length <= 60, `titre ${a.metaTitle.length}`);
      assert.ok((a.metaDescription ?? a.excerpt).length <= 155, `description ${a.metaDescription.length}`);
      assert.ok(a.faq.length >= 4);
      // Le rendu du blog ne connaît pas les citations « > » : elles sortiraient en texte brut.
      assert.doesNotMatch(a.content, /^> /m, "citation non rendue");
      assert.ok(urls.has(`https://aevia.services/${l}/blog/${slug}`));
    });
  }

  test(`${slug} : aucun texte interdit`, () => {
    assert.doesNotMatch(JSON.stringify(p), /aevia\.io|\b01000\b|Bourg-en-Bresse/);
  });
}

test("le comparatif dit qui l'écrit et ce qui nous manque", () => {
  const p = BLOG_POSTS.find((x) => x.slug === "alternatives-trengo-respond-io");
  const aveux = {
    fr: ["Nous éditons Aevia Inbox", "pas encore d'avis de clients"],
    en: ["We make Aevia Inbox", "do not have public customer reviews yet"],
    es: ["Nosotros hacemos Aevia Inbox", "aún no tenemos opiniones"],
    de: ["ist unser Produkt", "noch keine öffentlichen Kundenbewertungen"],
    pt: ["Nós fazemos o Aevia Inbox", "ainda não temos avaliações"],
  };
  for (const [l, phrases] of Object.entries(aveux))
    for (const x of phrases) assert.ok(localizePost(p, l).content.includes(x), `${l} : ${x}`);
});

test("l'accueil met en avant le guide d'entrée du lot", () => {
  const accueil = readFileSync(new URL("../app/[locale]/page.tsx", import.meta.url), "utf8");
  const debut = accueil.indexOf("const SLUGS_EN_AVANT = [");
  const premier = accueil.slice(debut).match(/^\s+"([a-z0-9-]+)",$/m)[1];
  assert.equal(premier, "meta-business-agent-whatsapp");
});
