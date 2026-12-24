import { serialiserJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  LANGUES_A_PROPOS,
  DATE_A_PROPOS,
  estLangueAPropos,
  jsonLdAPropos,
  textesAPropos,
  urlAPropos,
} from "@/lib/a-propos";
import { formatDate } from "@/lib/blog-posts";
import { descriptionCourte } from "@/lib/meta-longueur";
import { ogLocale } from "@/lib/og-locale";
import { carteTwitter, imageOg } from "@/lib/og-image";

/*
  Page « À propos » (22/12/2026), cinq langues. Composant SERVEUR : tout le
  texte, les liens de preuve et le JSON-LD sont dans le HTML que lisent les
  robots des IA, sans JavaScript. Textes et sources : lib/a-propos.ts.
*/

export function generateStaticParams() {
  return LANGUES_A_PROPOS.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!estLangueAPropos(locale)) return {};
  const t = textesAPropos(locale);
  const description = descriptionCourte(t.descriptionMeta);
  return {
    title: { absolute: t.titreMeta },
    description,
    authors: [{ name: "Valentin Milliand", url: urlAPropos(locale) }],
    alternates: {
      canonical: urlAPropos(locale),
      languages: {
        ...Object.fromEntries(LANGUES_A_PROPOS.map((l) => [l, urlAPropos(l)])),
        "x-default": urlAPropos("fr"),
      },
    },
    openGraph: {
      type: "profile",
      title: t.titreMeta,
      description,
      url: urlAPropos(locale),
      siteName: "Aevia",
      locale: ogLocale(locale),
      images: [imageOg(locale)],
    },
    twitter: carteTwitter(t.titreMeta, description, imageOg(locale)),
    robots: { index: true, follow: true },
  };
}

const externe = (href: string) => href.startsWith("http");

export default async function PageAPropos({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!estLangueAPropos(locale)) notFound();
  const t = textesAPropos(locale);

  return (
    <div className="min-h-screen" data-page="about">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serialiserJsonLd(jsonLdAPropos(locale)) }}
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

        {t.sections.map((s) => (
          <section key={s.titre} className="mt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 text-balance">{s.titre}</h2>
            {s.paragraphes.map((para) => (
              <p key={para} className="mt-3 text-zinc-300 leading-relaxed">
                {para}
              </p>
            ))}
            {s.liens && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {s.liens.map((l) => (
                  <li key={l.href}>
                    {externe(l.href) ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-400 underline underline-offset-4 hover:text-red-300"
                      >
                        {l.texte}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-red-400 underline underline-offset-4 hover:text-red-300">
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
          {t.misAJour} <time dateTime={DATE_A_PROPOS}>{formatDate(DATE_A_PROPOS, locale)}</time>
        </p>
      </article>
    </div>
  );
}
