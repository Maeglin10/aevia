import { serialiserJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import { getBlogPost, localizePost, localesForPost } from "@/lib/blog-posts";
import { etiquetteLangue, habillage } from "@/lib/blog-habillage";
import { questionsFaqVisibles } from "@/lib/blog-faq-visible";
import { descriptionCourte, titreCourt } from "@/lib/meta-longueur";
import { personneFondateur } from "@/lib/fondateur";
import { carteTwitter, imageOg } from "@/lib/og-image";

const OG_LOCALE: Record<string, string> = { fr: "fr_FR", en: "en_US", es: "es_ES", de: "de_DE", pt: "pt_BR" };

const BASE = "https://aevia.services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const rawPost = getBlogPost(slug);
  if (!rawPost) return { title: "Article introuvable" };
  const post = localizePost(rawPost, locale);
  const translated = localesForPost(rawPost);
  const url = `${BASE}/${locale}/blog/${slug}`;
  const languages = {
    ...Object.fromEntries(translated.map((l) => [l, `${BASE}/${l}/blog/${slug}`])),
    "x-default": `${BASE}/fr/blog/${slug}`,
  };

  // Posts are translated into a subset of the five locales. On the others
  // localizePost falls back to French, so /de/blog/x served French prose under
  // a German URL that pointed its canonical at itself — inviting Google to
  // index the same article several times as different-language duplicates.
  // Point those at the French original instead: signals consolidate on one URL
  // and nothing competes with itself. Once a translation exists the locale
  // enters `translated` and gets its own canonical automatically.
  const hasOwnTranslation = translated.includes(locale);
  const canonical = hasOwnTranslation ? url : `${BASE}/fr/blog/${slug}`;

  // Point 14 : <title> ≤ 60 et description ≤ 155 caractères quand l'article
  // en fournit (metaTitle / metaDescription), sinon le titre et l'extrait,
  // raccourcis sans couper un mot (lib/meta-longueur.ts). Le H1 ne change pas.
  const titreMeta = titreCourt(post.metaTitle ?? post.title);
  const descriptionMeta = descriptionCourte(post.metaDescription ?? post.excerpt);
  // Un article sans traduction s'affiche en français : son image aussi.
  const image = imageOg(hasOwnTranslation ? locale : "fr", { slug, titre: post.title });
  return {
    title: titreMeta,
    description: descriptionMeta,
    alternates: { canonical, languages },
    robots: hasOwnTranslation ? undefined : { index: false, follow: true },
    openGraph: {
      type: "article",
      title: titreMeta,
      description: descriptionMeta,
      url: canonical,
      // La langue de ce qui est affiché : un article réservé au public
      // français reste `fr_FR` même ouvert sous /es.
      locale: OG_LOCALE[hasOwnTranslation ? locale : "fr"] ?? "fr_FR",
      siteName: "Aevia",
      publishedTime: post.date,
      authors: ["Valentin Milliand"],
      section: post.category,
      images: [image],
    },
    twitter: carteTwitter(titreMeta, descriptionMeta, image),
  };
}

export default async function ArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const rawPost = getBlogPost(slug);
  const post = rawPost ? localizePost(rawPost, locale) : undefined;
  const url = `${BASE}/${locale}/blog/${slug}`;

  const graph: object[] = [];
  if (post) {
    graph.push({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.date,
      articleSection: post.category,
      // La langue du texte rendu, en étiquette BCP 47 (pt-BR). Un article
      // réservé au français, ouvert sous /de, est en français.
      inLanguage: etiquetteLangue(localesForPost(rawPost!).includes(locale) ? locale : "fr"),
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      // Même nœud que l'Organization du hub (`app/layout.tsx`) : une seule
      // entité éditrice, jamais une « Aevia » redécrite à chaque article.
      // 22/12 : l'auteur est une personne nommée — le fondateur, même `@id`
      // que le `founder` de app/layout.tsx et que la page À propos, signé en
      // clair sous le titre. L'éditeur reste l'organisation.
      author: personneFondateur(locale),
      publisher: {
        "@type": "Organization",
        "@id": `${BASE}/#organization`,
        name: "Aevia",
        url: BASE,
        logo: { "@type": "ImageObject", url: `${BASE}/brand/aevia-logo.png` },
      },
      image: imageOg(localesForPost(rawPost!).includes(locale) ? locale : "fr", { slug, titre: post.title }).url,
    });

    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: habillage(locale).accueil, item: `${BASE}/${locale}` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/${locale}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    });

    // Seulement les questions visibles sur la page (lib/blog-faq-visible.ts).
    const faqVisible = questionsFaqVisibles(post.content, post.faq);
    if (faqVisible.length > 0) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: faqVisible.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      });
    }
  }

  const jsonLd = graph.length > 0 ? { "@context": "https://schema.org", "@graph": graph } : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serialiserJsonLd(jsonLd) }}
        />
      )}
      {children}
    </>
  );
}
