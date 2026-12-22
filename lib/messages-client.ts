/*
  Messages envoyés au NAVIGATEUR (NextIntlClientProvider).

  Mesuré par la relecture du 2026-12-22 : le layout de langue passait le
  fichier messages/<langue>.json ENTIER au provider client. next-intl le
  sérialise dans le HTML de chaque page ; l'adresse postale de l'éditeur
  (legal_mentions.address_value) se lisait donc sans JavaScript dans la
  source de /fr, /fr/about et /fr/blog — alors qu'elle n'a sa place que sur
  la page des mentions légales (décision du 2026-11-11).

  La page des mentions est un composant serveur : elle lit ses messages par
  i18n/request.ts, pas par le provider. On retire donc ici ce que seul le
  serveur doit voir.
*/

/** Clés de `legal_mentions` réservées au rendu serveur de la page des mentions. */
export const CLES_SERVEUR_SEULEMENT = ["address_value"] as const;

type Messages = Record<string, unknown>;

export function messagesPourLeClient(messages: Messages): Messages {
  const mentions = messages.legal_mentions;
  if (!mentions || typeof mentions !== "object") return messages;
  const filtrees: Record<string, unknown> = { ...(mentions as Record<string, unknown>) };
  for (const cle of CLES_SERVEUR_SEULEMENT) delete filtrees[cle];
  return { ...messages, legal_mentions: filtrees };
}
