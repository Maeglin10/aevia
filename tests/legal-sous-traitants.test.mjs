/*
  Sous-traitants de la politique de confidentialité du hub (13/12/2026).

  Ajoutés après vérification dans le code de prod (skybot-inbox origin/main)
  et les variables Railway (noms seulement) :
  - Twilio : numéros et appels de la ligne IA, SMS de confirmation
    (TWILIO_* sur le dos et le service voix) ;
  - Deepgram : reconnaissance de la parole des variantes « cascade » du
    service voix (DEEPGRAM_API_KEY sur aevia-voice, bot.py) ;
  - Cloudflare : proxy devant inbox-api.aevia.services (« server: cloudflare »
    mesuré le 13/12) ;
  - Sentry : suivi d'erreurs du dos (SENTRY_DSN, ingest.us.sentry.io).

  Volontairement ABSENTS, et ce test le garde tant que rien ne change :
  - Unipile : le connecteur LinkedIn est retiré de l'interface depuis le
    2026-08-21 ;
  - HeyGen : aucune clé en production ;
  - fal.ai : routes réservées au super-administrateur, aucune donnée client.
  Nommer un sous-traitant qui ne traite rien fausse la politique autant
  qu'en taire un qui traite.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
const { PRIVACY_CONTENT } = await import("../app/[locale]/legal/privacy/content.ts");

const AJOUTES = ["Twilio", "Deepgram", "Cloudflare", "Sentry"];
const ABSENTS = ["Unipile", "HeyGen", "fal.ai"];

for (const [langue, c] of Object.entries(PRIVACY_CONTENT)) {
  test(`${langue} : les sous-traitants vérifiés sont listés, avec lien et transfert`, () => {
    const noms = c.s6.processors.map((p) => p.name).join(" | ");
    for (const n of AJOUTES) {
      const p = c.s6.processors.find((x) => x.name.includes(n));
      assert.ok(p, `${n} absent de ${langue} (${noms})`);
      assert.match(p.href, /^https:\/\//);
      assert.ok(p.transfer.length > 10, `${n} : transfert non décrit`);
      assert.ok(c.s7.p1a.includes(n), `${n} absent de la liste des transferts (${langue})`);
    }
  });

  test(`${langue} : aucun sous-traitant qui ne traite rien`, () => {
    const texte = JSON.stringify(c.s6);
    for (const n of ABSENTS) assert.ok(!texte.includes(n), `${n} ne doit pas être listé (${langue})`);
  });
}

/*
  Railway : l'infrastructure de calcul est dans l'UE (europe-west4, Pays-Bas)
  depuis le 2026-11-24, vérifié sur Railway le 13/12/2026. La politique
  disait « située aux États-Unis » : faux. Railway Corp. reste une société
  américaine, donc la clause de transfert (CCT) et la liste s7 la gardent.
*/
for (const [langue, c] of Object.entries(PRIVACY_CONTENT)) {
  test(`${langue} : Railway héberge dans l'UE (Pays-Bas), clause de transfert maintenue`, () => {
    const r = c.s6.processors.find((x) => x.name.startsWith("Railway"));
    assert.ok(r, `Railway absent (${langue})`);
    assert.match(r.desc, /europe-west4/);
    assert.doesNotMatch(r.desc, /États-Unis|United States|Estados Unidos|USA/);
    assert.match(r.transfer, /CCT|SCC|SVK/);
    assert.ok(c.s7.p1a.includes("Railway"), `Railway absent de s7 (${langue})`);
    // Revue Fable, point 4 (14/12/2026) : région `europe-west4-drams3a`
    // (Railway Metal, Amsterdam) lue sur les services skybot-inbox,
    // aevia-voice, aevia-security-api et Postgres. Pas « Google Cloud ».
    // La base d'Aevia Security (service Postgres de Railway) y est dite ;
    // celle d'Inbox reste Neon (Francfort).
    assert.doesNotMatch(r.desc, /Google/);
    assert.match(r.desc, /Aevia Security/);
    assert.match(r.desc, /PostgreSQL/);
    assert.match(r.desc, /Neon/);
    const neon = c.s6.processors.find((x) => x.name.startsWith("Neon"));
    assert.match(neon.desc, /Francfort|Frankfurt|Fráncfort|Frankfurt/);
  });
}
