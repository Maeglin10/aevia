import { BLOG_POSTS, localesForPost, type BlogPost } from "./blog-posts";

/*
  « À lire aussi » : les articles liés au bas d'un article (24/12/2026).

  Relevé en production, sans JavaScript : les suggestions étaient les deux
  premiers articles de la liste, les mêmes sous les 48 articles. 105 adresses
  du plan de site ne recevaient qu'un seul lien, celui de l'index du blog.

  Les articles de la langue forment un anneau, rubrique par rubrique ; chacun
  mène aux suivants. Un article voisin est presque toujours de la même
  rubrique, et chacun reçoit exactement NOMBRE_ARTICLES_LIES liens.
*/
export const NOMBRE_ARTICLES_LIES = 4;

export function articlesLies(slug: string, locale: string): BlogPost[] {
  const anneau = BLOG_POSTS.filter((p) => localesForPost(p).includes(locale)).sort(
    (a, b) => a.category.localeCompare(b.category) || b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
  );
  // Article ouvert dans une langue où il n'existe pas : -1, donc le début de l'anneau.
  const ici = anneau.findIndex((p) => p.slug === slug);
  const n = Math.min(NOMBRE_ARTICLES_LIES, ici < 0 ? anneau.length : anneau.length - 1);
  return Array.from({ length: n }, (_, i) => anneau[(ici + 1 + i) % anneau.length]);
}
