/*
  FAQPage = seulement des questions visibles (2e revue Fable, 14/12/2026).

  Quand l'article a sa propre section « Questions fréquentes », la page
  n'affiche pas `post.faq` ; le JSON-LD balisait pourtant `post.faq` entier.
  Mesuré : environ 75 pages d'articles annonçaient des questions absentes du
  texte. Le JSON-LD et la page lisent désormais la même règle.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const B = await import("../lib/blog-posts.ts");
const F = await import("../lib/blog-faq-visible.ts");
const lire = (c) => readFileSync(new URL(`../${c}`, import.meta.url), "utf8");

const normaliser = (s) => s.toLowerCase().replace(/[*_`#>]/g, "").replace(/[’‘]/g, "'").replace(/[\s  ]+/g, " ").trim();

test("chaque question balisée est visible sur la page de l'article", () => {
  let pages = 0;
  for (const p of B.BLOG_POSTS) {
    for (const l of B.localesForPost(p)) {
      const x = B.localizePost(p, l);
      const balisees = F.questionsFaqVisibles(x.content, x.faq);
      if (!balisees.length) continue;
      pages++;
      if (!F.contientSectionFaq(x.content)) continue; // rendues sous l'article
      const texte = normaliser(x.content);
      for (const q of balisees) assert.ok(texte.includes(normaliser(q.q)), `${p.slug}/${l} : « ${q.q} »`);
    }
  }
  assert.ok(pages > 50, `trop peu de pages avec FAQPage (${pages})`);
});

test("une section FAQ du texte aux questions différentes ne produit aucun FAQPage", () => {
  const contenu = "Intro.\n\n## Questions fréquentes\n\n### Une autre question ?\nRéponse.";
  assert.deepEqual(F.questionsFaqVisibles(contenu, [{ q: "Question absente ?", a: "x" }]), []);
  assert.equal(F.questionsFaqVisibles("Sans section.", [{ q: "Q ?", a: "x" }]).length, 1);
});

test("le JSON-LD et la page passent par lib/blog-faq-visible.ts", () => {
  const layout = lire("app/[locale]/blog/[slug]/layout.tsx");
  assert.match(layout, /questionsFaqVisibles\(post\.content, post\.faq\)/);
  assert.doesNotMatch(layout, /mainEntity: post\.faq\.map/);
  assert.match(lire("app/[locale]/blog/[slug]/page.tsx"), /from "@\/lib\/blog-faq-visible"/);
});
