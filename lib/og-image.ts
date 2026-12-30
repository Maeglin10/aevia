/*
  Images de partage (og:image, twitter:image) du hub, 23/12/2026.

  `/og.png` répondait 200 `image/png` avec 178 octets de TEXTE
  (« PLACEHOLDER… ») : aucun aperçu sur WhatsApp, LinkedIn ou dans les moteurs.
  Et 256 pages sur 300 n'avaient pas d'image du tout, parce qu'une page qui
  déclare son `openGraph` remplace celui du layout, `images` compris.

  Une adresse par image, sans paramètre libre : `/og/<langue>.png` pour les
  pages, `/og/<langue>/blog/<slug>.png` pour les articles. Un `?title=` ouvert
  laisserait n'importe qui fabriquer une image à la marque d'Aevia.
  Rendu : lib/og-rendu.ts. Route : app/og/[...chemin]/route.ts.
*/
export const LANGUES_OG = ["fr", "en", "es", "de", "pt"] as const;
export type LangueOg = (typeof LANGUES_OG)[number];

export const LARGEUR_OG = 1200;
export const HAUTEUR_OG = 630;

/** Titre et services de l'accueil (messages/*.json, comparés par tests/og-image.test.mjs). */
export const TEXTES_OG: Record<LangueOg, { titre: string; services: readonly [string, string, string] }> = {
  fr: {
    titre: "Trouvez des clients en ligne. Et ne les ratez plus.",
    services: ["Site web", "Accueil client IA", "Audit sécurité"],
  },
  en: {
    titre: "Find customers online. And never miss one again.",
    services: ["Website", "AI customer desk", "Security check"],
  },
  es: {
    titre: "Consigue clientes en internet. Y no vuelvas a perder ninguno.",
    services: ["Sitio web", "Atención al cliente con IA", "Auditoría de seguridad"],
  },
  de: {
    titre: "Kunden online finden. Und keinen mehr verpassen.",
    services: ["Website", "KI-Kundenservice", "Sicherheitscheck"],
  },
  pt: {
    titre: "Encontre clientes na internet. E não perca mais nenhum.",
    services: ["Site", "Atendimento ao cliente com IA", "Auditoria de segurança"],
  },
};

export const langueOg = (langue: string): LangueOg =>
  (LANGUES_OG as readonly string[]).includes(langue) ? (langue as LangueOg) : "fr";

export interface ImagePartage {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: "image/png";
}

/** Image d'une page, dans la langue du texte servi ; celle de l'article quand `article` est donné. */
export function imageOg(langue: string, article?: { slug: string; titre: string }): ImagePartage {
  const l = langueOg(langue);
  return {
    url: `https://aevia.services/og/${l}${article ? `/blog/${article.slug}` : ""}.png`,
    width: LARGEUR_OG,
    height: HAUTEUR_OG,
    alt: article ? article.titre : `Aevia. ${TEXTES_OG[l].titre}`,
    type: "image/png",
  };
}

/** Carte Twitter complète : sans elle, la page hérite du titre de l'accueil. */
export function carteTwitter(title: string, description: string, image: ImagePartage) {
  return {
    card: "summary_large_image" as const,
    title,
    description,
    images: [{ url: image.url, alt: image.alt }],
  };
}
