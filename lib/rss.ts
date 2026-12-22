/*
  Construction du flux RSS 2.0 du blog (app/[locale]/rss.xml/route.ts).
  Séparée de la route pour être testée sans Next (tests/a-propos.test.mjs).
*/
import type { BlogPost } from './blog-posts'

const BASE = 'https://aevia.services'

const TITRES: Record<string, { titre: string; description: string }> = {
  fr: { titre: 'Blog Aevia', description: "Articles d'Aevia sur les sites web, l'accueil client par IA et la sécurité web des TPE et PME." },
  en: { titre: 'Aevia blog', description: 'Aevia articles on websites, AI customer service and web security for small businesses.' },
  es: { titre: 'Blog de Aevia', description: 'Artículos de Aevia sobre webs, atención al cliente con IA y seguridad web para pymes.' },
  de: { titre: 'Aevia-Blog', description: 'Aevia-Artikel über Websites, KI-Kundenservice und Websicherheit für kleine Unternehmen.' },
  pt: { titre: 'Blog da Aevia', description: 'Artigos da Aevia sobre sites, atendimento ao cliente com IA e segurança web para pequenas empresas.' },
}

const LANGUE_RSS: Record<string, string> = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', de: 'de-DE', pt: 'pt-BR' }

export function echapperXml(texte: string): string {
  return texte
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** Date RFC 822 à midi UTC : le jour ne bascule pas selon le fuseau du lecteur. */
const dateRfc822 = (jour: string) => new Date(`${jour}T12:00:00Z`).toUTCString()

export function fluxRss(locale: string, articles: BlogPost[]): string {
  const t = TITRES[locale] ?? TITRES.fr
  const tries = [...articles].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
  const dernier = tries[0]?.date
  const items = tries
    .map((p) => {
      const url = `${BASE}/${locale}/blog/${p.slug}`
      return `    <item>
      <title>${echapperXml(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${dateRfc822(p.date)}</pubDate>
      <dc:creator>Valentin Milliand</dc:creator>
      <category>${echapperXml(p.category)}</category>
      <description>${echapperXml(p.excerpt)}</description>
    </item>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${echapperXml(t.titre)}</title>
    <link>${BASE}/${locale}/blog</link>
    <atom:link href="${BASE}/${locale}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>${echapperXml(t.description)}</description>
    <language>${LANGUE_RSS[locale] ?? 'fr-FR'}</language>
${dernier ? `    <lastBuildDate>${dateRfc822(dernier)}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`
}
