/*
  Fiches d'annuaires tiers qui décrivent Aevia (28/12/2026).

  Une adresse n'entre ici qu'après lecture : la page répond et parle bien de
  NOTRE Aevia — des homonymes existent, deux rien que sur Crunchbase.
  - SaaSHub et Uneed : lues par `curl` (200) ; Uneed est en `noindex` jusqu'à
    son lancement ;
  - les six autres : vérifiées manuellement 2026-12-28 (anti-robot 403). Un 403
    à `curl` sur ces adresses est normal, ce n'est pas une fiche morte ;
  - Trustpilot vit dans lib/avis-trustpilot.ts, même vérification.
  Absents : Shopify App Store (404), Les Pépites Tech (pas encore publiée),
  Crozdesk (en revue).
*/
export interface FicheAnnuaire {
  nom: string;
  url: string;
  /** Jour où la page a été lue. */
  verifieeLe: string;
  /** « curl » : lue par un robot ; « navigateur » : le site refuse les robots (403). */
  par: "curl" | "navigateur";
  /** Montrée aux visiteurs : on peut y lire ou y laisser un avis. */
  visible: boolean;
}

export const FICHES_ANNUAIRES: readonly FicheAnnuaire[] = [
  { nom: "G2", url: "https://www.g2.com/products/aevia/reviews", verifieeLe: "2026-12-28", par: "navigateur", visible: true },
  { nom: "Capterra", url: "https://www.capterra.com/p/10321720/Aevia/", verifieeLe: "2026-12-28", par: "navigateur", visible: true },
  { nom: "GetApp", url: "https://www.getapp.com/all-software/a/aevia/", verifieeLe: "2026-12-28", par: "navigateur", visible: true },
  { nom: "Software Advice", url: "https://www.softwareadvice.com/product/829264-Aevia/", verifieeLe: "2026-12-28", par: "navigateur", visible: true },
  { nom: "AlternativeTo", url: "https://alternativeto.net/software/aevia/about/", verifieeLe: "2026-12-28", par: "navigateur", visible: true },
  { nom: "Crunchbase", url: "https://www.crunchbase.com/organization/aevia-f965", verifieeLe: "2026-12-28", par: "navigateur", visible: false },
  { nom: "SaaSHub", url: "https://www.saashub.com/aevia-services", verifieeLe: "2026-12-28", par: "curl", visible: true },
  { nom: "Uneed", url: "https://www.uneed.best/tool/aevia", verifieeLe: "2026-12-28", par: "curl", visible: false },
];

export const URLS_FICHES = FICHES_ANNUAIRES.map((f) => f.url);
