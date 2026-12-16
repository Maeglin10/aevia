/*
  Zone desservie du JSON-LD du hub (14/12/2026).

  Le site dit : « Siège à Bourg-en-Bresse, service à distance dans le monde
  entier ». Le JSON-LD du layout listait en plus Lyon, Marseille, Genève,
  Villefranche-sur-Saône, Mâcon, l'Ain, le Rhône et onze pays qu'aucune page ne
  cite. Ce test lit le source du layout : chaque `areaServed` doit se limiter à
  « Worldwide », sans ville ni pays inventés. La ville du siège ne vit que dans
  `address`.
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");

// Chaque bloc `areaServed: …` jusqu'à la fin de sa valeur (ligne qui ferme le
// tableau ou l'objet).
const blocs = [...layout.matchAll(/areaServed:\s*(\[[\s\S]*?\]|\{[\s\S]*?\}),?\n/g)].map((m) => m[1]);

test("layout : deux nœuds déclarent une zone desservie", () => {
  assert.equal(blocs.length, 2, "Organization et ProfessionalService");
});

test("layout : chaque zone desservie = le monde entier, rien d'autre", () => {
  for (const bloc of blocs) {
    assert.match(bloc, /'@type': 'Place', name: 'Worldwide'/);
    assert.doesNotMatch(bloc, /'City'|'Country'|'AdministrativeArea'/, bloc);
  }
});

test("layout : aucune présence locale inventée dans le JSON-LD", () => {
  assert.doesNotMatch(
    layout,
    /name: '(Lyon|Marseille|Genève|Mâcon|Villefranche-sur-Saône|Annecy|Ain|Rhône)'/,
  );
});

test("layout : le siège reste Bourg-en-Bresse dans l'adresse", () => {
  assert.match(layout, /addressLocality: 'Bourg-en-Bresse',\s*\n\s*postalCode: '01000'/);
});
