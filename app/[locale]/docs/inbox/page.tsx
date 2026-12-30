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
    `/docs/inbox`, une URL qui répond 307 — Lighthouse la refusait (SEO 92).
    On lui a donc ajouté la langue.

    Ça réglait la redirection mais créait pire : cinq canoniques distinctes et
    des alternates hreflang annonçant cinq traductions qui n'existent pas. Les
    cinq URL renvoient le même texte français, et Google se retrouvait à
    arbitrer lui-même entre cinq quasi-doublons.

    La version française est donc la canonique unique, et les autres langues
    sortent de l'index — même choix que sur les pages /solutions de l'Inbox.
    `follow: true` : les liens de la page restent suivis.
  */
  const canonique = `${BASE}/fr/docs/inbox`;
  return {
    title: "Documentation Aevia Inbox — agents IA, canaux, voix | Aevia",
    description:
      "Comment Aevia Inbox centralise WhatsApp, Instagram, email et appels dans une seule boîte, et y répond avec des agents IA spécialisés. Architecture, canaux, limites.",
    // En français seulement : le français et l'x-default, jamais une traduction qui n'existe pas.
    alternates: { canonical: canonique, languages: { fr: canonique, "x-default": `${BASE}/fr/docs/inbox` } },
    ...(locale === "fr" ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: "Documentation Aevia Inbox — agents IA, canaux, voix | Aevia",
      description:
        "Comment Aevia Inbox centralise WhatsApp, Instagram, email et appels dans une seule boîte, et y répond avec des agents IA spécialisés. Architecture, canaux, limites.",
      url: canonique,
      locale: ogLocale("fr"),
      images: [imageOg("fr")],
    },
    twitter: carteTwitter(
      "Documentation Aevia Inbox — agents IA, canaux, voix | Aevia",
      "Comment Aevia Inbox centralise WhatsApp, Instagram, email et appels dans une seule boîte, et y répond avec des agents IA spécialisés. Architecture, canaux, limites.",
      imageOg("fr"),
    ),
  };
}

export default function DocsInboxPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 text-zinc-300 [&_p]:max-w-[60ch]">
      <FilAriane locale="fr" etapes={[{ nom: "Documentation", chemin: "/docs" }, { nom: "Aevia Inbox", chemin: "/docs/inbox" }]} />
      <p className="text-xs text-zinc-400 mb-2 uppercase tracking-wider font-medium">Documentation · Aevia Inbox</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
        Aevia Inbox
      </h1>
      <p className="text-zinc-400 leading-relaxed mb-10">
        Aevia Inbox centralise les communications entrantes d&apos;une entreprise — messages et appels
        — et y répond avec des agents IA spécialisés plutôt qu&apos;avec un seul prompt générique.
        L&apos;objectif : qu&apos;aucune demande client ne reste sans réponse, même en dehors des
        horaires d&apos;ouverture.
      </p>

      {/* ── Boîte de réception unifiée ──────────────────────────────────── */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-zinc-800">
          Boîte de réception unifiée
        </h2>
        <p className="text-sm leading-relaxed mb-3">
          Tous les canaux de messagerie d&apos;une entreprise arrivent dans une seule interface,
          avec l&apos;historique de conversation conservé par contact :
        </p>
        <ul className="list-disc list-inside text-sm text-zinc-400 space-y-1 ml-2">
          <li>WhatsApp Business</li>
          <li>Instagram et Facebook Messenger (Meta)</li>
          <li>Email entrant</li>
          <li>Webchat (widget à intégrer sur le site du client)</li>
          <li>Telegram</li>
        </ul>
        <p className="text-sm leading-relaxed text-zinc-400 mt-3">
          Chaque conversation est routée automatiquement vers l&apos;agent IA adapté, avec une
          identité de contact unifiée : un même client qui écrit d&apos;abord sur Instagram puis par
          email est reconnu comme un seul et même contact.
        </p>
      </section>

      {/* ── Agent vocal ──────────────────────────────────────────────────── */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-zinc-800">
          Agent vocal IA (téléphone)
        </h2>
        <p className="text-sm leading-relaxed mb-3">
          Aevia Inbox répond aussi aux appels téléphoniques avec un agent vocal temps réel — le
          service tourne sur Twilio pour la téléphonie et sur un pipeline vocal Pipecat + Gemini
          Live pour la conversation, avec un fallback multi-fournisseur pour la synthèse vocale
          (Gemini, ElevenLabs, OpenAI).
        </p>
        <p className="text-sm leading-relaxed text-zinc-400">
          L&apos;agent vocal ne se contente pas de discuter : il vérifie les disponibilités, propose
          des créneaux alternatifs si le créneau demandé est complet, et va jusqu&apos;à la prise de
          rendez-vous ou de commande. Pour la restauration, il peut pousser une commande vocale
          directement vers le système de caisse (POS) du restaurant via l&apos;intégration HubRise (connecteur en cours de validation par HubRise) ;
          si le POS n&apos;est pas joignable, la commande est enregistrée localement pour ne rien
          perdre.
        </p>
      </section>

      {/* ── Agents spécialisés ──────────────────────────────────────────── */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-zinc-800">
          Des agents spécialisés, pas un prompt unique
        </h2>
        <p className="text-sm leading-relaxed mb-4">
          Plutôt qu&apos;un seul agent IA généraliste, Aevia Inbox route chaque conversation vers un
          agent dédié à une étape précise du parcours client :
        </p>
        <ul className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="text-inbox-light font-bold shrink-0 w-20">Setter</span>
            <span className="text-zinc-400">
              Qualifie un nouveau contact — besoin, budget, échéance — et attribue un score de lead.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-inbox-light font-bold shrink-0 w-20">Closer</span>
            <span className="text-zinc-400">
              Reprend un lead qualifié pour le faire avancer vers la conversion, avec le contexte du
              profil déjà récolté par le setter.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-inbox-light font-bold shrink-0 w-20">Info</span>
            <span className="text-zinc-400">
              Répond aux questions courantes (horaires, tarifs, catalogue) et sait passer la main à
              un humain quand la demande sort de son périmètre.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-inbox-light font-bold shrink-0 w-20">Booking</span>
            <span className="text-zinc-400">
              Gère la prise de rendez-vous de bout en bout : vérifie l&apos;agenda et crée
              l&apos;événement.
            </span>
          </li>
        </ul>
      </section>

      {/* ── Intégrations ──────────────────────────────────────────────────── */}
      <section className="mb-4">
        <h2 className="text-xl font-bold text-white mb-4 pb-2 border-b border-zinc-800">
          Intégrations clés
        </h2>
        <ul className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="text-white font-semibold shrink-0">Google Calendar</span>
            <span className="text-zinc-400">
              Synchronisation bidirectionnelle : les créneaux réservés via l&apos;agent (vocal ou
              messagerie) apparaissent dans l&apos;agenda Google du client, et les événements créés
              côté agenda sont pris en compte pour le calcul des disponibilités.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-white font-semibold shrink-0">Google Business Profile</span>
            <span className="text-zinc-400">
              Connexion à la fiche établissement Google du client.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-white font-semibold shrink-0">Stripe</span>
            <span className="text-zinc-400">
              Facturation de l&apos;abonnement Aevia Inbox (checkout, portail client, gestion des
              renouvellements).
            </span>
          </li>
        </ul>
        <p className="text-xs text-zinc-400 mt-6">
          Cette page décrit les fonctionnalités déployées à date. Certains canaux et intégrations
          peuvent être en cours de déploiement progressif selon les comptes.
        </p>
      </section>
      {/* Voir la note du même bloc dans docs/security. */}
      <section className="mb-4 pt-6 border-t border-zinc-800">
        <h2 className="text-xl font-bold text-white mb-4">Les cas d&apos;usage</h2>
        <p className="text-sm leading-relaxed mb-4">
          Ce que fait l&apos;Inbox, canal par canal et métier par métier.
        </p>
        <ul className="text-sm space-y-2">
          <li><a href="https://inbox.aevia.services/fr/solutions/standard-telephonique-ia" className="text-red-400 hover:text-red-300">Standard téléphonique IA — répondre à chaque appel</a></li>
          <li><a href="https://inbox.aevia.services/fr/solutions/whatsapp-business" className="text-red-400 hover:text-red-300">WhatsApp Business — répondre sans y passer la journée</a></li>
          <li><a href="https://inbox.aevia.services/fr/solutions/reservation-restaurant" className="text-red-400 hover:text-red-300">Réservations de restaurant, sans standardiste</a></li>
          <li><a href="https://inbox.aevia.services/fr/solutions/boite-mail-partagee" className="text-red-400 hover:text-red-300">Boîte mail partagée, sans doublon</a></li>
          <li><a href="https://inbox.aevia.services/fr/solutions" className="text-zinc-400 hover:text-zinc-300">Tous les cas d&apos;usage</a></li>
        </ul>
      </section>
    </main>
  );
}
