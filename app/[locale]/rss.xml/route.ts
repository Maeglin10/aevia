import { BLOG_POSTS, LANGUES_BLOG, localizePost, localesForPost } from '@/lib/blog-posts'
import { fluxRss } from '@/lib/rss'

/*
  Flux RSS du blog, un par langue : /fr/rss.xml, /en/rss.xml…  (22/12/2026)

  L'audit GEO des quatre sites relevait « aucun flux RSS/Atom » : c'est l'un
  des moyens qu'ont les moteurs et les agrégateurs de découvrir un article
  le jour où il paraît, sans attendre le passage suivant sur le plan de site.
  Chaque flux ne liste que les articles réellement traduits dans sa langue
  (les articles « seulement en français » n'apparaissent que dans /fr).

  Le matcher du middleware exclut les chemins à point : pas de redirection
  de langue sur ce fichier.
*/

export const dynamic = 'force-static'

export function generateStaticParams() {
  return LANGUES_BLOG.map((locale) => ({ locale }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!(LANGUES_BLOG as readonly string[]).includes(locale)) {
    return new Response('Not found', { status: 404 })
  }
  const articles = BLOG_POSTS.filter((p) => localesForPost(p).includes(locale)).map((p) => localizePost(p, locale))
  return new Response(fluxRss(locale, articles), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
