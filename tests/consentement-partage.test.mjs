/*
  Choix de cookies partagé entre les sites d'Aevia (relecture Fable, 2026-12-23).
*/
import './charger-ts.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const M = await import('../lib/consentementPartage.ts');
const lire = (c) => readFileSync(new URL(`../${c}`, import.meta.url), 'utf8');

/* Faux navigateur : bocal de cookies (Domain, Max-Age=0) partagé entre hôtes. */
const bocal = new Map();
const stocks = new Map();

function visiter(hote) {
  if (!stocks.has(hote)) stocks.set(hote, new Map());
  const stock = stocks.get(hote);
  const g = globalThis;
  g.window = { location: { hostname: hote, protocol: 'https:' } };
  g.localStorage = {
    getItem: (k) => stock.get(k) ?? null,
    setItem: (k, v) => void stock.set(k, v),
    removeItem: (k) => void stock.delete(k),
  };
  g.document = {
    get cookie() {
      return [...bocal.entries()]
        .filter(([, c]) =>
          c.domaine ? `.${hote}`.endsWith(c.domaine) : c.hote === hote,
        )
        .map(([k, c]) => `${k.split('|')[0]}=${c.valeur}`)
        .join('; ');
    },
    set cookie(ligne) {
      const [paire, ...attrs] = ligne.split(';').map((s) => s.trim());
      const [nom, ...reste] = paire.split('=');
      const domaine = attrs.find((a) => a.startsWith('Domain='))?.slice(7) ?? null;
      const cle = `${nom}|${domaine ?? hote}`;
      if (attrs.includes('Max-Age=0')) bocal.delete(cle);
      else bocal.set(cle, { valeur: reste.join('='), domaine, hote, brut: ligne });
    },
  };
  return { stock, document: g.document };
}

function reinitialiser() {
  bocal.clear();
  stocks.clear();
}

const CLE = 'cle-locale';
const TOUT = { analytics: true, marketing: true };
const RIEN = { analytics: false, marketing: false };
const PARTIEL = { analytics: true, marketing: false };
const cookie = () => M.choixPartage(globalThis.document.cookie);

test('refus et accord : cookie posé sur .aevia.services, format de l’Inbox', () => {
  reinitialiser();
  visiter('aevia.services');
  M.enregistrerChoix(CLE, RIEN);
  const c = bocal.get('aevia_consentement|.aevia.services');
  assert.equal(
    c.brut,
    'aevia_consentement=declined; Path=/; Domain=.aevia.services; Max-Age=15552000; SameSite=Lax; Secure',
  );
  assert.ok(bocal.has('aevia_consentement_portee|.aevia.services'));
  visiter('inbox-api.aevia.services');
  assert.equal(cookie(), 'declined');
  visiter('launch.aevia.services');
  M.enregistrerChoix(CLE, TOUT);
  assert.equal(cookie(), 'accepted');
});

test('choix partiel = declined (prudence)', () => {
  reinitialiser();
  visiter('aevia.services');
  M.enregistrerChoix(CLE, PARTIEL);
  assert.equal(cookie(), 'declined');
  // Le détail tient sur ce site à la visite suivante.
  assert.equal(M.synchroniserChoix(CLE)?.analytics, true);
});

test('localhost, préversion, domaine d’un client : aucun cookie', () => {
  for (const hote of ['localhost', 'aevia-git-x.vercel.app', 'boulangerie.fr', 'fauxaevia.services']) {
    reinitialiser();
    visiter(hote);
    M.enregistrerChoix(CLE, RIEN);
    assert.equal(bocal.size, 0, hote);
    assert.equal(M.synchroniserChoix(CLE)?.analytics, false);
  }
});

test('un choix fait sur un autre site est respecté', () => {
  reinitialiser();
  visiter('aevia.services');
  M.enregistrerChoix(CLE, TOUT);
  visiter('security.aevia.services');
  assert.equal(M.synchroniserChoix(CLE)?.marketing, true);
  visiter('launch.aevia.services');
  M.enregistrerChoix(CLE, RIEN);
  visiter('aevia.services');
  assert.equal(M.synchroniserChoix(CLE)?.analytics, false);
  assert.equal(M.synchroniserChoix(CLE)?.marketing, false);
});

test('choix partiel puis refus total ailleurs : la mesure s’arrête ici aussi', () => {
  reinitialiser();
  visiter('aevia.services');
  M.enregistrerChoix(CLE, PARTIEL);
  visiter('launch.aevia.services');
  M.enregistrerChoix(CLE, RIEN);
  visiter('aevia.services');
  assert.equal(M.synchroniserChoix(CLE)?.analytics, false);
});

test('cookie effacé ailleurs ou expiré : la question est reposée', () => {
  reinitialiser();
  visiter('aevia.services');
  M.enregistrerChoix(CLE, TOUT);
  visiter('launch.aevia.services');
  M.oublierChoix(CLE);
  assert.equal(bocal.size, 0);
  visiter('aevia.services');
  assert.equal(M.synchroniserChoix(CLE), null);
});

test('refus d’avant le partage : publié à la visite, et il l’emporte', () => {
  reinitialiser();
  const a = visiter('aevia.services');
  a.stock.set(CLE, JSON.stringify({ essential: true, ...RIEN, ts: Date.now() }));
  M.synchroniserChoix(CLE);
  assert.equal(cookie(), 'declined');

  reinitialiser();
  visiter('launch.aevia.services');
  M.enregistrerChoix(CLE, TOUT);
  const b = visiter('aevia.services');
  b.stock.set(CLE, JSON.stringify({ essential: true, ...RIEN, ts: 1 }));
  assert.equal(M.synchroniserChoix(CLE)?.analytics, false);
  assert.equal(cookie(), 'declined');
});

test('accord d’avant le partage : PAS publié', () => {
  reinitialiser();
  const a = visiter('aevia.services');
  a.stock.set(CLE, JSON.stringify({ essential: true, ...TOUT, ts: Date.now() }));
  assert.equal(M.synchroniserChoix(CLE)?.analytics, true);
  assert.equal(cookie(), null);
});

test('accord non publié (site de démonstration), refus publié', () => {
  reinitialiser();
  visiter('launch.aevia.services');
  M.enregistrerChoix(CLE, TOUT, { publierAccord: false });
  assert.equal(cookie(), null);
  M.enregistrerChoix(CLE, RIEN, { publierAccord: false });
  assert.equal(cookie(), 'declined');
});

test('le bandeau et la mesure passent par le choix partagé', () => {
  const b = lire('components/CookieBanner.tsx');
  assert.match(b, /enregistrerChoix\(CONSENT_KEY, prefs/);
  assert.match(b, /if \(!synchroniserChoix\(CONSENT_KEY\)\)/);
  assert.doesNotMatch(b, /localStorage\.setItem/);
  assert.match(lire('components/ConsentAwareAnalytics.tsx'), /synchroniserChoix\(CONSENT_KEY\)/);
});

test('le bandeau dit ce que « Tout accepter » autorise, et où, dans les cinq langues', () => {
  const textes = [...lire('components/CookieBanner.tsx').matchAll(/\n    text: "(.*)",\n/g)].map((m) => m[1]);
  assert.equal(textes.length, 5);
  for (const t of textes) {
    for (const mot of ['Google Analytics', 'Google Ads', 'Meta', 'OpenAI', '*.aevia.services']) {
      assert.ok(t.includes(mot), `${mot} absent : ${t}`);
    }
  }
});

test('politique cookies : aevia_consentement nommé (domaine, durée) dans les cinq langues', async () => {
  const { COOKIES_CONTENT } = await import('../app/[locale]/legal/cookies/content.ts');
  for (const l of ['fr', 'en', 'es', 'de', 'pt']) {
    const ligne = COOKIES_CONTENT[l].s3.rows31.find((r) => r.name === 'aevia_consentement');
    assert.ok(ligne, l);
    assert.match(ligne.purpose, /\.aevia\.services/, l);
    assert.match(ligne.duration, /^6 /, l);
  }
});

test('cookie d’hôte et cookie de domaine en double : le refus l’emporte', () => {
  for (const [hote, domaine] of [['accepted', 'declined'], ['declined', 'accepted']]) {
    reinitialiser();
    const v = visiter('aevia.services');
    v.document.cookie = `aevia_consentement=${hote}; Path=/`;
    v.document.cookie = `aevia_consentement=${domaine}; Path=/; Domain=.aevia.services`;
    assert.equal(M.choixPartage(v.document.cookie), 'declined');
    assert.equal(M.synchroniserChoix(CLE)?.analytics, false);
  }
});
