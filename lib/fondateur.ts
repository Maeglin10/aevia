/*
  Le fondateur, une seule entité pour les quatre sites (23/12/2026).

  `founder.@id` valait `https://valentinmilliand.vercel.app/#person` sur les
  300 pages du hub, avec un lien de pied de page vers le même hôte : une
  adresse *.vercel.app attache l'entité à un domaine qui n'est pas à la marque.
  Launch et Security déclarent `https://aevia.services/#founder` comme auteur :
  ce nœud doit exister sur CHAQUE page du hub (app/layout.tsx).
*/
export const FONDATEUR_ID = "https://aevia.services/#founder";

/** La page qui parle de lui, dans la langue de la page. */
export const urlFondateur = (langue: string) => `https://aevia.services/${langue}/about`;

const POSTE: Record<string, string> = {
  fr: "Fondateur, développeur fullstack",
  en: "Founder, full-stack developer",
  es: "Fundador, desarrollador full stack",
  de: "Gründer, Full-Stack-Entwickler",
  pt: "Fundador, desenvolvedor full stack",
};

export const personneFondateur = (langue: string) => ({
  "@type": "Person",
  "@id": FONDATEUR_ID,
  name: "Valentin Milliand",
  jobTitle: POSTE[langue] ?? POSTE.fr,
  url: urlFondateur(langue),
  worksFor: { "@id": "https://aevia.services/#organization" },
  // LinkedIn : le même profil que le pied de page du hub (22/12).
  sameAs: ["https://github.com/Maeglin10", "https://www.linkedin.com/in/valentin-milliand-16205a13b/"],
});
