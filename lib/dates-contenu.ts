/*
  Date du dernier changement de CONTENU de chaque famille de pages du hub.

  Sortie de app/sitemap.ts le 22/12/2026 : l'accueil affiche maintenant sa
  date (« Mis à jour le … », components/HomeFaq.tsx) et la déclare en
  `dateModified` (components/HomeProductsSchema.tsx). Le plan de site, la
  ligne visible et le JSON-LD lisent la même constante : ils ne peuvent pas
  se contredire. La règle de mise à jour (à la main, seulement quand le
  contenu change) est écrite dans app/sitemap.ts.
*/
// 12/11 : FAQ et titres de l'accueil, canonique de l'index du blog,
// liens du pied de page dans la langue — voir branche lot-2026-11-12-seo.
// 13/11 : bloc « par besoin » et cartes d'articles traduites sur l'accueil,
// prix corrigés dans les articles et les comparatifs.
// 20/11 : articles en allemand et en portugais (Brésil), habillage du blog
// traduit, liens « par besoin » vers les pages dans la langue du lecteur.
// 13/12 : offre Commerce fondateur sur l'accueil et le pied de page, bloc
// « e-commerce et messagerie », comparatifs corrigés (HubSpot, liens Tarifs).
/*
  Une date PAR FAMILLE de pages (revue Fable, point 12, 14/12/2026).

  Une seule date pour tout le site disait à Google que les mentions légales,
  la page contact et les comparatifs avaient changé le jour où un article
  paraissait. Chaque famille porte maintenant la date de son dernier
  changement de contenu réel, lue dans `git log` des fichiers qui la
  composent. Toujours à la main, pour la raison écrite plus haut.
*/
export const DATES_PAR_FAMILLE = {
  // app/[locale]/page.tsx : bloc e-commerce (Shopify mis en place au
  // démarrage), liens contact dans la langue. 22/12 : question « Aevia
  // est-il fiable ? » dans la FAQ (lib/a-propos-court.ts). 23/12 : ce que
  // l'audit de sécurité donne sans compte. 28/12 : lien vers la page
  // « Aevia est-il fiable ? » sous la FAQ, essai gratuit d'Inbox dans la FAQ.
  // 31/12 : guide Meta Business Agent en tête des articles.
  // 01/01/2027 : liens vers l'accueil d'Aevia Inbox dans la langue, au nom du produit.
  accueil: '2027-01-01',
  // lib/vs-content.ts : prix relevés le 15/12, sources et réserves le 16/12.
  // 01/01/2027 : agents vocaux de respond.io (Advanced) et de Trengo (prix à la minute).
  comparatifs: '2027-01-01',
  // app/[locale]/docs/inbox : réserve HubRise. 23/12 : rapport complet et PDF
  // de Security réservés au compte. 24/12 : les mêmes pages, liens sans flèche.
  docs: '2026-12-24',
  // messages/*.json (registre du commerce), 07/12. 22/12 : SIRET, adresse
  // du répertoire SIRENE et téléphone de l'éditeur.
  mentions: '2026-12-22',
  // app/[locale]/legal/privacy : titres traduits, sous-traitants, marketplaces.
  // 22/12 : mesure de nos propres publicités (conversions vers les régies).
  // 23/12 : ElevenLabs, Daily, Resend ; produits de chaque IA corrigés.
  // 24/12 : ElevenLabs n'est plus dit voix de secours au téléphone (démos seulement).
  confidentialite: '2026-12-24',
  // app/[locale]/legal/terms, 10/12. 23/12 : adresse du siège renvoyée aux mentions légales (commité le 24/12).
  cgv: '2026-12-24',
  // app/[locale]/legal/cookies, 07/12. 22/12 : mesure de nos propres publicités.
  // 23/12 : cookie aevia_consentement, commun aux sites.
  cookies: '2026-12-23',
  // app/[locale]/contact : une page par langue, 24/11. 28/12 : un titre
  // propre à chaque langue (fr = en et es = pt auparavant).
  contact: '2026-12-28',
} as const
