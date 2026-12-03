/*
  Phase 1 de la bascule du backend Inbox vers l'hôte Cloudflare
  (inbox-api.aevia.services) : la production ne doit PAS changer.

  Ce test échoue si :
  - le repli du widget webchat n'est plus l'hôte Railway historique ;
  - NEXT_PUBLIC_AEVIA_BACKEND_URL ne pilote plus `data-api-url` ;
  - la CSP (connect-src) n'autorise plus l'un des deux hôtes du backend.

    npm test
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";

const {
  AEVIA_BACKEND_DEFAUT,
  AEVIA_BACKEND_CLOUDFLARE,
  aeviaWebchatApiUrl,
} = await import("../lib/aeviaBackend.ts");

test("le repli reste l'hôte Railway historique", () => {
  delete process.env.NEXT_PUBLIC_AEVIA_BACKEND_URL;
  assert.equal(AEVIA_BACKEND_DEFAUT, "https://skybot-inbox-production.up.railway.app");
  assert.equal(AEVIA_BACKEND_CLOUDFLARE, "https://inbox-api.aevia.services");
  assert.equal(aeviaWebchatApiUrl(), "https://skybot-inbox-production.up.railway.app/api/v1");
});

test("NEXT_PUBLIC_AEVIA_BACKEND_URL pilote data-api-url", () => {
  process.env.NEXT_PUBLIC_AEVIA_BACKEND_URL = "https://inbox-api.aevia.services/";
  try {
    assert.equal(aeviaWebchatApiUrl(), "https://inbox-api.aevia.services/api/v1");
  } finally {
    delete process.env.NEXT_PUBLIC_AEVIA_BACKEND_URL;
  }
});

/*
  next.config.ts n'est pas importable sous `node --test` (le greffon next-intl
  charge @swc/core) : on lit sa source. La constante est vérifiée par valeur,
  et la directive connect-src doit l'utiliser.
*/
test("la CSP autorise les deux hôtes du backend en connect-src", async () => {
  const { AEVIA_BACKEND_HOTES_CSP } = await import("../lib/aeviaBackend.ts");
  assert.ok(AEVIA_BACKEND_HOTES_CSP.includes("https://skybot-inbox-production.up.railway.app"));
  assert.ok(AEVIA_BACKEND_HOTES_CSP.includes("https://inbox-api.aevia.services"));

  const { readFileSync } = await import("node:fs");
  const source = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
  const lignes = source.split("\n").filter((l) => /["`]connect-src /.test(l));
  assert.ok(lignes.length > 0, "connect-src absent de next.config.ts");
  for (const l of lignes) {
    assert.ok(l.includes("${AEVIA_BACKEND_HOTES_CSP.join(\" \")}"), l);
  }
});
