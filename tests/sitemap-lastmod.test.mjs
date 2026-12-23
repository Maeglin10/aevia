/*
  `lastmod` par famille de pages (revue Fable, point 12, 14/12/2026).

  Une seule date pour tout le site (celle du dernier article) disait à Google
  que les mentions légales ou la page contact changeaient le jour où un
  article paraissait. Chaque famille porte sa date, et cette date n'est
  jamais plus ancienne que le dernier commit des fichiers qui la composent :
  un changement de contenu oublié dans `DATES_PAR_FAMILLE` fait échouer ce
  test.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const RACINE = fileURLToPath(new URL("..", import.meta.url));
const { default: sitemap, DATES_PAR_FAMILLE } = await import("../app/sitemap.ts");
const { BLOG_POSTS } = await import("../lib/blog-posts.ts");
const entrees = sitemap();
const jour = (d) => new Date(d).toISOString().slice(0, 10);
const dateDe = (motif) => {
  const e = entrees.find((x) => motif.test(x.url));
  assert.ok(e, `aucune URL pour ${motif}`);
  return jour(e.lastModified);
};

test("chaque famille de pages porte sa propre date", () => {
  assert.equal(dateDe(/\/fr$/), DATES_PAR_FAMILLE.accueil);
  assert.equal(dateDe(/\/fr\/legal\/mentions$/), DATES_PAR_FAMILLE.mentions);
  assert.equal(dateDe(/\/fr\/legal\/privacy$/), DATES_PAR_FAMILLE.confidentialite);
  assert.equal(dateDe(/\/fr\/legal\/terms$/), DATES_PAR_FAMILLE.cgv);
  assert.equal(dateDe(/\/fr\/legal\/cookies$/), DATES_PAR_FAMILLE.cookies);
  assert.equal(dateDe(/\/fr\/contact$/), DATES_PAR_FAMILLE.contact);
  assert.equal(dateDe(/\/fr\/docs$/), DATES_PAR_FAMILLE.docs);
  assert.equal(dateDe(/\/fr\/vs\//), DATES_PAR_FAMILLE.comparatifs);
  // Les pages juridiques et le contact ne suivent plus la date des articles.
  const blog = dateDe(/\/fr\/blog$/);
  assert.notEqual(dateDe(/\/fr\/contact$/), blog);
  // Les mentions légales ont VRAIMENT changé le 22/12/2026, le jour d'un lot
  // d'articles : l'égalité des deux dates est alors un fait, pas une fuite.
  // Ce qui compte : la date du blog est celle de son article le plus récent,
  // et celle des mentions sa propre constante (vérifié plus haut).
  assert.equal(blog, BLOG_POSTS.reduce((max, p) => (p.date > max ? p.date : max), ""));
  assert.ok(new Set(entrees.map((e) => jour(e.lastModified))).size >= 5, "au moins cinq dates distinctes");
});

test("aucune date de famille n'est plus ancienne que le dernier commit de ses fichiers", () => {
  const fichiers = {
    // Fichiers de TEXTE : un changement de métadonnées seules (og:locale…)
    // ne change pas le contenu lu par le robot.
    // Le bloc des mentions, pas tout le fichier : corriger une carte de
    // l'accueil dans messages/*.json ne change pas les mentions légales.
    // Les cinq langues : une mention corrigée en anglais seulement compte aussi.
    mentions: ["fr", "en", "es", "de", "pt"].map((l) => `-L/"legal_mentions"/,/^  }/:messages/${l}.json`),
    cgv: ["app/[locale]/legal/terms/content.ts"],
    cookies: ["app/[locale]/legal/cookies/content.ts"],
    contact: ["lib/contact-textes.ts"],
    docs: ["app/[locale]/docs"],
    comparatifs: ["lib/vs-content.ts"],
  };
  for (const [famille, chemins] of Object.entries(fichiers)) {
    let dernier;
    try {
      dernier = execFileSync("git", ["log", "-s", "-1", "--format=%cs", ...(chemins[0].startsWith("-L") ? chemins : ["--", ...chemins])], { cwd: RACINE, encoding: "utf8" }).trim();
    } catch {
      return; // pas de dépôt git (archive) : rien à comparer
    }
    if (!dernier) continue;
    assert.ok(DATES_PAR_FAMILLE[famille] >= dernier, `${famille} : ${DATES_PAR_FAMILLE[famille]} < dernier commit ${dernier}`);
  }
});
