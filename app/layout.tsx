import { serialiserJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { imageOg } from "@/lib/og-image";
import { TRUSTPILOT } from "@/lib/avis-trustpilot";
import { URLS_FICHES } from "@/lib/fiches-annuaires";
import { personneFondateur } from "@/lib/fondateur";
import { textesOrganisation } from "@/lib/organisation-textes";
import { Geist_Mono, Hanken_Grotesk, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";

// Texte : Hanken Grotesk, au plus près d'Helvetica Now Display (manuel de
// marque). Titres : Space Grotesk, comme Aevia Security. Voir globals.css.
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aevia.services"),
  /*
    Validation Bing Webmaster Tools.

    Bing traite chaque sous-domaine comme un site distinct — contrairement à la
    propriété de domaine de Google, qui couvre les quatre d'un coup. La balise
    doit donc être servie par chacun d'eux.

    À NE PAS RETIRER après validation : Bing la revérifie périodiquement et
    dévalide le site si elle disparaît.

    Pourquoi Bing compte ici : son index alimente DuckDuckGo, Ecosia, Copilot et
    la recherche de ChatGPT. C'est le chemin le plus court pour qu'un modèle de
    langue puisse lire et citer le site.
  */
  verification: { other: { "msvalidate.01": "681E06988B2667E24A211FA04F62AE24" } },
  title: {
    default: "Aevia — Suite digitale pour entreprises ambitieuses",
    template: "%s | Aevia",
  },
  description:
    "Aevia propose une suite d'outils digitaux pour PME et indépendants : création de landing pages, sécurité web, et messagerie omnicanale. Made in France.",
  keywords: [
    "Aevia",
    "landing page",
    "sécurité web",
    "messagerie omnicanale",
    "WhatsApp Business",
    "SaaS France",
    "création site web",
    "PME digitale",
  ],
  authors: [{ name: "Aevia", url: "https://aevia.services" }],
  creator: "Aevia",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://aevia.services",
    siteName: "Aevia",
    title: "Aevia — Suite digitale pour entreprises ambitieuses",
    description:
      "Landing pages premium, sécurité web automatisée, et messagerie omnicanale. La suite complète pour développer votre business en ligne.",
    images: [imageOg("fr")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aevia — Suite digitale pour entreprises ambitieuses",
    description:
      "Landing pages premium, sécurité web automatisée, et messagerie omnicanale. La suite complète pour développer votre business en ligne.",
    images: [imageOg("fr").url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://aevia.services",
  },
};

// Textes dans la langue de la page : lib/organisation-textes.ts (23/12).
const organizationSchema = (langue: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://aevia.services/#organization',
  name: 'Aevia',
  // "Aevia" is also the name of a large Eiffage subsidiary, so a search for the
  // bare word resolves to them. Entity disambiguation is what separates us:
  // the legal name, the SIREN, and — above all — sameAs links to third-party
  // registries that independently confirm this identity. Self-owned subdomains
  // prove nothing to a search engine; the government registries do.
  legalName: 'VALENTIN MILLIAND (AEVIA WS)',
  alternateName: ['Aevia WS', 'Aevia Services'],
  disambiguatingDescription: textesOrganisation(langue).disambiguatingDescription,
  url: 'https://aevia.services',
  logo: 'https://aevia.services/brand/aevia-logo.png',
  description: textesOrganisation(langue).description,
  email: 'valentinmilliand@aevia.services',
  telephone: '+33743751980',
  foundingDate: '2019-07-01',
  // La personne complète sur chaque page : Launch et Security désignent ce
  // même `@id` comme auteur (lib/fondateur.ts).
  founder: personneFondateur(langue),
  address: {
    // The official registry (SIREN 852546225) records the seat in
    // Bourg-en-Bresse, 01000. Claiming Lyon here contradicted the public record
    // Google cross-checks, which weakens the local signal instead of widening
    // it. The service area below is what expresses the wider reach.
    '@type': 'PostalAddress',
    addressLocality: 'Bourg-en-Bresse',
    postalCode: '01000',
    addressRegion: 'Auvergne-Rhône-Alpes',
    addressCountry: 'FR',
  },
  // Zone desservie = ce que le site affirme, et rien de plus : « Siège à
  // Bourg-en-Bresse, service à distance dans le monde entier » (llms.txt,
  // offre fondateur). L'ancienne liste ajoutait onze pays et quatre villes
  // (Lyon, Marseille, Genève…) qu'aucune page ne cite et où Aevia n'a aucune
  // présence : une IA qui lit ce bloc en déduisait des implantations qui
  // n'existent pas. La ville du siège reste déclarée dans `address`.
  areaServed: [{ '@type': 'Place', name: 'Worldwide' }],
  availableLanguage: ['fr', 'en', 'es', 'de', 'pt'],
  naics: '541511',
  isicV4: '6201',
  knowsLanguage: ['fr', 'en', 'es', 'de', 'pt'],
  identifier: { '@type': 'PropertyValue', propertyID: 'SIREN', value: '852546225' },
  slogan: textesOrganisation(langue).slogan,
  knowsAbout: textesOrganisation(langue).knowsAbout,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+33743751980',
    email: 'valentinmilliand@aevia.services',
    contactType: 'customer support',
    availableLanguage: ['fr', 'en', 'es', 'de', 'pt'],
  },
  // Third-party corroboration first — these are what let a search engine bind
  // "Aevia" to SIREN 852546225 rather than to the Eiffage subsidiary. All four
  // were checked live and resolve to this company. The own subdomains stay,
  // but they are supporting evidence, not proof of identity.
  sameAs: [
    // La fiche d'établissement Google, validée. C'est la corroboration la plus
    // forte de la liste : Google y a attaché l'identifiant d'entité
    // /g/11zfhkfyr8, distinct de celui de la filiale d'Eiffage. Le site désigne
    // la fiche, la fiche désigne le site — la boucle est ce qui fait tenir
    // l'identité.
    'https://share.google/olhxyISOJZjAame0Q',
    'https://annuaire-entreprises.data.gouv.fr/entreprise/852546225',
    'https://www.pappers.fr/entreprise/852546225',
    'https://www.societe.com/societe/-852546225.html',
    TRUSTPILOT,
    // Annuaires tiers, chacun lu avant d'entrer ici (lib/fiches-annuaires.ts).
    ...URLS_FICHES,
    // Chaîne YouTube d'Aevia, lue le 01/01/2027 : elle porte la visite guidée d'Aevia Inbox.
    'https://www.youtube.com/@aeviaservices',
    'https://github.com/Maeglin10',
    'https://launch.aevia.services',
    'https://inbox.aevia.services',
    'https://security.aevia.services',
  ],
  makesOffer: [
    { '@type': 'Offer', name: 'Aevia Launch', url: 'https://launch.aevia.services' },
    { '@type': 'Offer', name: 'Aevia Security', url: 'https://security.aevia.services' },
    { '@type': 'Offer', name: 'Aevia Inbox', url: 'https://inbox.aevia.services/fr' },
  ],
})

/*
  L'activité de zone desservie, distincte de l'organisation.

  `Organization` dit qui est l'entreprise ; il ne dit pas qu'elle intervient
  quelque part, à quel numéro on la joint, ni dans quelles langues. C'est
  pourtant ce que Google rapproche quand il décide si une fiche d'établissement
  et un site parlent de la même chose.

  Aucune `address` ici, volontairement : il n'y a pas de local que le public
  visite. Ce nœud ne revendique pas une adresse, il revendique une zone
  d'intervention — c'est la forme que schema.org et Google prévoient pour une
  activité qui se déplace ou travaille à distance. La ville du registre reste
  déclarée dans `Organization`, où elle décrit le siège social et non un magasin.

  Le numéro et le nom doivent rester identiques à ceux de la fiche Google : un
  numéro qui diffère et le rapprochement ne se fait pas.
*/
const zoneDesservieSchema = (langue: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://aevia.services/#activite',
  name: 'Aevia',
  parentOrganization: { '@id': 'https://aevia.services/#organization' },
  url: 'https://aevia.services',
  image: 'https://aevia.services/brand/aevia-logo.png',
  telephone: '+33743751980',
  email: 'valentinmilliand@aevia.services',
  priceRange: '€€',
  // Même zone que l'Organization et que le texte du site. Lyon,
  // Villefranche-sur-Saône, Mâcon, l'Ain et le Rhône y figuraient comme une
  // présence locale qui n'existe pas (retirée de llms.txt le 14/12). Si la
  // fiche Google déclare encore ces zones, c'est elle qu'il faut aligner.
  areaServed: [{ '@type': 'Place', name: 'Worldwide' }],
  availableLanguage: ['fr', 'en', 'es', 'de', 'pt'],
  knowsAbout: textesOrganisation(langue).activite,
});

/*
  Les nœuds Service / SoftwareApplication des trois produits vivaient ici, donc
  sur les 103 URL du Hub, avec seize prix qu'aucune de ces pages n'affichait.
  Ils sont désormais rendus par l'accueil seul, à partir du texte qu'il
  affiche : voir components/HomeProductsSchema.tsx.
*/

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // This was hardcoded to "fr", so every localized page told search engines and
  // screen readers it was French — including /en, which serves English. A wrong
  // lang attribute is one of the few international-SEO mistakes that can get a
  // whole locale ignored, and it applied to all five.
  //
  // The root layout sits above [locale] so it cannot read the route param, but
  // next-intl's middleware resolves the locale into the request, and getLocale()
  // reads it back. Routes outside [locale] (/contact, /sitemap.xml) have no
  // locale resolved, hence the fallback.
  let lang: string = routing.defaultLocale;
  try {
    lang = await getLocale();
  } catch {
    // Not a localized route — keep the default.
  }

  return (
    <html
      // Le portugais du site est celui du Brésil : « pt-BR » pour les lecteurs
      // d'écran et la traduction automatique ; l'URL reste /pt.
      lang={lang === "pt" ? "pt-BR" : lang}
      className={`${hanken.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* 22/12 : le flux RSS du blog dans la langue de la page (app/[locale]/rss.xml). */}
        <link rel="alternate" type="application/rss+xml" title="Blog Aevia" href={`https://aevia.services/${lang}/rss.xml`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serialiserJsonLd(organizationSchema(lang)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serialiserJsonLd(zoneDesservieSchema(lang)) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#09090b] text-white">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-red-600 focus:text-white focus:rounded-lg focus:font-semibold">Skip to main content</a>
        <Nav />
        {/*
          La cible du lien d'évitement.

          Le lien ci-dessus pointe vers #main-content depuis toujours, mais cet
          identifiant n'existait que sur l'accueil et la page contact : sur les
          docs, les pages légales, le blog et les comparatifs, le premier arrêt
          d'un utilisateur au clavier ne menait nulle part. Lighthouse le dit
          sans détour — « No skip link target ». Posé ici, il vaut pour toutes
          les pages, et les deux déclarations locales ont été retirées pour ne
          pas dupliquer l'identifiant.
        */}
        <div id="main-content">{children}</div>
        {/* webchat widget moved to [locale]/layout.tsx for i18n locale injection */}
      </body>
    </html>
  );
}
