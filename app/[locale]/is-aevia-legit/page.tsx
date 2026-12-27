import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { estLangueAPropos, urlAPropos } from "@/lib/a-propos";
import { formatDate } from "@/lib/blog-posts";
import {
  DATE_FIABILITE,
  LANGUES_FIABILITE,
  jsonLdFiabilite,
  textesFiabilite,
  urlFiabilite,
} from "@/lib/fiabilite";
import { serialiserJsonLd } from "@/lib/json-ld";
import { ogLocale } from "@/lib/og-locale";
import { carteTwitter, imageOg } from "@/lib/og-image";

/*
  « Aevia est-il fiable ? » (28/12/2026), cinq langues. Composant SERVEUR : les
  réponses, les liens de preuve et le JSON-LD sont dans le HTML que lisent les
  robots. Textes et sources : lib/fiabilite.ts.
*/

export function generateStaticParams() {
  return LANGUES_FIABILITE.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!estLangueAPropos(locale)) return {};
  const t = textesFiabilite(locale);
  return {
    title: { absolute: `${t.titreMeta} | Aevia` },
    description: t.descriptionMeta,
    authors: [{ name: "Valentin Milliand", url: urlAPropos(locale) }],
    alternates: {
      canonical: urlFiabilite(locale),
      languages: {
        ...Object.fromEntries(LANGUES_FIABILITE.map((l) => [l, urlFiabilite(l)])),
        "x-default": urlFiabilite("fr"),
      },
    },
    openGraph: {
      type: "article",
      title: t.titreMeta,
      description: t.descriptionMeta,
      url: urlFiabilite(locale),
      siteName: "Aevia",
      locale: ogLocale(locale),
      images: [imageOg(locale)],
    },
    twitter: carteTwitter(t.titreMeta, t.descriptionMeta, imageOg(locale)),
    robots: { index: true, follow: true },
  };
}

const CLASSE_LIEN = "text-red-400 underline underline-offset-4 hover:text-red-300";

export default async function PageFiabilite({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!estLangueAPropos(locale)) notFound();
  const t = textesFiabilite(locale);

  return (
    <div className="min-h-screen" data-page="fiabilite">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serialiserJsonLd(jsonLdFiabilite(locale)) }}
      />
      <article className="mx-auto max-w-3xl px-6 pt-32 pb-24">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-zinc-400">
          <Link href={`/${locale}`} className="hover:text-white">
            {t.fil.accueil}
          </Link>
          <span className="mx-2">/</span>
          <span>{t.fil.page}</span>
        </nav>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6 text-balance">
          {t.h1}
        </h1>
        <p className="text-lg text-zinc-300 leading-relaxed">{t.chapeau}</p>

        {t.questions.map((x) => (
          <section key={x.q} className="mt-10">
            <h2 className="text-xl font-bold text-white mb-3 text-balance">{x.q}</h2>
            <p className="text-zinc-300 leading-relaxed">{x.r}</p>
            {x.liens && (
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {x.liens.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className={CLASSE_LIEN}>
                        {l.texte}
                      </a>
                    ) : (
                      <Link href={l.href} className={CLASSE_LIEN}>
                        {l.texte}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <p className="mt-16 text-xs text-zinc-400">
          {t.misAJour} <time dateTime={DATE_FIABILITE}>{formatDate(DATE_FIABILITE, locale)}</time>
        </p>
      </article>
    </div>
  );
}
