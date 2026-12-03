/*
  L'adresse du backend Aevia Inbox — une seule source pour le Hub.

  Le même backend est servi par deux hôtes : l'hôte direct Railway
  (historique, valeur par défaut) et l'hôte derrière Cloudflare,
  `inbox-api.aevia.services`.

  Phase 1 (2026-12-02) : rien ne change en production. Sans variable, le repli
  reste l'hôte Railway ; la bascule se fera en posant
  `NEXT_PUBLIC_AEVIA_BACKEND_URL`, et la CSP autorise déjà les deux hôtes.
*/

/** Hôte direct Railway — valeur par défaut tant que la bascule n'est pas faite. */
export const AEVIA_BACKEND_RAILWAY = "https://skybot-inbox-production.up.railway.app";

/** Le même backend, servi derrière Cloudflare. */
export const AEVIA_BACKEND_CLOUDFLARE = "https://inbox-api.aevia.services";

/** Valeur de repli quand aucune variable n'est posée. */
export const AEVIA_BACKEND_DEFAUT = AEVIA_BACKEND_RAILWAY;

/** Les hôtes que la CSP doit autoriser (connect-src). */
export const AEVIA_BACKEND_HOTES_CSP = [AEVIA_BACKEND_RAILWAY, AEVIA_BACKEND_CLOUDFLARE] as const;

/** `data-api-url` du widget webchat (`NEXT_PUBLIC_AEVIA_BACKEND_URL` + `/api/v1`). */
export function aeviaWebchatApiUrl(): string {
  const origine = (process.env.NEXT_PUBLIC_AEVIA_BACKEND_URL || AEVIA_BACKEND_DEFAUT).replace(/\/+$/, "");
  return `${origine}/api/v1`;
}
