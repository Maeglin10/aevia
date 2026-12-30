/*
  Audit SEO du 23/12/2026 :
  - le fondateur est `https://aevia.services/#founder`, l'@id que Launch et
    Security désignent comme auteur, et il est décrit sur chaque page ;
  - aucun hôte *.vercel.app dans ce que le site publie ;
  - les phrases du JSON-LD Organization sont dans la langue de la page.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ressembleAuFrancais } from "./outils-langue.mjs";

const RACINE = fileURLToPath(new URL("..", import.meta.url));
const F = await import("../lib/fondateur.ts");
const { TEXTES_ORGANISATION } = await import("../lib/organisation-textes.ts");
const LANGUES = ["fr", "en", "es", "de", "pt"];
const layout = readFileSync(path.join(RACINE, "app/layout.tsx"), "utf8");

function sources(dossier) {
  return readdirSync(dossier).flatMap((nom) => {
    const f = path.join(dossier, nom);
    if (statSync(f).isDirectory()) return sources(f);
    return /\.(tsx?|json)$/.test(nom) ? [f] : [];
  });
}

test("fondateur : @id stable, page À propos dans la langue, rendu par le layout racine", () => {
  for (const l of LANGUES) {
    const p = F.personneFondateur(l);
    assert.equal(p["@id"], "https://aevia.services/#founder");
    assert.equal(p.url, `https://aevia.services/${l}/about`);
    assert.equal(p.name, "Valentin Milliand");
  }
  assert.match(layout, /founder: personneFondateur\(langue\)/);
  assert.match(layout, /serialiserJsonLd\(organizationSchema\(lang\)\)/);
});

test("aucun hôte *.vercel.app dans les pages, les composants, les textes", () => {
  for (const d of ["app", "components", "lib", "messages"]) {
    for (const f of sources(path.join(RACINE, d))) {
      const code = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      assert.doesNotMatch(code, /vercel\.app/, path.relative(RACINE, f));
    }
  }
});

test("Organization : cinq langues, même structure, aucun français hors du français", () => {
  const fr = TEXTES_ORGANISATION.fr;
  for (const l of LANGUES) {
    const t = TEXTES_ORGANISATION[l];
    assert.deepEqual(Object.keys(t), Object.keys(fr), l);
    assert.equal(t.knowsAbout.length, fr.knowsAbout.length, l);
    assert.equal(t.activite.length, fr.activite.length, l);
    for (const fait of [/2019/, /Bourg-en-Bresse/, /Eiffage/]) assert.match(t.disambiguatingDescription, fait, l);
    if (l === "fr") continue;
    for (const texte of [t.description, t.disambiguatingDescription, t.slogan]) {
      assert.ok(!Object.values(fr).includes(texte), `${l} : texte français repris`);
      assert.ok(!ressembleAuFrancais(texte), `${l} : « ${texte} »`);
    }
  }
  assert.match(layout, /slogan: textesOrganisation\(langue\)\.slogan/);
  assert.match(layout, /description: textesOrganisation\(langue\)\.description/);
});
