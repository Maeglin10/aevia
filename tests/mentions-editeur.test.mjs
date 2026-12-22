/*
  Mentions légales du hub (22/12/2026) : SIRET, adresse du répertoire SIRENE
  et téléphone de l'éditeur, comme les mentions légales d'Inbox (décision de
  Valentin du 11/11, LCEN art. 1-1). La page disait « adresse communiquée sur
  demande » dans les cinq langues.

  Et l'adresse n'apparaît NULLE PART ailleurs sur le hub : règle « adresse
  seulement dans les mentions légales ».
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = join(fileURLToPath(import.meta.url), "..", "..");
const LANGUES = ["fr", "en", "es", "de", "pt"];
const page = readFileSync(join(RACINE, "app", "[locale]", "legal", "mentions", "page.tsx"), "utf8");

test("mentions légales : SIRET, adresse SIRENE et téléphone, dans chaque langue", () => {
  assert.match(page, /852 546 225 00040/);
  assert.match(page, /tel:\+33743751980/);
  assert.match(page, /t\("siret_label"\)/);
  assert.match(page, /t\("phone_label"\)/);
  for (const l of LANGUES) {
    const m = JSON.parse(readFileSync(join(RACINE, "messages", `${l}.json`), "utf8")).legal_mentions;
    assert.match(m.address_value, /^24 rue Théodore Monod, 01000 Bourg-en-Bresse/, l);
    assert.doesNotMatch(m.address_value, /demande|request|solicitud|Anfrage|solicitação/, l);
    assert.ok(m.siret_label && m.phone_label, l);
    assert.match(m.vat_value, /293 B/, l);
  }
});

function fichiers(dossier) {
  const sortie = [];
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) sortie.push(...fichiers(chemin));
    else if (/\.(tsx?|mjs|json|txt)$/.test(nom)) sortie.push(chemin);
  }
  return sortie;
}

test("l'adresse postale n'apparaît que dans address_value des mentions légales", () => {
  const fautes = [];
  for (const d of ["app", "components", "lib", "messages", "public"]) {
    for (const f of fichiers(join(RACINE, d))) {
      readFileSync(f, "utf8").split("\n").forEach((ligne, i) => {
        if (/Théodore Monod/.test(ligne) && !/"address_value"/.test(ligne)) fautes.push(`${relative(RACINE, f)}:${i + 1}`);
      });
    }
  }
  assert.deepEqual(fautes, []);
});

/*
  Relecture du 22/12 : le test ci-dessus lisait les SOURCES et ne voyait pas
  que le layout passe messages/<langue>.json au provider client — donc dans
  le HTML de CHAQUE page. On vérifie ici ce que le provider REÇOIT, et que le
  layout passe bien par le filtre.
*/
test("le provider client ne reçoit jamais l'adresse postale (toutes langues)", async () => {
  await import("./charger-ts.mjs");
  const { messagesPourLeClient } = await import("../lib/messages-client.ts");
  for (const l of LANGUES) {
    const brut = JSON.parse(readFileSync(join(RACINE, "messages", `${l}.json`), "utf8"));
    const recu = JSON.stringify(messagesPourLeClient(brut));
    assert.doesNotMatch(recu, /Théodore Monod/, l);
    assert.ok(brut.legal_mentions.address_value.includes("Théodore Monod"), `${l} : le serveur garde l'adresse`);
    assert.ok(JSON.parse(recu).legal_mentions.siret_label, `${l} : le reste des mentions passe`);
  }
  const layout = readFileSync(join(RACINE, "app", "[locale]", "layout.tsx"), "utf8");
  assert.match(layout, /<NextIntlClientProvider locale=\{locale\} messages=\{messagesPourLeClient\(messages\)\}>/);
  assert.equal((layout.match(/<NextIntlClientProvider/g) || []).length, 1);
});
