// Demande du 2026-12-23 : plus aucune flèche décorative sur les boutons, appels
// à l'action et liens. Ce test empêche leur retour dans l'interface.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const fichiers = (dossier) =>
  readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) return fichiers(chemin);
    return /\.(tsx|ts|json)$/.test(nom) ? [chemin] : [];
  });

// Flèche en fin de libellé (« Voir → ») ou en tête (« ← Retour »).
const LIBELLE = /(→|➜|➔|⟶|↗|⇢|&rarr;)\s*(["'`<]|$)|(["'`>]|^)\s*(←|&larr;)/;
const ICONE = /<(ArrowRight|ArrowLeft|ArrowUpRight|MoveRight|ExternalLink)\b/;

test("interface : aucune flèche décorative", () => {
  const fautes = ["app", "components", "messages"].flatMap(fichiers).flatMap((chemin) =>
    readFileSync(chemin, "utf8")
      .split("\n")
      .map((ligne, i) => ({ ligne: ligne.trim(), ou: `${chemin}:${i + 1}` }))
      .filter(({ ligne }) => !/^(\/\/|\*|\/\*|\{\/\*)/.test(ligne))
      .filter(({ ligne }) => LIBELLE.test(ligne) || ICONE.test(ligne))
      .map(({ ou }) => ou),
  );
  assert.deepEqual(fautes, []);
});
