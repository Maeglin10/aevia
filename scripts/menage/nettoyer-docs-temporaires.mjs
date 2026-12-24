#!/usr/bin/env node
/*
  Nettoyage mensuel de docs/temporaire/ (décision de Valentin, 2026-12-23).

  Un fichier s'appelle AAAA-MM-JJ-<sujet> ; la date du NOM est sa date de
  création. Plus de 30 jours = à retirer (l'historique git le garde). Un nom
  sans date valide est signalé, jamais supprimé.

    node scripts/menage/nettoyer-docs-temporaires.mjs              à blanc
    node scripts/menage/nettoyer-docs-temporaires.mjs --appliquer  `git rm`

  Avant --appliquer : verser ce qui doit survivre dans la doc durable. Un
  document encore cité hors de docs/temporaire/ est GARDÉ et signalé, jamais
  retiré : corriger la citation (le SHA de fusion, le fait lui-même), relancer.
  Copie identique dans aevia-inbox, aevia, aevia-launch et aevia-security.
*/
import { execFileSync } from 'node:child_process';
import { basename } from 'node:path';
import { pathToFileURL } from 'node:url';

export const DOSSIER = 'docs/temporaire';
export const JOURS_GARDES = 30;
const JOUR_MS = 86_400_000;

/** Minuit UTC de la date en tête du nom, ou null si absente ou impossible (2026-02-30). */
export function dateDuNom(chemin) {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?=[-.])/.exec(basename(chemin));
  if (!m) return null;
  const [a, mo, j] = m.slice(1).map(Number);
  const d = new Date(Date.UTC(a, mo - 1, j));
  return d.getUTCMonth() === mo - 1 ? d : null; // un jour ou un mois impossible déborde sur un autre mois
}

/** Âge en jours calendaires UTC (négatif si la date est à venir). */
export function ageEnJours(date, maintenant) {
  const jour = Date.UTC(maintenant.getUTCFullYear(), maintenant.getUTCMonth(), maintenant.getUTCDate());
  return Math.round((jour - date.getTime()) / JOUR_MS);
}

export function trier(chemins, maintenant) {
  const tri = { aRetirer: [], gardes: [], sansDate: [] };
  for (const chemin of chemins) {
    const date = dateDuNom(chemin);
    if (!date) tri.sansDate.push(chemin);
    else if (ageEnJours(date, maintenant) > JOURS_GARDES) tri.aRetirer.push(chemin);
    else tri.gardes.push(chemin);
  }
  return tri;
}

function principal(args) {
  const inconnus = args.filter((a) => a !== '--appliquer');
  if (inconnus.length) {
    console.error(`Argument inconnu : ${inconnus.join(' ')}. Seul --appliquer est accepté.`);
    return 2;
  }
  const racine = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
  const git = (...a) => execFileSync('git', a, { cwd: racine, encoding: 'utf8' });
  const liste = (...a) => git('ls-files', '-z', ...a, '--', DOSSIER).split('\0').filter(Boolean);

  const maintenant = new Date();
  const { aRetirer, gardes, sansDate } = trier(liste(), maintenant);
  const nonSuivis = liste('--others', '--exclude-standard');

  // Par nom de fichier : attrape aussi les liens relatifs et un ancien chemin.
  const citePar = (f) => {
    try {
      return git('grep', '-lF', '-e', basename(f), '--', '.', `:!${DOSSIER}`).trim().split('\n');
    } catch (e) {
      if (e.status === 1) return []; // 1 = aucune citation
      throw e;
    }
  };

  const retirables = [];
  for (const f of aRetirer) {
    const age = `${ageEnJours(dateDuNom(f), maintenant)} jours`;
    const citations = citePar(f);
    if (citations.length) {
      console.log(`GARDÉ      ${f} (${age}), encore cité par : ${citations.join(', ')}`);
    } else {
      retirables.push(f);
      console.log(`À RETIRER  ${f} (${age})`);
    }
  }
  for (const f of sansDate) console.log(`SANS DATE  ${f} (jamais supprimé : le renommer AAAA-MM-JJ-<sujet>)`);
  for (const f of nonSuivis) console.log(`NON SUIVI  ${f} (ignoré : pas dans git)`);
  const cites = aRetirer.length - retirables.length;
  console.log(
    `${retirables.length} à retirer, ${cites} trop vieux mais encore cités, ${gardes.length} récents, ${sansDate.length} sans date.`,
  );

  if (!retirables.length) return 0;
  if (!args.includes('--appliquer')) {
    console.log('À blanc : rien supprimé. Relancer avec --appliquer.');
    return 0;
  }
  git('rm', '-q', '--', ...retirables);
  console.log('Retirés par `git rm` : relire `git status`, puis committer.');
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = principal(process.argv.slice(2));
}
