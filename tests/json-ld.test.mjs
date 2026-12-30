/* Un `</script>` cité dans un article ou une FAQ ne doit jamais fermer le JSON-LD. */
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const { serialiserJsonLd } = await import("../lib/json-ld.ts");
const RACINE = new URL("../", import.meta.url);

test("serialiserJsonLd échappe < sans changer les données", () => {
  const d = { q: "Que fait </script><script>alert(1)</script> ?" };
  assert.doesNotMatch(serialiserJsonLd(d), /</);
  assert.deepEqual(JSON.parse(serialiserJsonLd(d)), d);
});

test("toutes les balises ld+json passent par serialiserJsonLd", () => {
  let vues = 0;
  for (const dossier of ["app", "components"]) {
    for (const f of readdirSync(new URL(dossier, RACINE), { recursive: true })) {
      if (!f.endsWith(".tsx")) continue;
      const s = readFileSync(new URL(`${dossier}/${f}`, RACINE), "utf8");
      const balises = (s.match(/type="application\/ld\+json"/g) ?? []).length;
      vues += balises;
      assert.equal((s.match(/__html: serialiserJsonLd\(/g) ?? []).length, balises, f);
      assert.doesNotMatch(s, /__html: JSON\.stringify/, f);
    }
  }
  assert.ok(vues >= 9);
});
