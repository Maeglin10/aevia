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
  assert.equal(dateDuNom('docs/temporaire/lots/2001-12-24-lot.md').toISOString(), '2001-12-24T00:00:00.000Z');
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

/** Dépôt git jetable contenant `fichiers` (chemin → contenu) ; rend un lanceur du script. */
function avecDepot(fichiers, verifier) {
  const depot = realpathSync(mkdtempSync(join(tmpdir(), 'docs-temporaires-')));
  // Un hook git (pre-commit) exporte GIT_DIR : sans ce tri, le test viserait le vrai dépôt.
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
  // execFileSync lève si la sortie n'est pas 0 : chaque appel vérifie donc aussi le code de sortie.
  const lancer = (cmd, ...a) => execFileSync(cmd, a, { cwd: depot, env, encoding: 'utf8' });
  try {
    lancer('git', 'init', '-q');
    for (const [f, contenu] of Object.entries(fichiers)) {
      mkdirSync(join(depot, dirname(f)), { recursive: true });
      writeFileSync(join(depot, f), contenu);
    }
    lancer('git', 'add', '--', ...Object.keys(fichiers));
    lancer('git', '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', 'commit', '-qm', 'x');
    verifier({
      script: (...a) => lancer(process.execPath, SCRIPT, ...a),
      existe: (f) => existsSync(join(depot, f)),
    });
  } finally {
    rmSync(depot, { recursive: true, force: true });
  }
}

test('à blanc ne touche rien, --appliquer retire seulement le vieux fichier', () => {
  const vieux = 'docs/temporaire/lots/2020-01-01-vieux.md';
  const recent = `docs/temporaire/${new Date().toISOString().slice(0, 10)}-récent.md`;
  const sansDate = 'docs/temporaire/notes.md';
  avecDepot({ [vieux]: 'x\n', [recent]: 'x\n', [sansDate]: 'x\n', 'docs/durable.md': 'x\n' }, ({ script, existe }) => {
    assert.match(script(), /1 à retirer, 0 trop vieux mais encore cités, 1 récents, 1 sans date/);
    assert.ok(existe(vieux));

    script('--appliquer');
    assert.equal(existe(vieux), false);
    for (const f of [recent, sansDate, 'docs/durable.md']) assert.ok(existe(f), f);
  });
});

test('un vieux fichier encore cité hors du dossier est gardé et signalé, même avec --appliquer', () => {
  const cite = 'docs/temporaire/lots/2020-01-01-cite.md';
  const lienRelatif = 'docs/temporaire/2020-01-02-relatif.md';
  const citeDedans = 'docs/temporaire/2020-01-03-cite-par-un-temporaire.md';
  avecDepot(
    {
      [cite]: 'voir 2020-01-03-cite-par-un-temporaire.md\n',
      [lienRelatif]: 'x\n',
      [citeDedans]: 'x\n',
      'docs/durable.md': `registre \`${cite}\`\n`,
      'docs/memoire/journal.md': '[relevé](../temporaire/2020-01-02-relatif.md)\n',
    },
    ({ script, existe }) => {
      const sortie = script('--appliquer');
      assert.ok(existe(cite), 'cité par son chemin complet');
      assert.ok(existe(lienRelatif), 'cité par un lien relatif');
      assert.equal(existe(citeDedans), false, 'une citation entre temporaires ne protège pas');
      assert.match(sortie, /GARDÉ +docs\/temporaire\/lots\/2020-01-01-cite\.md .*encore cité par : docs\/durable\.md/);
      assert.match(sortie, /1 à retirer, 2 trop vieux mais encore cités/);
    },
  );
});

test('sans dossier docs/temporaire/ : 0 à retirer, sortie 0', () => {
  avecDepot({ 'README.md': 'x\n' }, ({ script, existe }) => {
    for (const args of [[], ['--appliquer']]) assert.match(script(...args), /^0 à retirer/m);
    assert.ok(existe('README.md'));
  });
});

test('un vieux fichier daté HORS de docs/temporaire/ n’est jamais retiré', () => {
  const dehors = ['docs/2020-01-01-a.md', 'docs/rapports/2020-01-01-b.md', 'docs/temporaire-bis/2020-01-01-c.md', '2020-01-01-d.md'];
  const dedans = 'docs/temporaire/2020-01-01-e.md';
  avecDepot(Object.fromEntries([...dehors, dedans].map((f) => [f, 'x\n'])), ({ script, existe }) => {
    script('--appliquer');
    assert.equal(existe(dedans), false);
    for (const f of dehors) assert.ok(existe(f), f);
  });
});
