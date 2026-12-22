/*
  aevia.services/rss menait à /fr/rss, une 404 (relevé le 22/12/2026) : le flux
  est à /<langue>/rss.xml. Ce test échoue si :
  - les règles ne mènent plus au flux de la langue, ou au français sans langue ;
  - une langue du hub manque ;
  - le flux n'existe plus sous app/[locale]/rss.xml ;
  - next.config.ts n'applique plus redirectionsRss().
  Les motifs sont rejoués avec la même syntaxe que Next (path-to-regexp).

    npm test
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { LANGUES_HUB, redirectionsRss } = await import("../lib/redirectionsLegales.ts");

/** Applique une règle de redirection Next à un chemin (`:nom(motif)` seulement). */
function appliquer(regle, chemin) {
  const noms = [];
  const motif = regle.source.replace(/:(\w+)\(([^)]*)\)/g, (_, nom, re) => {
    noms.push(nom);
    return `(${re.replace(/\\\\/g, "\\")})`;
  });
  const m = new RegExp(`^${motif}$`).exec(chemin);
  if (!m) return null;
  return noms.reduce((dest, nom, i) => dest.replace(`:${nom}`, m[i + 1]), regle.destination);
}
const destination = (chemin) => redirectionsRss().map((r) => appliquer(r, chemin)).find(Boolean) ?? null;

test("le flux existe sous app/[locale]/rss.xml", () => {
  assert.ok(existsSync(path.join(RACINE, "app", "[locale]", "rss.xml", "route.ts")));
});

test("/<langue>/rss, /<langue>/feed et /<langue>/feed.xml mènent au flux de la langue", () => {
  for (const l of LANGUES_HUB) {
    for (const c of ["rss", "feed", "feed.xml"]) assert.equal(destination(`/${l}/${c}`), `/${l}/rss.xml`, `/${l}/${c}`);
  }
});

test("/rss.xml et /feed.xml sans langue mènent au flux français", () => {
  assert.equal(destination("/rss.xml"), "/fr/rss.xml");
  assert.equal(destination("/feed.xml"), "/fr/rss.xml");
});

test("le flux lui-même et les autres pages ne sont pas redirigés", () => {
  for (const c of ["/fr/rss.xml", "/es/rss.xml", "/fr/blog", "/fr/rssx", "/fr/blog/rss", "/xx/rss"]) assert.equal(destination(c), null, c);
});

test("redirections permanentes, appliquées par next.config.ts", () => {
  for (const r of redirectionsRss()) assert.equal(r.permanent, true);
  assert.match(readFileSync(path.join(RACINE, "next.config.ts"), "utf8"), /\.\.\.redirectionsRss\(\)/);
});
