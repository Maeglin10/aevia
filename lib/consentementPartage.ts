/*
  Le choix de cookies PARTAGÉ par les quatre sites d'Aevia (2026-12-23).

  Avant : ce site n'écrivait son choix que dans `localStorage`. Un « Tout
  refuser » ici n'était jamais vu par le dos de l'Inbox, qui pouvait envoyer une
  conversion publicitaire à la connexion Google suivante.

  Le cookie `aevia_consentement` (`accepted` | `declined`) est posé sur
  `.aevia.services` avec son témoin, au même format que le bandeau de l'Inbox
  (skybot-inbox-ui/src/lib/consentement-cookies.ts). Hors *.aevia.services
  (localhost, préversions, domaine d'un client) : rien ne change.

  `accepted` = mesure ET publicité acceptées ; tout choix partiel = `declined`.
  Le détail d'un choix partiel reste valable ici tant que le cookie
  `aevia_consentement_detail` porte sa date : tout autre choix l'efface.

  Copie identique dans le hub, Launch et Security.
*/
export const COOKIE_CONSENTEMENT = 'aevia_consentement';
export const TEMOIN_PORTEE = 'aevia_consentement_portee';
export const COOKIE_DETAIL = 'aevia_consentement_detail';
export const DOMAINE_PARTAGE = 'aevia.services';
/** 180 jours, comme l'Inbox. */
export const DUREE_CONSENTEMENT_S = 180 * 24 * 60 * 60;
/** Refus d'avant ce partage, trop ancien ou sans date : gardé 30 jours. */
export const DUREE_REPRISE_S = 30 * 24 * 60 * 60;

export type ChoixPartage = 'accepted' | 'declined';

export interface Preferences {
  analytics: boolean;
  marketing: boolean;
}

/** Ce que le site garde dans `localStorage`. */
export interface ChoixLocal extends Preferences {
  essential: boolean;
  ts?: number;
  /** Ce choix a été vu dans le cookie partagé. */
  partage?: boolean;
}

export function domaineDuCookie(hote: string): string | null {
  const h = (hote ?? '').toLowerCase();
  return h === DOMAINE_PARTAGE || h.endsWith(`.${DOMAINE_PARTAGE}`) ? `.${DOMAINE_PARTAGE}` : null;
}

function lireCookie(chaine: string, nom: string): string | null {
  for (const morceau of chaine.split(';')) {
    const [n, ...reste] = morceau.trim().split('=');
    if (n === nom) return reste.join('=');
  }
  return null;
}

/** Cookies en double (hôte et domaine) : un seul `declined` suffit à refuser. */
export function choixPartage(chaine: string): ChoixPartage | null {
  let choix: ChoixPartage | null = null;
  for (const morceau of chaine.split(';')) {
    const [nom, ...reste] = morceau.trim().split('=');
    if (nom !== COOKIE_CONSENTEMENT) continue;
    const v = reste.join('=');
    if (v === 'declined') return v;
    if (v === 'accepted') choix = v;
  }
  return choix;
}

export function choixDepuis(p: Preferences): ChoixPartage {
  return p.analytics && p.marketing ? 'accepted' : 'declined';
}

function poser(domaine: string, nom: string, valeur: string, age: number): void {
  const https = window.location.protocol === 'https:';
  document.cookie = `${nom}=${valeur}; Path=/; Domain=${domaine}; Max-Age=${age}; SameSite=Lax${https ? '; Secure' : ''}`;
}

/** Pose le choix au domaine partagé ; `true` s'il se relit. */
function publier(domaine: string, local: ChoixLocal, age: number): boolean {
  const choix = choixDepuis(local);
  const partiel = choix === 'declined' && (local.analytics || local.marketing);
  poser(domaine, COOKIE_CONSENTEMENT, choix, age);
  poser(domaine, TEMOIN_PORTEE, '1', age);
  poser(domaine, COOKIE_DETAIL, partiel ? String(local.ts) : '', partiel ? age : 0);
  return choixPartage(document.cookie) === choix;
}

function lireLocal(cle: string): ChoixLocal | null {
  try {
    const v = JSON.parse(localStorage.getItem(cle) ?? 'null');
    return v && typeof v.analytics === 'boolean' ? (v as ChoixLocal) : null;
  } catch {
    return null;
  }
}

function ecrireLocal(cle: string, local: ChoixLocal | null): void {
  try {
    if (local) localStorage.setItem(cle, JSON.stringify(local));
    else localStorage.removeItem(cle);
  } catch {
    // stockage indisponible : le cookie partagé reste la vérité
  }
}

/**
 * Le visiteur vient de choisir sur CE site. `publierAccord: false` : seul un
 * refus est partagé (carte d'un site de démonstration, qui ne parle pas au nom
 * d'Aevia).
 */
export function enregistrerChoix(
  cle: string,
  prefs: Preferences,
  options: { publierAccord?: boolean } = {},
): void {
  const local: ChoixLocal = { essential: true, ...prefs, ts: Date.now() };
  try {
    const domaine = domaineDuCookie(window.location.hostname);
    if (domaine && (options.publierAccord !== false || choixDepuis(prefs) === 'declined')) {
      local.partage = publier(domaine, local, DUREE_CONSENTEMENT_S);
    }
  } catch {
    // cookies bloqués : le choix reste local
  }
  ecrireLocal(cle, local);
}

/**
 * À l'ouverture : met le choix local d'accord avec le cookie partagé et le
 * rend (`null` = aucun choix, montrer le bandeau). Sans danger à répéter.
 *  - cookie présent : il fait foi (choix fait sur n'importe quel site) ;
 *  - cookie disparu après partage (expiré ou « Modifier mon choix » ailleurs) :
 *    le choix local tombe, la question est reposée ;
 *  - choix d'avant le partage : seul un refus est publié, et il l'emporte.
 */
export function synchroniserChoix(cle: string): ChoixLocal | null {
  const local = lireLocal(cle);
  try {
    const domaine = domaineDuCookie(window.location.hostname);
    if (!domaine) return local;
    const cookie = choixPartage(document.cookie);
    const ancienRefus = !!local && !local.partage && choixDepuis(local) === 'declined';

    if (ancienRefus && cookie !== 'declined') {
      const age = local.ts ? Math.floor(DUREE_CONSENTEMENT_S - (Date.now() - local.ts) / 1000) : 0;
      const suite = { ...local, ts: local.ts ?? Date.now() };
      suite.partage = publier(domaine, suite, Math.max(age, DUREE_REPRISE_S));
      ecrireLocal(cle, suite);
      return suite;
    }
    if (!cookie) {
      if (local?.partage) {
        ecrireLocal(cle, null);
        return null;
      }
      return local;
    }

    const partielValable =
      !!local &&
      cookie === 'declined' &&
      (local.analytics || local.marketing) &&
      lireCookie(document.cookie, COOKIE_DETAIL) === String(local.ts);
    const daccord =
      !!local &&
      choixDepuis(local) === cookie &&
      (cookie === 'accepted' || (!local.analytics && !local.marketing) || partielValable);
    const suite: ChoixLocal = daccord
      ? { ...local, partage: true }
      : {
          essential: true,
          analytics: cookie === 'accepted',
          marketing: cookie === 'accepted',
          ts: Date.now(),
          partage: true,
        };
    ecrireLocal(cle, suite);
    return suite;
  } catch {
    return local;
  }
}

/** « Gérer mes cookies » : on oublie le choix, ici et sur les autres sites. */
export function oublierChoix(cle: string): void {
  ecrireLocal(cle, null);
  try {
    const domaine = domaineDuCookie(window.location.hostname);
    if (!domaine) return;
    for (const nom of [COOKIE_CONSENTEMENT, TEMOIN_PORTEE, COOKIE_DETAIL]) {
      poser(domaine, nom, '', 0);
    }
  } catch {
    // rien à faire
  }
}
