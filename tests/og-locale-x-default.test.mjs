/*
  x-default et og:locale cohérents (revue Fable, point 13, 14/12/2026).

  - `x-default` désigne partout la version française (`/fr/...`), langue par
    défaut du hub : la page Amazon/Mercado Libre visait l'anglais, les
    comparatifs n'en avaient pas.
  - Un `openGraph` de page remplace celui du layout (fusion superficielle de
    Next) : chacun doit porter son propre `locale`, sinon la page n'a plus
    d'og:locale du tout.
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = fileURLToPath(new URL("..", import.meta.url));

function fichiers(dossier) {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = path.join(dossier, nom);
    if (statSync(chemin).isDirectory()) return fichiers(chemin);
    return /\.(ts|tsx)$/.test(nom) ? [chemin] : [];
  });
}

// Les pages juridiques passent par lib/meta-legale.ts (point 8).
const sources = [...fichiers(path.join(RACINE, "app")), path.join(RACINE, "lib/meta-legale.ts")].map((f) => [path.relative(RACINE, f), readFileSync(f, "utf8")]);

/** Contenu de l'objet ouvert à `debut` (accolades équilibrées). */
function bloc(texte, debut) {
  let profondeur = 0;
  for (let i = texte.indexOf("{", debut); i < texte.length; i++) {
    if (texte[i] === "{") profondeur++;
    else if (texte[i] === "}" && --profondeur === 0) return texte.slice(debut, i + 1);
  }
  return texte.slice(debut);
}

test("chaque openGraph de page porte un locale", () => {
  let vus = 0;
  for (const [nom, t] of sources) {
    for (const m of t.matchAll(/openGraph:\s*\{/g)) {
      vus++;
      assert.match(bloc(t, m.index), /\blocale:/, `${nom} : openGraph sans locale`);
    }
  }
  assert.ok(vus >= 15, `trop peu d'openGraph trouvés (${vus})`);
});

test("x-default désigne la version française", () => {
  let vus = 0;
  for (const [nom, t] of sources) {
    for (const m of t.matchAll(/["']x-default["'][,:]\s*([^\n]+)/g)) {
      vus++;
      assert.match(m[1], /\/fr\b|"fr"\)|routing\.defaultLocale/, `${nom} : ${m[1].trim()}`);
    }
  }
  assert.ok(vus >= 8, `trop peu de x-default trouvés (${vus})`);
  const vs = readFileSync(path.join(RACINE, "app/[locale]/vs/[competitor]/layout.tsx"), "utf8");
  assert.match(vs, /"x-default", `\$\{BASE\}\/fr\/vs\/\$\{competitor\}`/);
});
