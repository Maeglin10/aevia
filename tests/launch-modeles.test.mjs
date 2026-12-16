/*
  Nombre de modèles Aevia Launch (revue Fable, point 16, 14/12/2026).

  Le hub disait « plus de 100 thèmes » ; le catalogue de Launch en compte 365
  (`NB_MODELES = MODELES_INDEXABLES.length`, skylaunch
  lib/templates/modelesIndexables.ts, figé par lib/geo/faitsAevia.test.ts).
  Le hub ne peut pas importer le code de Launch : le chiffre est recopié ici
  et ce test interdit le retour de l'ancien.
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const NB_MODELES_LAUNCH = 365;
const lire = (c) => readFileSync(new URL(`../${c}`, import.meta.url), "utf8");
const fichiers = ["app/llms.txt/route.ts", "app/llms-full.txt/route.ts", "lib/blog-posts.ts", "lib/blog-i18n/de-1.ts", "lib/blog-i18n/pt-1.ts", "components/HomeProductsSchema.tsx"];

test("plus aucun « plus de 100 thèmes / templates » sur le hub", () => {
  const ancien = /(plus de|over|más de|über|mais de) 100 (thèmes|templates|plantillas|Branchen-Templates|sector)/i;
  for (const f of fichiers) {
    const sansCommentaires = lire(f).replace(/\/\*[\s\S]*?\*\//g, "");
    assert.doesNotMatch(sansCommentaires, ancien, f);
  }
});

test("le nombre affiché est celui du catalogue de Launch", () => {
  assert.match(lire("app/llms-full.txt/route.ts"), new RegExp(`${NB_MODELES_LAUNCH} modèles de sites`));
  const blog = lire("lib/blog-posts.ts");
  for (const m of [`${NB_MODELES_LAUNCH} modèles`, `${NB_MODELES_LAUNCH} website templates`, `${NB_MODELES_LAUNCH} plantillas`]) assert.ok(blog.includes(m), m);
  assert.ok(lire("lib/blog-i18n/de-1.ts").includes(`${NB_MODELES_LAUNCH} Website-Vorlagen`));
  assert.ok(lire("lib/blog-i18n/pt-1.ts").includes(`${NB_MODELES_LAUNCH} modelos de site`));
});
