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

  Ajoutés le 23/12/2026, même méthode (clé en prod + appel dans le code) :
  - ElevenLabs : ELEVENLABS_API_KEY sur le dos et le service voix
    (content.service.ts, voice.service.ts) ;
  - Daily : DAILY_API_KEY sur le service voix (/api/salle, démos navigateur).
    Garantie déclarée : Data Privacy Framework, pas de CCT publiées ; il n'est
    donc pas dans la liste s7.p1a, qui parle des CCT, mais dans s7.p1b ;
  - Resend : RESEND_API_KEY sur le hub, Launch, Security et Inbox (SMTP).

  Volontairement ABSENTS, et ce test le garde tant que rien ne change :
  - Unipile : le connecteur LinkedIn est retiré de l'interface depuis le
    2026-08-21 ;
  - HeyGen, Creatify, D-ID : aucune clé en production ;
  - Upstash : retiré le 23/12/2026, aucune variable REDIS, UPSTASH ou KV en
    prod (Railway et Vercel), DISABLE_QUEUE posée ;
  - Telnyx : aucune clé sur le dos ni sur le service voix ;
  - fal.ai : routes réservées au super-administrateur, aucune donnée client.
  Nommer un sous-traitant qui ne traite rien fausse la politique autant
  qu'en taire un qui traite.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const { PRIVACY_CONTENT } = await import("../app/[locale]/legal/privacy/content.ts");

const AJOUTES = ["Twilio", "Deepgram", "Cloudflare", "Sentry", "ElevenLabs", "Resend"];
const ABSENTS = ["Upstash", "Unipile", "HeyGen", "Creatify", "D-ID", "Telnyx", "fal.ai"];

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
    const texte = JSON.stringify([c.s6, c.s7]);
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

for (const [langue, c] of Object.entries(PRIVACY_CONTENT)) {
  const trouver = (n) => c.s6.processors.find((p) => p.name.includes(n));

  test(`${langue} : Daily est listé avec la garantie qu'il déclare, pas avec des CCT`, () => {
    const d = trouver("Daily");
    assert.match(d?.name ?? "", /^Daily, Co\. \(.*Deepgram.*\)$/);
    assert.ok(d, `Daily absent (${langue})`);
    assert.match(d.href, /^https:\/\/www\.daily\.co\//);
    assert.match(d.transfer, /Data Privacy Framework/);
    assert.doesNotMatch(d.transfer, /CCT|SCC|SVK/);
    assert.ok(!c.s7.p1a.includes("Daily"), "s7.p1a ne parle que des CCT");
    assert.match(c.s7.p1b, /Daily/);
  });

  /*
    Launch rédige avec Gemini puis Groq (lib/llmProviders.ts) ; Anthropic n'y
    est appelé nulle part. La page disait l'inverse. Security appelle
    Anthropic, puis Gemini, puis Groq (apps/api/src/ai/ai.service.ts).
  */
  test(`${langue} : chaque IA est rattachée aux produits qui l'appellent`, () => {
    const anthropic = trouver("Anthropic");
    assert.doesNotMatch(anthropic.tag + anthropic.desc, /Launch/);
    assert.match(anthropic.desc, /Aevia Security/);
    for (const n of ["Groq", "Gemini"]) {
      assert.match(trouver(n).desc, /Launch/, n);
      assert.match(trouver(n).desc, /Aevia Security/, n);
    }
  });

  test(`${langue} : Cloudflare annonce aussi le stockage R2 et Turnstile`, () => {
    assert.match(trouver("Cloudflare").desc, /R2[\s\S]*Turnstile/);
  });
}

for (const [langue, c] of Object.entries(PRIVACY_CONTENT)) {
  // 24/12 : aucun repli ElevenLabs au téléphone en prod (VOICE_PIPELINE=gemini,
  // VARIANTE_TELEPHONE absente, bot_cascade.py refusé par server.py). ElevenLabs
  // ne sert qu'à certaines démos de l'agent vocal : ne pas annoncer de voix de secours.
  test(`${langue} : ElevenLabs n'est pas annoncé comme voix de secours au téléphone`, () => {
    const e = c.s6.processors.find((p) => p.name.includes("ElevenLabs"));
    assert.doesNotMatch(e.desc, /secours|fallback|respaldo|Ersatzstimme|alternativa opcional|t[ée]l[ée]phoni|phone agent|Telefonagent/i);
    assert.match(e.desc, /d[ée]mo(n)?stra/i);
  });
}

/*
  L'adresse n'est écrite que dans les mentions légales (24/12/2026). La
  politique et les CGV y renvoient, au lieu de « communiquée sur demande »,
  faux depuis que les mentions la publient.
*/
const { TERMS_CONTENT } = await import("../app/[locale]/legal/terms/content.ts");
for (const [page, contenu] of [["privacy", PRIVACY_CONTENT], ["terms", TERMS_CONTENT]]) {
  test(`${page} : l'adresse renvoie aux mentions légales de la langue, sans la recopier`, () => {
    const source = readFileSync(new URL(`../app/[locale]/legal/${page}/page.tsx`, import.meta.url), "utf8");
    assert.match(source, /href=\{`\/\$\{locale\}\/legal\/mentions`\}[^>]*>\{c\.s1\.addressLink\}/);
    assert.deepEqual(Object.keys(contenu).sort(), ["de", "en", "es", "fr", "pt"]);
    for (const [l, c] of Object.entries(contenu)) {
      assert.ok(c.s1.addressLink?.trim(), l);
      const texte = JSON.stringify(c.s1);
      assert.doesNotMatch(texte, /sur demande|on request|previa solicitud|auf Anfrage|mediante pedido/, l);
      assert.doesNotMatch(JSON.stringify(c), /01000|Monod/, `${l} : adresse recopiée`);
    }
  });
}
