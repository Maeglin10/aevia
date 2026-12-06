/*
  Le délai de mise en ligne d'Aevia Launch : 48 heures, partout.

  Décision de Valentin du 2026-12-06 : « tout dit 48 heures ». Du 2026-11-26
  au 2026-12-06, l'accueil de Launch, ses CGV, son llms.txt et le pied de page
  d'Inbox promettaient « sous 2 heures » pendant que ce hub, le chat de vente
  et la prospection disaient 48 heures (défaut D1, skybot-inbox
  docs/chantiers/prospection/decisions.md). La page /docs/launch d'ici portait
  encore l'ancienne grille (« génération de site en 2 h », Landing et
  Essentiel « 2 h », Pro « 24-48 h ») dans son titre, lu par les robots.

  Source de vérité : skylaunch/lib/geo/delaiMiseEnLigne.ts (DELAI_HEURES = 48).

  Ce test échoue si une source publiée par le hub (pages, composants,
  données, traductions, fichiers servis tels quels) écrit de nouveau un délai
  de « 2 heures » pour un site.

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

/** « en 2 h », « sous 2 heures », « within 2 hours », « en menos de 2 horas »… */
const DEUX_HEURES =
  /(?:sous|en|dans les|within|in|menos de|até|em|<)\s+(?:2|deux|two|dos|duas|zwei)\s*(?:h|heures?|hours?|horas|Std\.?|Stunden)\b/i;
/** Ce qui situe la phrase : un site, Launch, une mise en ligne, une livraison. */
const CONTEXTE_SITE = /launch|site|web|en ligne|online|en línea|no ar|livr|deliver|génération/i;

function fichiers(dossier) {
  const out = [];
  let noms;
  try {
    noms = readdirSync(dossier);
  } catch {
    return out;
  }
  for (const nom of noms) {
    if (nom === "node_modules" || nom.startsWith(".")) continue;
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) out.push(...fichiers(chemin));
    else if (EXTENSIONS.test(nom)) out.push(chemin);
  }
  return out;
}

test("aucune source publiée par le hub ne promet un site Launch en 2 heures", () => {
  const fautes = [];
  for (const d of DOSSIERS) {
    for (const f of fichiers(join(RACINE, d))) {
      readFileSync(f, "utf8")
        .split("\n")
        .forEach((ligne, i) => {
          if (DEUX_HEURES.test(ligne) && CONTEXTE_SITE.test(ligne)) {
            fautes.push(`${relative(RACINE, f)}:${i + 1} « ${ligne.match(DEUX_HEURES)[0]} »`);
          }
        });
    }
  }
  assert.deepEqual(fautes, []);
});

test("la documentation Launch annonce 48 h pour Landing, Essentiel et Pro", () => {
  const page = readFileSync(join(RACINE, "app/[locale]/docs/launch/page.tsx"), "utf8");
  assert.match(page, /site en ligne sous 48 h \| Aevia/);
  assert.equal(page.match(/font-medium">48 h</g)?.length, 3);
  assert.doesNotMatch(page, /font-medium">(2 h|24-48 h)</);
});

test("le détecteur attrape bien les anciennes formulations", () => {
  for (const ancien of [
    "Documentation Aevia Launch — génération de site en 2 h",
    "Votre site web sous 2 heures",
    "Websites online within 2 hours",
    "Tu web en menos de 2 horas",
    "Seu site em até 2 horas",
  ])
    assert.ok(DEUX_HEURES.test(ancien) && CONTEXTE_SITE.test(ancien), ancien);
  assert.ok(!DEUX_HEURES.test("Votre site web sous 48 heures"));
  assert.ok(!DEUX_HEURES.test("nom de domaine actif sous 24 à 48 h"));
});
