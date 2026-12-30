import { habillage } from "./blog-habillage";

/*
  Fil d'Ariane (BreadcrumbList) des pages qui n'en avaient pas (24/12/2026) :
  index du blog, comparatifs, documentation, offre fondateur et marketplaces.
  Les articles et la page À propos ont le leur.
  Google montre ce fil à la place de l'URL dans ses résultats.
*/
const BASE = "https://aevia.services";

export type Etape = { nom: string; chemin: string };

/** `etapes` : de la page la plus haute à la page courante, sans l'accueil. */
export function filAriane(locale: string, etapes: Etape[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ nom: habillage(locale).accueil, chemin: "" }, ...etapes].map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: e.nom,
      item: `${BASE}/${locale}${e.chemin}`,
    })),
  };
}

/** L'index du blog : la liste des articles que la page affiche, et son fil. */
export function jsonLdIndexBlog(locale: string, articles: { slug: string; title: string; date: string }[]) {
  const url = `${BASE}/${locale}/blog`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: "Blog Aevia",
        inLanguage: locale === "pt" ? "pt-BR" : locale,
        publisher: { "@id": `${BASE}/#organization` },
        blogPost: articles.map((a) => ({
          "@type": "BlogPosting",
          headline: a.title,
          url: `${url}/${a.slug}`,
          datePublished: a.date,
        })),
      },
      filAriane(locale, [{ nom: "Blog", chemin: "/blog" }]),
    ],
  };
}
