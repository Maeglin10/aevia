import { FilAriane } from "@/components/FilAriane";
import { serialiserJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldCheck } from "lucide-react";
import { LANGUES_OFFRE, estLangueOffre, urlCgvInbox } from "@/lib/offre-fondateur";
import {
  CHEMIN_MARKETPLACES,
  TEXTES_MARKETPLACES,
  jsonLdMarketplaces,
  urlConfidentialiteMarketplaces,
  urlMarketplaces,
} from "@/lib/marketplaces";
import { ogLocale } from "@/lib/og-locale";
import { carteTwitter, imageOg } from "@/lib/og-image";

/*
  Page publique « Amazon & Mercado Libre » (13/12/2026) : ce que fait
  l'intégration, demandée par les revues d'application d'Amazon et de
  Mercado Libre. Composant SERVEUR : tout le texte est dans le HTML.
  Faits et sources : lib/marketplaces.ts.
*/

export function generateStaticParams() {
  return LANGUES_OFFRE.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!estLangueOffre(locale)) return {};
  const t = TEXTES_MARKETPLACES[locale];
  return {
    title: { absolute: t.titreMeta },
    description: t.descriptionMeta,
    alternates: {
      canonical: urlMarketplaces(locale),
      languages: {
        ...Object.fromEntries(LANGUES_OFFRE.map((l) => [l, urlMarketplaces(l)])),
        "x-default": urlMarketplaces("fr"),
      },
    },
    openGraph: {
      type: "website",
      title: t.titreMeta,
      description: t.descriptionMeta,
      url: urlMarketplaces(locale),
      siteName: "Aevia",
      locale: ogLocale(locale),
      images: [imageOg(locale)],
    },
    twitter: carteTwitter(t.titreMeta, t.descriptionMeta, imageOg(locale)),
    robots: { index: true, follow: true },
  };
}

function Liste({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((x) => (
        <li key={x} className="flex items-start gap-2.5 text-zinc-300 text-sm leading-relaxed">
          <Check size={15} className="mt-0.5 text-inbox-light shrink-0" />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function PageMarketplaces({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!estLangueOffre(locale)) notFound();
  const t = TEXTES_MARKETPLACES[locale];
  const contact = `/${locale}/contact`;

  return (
    <div className="min-h-screen" data-page={CHEMIN_MARKETPLACES}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serialiserJsonLd(jsonLdMarketplaces(locale)) }}
      />
      <FilAriane locale={locale} etapes={[{ nom: t.titreMeta, chemin: `/${CHEMIN_MARKETPLACES}` }]} />

      <section className="relative pt-32 pb-10 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-inbox/10 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-inbox/10 ring-1 ring-inbox/30 text-inbox-light text-xs font-medium mb-6">
            {t.badge}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-6 text-balance">
            {t.h1}
          </h1>
          <p className="text-zinc-300 text-lg max-w-2xl leading-relaxed">{t.intro}</p>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl rounded-2xl border border-amber-500/20 bg-amber-500/[0.03] p-6">
          <h2 className="text-xl font-bold text-white mb-2">{t.statutTitre}</h2>
          <p className="text-zinc-300 text-sm leading-relaxed max-w-[65ch] mb-4">{t.statutTexte}</p>
          <Link
            href={contact}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-inbox hover:bg-inbox-dark text-white text-sm font-semibold transition-colors"
          >
            {t.boutonContact}
          </Link>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
            <h2 className="text-2xl font-bold text-white mb-2">{t.mlTitre}</h2>
            <p className="text-xs text-zinc-500 mb-5">{t.mlPays}</p>
            <Liste items={t.ml} />
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
            <h2 className="text-2xl font-bold text-white mb-2">{t.amazonTitre}</h2>
            <p className="text-xs text-zinc-500 mb-5">{t.amazonPays}</p>
            <Liste items={t.amazon} />
          </div>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-white mb-6">
            <ShieldCheck size={22} className="text-inbox-light" aria-hidden />
            {t.regleTitre}
          </h2>
          <Liste items={t.regles} />
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white mb-6">{t.donneesTitre}</h2>
          <Liste items={t.donnees} />
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm">
            <a href={urlConfidentialiteMarketplaces(locale)} className="text-inbox-light underline underline-offset-4 hover:text-white">
              {t.lienConfidentialite}
            </a>
            <a href={urlCgvInbox(locale)} className="text-inbox-light underline underline-offset-4 hover:text-white">
              {t.lienConditions}
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white mb-6">{t.commentTitre}</h2>
          <ol className="list-decimal pl-5 space-y-2 text-zinc-300 text-sm leading-relaxed">
            {t.comment.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
