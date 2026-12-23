import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { ageEnJours, dateDuNom, trier } from './nettoyer-docs-temporaires.mjs';

const SCRIPT = fileURLToPath(new URL('./nettoyer-docs-temporaires.mjs', import.meta.url));

test('la date vient du nom du fichier, pas du dossier', () => {
  assert.equal(dateDuNom('docs/temporaire/lots/2026-12-24-lot.md').toISOString(), '2026-12-24T00:00:00.000Z');
  assert.equal(dateDuNom('docs/temporaire/2026-12-24-audit/notes.md'), null);
});

test('un nom sans date valide ne donne aucune date', () => {
  for (const nom of ['README.md', 'lot-2026-12-24.md', '2026-02-30-x.md', '2026-13-01-x.md', '2026-12-245.md', '26-12-24-x.md']) {
    assert.equal(dateDuNom(`docs/temporaire/${nom}`), null, nom);
  }
  assert.ok(dateDuNom('docs/temporaire/2028-02-29-bissextile.md'));
});

test("l'âge se compte en jours calendaires, quelle que soit l'heure", () => {
  const d = dateDuNom('2026-12-01-x.md');
  assert.equal(ageEnJours(d, new Date('2026-12-31T00:00:00Z')), 30);
  assert.equal(ageEnJours(d, new Date('2026-12-31T23:59:59Z')), 30);
  assert.equal(ageEnJours(d, new Date('2027-01-01T00:00:00Z')), 31);
});

test('30 jours : gardé ; 31 jours : retiré ; à venir : gardé ; sans date : signalé', () => {
  const tri = trier(['2026-12-01-a.md', '2026-11-30-b.md', '2027-02-01-c.md', 'notes.md'], new Date('2026-12-31T12:00:00Z'));
  assert.deepEqual(tri, { aRetirer: ['2026-11-30-b.md'], gardes: ['2026-12-01-a.md', '2027-02-01-c.md'], sansDate: ['notes.md'] });
});

test('sur un vrai dépôt : à blanc ne touche rien, --appliquer retire seulement le vieux fichier', () => {
  const depot = realpathSync(mkdtempSync(join(tmpdir(), 'docs-temporaires-')));
  // Un hook git (pre-commit) exporte GIT_DIR : sans ce tri, le test viserait le vrai dépôt.
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
  const lancer = (cmd, ...a) => execFileSync(cmd, a, { cwd: depot, env, encoding: 'utf8' });
  const vieux = 'docs/temporaire/lots/2020-01-01-vieux.md';
  const recent = `docs/temporaire/${new Date().toISOString().slice(0, 10)}-récent.md`;
  const sansDate = 'docs/temporaire/notes.md';
  try {
    lancer('git', 'init', '-q');
    for (const f of [vieux, recent, sansDate, 'docs/durable.md']) {
      mkdirSync(join(depot, dirname(f)), { recursive: true });
      writeFileSync(join(depot, f), f === 'docs/durable.md' ? `voir [le lot](${vieux.slice('docs/'.length)})\n` : 'x\n');
    }
    lancer('git', 'add', '--', vieux, recent, sansDate, 'docs/durable.md');
    lancer('git', '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', 'commit', '-qm', 'x');

    const blanc = lancer(process.execPath, SCRIPT);
    assert.match(blanc, /1 à retirer, 1 gardés, 1 sans date/);
    assert.match(blanc, /encore cité par : docs\/durable\.md/);
    assert.ok(existsSync(join(depot, vieux)));

    lancer(process.execPath, SCRIPT, '--appliquer');
    assert.equal(existsSync(join(depot, vieux)), false);
    for (const f of [recent, sansDate, 'docs/durable.md']) assert.ok(existsSync(join(depot, f)), f);
  } finally {
    rmSync(depot, { recursive: true, force: true });
  }
});
