/*
  Images de partage (audit du 23/12/2026) : /og.png était un fichier TEXTE
  servi en image/png, et 256 pages sur 300 n'avaient aucune image.
  - l'image rendue est un vrai PNG de 1200 × 630 ;
  - aucun faux fichier image dans public/ ;
  - chaque openGraph et chaque carte Twitter porte une image de lib/og-image.ts.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync, openSync, readSync, closeSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = fileURLToPath(new URL("..", import.meta.url));
const O = await import("../lib/og-image.ts");
const { rendreImageOg } = await import("../lib/og-rendu.ts");
const { BLOG_POSTS, localesForPost, localizePost } = await import("../lib/blog-posts.ts");

function fichiers(dossier) {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = path.join(dossier, nom);
    return statSync(chemin).isDirectory() ? fichiers(chemin) : [chemin];
  });
}
const PNG = "89504e470d0a1a0a";
const signature = (f) => {
  const fd = openSync(f, "r");
  const b = Buffer.alloc(8);
  readSync(fd, b, 0, 8, 0);
  closeSync(fd);
  return b.toString("hex");
};

test("chaque image rendue est un vrai PNG de 1200 × 630", async () => {
  const tous = BLOG_POSTS.flatMap((p) => localesForPost(p).map((l) => localizePost(p, l).title));
  const plusLong = tous.reduce((a, b) => (b.length > a.length ? b : a));
  const cas = [...O.LANGUES_OG.map((l) => [l, O.TEXTES_OG[l].titre]), ["pt", plusLong, "Voz & IA"]];
  for (const [l, titre, rubrique] of cas) {
    const r = await rendreImageOg(l, titre, rubrique);
    assert.equal(r.headers.get("content-type"), "image/png");
    const b = Buffer.from(await r.arrayBuffer());
    assert.equal(b.subarray(0, 8).toString("hex"), PNG, titre);
    assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [1200, 630], titre);
    assert.ok(b.length > 10_000, `${titre} : ${b.length} octets`);
  }
});

test("aucun fichier .png de public/ ou app/ n'est autre chose qu'un PNG", () => {
  for (const f of [...fichiers(path.join(RACINE, "public")), ...fichiers(path.join(RACINE, "app"))]) {
    if (f.endsWith(".png")) assert.equal(signature(f), PNG, path.relative(RACINE, f));
  }
});

test("une adresse par langue et par article ; langue inconnue = français", () => {
  assert.equal(O.imageOg("de").url, "https://aevia.services/og/de.png");
  assert.equal(O.imageOg("it").url, "https://aevia.services/og/fr.png");
  assert.equal(O.imageOg("en", { slug: "x", titre: "T" }).url, "https://aevia.services/og/en/blog/x.png");
});

test("le titre et les services de l'image sont ceux de l'accueil, dans chaque langue", () => {
  for (const l of O.LANGUES_OG) {
    const m = JSON.parse(readFileSync(path.join(RACINE, `messages/${l}.json`), "utf8"));
    assert.equal(O.TEXTES_OG[l].titre, `${m.hero.title1} ${m.hero.title2}`);
    assert.deepEqual([...O.TEXTES_OG[l].services], [m.products.launch_name, m.products.inbox_name, m.products.security_name]);
  }
});

test("chaque openGraph porte une image de lib/og-image.ts, et chaque page sa carte Twitter", () => {
  const sources = [...fichiers(path.join(RACINE, "app")), path.join(RACINE, "lib/meta-legale.ts")].filter((f) => /\.tsx?$/.test(f));
  let vus = 0;
  for (const f of sources) {
    const nom = path.relative(RACINE, f);
    const t = readFileSync(f, "utf8");
    assert.doesNotMatch(t, /["'`/]og\.png/, nom);
    const og = [...t.matchAll(/openGraph:\s*\{([\s\S]*?)\n\s{2,4}\}/g)];
    vus += og.length;
    for (const m of og) assert.match(m[1], /images: \[(imageOg\(|image\])/, `${nom} : openGraph sans image`);
    if (og.length && /generateMetadata|metadataLegale/.test(t)) assert.match(t, /twitter: carteTwitter\(/, `${nom} : pas de carte Twitter`);
  }
  assert.ok(vus >= 15, `trop peu d'openGraph trouvés (${vus})`);
});
