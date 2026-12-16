import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { VS_PAGES, languesIndexablesVs } from '@/lib/vs-content'
import { BLOG_POSTS, blogIndexLocales, localesForPost } from '@/lib/blog-posts'
import { LANGUES_OFFRE, DATE_ANNONCE, urlOffre } from '@/lib/offre-fondateur'
import { DATE_MARKETPLACES, urlMarketplaces } from '@/lib/marketplaces'

const BASE = 'https://aevia.services'

/**
 * `lastmod` has to mean something or it means nothing.
 *
 * Every non-article URL used to report `new Date()`, so each deploy told Google
 * the homepage, every comparison page and the blog index had all changed that
 * day — even when the deploy only touched a stylesheet. A sitemap that claims
 * everything changed every day trains a crawler to stop reading the field, and
 * we lose the one lever we have for saying "this page is genuinely new".
 *
 * Dates now come from content. The newest article stands in for pages whose
 * content has no date of its own: publishing is what actually changes the site,
 * and it moves the date exactly when something real happened.
 */
/*
  Les changements de structure comptent aussi.

  La règle ci-dessus fait dériver `lastmod` de la date du dernier article, ce
  qui est juste pour un site de contenu — et volontairement immunisé contre le
  « tout a changé aujourd'hui » que produit `new Date()`.

  Il lui manquait une entrée : une page peut changer pour de bon sans qu'aucun
  article ne paraisse. Les 1er et 3 septembre, l'accueil a reçu une section
  d'articles en avant, le pied de page trois nouveaux liens, et sept pages ont
  vu leur canonique corrigée — pendant que le plan de site continuait
  d'annoncer à Google que rien n'avait bougé depuis le 4 août.

  Cette date se met à jour **à la main**, et c'est le but : elle ne doit avancer
  que lorsqu'un changement mérite qu'un robot revienne. La bouger à chaque
  déploiement nous ramènerait au défaut que le commentaire ci-dessus décrit.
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
  // démarrage), liens contact dans la langue.
  accueil: '2026-12-14',
  // lib/vs-content.ts : prix relevés le 15/12, sources et réserves le 16/12.
  comparatifs: '2026-12-16',
  // app/[locale]/docs/inbox : réserve HubRise.
  docs: '2026-12-14',
  // messages/*.json (registre du commerce), 07/12.
  mentions: '2026-12-07',
  // app/[locale]/legal/privacy : titres traduits, sous-traitants, marketplaces.
  confidentialite: '2026-12-14',
  // app/[locale]/legal/terms, 10/12.
  cgv: '2026-12-10',
  // app/[locale]/legal/cookies, 07/12.
  cookies: '2026-12-07',
  // app/[locale]/contact : une page par langue, 24/11.
  contact: '2026-11-24',
} as const

const date = (jour: string) => new Date(jour)

/** L'index du blog change quand un article paraît : date du plus récent. */
function newestContentDate(): Date {
  const newest = BLOG_POSTS.reduce(
    (latest, post) => (post.date > latest ? post.date : latest),
    '1970-01-01'
  )
  return new Date(newest)
}

export default function sitemap(): MetadataRoute.Sitemap {
  const contentDate = newestContentDate()
  const localeHomes: MetadataRoute.Sitemap = routing.locales.map((locale) => ({
    url: `${BASE}/${locale}`,
    lastModified: date(DATES_PAR_FAMILLE.accueil),
    changeFrequency: 'weekly',
    priority: locale === routing.defaultLocale ? 1 : 0.8,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `${BASE}/${l}`])),
    },
  }))

  // /[locale]/vs/[competitor] — seulement les langues INDEXABLES : texte propre
  // et prix relevés à une date écrite (languesIndexablesVs, points 7 et 15).
  const vsPages: MetadataRoute.Sitemap = VS_PAGES.flatMap((entry) => {
    const availableLocales = languesIndexablesVs(entry)
    return availableLocales.map((locale) => ({
      url: `${BASE}/${locale}/vs/${entry.slug}`,
      // Comparison copy lives in vs-content.ts: its own date, not the blog's.
      lastModified: date(DATES_PAR_FAMILLE.comparatifs),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
      alternates: {
        languages: Object.fromEntries(
          availableLocales.map((l) => [l, `${BASE}/${l}/vs/${entry.slug}`])
        ),
      },
    }))
  })

  // Blog index — seulement les langues qui ont des articles traduits : les
  // cinq depuis le 20/11 (de et pt n'en avaient aucun, et leur index était
  // `noindex`). Une langue sans article ne serait pas soumise : un plan de site
  // ne demande pas d'indexer une page qui dit de ne pas le faire.
  const blogLocales = blogIndexLocales()
  const blogIndex: MetadataRoute.Sitemap = blogLocales.map((locale) => ({
    url: `${BASE}/${locale}/blog`,
    // The index genuinely changes when a post ships — that is exactly contentDate.
    lastModified: contentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
    alternates: {
      languages: Object.fromEntries(blogLocales.map((l) => [l, `${BASE}/${l}/blog`])),
    },
  }))

  // Blog posts — one URL per available locale, with hreflang alternates
  // between the translated versions (French is always available).
  const blogPosts: MetadataRoute.Sitemap = BLOG_POSTS.flatMap((post) => {
    const locales = localesForPost(post)
    const languages = Object.fromEntries(
      locales.map((l) => [l, `${BASE}/${l}/blog/${post.slug}`])
    )
    return locales.map((locale) => ({
      url: `${BASE}/${locale}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: locale === 'fr' ? 0.7 : 0.65,
      alternates: { languages },
    }))
  })

  /*
    Documentation et pages juridiques — absentes du plan de site jusqu'au 07/09.

    Elles répondaient 200, elles étaient liées depuis le pied de page, et
    pourtant Search Console répondait « Google ne reconnaît pas cette URL » pour
    `/fr/docs/security` : `sitemaps: 0`. Un lien en pied de page ne suffit pas à
    faire explorer une page, et rien ici ne signalait leur absence — le plan de
    site était valide, simplement incomplet.

    En français uniquement : le contenu de ces pages est écrit en dur en
    français, les autres langues servent le même texte et sont désormais
    `noindex` avec la version française pour canonique.
  */
  const docsPages: MetadataRoute.Sitemap = ['', '/inbox', '/launch', '/security'].map(
    (suffixe) => ({
      url: `${BASE}/fr/docs${suffixe}`,
      lastModified: date(DATES_PAR_FAMILLE.docs),
      changeFrequency: 'monthly' as const,
      priority: suffixe === '' ? 0.8 : 0.75,
    })
  )

  /*
    Les mentions légales portent le SIREN, la raison sociale et l'adresse de
    l'éditeur. C'est la page qui corrobore, pour Google, qu'Aevia est une
    entreprise réellement immatriculée — ce qui compte directement pour la
    requête « Aevia », où une homonymie nous relègue derrière un grand groupe.
    Priorité plus haute que les trois autres pages juridiques pour cette raison.

    Les quatre pages juridiques sont traduites (`mentions` par next-intl, les
    trois autres par leur content.ts) : leurs cinq langues sont indexables et
    gardent leurs alternates.
  */
  const legalPages: MetadataRoute.Sitemap = [
    ...routing.locales.map((locale) => ({
      url: `${BASE}/${locale}/legal/mentions`,
      lastModified: date(DATES_PAR_FAMILLE.mentions),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${BASE}/${l}/legal/mentions`])
        ),
      },
    })),
    // Confidentialité, CGU/CGV et cookies : traduites dans les cinq langues
    // (content.ts), indexables dans chacune (revue Fable, point 8).
    ...([
      ['privacy', DATES_PAR_FAMILLE.confidentialite],
      ['terms', DATES_PAR_FAMILLE.cgv],
      ['cookies', DATES_PAR_FAMILLE.cookies],
    ] as const).flatMap(([page, jour]) =>
      routing.locales.map((locale) => ({
        url: `${BASE}/${locale}/legal/${page}`,
        lastModified: date(jour),
        changeFrequency: 'yearly' as const,
        priority: 0.4,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((l) => [l, `${BASE}/${l}/legal/${page}`])
          ),
        },
      }))
    ),
  ]

  return [
    ...localeHomes,
    ...blogIndex,
    ...blogPosts,
    ...vsPages,
    ...docsPages,
    ...legalPages,
    // Offre « Commerce fondateur » (2026-12-13), cinq langues.
    ...LANGUES_OFFRE.map((locale) => ({
      url: urlOffre(locale),
      lastModified: new Date(DATE_ANNONCE),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
      alternates: {
        languages: Object.fromEntries(LANGUES_OFFRE.map((l) => [l, urlOffre(l)])),
      },
    })),
    // Amazon et Mercado Libre (2026-12-13), cinq langues.
    ...LANGUES_OFFRE.map((locale) => ({
      url: urlMarketplaces(locale),
      lastModified: new Date(DATE_MARKETPLACES),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(LANGUES_OFFRE.map((l) => [l, urlMarketplaces(l)])),
      },
    })),
    // Une page contact par langue (2026-11-24) — /contact n'existait qu'en français.
    ...routing.locales.map((locale) => ({
      url: `${BASE}/${locale}/contact`,
      lastModified: date(DATES_PAR_FAMILLE.contact),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${BASE}/${l}/contact`])),
      },
    })),
  ]
}
