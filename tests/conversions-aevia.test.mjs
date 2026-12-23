/*
  Mesure de nos propres publicités (22/12/2026) — cohérence du hub avec la
  branche feat/conversions-aevia-2026-12-22 de skybot-inbox
  (src/marketing/conversions/conversions-aevia.service.ts) :
  - trois événements (Lead = accès anticipé, CompleteRegistration = nouveau
    compte, Purchase = premier paiement), envoyés par les SERVEURS d'Inbox à
    Meta, OpenAI (ChatGPT Ads) et Google ;
  - e-mail et identifiant de compte hachés ; IP et navigateur seulement après
    « Accepter » ; refus = rien ; sans choix = rien dans l'EEE/R-U/CH, ailleurs
    intérêt légitime ;
  - le pixel OpenAI de la page d'accès anticipé ne se charge qu'après accord.
  Le hub disait « Aevia n'utilise pas de cookies publicitaires à ce jour » et
  « les API Meta sont limitées à la transmission des messages » : faux dès que
  ces envois existent. Le site aevia.services lui-même ne charge aucune balise
  publicitaire : il le dit, sans s'attribuer ce que fait Inbox.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const LANGUES = ["fr", "en", "es", "de", "pt"];
const { PRIVACY_CONTENT } = await import("../app/[locale]/legal/privacy/content.ts");
const { COOKIES_CONTENT } = await import("../app/[locale]/legal/cookies/content.ts");
const INBOX = { fr: "fr", en: "en", es: "es", de: "en", pt: "pt" };

test("confidentialité : base légale, destinataires et transfert de la mesure publicitaire, 5 langues", () => {
  for (const l of LANGUES) {
    const c = PRIVACY_CONTENT[l];
    assert.match(c.lastUpdated, /2[23].*2026/, l);
    const base = c.s4.bases.at(-1);
    assert.match(base.title, /6\.1\.a.*6\.1\.f/, l);
    for (const regie of ["Meta", "OpenAI", "Google"]) assert.ok(base.desc.includes(regie), `${l} base : ${regie}`);
    const dest = c.s6.processors.at(-1);
    assert.match(dest.name, /Meta.*OpenAI.*Google/, l);
    assert.match(dest.desc, /SHA-256/, l);
    assert.equal(dest.href, `https://inbox.aevia.services/${INBOX[l]}/legal/privacy#aevia-ads-conversions`, l);
    assert.match(c.s7.p1b, /Meta.*OpenAI.*Google/, l);
  }
});

test("cookies : plus de « aucun cookie publicitaire » pour tout Aevia, renvoi vers l'ancre d'Inbox", () => {
  for (const l of LANGUES) {
    const c = COOKIES_CONTENT[l];
    assert.match(c.lastUpdated, /2[23].*2026/, l);
    assert.match(c.s6.p63, /aevia\.services/, `${l} : la phrase vise le site, pas tout Aevia`);
    assert.doesNotMatch(c.s6.p63, /à ce jour|currently|actualmente|derzeit|atualmente/, l);
    assert.match(c.s6.p63pub, /Meta.*OpenAI.*Google/, l);
    assert.equal(c.s6.p63href, `https://inbox.aevia.services/${INBOX[l]}/legal/privacy#aevia-ads-conversions`, l);
    assert.doesNotMatch(c.s3.p34b, /limitées à|limited to|se limitan|beschränken sich|limitam-se/, `${l} : p34b`);
  }
  const page = readFileSync(new URL("../app/[locale]/legal/cookies/page.tsx", import.meta.url), "utf8");
  assert.ok(page.includes("{c.s6.p63pub}") && page.includes("href={c.s6.p63href}"), "page : paragraphe et lien rendus");
});

test("bandeau : la promesse vise CE site, aucune langue ne parle de tout Aevia", () => {
  const b = readFileSync(new URL("../components/CookieBanner.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(b, /"No tracking cookies without|"Sin cookies de rastreo|Keine Tracking-Cookies ohne|Sem cookies de rastreamento/);
  assert.match(b, /This site sets no tracking cookies without your consent/);
});
