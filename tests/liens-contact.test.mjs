/*
  Revue Fable, point 9 : « /contact » sans langue répond 307 vers /fr/contact.
  237 pages du hub y pointaient (pied de page, menu, accueil, blog) : un
  robot suivait une redirection, et un lecteur anglais arrivait en français.
  Chaque lien vers le contact porte la langue de la page.
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const racine = fileURLToPath(new URL("..", import.meta.url));
function fichiers(dossier) {
  return readdirSync(join(racine, dossier)).flatMap((n) => {
    const chemin = join(dossier, n);
    return statSync(join(racine, chemin)).isDirectory() ? fichiers(chemin) : /\.tsx?$/.test(n) ? [chemin] : [];
  });
}

test("aucun lien vers /contact sans langue dans app/ et components/", () => {
  const fautes = [...fichiers("app"), ...fichiers("components")].filter((f) =>
    /href=["{`']\/contact["`'}]|href=\{?["'`]\/contact["'`]/.test(readFileSync(join(racine, f), "utf8")),
  );
  assert.deepEqual(fautes, []);
});
