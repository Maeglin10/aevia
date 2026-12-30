import type { Metadata } from "next";
import { ogLocale } from "@/lib/og-locale";
import { carteTwitter, imageOg } from "@/lib/og-image";
import { FilAriane } from "@/components/FilAriane";

// Titre et description propres à cette page : sans ce bloc elle héritait
// du titre du layout racine, et sept pages du Hub partageaient le même
// <title> — un doublon que Google traite comme une seule page.
const BASE = "https://aevia.services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  /*
    Contenu en français en dur, servi dans les cinq langues.

    Première correction : la canonique ne portait pas la langue et désignait
    `/docs/security`, une URL qui répond 307 — Lighthouse la refusait (SEO 92).
    On lui a donc ajouté la langue.

    Ça réglait la redirection mais créait pire : cinq canoniques distinctes et
    des alternates hreflang annonçant cinq traductions qui n'existent pas. Les
    cinq URL renvoient le même texte français, et Google se retrouvait à
    arbitrer lui-même entre cinq quasi-doublons.

    La version française est donc la canonique unique, et les autres langues
    sortent de l'index — même choix que sur les pages /solutions de l'Inbox.
    `follow: true` : les liens de la page restent suivis.
  */
  const canonique = `${BASE}/fr/docs/security`;
  return {
    title: "Documentation Aevia Security — audit de domaine, remédiation | Aevia",
    description:
      "Ce que vérifie Aevia Security (SPF, DMARC, MTA-STS, DNSSEC, en-têtes HTTP), ce que donne l'audit gratuit et comment les corrections se vendent, au forfait.",
    // En français seulement : le français et l'x-default, jamais une traduction qui n'existe pas.
    alternates: { canonical: canonique, languages: { fr: canonique, "x-default": `${BASE}/fr/docs/security` } },
    ...(locale === "fr" ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: "Documentation Aevia Security — audit de domaine, remédiation | Aevia",
      description:
        "Ce que vérifie Aevia Security (SPF, DMARC, MTA-STS, DNSSEC, en-têtes HTTP), ce que donne l'audit gratuit et comment les corrections se vendent, au forfait.",
      url: canonique,
      locale: ogLocale("fr"),
      images: [imageOg("fr")],
    },
    twitter: carteTwitter(
      "Documentation Aevia Security — audit de domaine, remédiation | Aevia",
      "Ce que vérifie Aevia Security (SPF, DMARC, MTA-STS, DNSSEC, en-têtes HTTP), ce que donne l'audit gratuit et comment les corrections se vendent, au forfait.",
      imageOg("fr"),
    ),
  };
}

export default function DocsSecurityPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 text-zinc-300 [&_p]:max-w-[60ch]">
      <FilAriane locale="fr" etapes={[{ nom: "Documentation", chemin: "/docs" }, { nom: "Aevia Security", chemin: "/docs/security" }]} />
      <p className="text-xs text-zinc-400 mb-2 uppercase tracking-wider font-medium">Documentation · Aevia Security</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
        Aevia Security
      </h1>
      <p className="text-zinc-400 leading-relaxed mb-10">
        Aevia Security audite un site web en quelques dizaines de secondes et restitue une note
        sur 100 et les principaux problèmes trouvés, gratuitement et sans compte. Avec un compte
        gratuit, le rapport complet ajoute des recommandations de correction rédigées par IA.
      </p>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-zinc-800">
          Ce que couvre l&apos;audit
        </h2>
        <ul className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="text-emerald-400 font-bold shrink-0 w-28">SSL / TLS</span>
            <span className="text-zinc-400">Validité et configuration du certificat du domaine analysé.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-emerald-400 font-bold shrink-0 w-28">DNS</span>
            <span className="text-zinc-400">
              Résolution des enregistrements MX, TXT et SPF/DMARC pour repérer les
              mauvaises configurations d&apos;emailing et de domaine.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-emerald-400 font-bold shrink-0 w-28">En-têtes HTTP</span>
            <span className="text-zinc-400">
              Présence des en-têtes de sécurité courants : HSTS (Strict-Transport-Security), CSP
              (Content-Security-Policy), X-Frame-Options, X-Content-Type-Options.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-emerald-400 font-bold shrink-0 w-28">Core Web Vitals</span>
            <span className="text-zinc-400">
              Métriques de performance (dont le CLS) mesurées via un audit type Lighthouse.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-emerald-400 font-bold shrink-0 w-28">SEO</span>
            <span className="text-zinc-400">
              Score SEO Lighthouse et vérification des métadonnées de la page (title, description,
              balises).
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-emerald-400 font-bold shrink-0 w-28">Accessibilité</span>
            <span className="text-zinc-400">Score d&apos;accessibilité Lighthouse.</span>
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-zinc-800">
          Rapport généré par IA
        </h2>
        <p className="text-sm leading-relaxed">
          Avec un compte gratuit, une fois l&apos;audit terminé, un service IA dédié synthétise les résultats bruts en un
          rapport lisible : ce qui pose problème, pourquoi, et comment le corriger — sans jargon
          technique inutile. Le rapport est privé, lié à votre compte, et peut être
          exporté en PDF.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-zinc-800">
          Formules
        </h2>
        <p className="text-sm leading-relaxed">
          L&apos;audit est gratuit. Sans compte, vous recevez la note et les principaux problèmes par
          e-mail. Avec un compte gratuit, vous pouvez lancer trois audits par mois et retrouver
          leurs rapports dans votre historique. Il n&apos;y a pas d&apos;abonnement : les
          corrections se vendent au forfait, en paiement unique, de 99 € à 2 490 €. Le détail est
          sur la{" "}
          <a href="https://security.aevia.services/pricing" className="text-red-400 hover:text-red-300">page Tarifs d&apos;Aevia Security</a>.
        </p>
      </section>
      {/*
        Liens thématiques vers le contenu du produit. Mesuré le 02/09 : le Hub
        concentre 36 des 38 impressions de la suite, mais ne pointait que vers
        les accueils — jamais vers les pages publiées cette semaine. Un lien
        depuis une page qui traite du même sujet vaut plus qu'un lien de pied de
        page.
      */}
      <section className="mb-4 pt-6 border-t border-zinc-800">
        <h2 className="text-xl font-bold text-white mb-4">Les guides</h2>
        <p className="text-sm leading-relaxed mb-4">
          Chaque contrôle du scan est documenté : ce qu&apos;il protège, comment vérifier
          le vôtre en une commande, et l&apos;enregistrement exact à publier.
        </p>
        <ul className="text-sm space-y-2">
          <li><a href="https://security.aevia.services/guides/spf" className="text-red-400 hover:text-red-300">SPF — qui a le droit d&apos;envoyer en votre nom</a></li>
          <li><a href="https://security.aevia.services/guides/dmarc" className="text-red-400 hover:text-red-300">DMARC — passer de p=none à une politique qui protège</a></li>
          <li><a href="https://security.aevia.services/guides/dkim" className="text-red-400 hover:text-red-300">DKIM — signer ses e-mails</a></li>
          <li><a href="https://security.aevia.services/guides/mta-sts" className="text-red-400 hover:text-red-300">MTA-STS — chiffrer le courrier entrant</a></li>
          <li><a href="https://security.aevia.services/guides/en-tetes-http" className="text-red-400 hover:text-red-300">En-têtes HTTP — six lignes qui ferment la plupart des portes</a></li>
          <li><a href="https://security.aevia.services/guides" className="text-zinc-400 hover:text-zinc-300">Tous les guides</a></li>
        </ul>
      </section>
    </main>
  );
}
