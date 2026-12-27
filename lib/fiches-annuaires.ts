/*
  Fiches d'annuaires tiers qui décrivent Aevia (28/12/2026).

  Une adresse n'entre ici qu'après lecture : code 200, et une page qui parle
  bien de NOTRE Aevia (lien vers aevia.services) — des homonymes existent,
  deux rien que sur Crunchbase. Relevé du 28/12/2026 :
  - lues et retenues : SaaSHub, Uneed (page en `noindex` jusqu'à son lancement) ;
  - non lisibles par un robot (403), donc absentes d'ici : G2, Capterra,
    GetApp, Software Advice, AlternativeTo, Crunchbase, Crozdesk ;
  - pas encore publiques : Les Pépites Tech (403 du site), Shopify App Store (404).
  Ouvrir la fiche dans un navigateur suffit pour l'ajouter : une ligne ici,
  elle passe dans le `sameAs` et sur la page « Aevia est-il fiable ? ».
*/
export interface FicheAnnuaire {
  nom: string;
  url: string;
  /** Jour où la page a été lue. */
  verifieeLe: string;
  /** Montrée aux visiteurs : la page dit déjà quelque chose d'utile. */
  visible: boolean;
}

export const FICHES_ANNUAIRES: readonly FicheAnnuaire[] = [
  { nom: "SaaSHub", url: "https://www.saashub.com/aevia-services", verifieeLe: "2026-12-28", visible: true },
  { nom: "Uneed", url: "https://www.uneed.best/tool/aevia", verifieeLe: "2026-12-28", visible: false },
];

export const URLS_FICHES = FICHES_ANNUAIRES.map((f) => f.url);
