import { serialiserJsonLd } from "@/lib/json-ld";
import { FilAriane } from "@/components/FilAriane";
import type { Metadata } from "next";
import { canoniqueVs, getVsEntry, languesIndexablesVs, VS_LIBELLES, type Locale } from "@/lib/vs-content";
import { ogLocale } from "@/lib/og-locale";
import { carteTwitter, imageOg } from "@/lib/og-image";

const BASE = "https://aevia.services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ competitor: string; locale: string }>;
}): Promise<Metadata> {
  const { competitor, locale } = await params;
  const entry = getVsEntry(competitor);
  const lang: Locale = locale === "en" ? "en" : "fr";
  const copy = entry?.copy[lang] ?? entry?.copy.fr;
  if (!entry || !copy) return { title: VS_LIBELLES[lang].introuvable };

  /*
    Une langue sans texte propre sert le texte FRANÇAIS (repli de la page).
    Mesuré le 2026-12-13 : /en, /es, /de et /pt/vs/<concurrent> rendaient la
    page française, chacune avec SA canonique et `index, follow` — quatre
    duplicata par comparatif, déclarés en anglais, espagnol… Ils désignent
    désormais la version qui existe vraiment. Test : tests/vs-canonique.test.mjs.
  */
  const url = canoniqueVs(competitor, locale, Object.keys(entry.copy));
  const indexables = languesIndexablesVs(entry);
  const image = imageOg(entry.copy[lang] ? lang : "fr");
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        [
          ...indexables.map((l) => [l, `${BASE}/${l}/vs/${competitor}`]),
          ["x-default", `${BASE}/fr/vs/${competitor}`],
        ]
      ),
    },
    // Repli français (es, de, pt) ou prix non relevés à nouveau (en) : lisible,
    // jamais indexé. Voir languesIndexablesVs.
    robots: indexables.includes(locale as Locale) ? undefined : { index: false, follow: true },
    openGraph: {
      type: "article",
      title: copy.metaTitle,
      description: copy.metaDescription,
      url,
      siteName: "Aevia",
      locale: ogLocale(entry?.copy[lang] ? lang : "fr"),
      images: [image],
    },
    twitter: carteTwitter(copy.metaTitle, copy.metaDescription, image),
  };
}

export default async function VsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ competitor: string; locale: string }>;
}) {
  const { competitor, locale } = await params;
  const entry = getVsEntry(competitor);
  const lang: Locale = locale === "en" ? "en" : "fr";
  const copy = entry?.copy[lang] ?? entry?.copy.fr;

  const jsonLd = entry && copy
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `${copy.chooseAeviaTitle}`,
            acceptedAnswer: { "@type": "Answer", text: copy.chooseAeviaPoints.join(" ") },
          },
          {
            "@type": "Question",
            name: `${copy.chooseCompetitorTitle}`,
            acceptedAnswer: { "@type": "Answer", text: copy.chooseCompetitorPoints.join(" ") },
          },
        ],
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serialiserJsonLd(jsonLd) }}
        />
      )}
      {entry && (
        <FilAriane
          locale={copy === entry.copy[locale as Locale] ? locale : "fr"}
          etapes={[{ nom: `Aevia vs ${entry.competitorName}`, chemin: `/vs/${entry.slug}` }]}
        />
      )}
      {children}
    </>
  );
}
