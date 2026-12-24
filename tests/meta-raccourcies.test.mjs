/*
  Métadonnées des articles (audit du 23/12/2026) : <title> ≤ 70 et
  description ≤ 170 dans chaque langue, sans mot coupé, H1 inchangé.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const { titreCourt, descriptionCourte, TITRE_MAX, DESCRIPTION_MAX } = await import("../lib/meta-longueur.ts");
const { BLOG_POSTS, localesForPost, localizePost } = await import("../lib/blog-posts.ts");
const lire = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");

test("chaque article : longueurs tenues, début du texte d'origine, coupe entre deux mots", () => {
  let coupes = 0;
  for (const p of BLOG_POSTS) {
    for (const l of localesForPost(p)) {
      const x = localizePost(p, l);
      for (const [origine, court, max] of [
        [x.metaTitle ?? x.title, titreCourt(x.metaTitle ?? x.title), TITRE_MAX],
        [x.metaDescription ?? x.excerpt, descriptionCourte(x.metaDescription ?? x.excerpt), DESCRIPTION_MAX],
      ]) {
        const nom = `${p.slug}/${l} : « ${court} »`;
        assert.ok(court.length <= max, nom);
        if (court === origine) continue;
        coupes++;
        const debut = court.replace(/…$/, "");
        const base = debut.replace(/\?$/, "");
        assert.ok(origine.startsWith(base), nom);
        assert.doesNotMatch(origine.slice(debut.length, debut.length + 1), /[\p{L}\p{N}]/u, nom);
        assert.ok(court.length >= 35, nom);
      }
    }
  }
  assert.ok(coupes > 100, `la règle ne s'applique plus (${coupes})`);
});

test("cas limites", () => {
  assert.equal(titreCourt("Titre court"), "Titre court");
  assert.equal(titreCourt("Standard téléphonique IA pour restaurant : ne ratez plus une seule réservation"), "Standard téléphonique IA pour restaurant");
  assert.match(descriptionCourte(`${"mot ".repeat(60)}`), /mot…$/);
  // « gelesen am 25. November » : le point d'une date ne finit pas une phrase.
  assert.doesNotMatch(descriptionCourte(`${"Wort ".repeat(28)}am 25. November 2026 und noch viel mehr Text danach, ohne Ende`), /25\.$/);
});

test("le layout raccourcit la métadonnée, la page garde le titre complet", () => {
  assert.match(lire("app/[locale]/blog/[slug]/layout.tsx"), /descriptionCourte\(post\.metaDescription \?\? post\.excerpt\)/);
  assert.match(lire("app/[locale]/blog/[slug]/page.tsx"), /<h1[^>]*>\s*\{post\.title\}/);
});
