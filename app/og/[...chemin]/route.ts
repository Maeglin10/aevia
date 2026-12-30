import { BLOG_POSTS, getBlogPost, localesForPost, localizePost } from "@/lib/blog-posts";
import { LANGUES_OG, TEXTES_OG, langueOg } from "@/lib/og-image";
import { rendreImageOg } from "@/lib/og-rendu";

/*
  /og/<langue>.png et /og/<langue>/blog/<slug>.png, toutes calculées au build :
  un robot de partage ne doit pas attendre un rendu, et une adresse inconnue
  répond 404. Le point du chemin tient la route hors du middleware de langue.
*/
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...LANGUES_OG.map((l) => ({ chemin: [`${l}.png`] })),
    ...BLOG_POSTS.flatMap((p) => localesForPost(p).map((l) => ({ chemin: [l, "blog", `${p.slug}.png`] }))),
  ];
}

export async function GET(_requete: Request, { params }: { params: Promise<{ chemin: string[] }> }) {
  const { chemin } = await params;
  const langue = langueOg(chemin[0].replace(/\.png$/, ""));
  if (chemin.length === 1) return rendreImageOg(langue, TEXTES_OG[langue].titre);
  const article = getBlogPost(chemin[2]?.replace(/\.png$/, "") ?? "");
  if (!article) return new Response(null, { status: 404 });
  const post = localizePost(article, langue);
  return rendreImageOg(langue, post.title, post.category);
}
