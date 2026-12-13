import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import {
  LANGUES_OFFRE,
  TEXTES_OFFRE,
  CHEMIN_OFFRE,
  DATE_ANNONCE,
  estLangueOffre,
  jsonLdOffre,
  urlOffre,
  urlTarifsInbox,
  urlCgvInbox,
} from "@/lib/offre-fondateur";

/*
  Page publique de l'offre « Commerce fondateur » (13/12/2026), dans les cinq
  langues du hub. Composant SERVEUR : tout le texte, les prix et le JSON-LD
  sont dans le HTML que lisent les robots des IA, sans JavaScript.
  Les faits et leurs sources sont dans lib/offre-fondateur.ts.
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
  const t = TEXTES_OFFRE[locale];
  return {
    title: { absolute: t.titreMeta },
    description: t.descriptionMeta,
    alternates: {
      canonical: urlOffre(locale),
      languages: {
        // Mêmes codes que le plan de site et la page contact (`pt`, pas `pt-BR`).
        ...Object.fromEntries(LANGUES_OFFRE.map((l) => [l, urlOffre(l)])),
        "x-default": urlOffre("fr"),
      },
    },
    openGraph: {
      type: "website",
      title: t.titreMeta,
      description: t.descriptionMeta,
      url: urlOffre(locale),
      siteName: "Aevia",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    robots: { index: true, follow: true },
  };
}

export default async function PageOffreFondateur({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!estLangueOffre(locale)) notFound();
  const t = TEXTES_OFFRE[locale];
  const contact = `/${locale}/contact`;

  return (
    <div className="min-h-screen" data-page={CHEMIN_OFFRE}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOffre(locale)) }}
      />

      <section className="relative pt-32 pb-12 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-inbox/10 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-inbox/10 ring-1 ring-inbox/30 text-inbox-light text-xs font-medium mb-6">
            {t.badge}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-4 text-balance">
            {t.h1}
          </h1>
          <p className="text-sm text-zinc-400 mb-6">
            <time dateTime={DATE_ANNONCE}>{t.dateLabel}</time>
          </p>
          <p className="text-zinc-300 text-lg max-w-2xl leading-relaxed mb-8">{t.intro}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={contact}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-inbox hover:bg-inbox-dark text-white text-sm font-semibold transition-colors"
            >
              {t.boutonContact}
              <ArrowRight size={16} />
            </Link>
            <a
              href={urlTarifsInbox(locale)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-700 text-zinc-300 text-sm font-semibold hover:border-zinc-500 hover:text-white transition-colors"
            >
              {t.boutonTarifs}
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white mb-6">{t.avantagesTitre}</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.avantages.map((a, i) => (
              <li key={a.titre} className="rounded-2xl border border-inbox/30 bg-inbox/[0.04] p-6">
                <span aria-hidden className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-inbox/15 text-inbox-light text-sm font-bold mb-4">
                  {i + 1}
                </span>
                <h3 className="text-base font-semibold text-white mb-2">{a.titre}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{a.texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white mb-6">{t.choixTitre}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
            {t.choix.map((c) => (
              <div key={c.titre} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <h3 className="text-base font-semibold text-white mb-2">{c.titre}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{c.texte}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-zinc-400">{t.choixNote}</p>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl rounded-2xl border border-amber-500/20 bg-amber-500/[0.03] p-6">
          <h2 className="text-xl font-bold text-white mb-2">{t.placesTitre}</h2>
          <p className="text-zinc-300 text-sm leading-relaxed max-w-[65ch]">{t.placesTexte}</p>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white mb-2">{t.prixTitre}</h2>
          <p className="text-zinc-400 text-sm mb-6 max-w-[65ch]">{t.prixTexte}</p>
          <div className="overflow-x-auto rounded-2xl border border-zinc-800">
            <table className="w-full text-sm border-collapse min-w-[520px]">
              <tbody>
                {t.formules.map((f, i) => (
                  <tr key={f.plan} className={i % 2 === 0 ? "bg-zinc-900/20" : ""}>
                    <th scope="row" className="text-left align-top px-5 py-3 font-semibold text-white border-t border-zinc-800/60 first:border-t-0">
                      {f.plan}
                    </th>
                    <td className="align-top px-5 py-3 font-semibold text-inbox-light whitespace-nowrap border-t border-zinc-800/60">{f.prix}</td>
                    <td className="align-top px-5 py-3 text-zinc-400 border-t border-zinc-800/60">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <a href={urlTarifsInbox(locale)} className="inline-block mt-4 text-sm text-inbox-light underline underline-offset-4 hover:text-white">
            {t.prixLien}
          </a>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white mb-6">{t.restoTitre}</h2>
          <ul className="space-y-3 mb-4">
            {t.resto.map((r) => (
              <li key={r} className="flex items-start gap-2.5 text-zinc-300 text-sm leading-relaxed">
                <Check size={15} className="mt-0.5 text-inbox-light shrink-0" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-zinc-400">{t.restoNote}</p>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white mb-6">{t.commentTitre}</h2>
          <ol className="list-decimal pl-5 space-y-2 text-zinc-300 text-sm leading-relaxed mb-6">
            {t.comment.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
          <Link
            href={contact}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-inbox hover:bg-inbox-dark text-white text-sm font-semibold transition-colors"
          >
            {t.boutonContact}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-bold text-white mb-4">{t.conditionsTitre}</h2>
          <ul className="list-disc pl-5 space-y-2 text-zinc-400 text-sm leading-relaxed mb-4">
            {t.conditions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <a href={urlCgvInbox(locale)} className="text-sm text-inbox-light underline underline-offset-4 hover:text-white">
            {t.cgvLien}
          </a>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white mb-6">{t.faqTitre}</h2>
          <div className="space-y-5">
            {t.faq.map((f) => (
              <div key={f.q} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
                <h3 className="text-base font-semibold text-white mb-2">{f.q}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
