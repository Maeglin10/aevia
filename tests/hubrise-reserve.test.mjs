/*
  HubRise (revue Fable, point 6) : le connecteur qui envoie les commandes
  d'Aevia Inbox vers la caisse est EN COURS DE VALIDATION par HubRise. Toute
  ligne publique du hub qui cite HubRise (comparatifs, llms, docs, blog) le
  dit, dans sa langue. Les commentaires de code ne comptent pas.
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const lire = (chemin) => readFileSync(new URL(`../${chemin}`, import.meta.url), "utf8");
const RESERVE = /validation par HubRise|validação pela HubRise|validación por HubRise|being validated by HubRise|von HubRise geprüft/;

const FICHIERS = [
  "lib/vs-content.ts",
  "app/llms.txt/route.ts",
  "app/llms-full.txt/route.ts",
  "app/[locale]/docs/inbox/page.tsx",
  "lib/blog-posts.ts",
  "lib/blog-posts-2026.ts",
  ...readdirSync(new URL("../lib/blog-i18n/", import.meta.url)).filter((f) => f.endsWith(".ts")).map((f) => `lib/blog-i18n/${f}`),
];

test("chaque mention publique de HubRise porte la réserve « en cours de validation »", () => {
  const fautes = [];
  for (const f of FICHIERS) {
    const sansCommentaires = lire(f).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    for (const ligne of sansCommentaires.split("\n")) {
      if (/HubRise/.test(ligne) && !RESERVE.test(ligne)) fautes.push(`${f} : ${ligne.trim().slice(0, 140)}`);
    }
  }
  assert.deepEqual(fautes, []);
});
