/*
  Les comparatifs /<langue>/vs/<concurrent> n'avaient de texte qu'en français :
  une IA interrogée en anglais (« AI inbox for Shopify stores ») n'y trouvait
  rien. Chaque entrée a désormais `fr` ET `en`. Ce test garde trois choses :
  - aucune entrée sans anglais (sinon /en retombe sur le français, canonique
    vers /fr, et disparaît du plan de site en anglais) ;
  - pas de français oublié dans l'anglais, ni dans les libellés de la page ;
  - les MÊMES nombres des deux côtés, champ par champ : prix d'Aevia, prix et
    quotas des concurrents. Une traduction qui change un chiffre est un
    mensonge en anglais, et les prix d'Aevia ne se touchent pas.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const { VS_PAGES, VS_LIBELLES } = await import("../lib/vs-content.ts");

// « 2 000 » et « 0,99 » en français ; « 2,000 » et « 0.99 » en anglais.
const NOMBRES = {
  fr: { motif: /\d+(?:[   ]\d{3})*(?:,\d+)?/g, lire: (s) => Number(s.replace(/[   ]/g, "").replace(",", ".")) },
  en: { motif: /\d+(?:,\d{3})*(?:\.\d+)?/g, lire: (s) => Number(s.replace(/,/g, "")) },
};

export function nombres(texte, langue) {
  const { motif, lire } = NOMBRES[langue];
  return (texte.match(motif) ?? []).map(lire).sort((a, b) => a - b);
}

const ACCENTS = /[àâçéèêëîïôûùœ]/i;
const MOTS_FRANCAIS = /\b(pourquoi|choisir|choisissez|mois|vous|votre|vos|avec|sans|pour|les|des|une|tarifs|comparatif|vérifié|juillet)\b/i;

/** Toutes les feuilles texte d'un objet, avec leur chemin (« tableRows.2.competitor »). */
function feuilles(objet, chemin = "") {
  if (typeof objet === "string") return [[chemin, objet]];
  return Object.entries(objet).flatMap(([cle, valeur]) => feuilles(valeur, chemin ? `${chemin}.${cle}` : cle));
}

function sansFrancais(texte) {
  return !ACCENTS.test(texte) && !MOTS_FRANCAIS.test(texte);
}

test("chaque comparatif a un texte français ET un texte anglais", () => {
  assert.ok(VS_PAGES.length >= 5);
  for (const entree of VS_PAGES) {
    assert.ok(entree.copy.fr, `${entree.slug} : fr manquant`);
    assert.ok(entree.copy.en, `${entree.slug} : en manquant`);
  }
});

test("l'anglais a exactement la structure du français (mêmes champs, mêmes lignes)", () => {
  for (const { slug, copy } of VS_PAGES) {
    const fr = feuilles(copy.fr).map(([c]) => c);
    const en = feuilles(copy.en ?? {}).map(([c]) => c);
    assert.deepEqual(en, fr, slug);
  }
});

test("aucun français évident dans les champs anglais", () => {
  for (const { slug, copy } of VS_PAGES) {
    for (const [chemin, texte] of feuilles(copy.en ?? {})) {
      assert.ok(sansFrancais(texte), `${slug}.en.${chemin} : « ${texte} »`);
    }
  }
});

test("chaque champ anglais porte les mêmes nombres que son champ français", () => {
  for (const { slug, copy } of VS_PAGES) {
    const en = new Map(feuilles(copy.en ?? {}));
    for (const [chemin, texteFr] of feuilles(copy.fr)) {
      assert.deepEqual(
        nombres(en.get(chemin) ?? "", "en"),
        nombres(texteFr, "fr"),
        `${slug}.${chemin}\n  fr : ${texteFr}\n  en : ${en.get(chemin)}`
      );
    }
  }
});

test("mêmes formules, dans le même ordre, en français et en anglais", () => {
  for (const { slug, copy } of VS_PAGES) {
    for (const cle of ["pricingAevia", "pricingCompetitor"]) {
      assert.deepEqual(copy.en[cle].map((l) => l.plan), copy.fr[cle].map((l) => l.plan), `${slug}.${cle}`);
    }
    assert.equal(copy.en.h1Highlight, copy.fr.h1Highlight, slug);
  }
});

test("le lecteur de nombres sait lire les deux écritures", () => {
  assert.deepEqual(nombres("2 000 messages, ou 0,99 $ et 3 500 $", "fr"), [0.99, 2000, 3500]);
  assert.deepEqual(nombres("2,000 messages, or $0.99 and $3,500", "en"), [0.99, 2000, 3500]);
  assert.deepEqual(nombres("≈ 29-39 $/siège", "fr"), nombres("≈ $29-39/seat", "en"));
});

test("les libellés communs de la page existent en anglais, sans français", () => {
  assert.deepEqual(Object.keys(VS_LIBELLES.en), Object.keys(VS_LIBELLES.fr));
  for (const texte of Object.values(VS_LIBELLES.en)) assert.ok(sansFrancais(texte), texte);
});

test("la page comparative n'a plus de texte français écrit en dur", () => {
  const page = readFileSync(new URL("../app/[locale]/vs/[competitor]/page.tsx", import.meta.url), "utf8");
  const code = page.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  assert.ok(!ACCENTS.test(code), "caractère accentué hors commentaire dans page.tsx");
  assert.match(code, /libelles\.avertissement/);
  assert.doesNotMatch(code, /href="\/contact"/, "lien contact sans la langue de la page");
});
