/*
  llms.txt du hub (2e revue Fable, 14/12/2026) :
  - pas de « présence locale renforcée » à Lyon, Mâcon, Annecy, Genève… :
    aucune présence physique n'existe ; siège à Bourg-en-Bresse, service à
    distance dans le monde entier ;
  - l'application Inbox n'existe pas en allemand : « sites en 5 langues ;
    application Inbox en français, anglais, espagnol et portugais ».
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const llms = readFileSync(new URL("../app/llms.txt/route.ts", import.meta.url), "utf8");

test("llms.txt : siège à Bourg-en-Bresse, service à distance, aucune présence locale inventée", () => {
  assert.doesNotMatch(llms, /Présence locale|Villefranche|Mâcon|Annecy|Genève/);
  assert.match(llms, /Siège à Bourg-en-Bresse, service à distance dans le monde entier\./);
});

test("llms.txt : langues de l'application Inbox exactes", () => {
  assert.doesNotMatch(llms, /Interface disponible en/);
  assert.match(llms, /Sites en 5 langues ; application Inbox en français, anglais, espagnol et portugais\./);
});
