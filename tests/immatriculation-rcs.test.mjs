/*
  L'immatriculation d'Aevia WS : RCS de Bourg-en-Bresse.

  Décision de Valentin du 2026-12-07 : les mentions légales suivent l'extrait
  Kbis (Greffe de Bourg-en-Bresse, immatriculée le 3 juin 2026). Jusque-là, la
  page Mentions légales du hub (`rcs_value`), la FAQ « Qui est derrière
  Aevia ? » et les blocs français des CGU, de la politique de confidentialité
  et des cookies disaient « RNE (INPI) », pendant que les autres langues, Launch
  et Security disaient « RCS Bourg-en-Bresse ».

  Ce test échoue si une source publiée par le hub écrit de nouveau RNE / INPI
  comme registre d'Aevia WS, ou si la valeur de la page Mentions légales ne
  nomme plus le RCS de Bourg-en-Bresse dans une langue.

    npm test
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = join(fileURLToPath(import.meta.url), "..", "..");
const DOSSIERS = ["app", "components", "lib", "messages", "public"];
const EXTENSIONS = /\.(tsx?|mjs|json|txt|md|xml)$/;
const LANGUES = ["fr", "en", "es", "pt", "de"];

function fichiers(dossier) {
  const sortie = [];
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) sortie.push(...fichiers(chemin));
    else if (EXTENSIONS.test(nom)) sortie.push(chemin);
  }
  return sortie;
}

test("aucune source publiée ne donne le RNE / l'INPI comme registre d'Aevia WS", () => {
  const fautes = [];
  for (const d of DOSSIERS) {
    for (const f of fichiers(join(RACINE, d))) {
      const lignes = readFileSync(f, "utf8").split("\n");
      lignes.forEach((ligne, i) => {
        if (/852 ?546 ?225/.test(ligne) || /rcs_value/.test(ligne)) {
          if (/\bRNE\b|\(INPI\)|Registre national des entreprises|National Business Register|Registro nacional de empresas|Unternehmensregister/.test(ligne)) {
            fautes.push(`${relative(RACINE, f)}:${i + 1}`);
          }
        }
      });
    }
  }
  assert.deepEqual(fautes, []);
});

test("la page Mentions légales nomme le RCS de Bourg-en-Bresse, dans chaque langue", () => {
  for (const l of LANGUES) {
    const messages = JSON.parse(readFileSync(join(RACINE, "messages", `${l}.json`), "utf8"));
    const trouve = JSON.stringify(messages).match(/"rcs_value":"([^"]*)"/);
    assert.ok(trouve, `${l} : rcs_value absent`);
    assert.match(trouve[1], /RCS/, l);
    assert.match(trouve[1], /Bourg-en-Bresse/, l);
  }
});

/* M5 (relecture du 2026-12-07) : UN libellé du registre par langue et par
   fichier. EN : « Trade and Companies Register (RCS) of Bourg-en-Bresse »
   partout. PT : les messages sont en portugais du Brésil (« Registro »), les
   pages légales en portugais d'Europe (« Registo ») — une seule variante dans
   chaque fichier. */
test("un seul libellé du registre par langue, dans chaque fichier", () => {
  const LEGAL = ["cookies", "privacy", "terms"].map((d) =>
    readFileSync(join(RACINE, "app", "[locale]", "legal", d, "content.ts"), "utf8"),
  );
  const en = readFileSync(join(RACINE, "messages", "en.json"), "utf8");
  for (const t of [...LEGAL, en]) {
    assert.doesNotMatch(t, /Bourg-en-Bresse Trade (and Companies )?Register/);
  }
  assert.equal(en.match(/Trade and Companies Register \(RCS\) of Bourg-en-Bresse/g)?.length, 2);
  const pt = readFileSync(join(RACINE, "messages", "pt.json"), "utf8");
  assert.doesNotMatch(pt, /Registo/);
  assert.equal(pt.match(/Registro do Comércio e das Sociedades \(RCS\) de Bourg-en-Bresse/g)?.length, 2);
  for (const t of LEGAL) {
    assert.doesNotMatch(t, /Registo Comercial|Registro do Comércio/);
  }
  const blocsPt = LEGAL.join("\n").match(/Registo do Comércio e das Sociedades \(RCS\) de Bourg-en-Bresse/g);
  assert.equal(blocsPt?.length, 4);
});
