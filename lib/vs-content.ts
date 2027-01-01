/**
 * Content for the "Aevia vs [competitor]" comparison pages (/[locale]/vs/<slug>).
 *
 * SOURCES & ACCURACY
 * -------------------
 * Aevia facts are grounded in the actual skybot-inbox codebase:
 * - Pricing — CORRIGÉ le 13/11/2026. Les cinq pages recopiaient l'ancienne
 *   grille `TIER_PLANS` (Growth 99 $ / Studio / Business / Enterprise, « 3
 *   canaux », « 1 000 exécutions IA »), conservée pour d'anciens abonnés mais
 *   plus vendue depuis le 16/07. La grille vendue est la grille interactive :
 *   `INTERACTIVE_PRICE_CENTS`, `INTERACTIVE_QUOTAS` et `INTERACTIVE_USERS` du
 *   même fichier, identique à inbox.aevia.services/fr/pricing. Elle vit
 *   désormais UNE fois, dans `INBOX_TARIFS` ci-dessous.
 * - Channels — CORRIGÉ le 13/11/2026. Ce fichier annonçait WhatsApp et
 *   Instagram « en cours de déploiement » sur les cinq pages. Faux depuis des
 *   mois : les permissions Meta `whatsapp_business_messaging` et
 *   `instagram_business_manage_messages` sont en accès avancé, et la page
 *   d'accueil d'Inbox liste téléphone, WhatsApp, Instagram, email et chat comme
 *   « reçoit et répond ». Un comparatif qui sous-vend le produit est aussi faux
 *   qu'un comparatif qui le survend.
 * - Voice: src/voice/voice-agent-api.service.ts — real-time availability check
 *   against the tenant's calendar, alternative-slot suggestion, order creation
 *   pushed to a POS (HubRise), call health/latency monitoring. This is a live,
 *   production capability (see the restaurant "solutions" pages), not a beta or
 *   sales-gated pilot.
 * - AI agent behavior: src/workflow-engine (Groq-based setter/closer/info agents),
 *   src/channels/firewall service (scope filtering) — autonomous, role-based
 *   reply generation across channels, not a single canned chatbot flow.
 *
 * Competitor facts were re-verified on 2026-12-15 (Trengo voice product page: 2026-12-13) against
 * each vendor's own pricing/help pages (intercom.com/pricing, zendesk.fr/pricing,
 * hubspot.com/pricing/service, manychat.com/pricing, respond.io/pricing) plus
 * vendor help-center/changelog pages for voice-AI maturity claims. Sources are
 * listed in `sourcesNote` per page. Prices are as published at verification time
 * and are subject to change by the vendor — always confirm on their site before
 * quoting to a prospect.
 *
 * No fabricated statistics, client names, or case studies. Where Aevia genuinely
 * lacks something a competitor has, it is disclosed in `gapBody`.
 */

export type Locale = "fr" | "en";

export interface VsRow {
  label: string;
  aevia: string;
  competitor: string;
}

export interface PricingLine {
  plan: string;
  price: string;
  note?: string;
}

export interface VsCopy {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  h1A: string;
  h1Highlight: string;
  h1B: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;

  positioningTitle: string;
  positioningAeviaLabel: string;
  positioningAevia: string;
  positioningCompetitorLabel: string;
  positioningCompetitor: string;

  tableTitle: string;
  tableSubtitle: string;
  tableRows: VsRow[];

  chooseTitle: string;
  chooseAeviaTitle: string;
  chooseAeviaPoints: string[];
  chooseCompetitorTitle: string;
  chooseCompetitorPoints: string[];

  pricingTitle: string;
  pricingSubtitle: string;
  pricingAeviaLabel: string;
  pricingAevia: PricingLine[];
  pricingCompetitorLabel: string;
  pricingCompetitor: PricingLine[];
  pricingNote: string;

  gapTitle: string;
  gapBody: string;

  sourcesNote: string;
  lastVerified: string;
  /**
   * Date ISO à laquelle les prix et faits du concurrent ont été relevés sur
   * ses propres pages, sources citées dans `sourcesNote`. Hors français, une
   * version n'est indexable QUE si ce champ existe (voir `languesIndexablesVs`).
   */
  prixVerifiesLe?: string;

  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
}

/*
  La grille d'Aevia Inbox, une seule fois pour les cinq comparatifs.

  Relevée le 13/11/2026 dans skybot-inbox `src/billing/config/
  pricing-plans.config.ts` et sur inbox.aevia.services/fr/pricing. Même prix
  pour les trois modes (messages seuls, voix seule, les deux) : seul le quota
  inclus change. Un prix qui change là-bas change ici, et dans `messages/*.json`
  (FAQ de l'accueil) et `lib/blog-posts.ts` (article « combien coûte »).
*/
const INBOX_TARIFS_LIBELLE = "Aevia Inbox — même montant en dollars hors zone euro";

const INBOX_TARIFS: PricingLine[] = [
  { plan: "Starter", price: "79 €/mois", note: "1 utilisateur · 2 000 messages, ou 200 min de voix, ou 1 000 messages + 100 min" },
  { plan: "Growth", price: "99 €/mois", note: "3 utilisateurs · 4 000 messages, ou 400 min, ou 2 000 messages + 200 min" },
  { plan: "Pro", price: "199 €/mois", note: "5 utilisateurs · 8 000 messages, ou 800 min, ou 4 000 messages + 400 min" },
  { plan: "Business", price: "399 €/mois", note: "15 utilisateurs · 16 000 messages, ou 1 600 min, ou 8 000 messages + 800 min" },
  { plan: "Scale", price: "999 €/mois", note: "Utilisateurs illimités · 40 000 messages, ou 4 000 min, ou 20 000 messages + 2 000 min" },
];

const INBOX_CANAUX =
  "Téléphone (ligne IA dédiée), WhatsApp, Instagram, Messenger, email et chat de votre site — tous ouverts aujourd'hui, dans une seule boîte";

const INBOX_TARIF_ENTREE =
  "À partir de 79 €/mois (Starter), IA et voix incluses, + 100 € de mise en service unique";

/*
  La même grille, en anglais : mêmes formules, mêmes montants, même devise
  (euro ; dollars hors zone euro, comme l'annonce messages/en.json). Aucun
  chiffre n'est propre à cette version — tests/vs-anglais.test.mjs vérifie,
  champ par champ, que chaque nombre de `en` est celui de `fr`. Un prix qui
  change change donc ici ET au-dessus, sinon le test tombe.
*/
const INBOX_TARIFS_LIBELLE_EN = "Aevia Inbox — same amount in US dollars outside the euro zone";

const INBOX_TARIFS_EN: PricingLine[] = [
  { plan: "Starter", price: "€79/month", note: "1 user · 2,000 messages, or 200 voice min, or 1,000 messages + 100 min" },
  { plan: "Growth", price: "€99/month", note: "3 users · 4,000 messages, or 400 min, or 2,000 messages + 200 min" },
  { plan: "Pro", price: "€199/month", note: "5 users · 8,000 messages, or 800 min, or 4,000 messages + 400 min" },
  { plan: "Business", price: "€399/month", note: "15 users · 16,000 messages, or 1,600 min, or 8,000 messages + 800 min" },
  { plan: "Scale", price: "€999/month", note: "Unlimited users · 40,000 messages, or 4,000 min, or 20,000 messages + 2,000 min" },
];

const INBOX_CANAUX_EN =
  "Phone (dedicated AI line), WhatsApp, Instagram, Messenger, email and your website chat — all live today, in a single inbox";

const INBOX_TARIF_ENTREE_EN =
  "From €79/month (Starter), AI and voice included, + a one-time €100 setup fee";

/**
 * Libellés de la page comparative qui ne dépendent pas du concurrent. Ils
 * étaient écrits en dur, en français, dans le JSX : une page /en affichait
 * donc une phrase française sous un texte anglais.
 */
export const VS_LIBELLES: Record<Locale, { avertissement: string; introuvable: string }> = {
  fr: {
    avertissement:
      "Les tarifs et fonctionnalités de tiers évoluent régulièrement ; vérifiez toujours l'offre actuelle du fournisseur avant de prendre une décision.",
    introuvable: "Comparatif introuvable",
  },
  en: {
    avertissement:
      "Third-party pricing and features change regularly; always check the vendor's current offer before making a decision.",
    introuvable: "Comparison not found",
  },
};

export interface VsEntry {
  slug: string;
  competitorName: string;
  accentFrom: string;
  accentTo: string;
  copy: Partial<Record<Locale, VsCopy>>;
}

export const VS_PAGES: VsEntry[] = [
  // ── 1. Intercom ──────────────────────────────────────────────────────────
  {
    slug: "intercom",
    competitorName: "Intercom",
    accentFrom: "from-inbox",
    accentTo: "to-inbox-dark",
    copy: {
      fr: {
        metaTitle: "Aevia vs Intercom — comparatif canaux, IA et prix 2026",
        metaDescription:
          "Intercom ou Aevia Inbox pour votre support client ? Comparatif factuel : canaux, agent IA (Fin vs agents Aevia), voix, tarifs vérifiés en décembre 2026.",
        badge: "Comparatif · Aevia vs Intercom",
        h1A: "Aevia Inbox ou",
        h1Highlight: "Intercom",
        h1B: "?",
        subtitle:
          "Deux outils, deux publics différents. Voici une comparaison factuelle — sans dénigrement — pour vous aider à choisir.",
        ctaPrimary: "Voir les tarifs Aevia",
        ctaSecondary: "Discuter de votre besoin",

        positioningTitle: "Qui est fait pour qui",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox s'adresse aux TPE/PME qui n'ont pas d'équipe support dédiée : un agent IA unique répond au webchat, à l'email et au téléphone à la place d'un humain, avec des workflows métier prêts à l'emploi (réservation, qualification de lead). Pas de ticketing complexe, pas de gestion de sièges par rôle.",
        positioningCompetitorLabel: "Intercom",
        positioningCompetitor:
          "Intercom est une plateforme de support client mature, pensée pour des équipes de support dédiées (du scale-up à l'entreprise). Son historique de live chat + helpdesk et son agent IA Fin — un des plus aboutis du marché — en font une référence pour les organisations qui gèrent un volume de tickets important avec plusieurs agents humains.",

        tableTitle: "Comparatif fonctionnel",
        tableSubtitle: "Vérifié sur intercom.com/pricing le 15 décembre 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Live chat (Messenger) et email entrant inclus ; SMS, WhatsApp et téléphone facturés à l'usage ; messages in-app via l'add-on Proactive Support Plus" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle (accueil, qualification, closing) sur tous les canaux, inclus dans l'abonnement", competitor: "Fin AI Agent — agent de résolution autonome mature, facturé séparément 0,99 $ par résultat (« outcome »)" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, prise de réservation avec sync calendrier, commande envoyée au POS (HubRise, connecteur en cours de validation par HubRise)", competitor: "Fin Voice : agent vocal IA facturé 1,99 $ par résultat vocal, en plus du siège ; la page tarifs ne décrit ni réservation ni prise de commande" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "19 $/siège/mois en annuel (Essential, remise nouveaux clients sur 29 $) + 0,99 $ par résultat Fin, en plus" },
          { label: "Complexité de mise en place", aevia: "Compte unique, pas de gestion de sièges par rôle, workflows métiers préconfigurés", competitor: "Selon notre lecture : un système de ticketing complet à paramétrer (routing, inboxes d'équipe, automatisations) — pensé pour un onboarding accompagné" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous êtes une petite structure sans équipe support dédiée et voulez qu'un agent IA gère webchat + email + téléphone dès le premier jour",
          "Vous voulez un agent vocal capable de prendre une réservation ou une commande directement, pas juste répondre à des FAQ",
          "Vous préférez un prix tout compris plutôt qu'un tarif par siège + facturation à la résolution qui grimpe avec le volume",
        ],
        chooseCompetitorTitle: "Choisissez Intercom si…",
        chooseCompetitorPoints: [
          "Vous gérez une équipe support avec plusieurs agents humains et avez besoin d'un vrai système de ticketing (routing, SLA, inboxes partagées)",
          "Vous voulez l'agent de résolution IA le plus éprouvé du marché et acceptez une facturation à la résolution",
          "Vous avez besoin de certifications entreprise (HIPAA, SSO, multibrand) disponibles sur le forfait Expert",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics relevés le 15 décembre 2026 sur intercom.com/pricing — à reconfirmer avant devis, les tarifs SaaS évoluent souvent.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "Intercom",
        pricingCompetitor: [
          { plan: "Essential", price: "19 $/siège/mois", note: "en annuel, remise nouveaux clients (29 $ sans remise) · 1 siège minimum" },
          { plan: "Advanced", price: "85 $/siège/mois", note: "en annuel · 20 sièges Lite inclus" },
          { plan: "Expert", price: "132 $/siège/mois", note: "en annuel · 50 sièges Lite inclus, SSO, HIPAA" },
        ],
        pricingNote:
          "Sur toutes les formules Intercom, Fin AI Agent est facturé en plus : 0,99 $ par résultat (1,99 $ par résultat vocal avec Fin Voice). Les forfaits Aevia incluent un quota de messages et/ou de minutes de voix, sans facturation à la résolution.",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Intercom propose un véritable système de ticketing multi-agents avec routing, SLA et inboxes d'équipe — Aevia Inbox n'a pas vocation à remplacer un helpdesk d'entreprise. Aevia Inbox n'a pas non plus d'application dans votre produit (messagerie in-app) ni de canal SMS entrant : si votre support passe par là, Intercom est plus adapté.",

        sourcesNote:
          "Source : intercom.com/pricing (plans, Fin, Fin Voice, FAQ de facturation), relevée le 15 décembre 2026. Prix en dollars, facturation annuelle.",
        lastVerified: "Vérifié le 15 décembre 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Intercom — channels, AI and 2026 pricing compared",
        metaDescription:
          "Intercom or Aevia Inbox for customer support? A factual comparison of channels, AI agents (Fin vs Aevia), voice and pricing checked in December 2026.",
        badge: "Comparison · Aevia vs Intercom",
        h1A: "Aevia Inbox or",
        h1Highlight: "Intercom",
        h1B: "?",
        subtitle:
          "Two tools built for two different audiences. Here is a factual comparison — no mudslinging — to help you choose.",
        ctaPrimary: "See Aevia pricing",
        ctaSecondary: "Talk to us about your needs",

        positioningTitle: "Who each tool is built for",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox is built for small businesses without a dedicated support team: a single AI agent answers web chat, email and phone calls in place of a human, with ready-made business workflows (bookings, lead qualification). No complex ticketing, no per-role seat management.",
        positioningCompetitorLabel: "Intercom",
        positioningCompetitor:
          "Intercom is a mature customer support platform designed for dedicated support teams, from scale-ups to enterprises. Its live chat and helpdesk heritage, plus its Fin AI agent — one of the most advanced on the market — make it a benchmark for organizations handling a high volume of tickets with several human agents.",

        tableTitle: "Feature comparison",
        tableSubtitle: "Checked against intercom.com/pricing on December 15, 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Live chat (Messenger) and inbound email included; SMS, WhatsApp and phone billed by usage; in-app messages through the Proactive Support Plus add-on" },
          { label: "AI agent", aevia: "Role-based autonomous agents (front desk, qualification, closing) across every channel, included in the subscription", competitor: "Fin AI Agent — a mature autonomous resolution agent, billed separately at $0.99 per outcome" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS (HubRise; connector being validated by HubRise)", competitor: "Fin Voice: a voice AI agent billed at $1.99 per voice outcome, on top of the seat; the pricing page describes neither bookings nor order taking" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "$19/seat/month billed annually (Essential, new-customer discount on $29), plus $0.99 per Fin outcome on top" },
          { label: "Setup complexity", aevia: "A single account, no per-role seat management, preconfigured business workflows", competitor: "In our reading: a full ticketing system to configure (routing, team inboxes, automations) — designed for an assisted onboarding" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You're a small business with no dedicated support team and want an AI agent handling web chat, email and phone from day one",
          "You want a voice agent that can take a booking or an order directly, not just answer FAQs",
          "You prefer an all-inclusive price over per-seat pricing plus per-resolution billing that climbs with volume",
        ],
        chooseCompetitorTitle: "Choose Intercom if…",
        chooseCompetitorPoints: [
          "You run a support team with several human agents and need a real ticketing system (routing, SLAs, shared inboxes)",
          "You want the most battle-tested AI resolution agent on the market and are fine with per-resolution billing",
          "You need enterprise-grade compliance and features (HIPAA, SSO, multibrand), available on the Expert plan",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices recorded on December 15, 2026 from intercom.com/pricing — confirm before quoting, SaaS pricing changes often.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "Intercom",
        pricingCompetitor: [
          { plan: "Essential", price: "$19/seat/month", note: "billed annually, new-customer discount ($29 without it) · 1 seat minimum" },
          { plan: "Advanced", price: "$85/seat/month", note: "billed annually · 20 Lite seats included" },
          { plan: "Expert", price: "$132/seat/month", note: "billed annually · 50 Lite seats included, SSO, HIPAA" },
        ],
        pricingNote:
          "On every Intercom plan, Fin AI Agent is billed on top: $0.99 per outcome ($1.99 per voice outcome with Fin Voice). Aevia plans include a quota of messages and/or voice minutes, with no per-resolution billing.",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Intercom offers a true multi-agent ticketing system with routing, SLAs and team inboxes — Aevia Inbox isn't meant to replace an enterprise helpdesk. Aevia Inbox also has no in-product (in-app) messenger and no inbound SMS channel: if your support runs through those, Intercom is the better fit.",

        sourcesNote:
          "Source: intercom.com/pricing (plans, Fin, Fin Voice, billing FAQ), recorded on December 15, 2026. Prices in US dollars, billed annually.",
        lastVerified: "Verified on December 15, 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Want to see Aevia Inbox in action?",
        ctaBody: "We set up your agent with your real channels, your calendar and your processes — not a generic demo.",
        ctaButton: "Talk to us about your needs",
      },
    },
  },

  // ── 2. Zendesk ───────────────────────────────────────────────────────────
  {
    slug: "zendesk",
    competitorName: "Zendesk",
    accentFrom: "from-inbox",
    accentTo: "to-inbox-dark",
    copy: {
      fr: {
        metaTitle: "Aevia vs Zendesk — comparatif canaux, IA et prix 2026",
        metaDescription:
          "Zendesk ou Aevia Inbox ? Comparatif factuel des canaux, de l'agent IA, de la voix et des tarifs vérifiés en décembre 2026 — sans dénigrement.",
        badge: "Comparatif · Aevia vs Zendesk",
        h1A: "Aevia Inbox ou",
        h1Highlight: "Zendesk",
        h1B: "?",
        subtitle:
          "Zendesk est une référence du ticketing d'entreprise. Voici où Aevia se positionne différemment, sans exagérer ni l'un ni l'autre.",
        ctaPrimary: "Voir les tarifs Aevia",
        ctaSecondary: "Discuter de votre besoin",

        positioningTitle: "Qui est fait pour qui",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox cible les petites structures qui veulent qu'une IA prenne en charge le contact client de bout en bout — webchat, email, téléphone — sans monter une organisation de ticketing. Le prix est forfaitaire, sans add-on IA séparé à activer.",
        positioningCompetitorLabel: "Zendesk",
        positioningCompetitor:
          "Zendesk est la colonne vertébrale de ticketing de nombreuses équipes support, des PME aux grands comptes. Sa suite ajoute progressivement des agents IA et un copilote, mais l'outil reste avant tout pensé pour des équipes d'agents humains organisées par files, SLA et rôles.",

        tableTitle: "Comparatif fonctionnel",
        tableSubtitle: "Vérifié sur zendesk.fr/pricing le 15 décembre 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Email, chat, messaging et voix (Zendesk Talk) inclus dès la formule Suite" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux", competitor: "Agents IA inclus dans toutes les éditions Support et Suite (FAQ de la page tarifs) ; Copilot en add-on (50 €/agent/mois en annuel), à partir de Suite Professional" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS", competitor: "Agents IA vocaux proposés, qui nécessitent Zendesk Voice ; IA générative pour le téléphone listée dans Suite Enterprise + Copilot (sur devis). Réservation et prise de commande non décrites sur la page tarifs" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "19 €/agent/mois en annuel (Support Team ; 25 € en mensuel) ; Suite Team 55 €/agent/mois en annuel (69 € en mensuel)" },
          { label: "Complexité de mise en place", aevia: "Compte unique, pas de gestion par agent/rôle, workflows métiers préconfigurés", competitor: "Selon notre lecture : paramétrage de files, routing, SLA — outil conçu pour un déploiement accompagné par un admin" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous n'avez pas d'équipe support organisée en files/SLA et voulez qu'une IA traite directement les échanges",
          "Vous voulez un agent vocal inclus dans le forfait, qui prend réservations et commandes, sans module téléphonie à ajouter",
          "Vous préférez un tarif par forfait plutôt que par siège + add-on Copilot séparé",
        ],
        chooseCompetitorTitle: "Choisissez Zendesk si…",
        chooseCompetitorPoints: [
          "Vous gérez une équipe support structurée avec plusieurs agents, des SLA et un besoin de reporting fin",
          "Vous voulez un ticketing d'entreprise éprouvé, avec IA ajoutée progressivement dessus",
          "Vous voulez une téléphonie de centre d'appels (serveur vocal interactif, Zendesk Voice) intégrée au ticketing",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics relevés le 15 décembre 2026 sur la page tarifs de l'éditeur — à reconfirmer avant devis.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "Zendesk",
        pricingCompetitor: [
          { plan: "Support Team", price: "19 €/agent/mois", note: "en annuel (25 € en mensuel) · ticketing, agents IA inclus" },
          { plan: "Suite Team", price: "55 €/agent/mois", note: "en annuel (69 € en mensuel) · agents IA, téléphonie" },
          { plan: "Suite Professional", price: "115 €/agent/mois", note: "en annuel (149 € en mensuel) · serveur vocal interactif (SVI)" },
          { plan: "Suite Enterprise + Copilot", price: "Sur devis", note: "IA vocale générative pour le téléphone" },
        ],
        pricingNote:
          "Zendesk facture par agent humain ; le coût total dépend donc de la taille de l'équipe. Aevia facture un forfait indépendant du nombre d'agents humains (puisqu'il n'y en a pas à gérer).",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Zendesk propose un système de ticketing d'entreprise complet (SLA, routing par compétences, reporting avancé) qu'Aevia Inbox ne cherche pas à répliquer. Si votre équipe compte plusieurs agents humains organisés en files, avec des engagements de délai à suivre et à mesurer, Zendesk reste l'outil fait pour ça.",

        sourcesNote:
          "Source : zendesk.fr/pricing (éditions, add-on Copilot, FAQ agents IA et voix), relevée le 15 décembre 2026. Prix en euros.",
        lastVerified: "Vérifié le 15 décembre 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Zendesk — channels, AI and 2026 pricing compared",
        metaDescription:
          "Zendesk or Aevia Inbox? A factual comparison of channels, AI agents, voice and pricing checked in December 2026 — no mudslinging.",
        badge: "Comparison · Aevia vs Zendesk",
        h1A: "Aevia Inbox or",
        h1Highlight: "Zendesk",
        h1B: "?",
        subtitle:
          "Zendesk is a benchmark for enterprise ticketing. Here's where Aevia takes a different approach, without overselling either one.",
        ctaPrimary: "See Aevia pricing",
        ctaSecondary: "Talk to us about your needs",

        positioningTitle: "Who each tool is built for",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox targets small businesses that want AI to handle customer contact end to end — web chat, email, phone — without building a ticketing operation. Pricing is a flat plan, with no separate AI add-on to switch on.",
        positioningCompetitorLabel: "Zendesk",
        positioningCompetitor:
          "Zendesk is the ticketing backbone of many support teams, from small businesses to large enterprises. Its suite keeps adding AI agents and a copilot, but the tool is still designed first and foremost for teams of human agents organized by queues, SLAs and roles.",

        tableTitle: "Feature comparison",
        tableSubtitle: "Checked against zendesk.fr/pricing on December 15, 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Email, chat, messaging and voice (Zendesk Talk) included from the Suite plans" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel", competitor: "AI agents included in every Support and Suite edition (pricing page FAQ); Copilot as an add-on (€50/agent/month billed annually), from Suite Professional" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS", competitor: "Voice AI agents offered, requiring Zendesk Voice; generative AI for the phone listed in Suite Enterprise + Copilot (custom quote). Bookings and order taking not described on the pricing page" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "€19/agent/month billed annually (Support Team; €25 billed monthly); Suite Team €55/agent/month billed annually (€69 billed monthly)" },
          { label: "Setup complexity", aevia: "A single account, no per-agent or per-role management, preconfigured business workflows", competitor: "In our reading: queues, routing and SLAs to configure — a tool built for a rollout led by an admin" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You don't have a support team organized into queues and SLAs, and want AI to handle conversations directly",
          "You want a voice agent included in the plan that takes bookings and orders, with no telephony module to add",
          "You prefer a flat plan over per-seat pricing plus a separate Copilot add-on",
        ],
        chooseCompetitorTitle: "Choose Zendesk if…",
        chooseCompetitorPoints: [
          "You run a structured support team with several agents, SLAs and a need for detailed reporting",
          "You want proven enterprise ticketing, with AI layered on top over time",
          "You want call-center telephony (IVR, Zendesk Voice) built into your ticketing",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices recorded on December 15, 2026 from the vendor's pricing page — confirm before quoting.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "Zendesk",
        pricingCompetitor: [
          { plan: "Support Team", price: "€19/agent/month", note: "billed annually (€25 billed monthly) · ticketing, AI agents included" },
          { plan: "Suite Team", price: "€55/agent/month", note: "billed annually (€69 billed monthly) · AI agents, telephony" },
          { plan: "Suite Professional", price: "€115/agent/month", note: "billed annually (€149 billed monthly) · IVR" },
          { plan: "Suite Enterprise + Copilot", price: "Custom quote", note: "generative voice AI for the phone" },
        ],
        pricingNote:
          "Zendesk charges per human agent, so the total cost depends on the size of your team. Aevia charges a flat plan that doesn't depend on the number of human agents (since there are none to manage).",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Zendesk offers a complete enterprise ticketing system (SLAs, skills-based routing, advanced reporting) that Aevia Inbox doesn't try to replicate. If your team has several human agents organized into queues, with response-time commitments to track and measure, Zendesk remains the tool built for that.",

        sourcesNote:
          "Source: zendesk.fr/pricing (editions, Copilot add-on, AI agents and voice FAQ), recorded on December 15, 2026. Prices in euros.",
        lastVerified: "Verified on December 15, 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Want to see Aevia Inbox in action?",
        ctaBody: "We set up your agent with your real channels, your calendar and your processes — not a generic demo.",
        ctaButton: "Talk to us about your needs",
      },
    },
  },

  // ── 3. HubSpot ───────────────────────────────────────────────────────────
  {
    slug: "hubspot",
    competitorName: "HubSpot",
    accentFrom: "from-inbox",
    accentTo: "to-inbox-dark",
    copy: {
      fr: {
        metaTitle: "Aevia vs HubSpot Service Hub — comparatif et prix 2026",
        metaDescription:
          "HubSpot Service Hub ou Aevia Inbox ? Comparatif factuel des canaux, de l'agent IA, de la voix et des tarifs vérifiés en décembre 2026.",
        badge: "Comparatif · Aevia vs HubSpot",
        h1A: "Aevia Inbox ou",
        h1Highlight: "HubSpot",
        h1B: "?",
        subtitle:
          "HubSpot est un CRM complet, Aevia une inbox IA dédiée. Comparaison factuelle pour choisir selon votre besoin réel.",
        ctaPrimary: "Voir les tarifs Aevia",
        ctaSecondary: "Discuter de votre besoin",

        positioningTitle: "Qui est fait pour qui",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox est un produit dédié à un seul usage : centraliser le contact client (téléphone, WhatsApp, Instagram, Messenger, email, chat du site) et le confier à une IA. Pas de modules marketing/vente à côté, une mise en service unique de 100 €, pas de minimum de sièges.",
        positioningCompetitorLabel: "HubSpot Service Hub",
        positioningCompetitor:
          "HubSpot Service Hub n'est qu'une brique de l'écosystème HubSpot (marketing, vente, CMS, service). Il est pertinent surtout pour les entreprises déjà investies dans le CRM HubSpot et qui veulent que le support vive dans le même système que leurs contacts et pipelines commerciaux.",

        tableTitle: "Comparatif fonctionnel",
        tableSubtitle: "Vérifié sur hubspot.com/pricing/service le 15 décembre 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Live chat, email, WhatsApp (plafonné à 1 000 messages/mois), Messenger, téléphone (minutes plafonnées par palier)" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux", competitor: "Customer Agent — consomme des crédits HubSpot (0,01 $ le crédit ; 500, 3 000 ou 5 000 crédits inclus par mois selon la formule) en plus du siège" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS", competitor: "Serveur vocal interactif (IVR) listé ; aucun agent vocal IA qui prend réservation ou commande décrit sur la page tarifs" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "Gratuit (2 utilisateurs) ; Starter à partir de 7 $/siège/mois ; Professional 90 $/siège/mois en annuel + 1 500 $ d'onboarding obligatoire" },
          { label: "Complexité de mise en place", aevia: "Compte unique, pas d'objet CRM à modéliser, workflows métiers préconfigurés", competitor: "Objet CRM complet à paramétrer ; onboarding obligatoire de 1 500 $ (Professional) ou 3 500 $ (Enterprise)" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous voulez une inbox IA autonome sans acheter (ou sans avoir déjà) tout l'écosystème CRM HubSpot",
          "Vous préférez une mise en service unique de 100 € à un onboarding obligatoire de 1 500 à 3 500 $",
          "Vous voulez un agent vocal IA qui prend réservations et commandes, inclus dans le forfait",
        ],
        chooseCompetitorTitle: "Choisissez HubSpot si…",
        chooseCompetitorPoints: [
          "Vous utilisez déjà (ou prévoyez d'utiliser) HubSpot Marketing/Sales Hub et voulez tout centraliser dans le même CRM",
          "Vous avez besoin d'une modélisation CRM riche (pipelines, propriétés personnalisées, reporting croisé marketing/vente/service)",
          "Le budget d'onboarding et de sièges par agent n'est pas un frein pour votre organisation",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics relevés le 15 décembre 2026 sur la page tarifs de l'éditeur — à reconfirmer avant devis.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "HubSpot Service Hub",
        pricingCompetitor: [
          { plan: "Free", price: "0 $/mois", note: "jusqu'à 2 utilisateurs" },
          { plan: "Starter", price: "à partir de 7 $/siège/mois", note: "500 crédits HubSpot inclus" },
          { plan: "Professional", price: "90 $/siège/mois", note: "en annuel (100 $ en mensuel) · + 1 500 $ d'onboarding obligatoire" },
          { plan: "Enterprise", price: "à partir de 150 $/siège/mois", note: "+ 3 500 $ d'onboarding obligatoire" },
        ],
        pricingNote:
          "Selon notre lecture, le prix HubSpot Service Hub affiché exclut les autres Hubs (Marketing, Sales) souvent nécessaires pour exploiter pleinement le CRM. Le tarif Aevia est autonome et complet dès l'entrée.",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Aevia n'est pas un CRM : pas de pipelines commerciaux, pas de modules marketing, pas de reporting croisé multi-hub. Si votre besoin dépasse le contact client (gestion de pipeline de vente complexe, marketing automation), HubSpot reste plus complet.",

        sourcesNote:
          "Source : hubspot.com/pricing/service (formules, onboarding, crédits HubSpot), relevée le 15 décembre 2026. Prix en dollars hors taxes.",
        lastVerified: "Vérifié le 15 décembre 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs HubSpot Service Hub — 2026 pricing compared",
        metaDescription:
          "HubSpot Service Hub or Aevia Inbox? A factual comparison of channels, AI agents, voice and pricing checked in December 2026.",
        badge: "Comparison · Aevia vs HubSpot",
        h1A: "Aevia Inbox or",
        h1Highlight: "HubSpot",
        h1B: "?",
        subtitle:
          "HubSpot is a full CRM; Aevia is a dedicated AI inbox. A factual comparison so you can choose based on what you actually need.",
        ctaPrimary: "See Aevia pricing",
        ctaSecondary: "Talk to us about your needs",

        positioningTitle: "Who each tool is built for",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox is a product built for one job: bringing customer contact (phone, WhatsApp, Instagram, Messenger, email, website chat) into one place and handing it to AI. No marketing or sales modules on the side, a one-time €100 setup fee, no seat minimum.",
        positioningCompetitorLabel: "HubSpot Service Hub",
        positioningCompetitor:
          "HubSpot Service Hub is just one building block of the HubSpot ecosystem (marketing, sales, CMS, service). It makes the most sense for companies already invested in the HubSpot CRM that want support to live in the same system as their contacts and sales pipelines.",

        tableTitle: "Feature comparison",
        tableSubtitle: "Checked against hubspot.com/pricing/service on December 15, 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Live chat, email, WhatsApp (capped at 1,000 messages/month), Messenger, phone (minutes capped per tier)" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel", competitor: "Customer Agent — uses HubSpot Credits ($0.01 per credit; 500, 3,000 or 5,000 credits included per month depending on the plan) on top of the seat" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS", competitor: "Interactive voice response (IVR) listed; no voice AI agent that takes bookings or orders described on the pricing page" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "Free (2 users); Starter from $7/seat/month; Professional $90/seat/month billed annually plus a required $1,500 onboarding" },
          { label: "Setup complexity", aevia: "A single account, no CRM objects to model, preconfigured business workflows", competitor: "A full CRM object model to configure; a required onboarding of $1,500 (Professional) or $3,500 (Enterprise)" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You want an autonomous AI inbox without buying into (or already running) the whole HubSpot CRM ecosystem",
          "You prefer a one-time €100 setup fee to a required $1,500 to $3,500 onboarding",
          "You want a voice AI agent that takes bookings and orders, included in the plan",
        ],
        chooseCompetitorTitle: "Choose HubSpot if…",
        chooseCompetitorPoints: [
          "You already use (or plan to use) HubSpot Marketing/Sales Hub and want everything in the same CRM",
          "You need rich CRM modeling (pipelines, custom properties, cross-team marketing/sales/service reporting)",
          "Onboarding costs and per-agent seat pricing aren't a constraint for your organization",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices recorded on December 15, 2026 from the vendor's pricing page — confirm before quoting.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "HubSpot Service Hub",
        pricingCompetitor: [
          { plan: "Free", price: "$0/month", note: "up to 2 users" },
          { plan: "Starter", price: "from $7/seat/month", note: "500 HubSpot Credits included" },
          { plan: "Professional", price: "$90/seat/month", note: "billed annually ($100 billed monthly) · + a required $1,500 onboarding" },
          { plan: "Enterprise", price: "from $150/seat/month", note: "+ a required $3,500 onboarding" },
        ],
        pricingNote:
          "In our reading, the listed HubSpot Service Hub price excludes the other Hubs (Marketing, Sales) often needed to get full value from the CRM. Aevia's pricing is standalone and complete from the entry plan.",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Aevia is not a CRM: no sales pipelines, no marketing modules, no cross-hub reporting. If your needs go beyond customer contact (managing a complex sales pipeline, marketing automation), HubSpot remains more complete.",

        sourcesNote:
          "Source: hubspot.com/pricing/service (plans, onboarding, HubSpot Credits), recorded on December 15, 2026. Prices in US dollars, excluding tax.",
        lastVerified: "Verified on December 15, 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Want to see Aevia Inbox in action?",
        ctaBody: "We set up your agent with your real channels, your calendar and your processes — not a generic demo.",
        ctaButton: "Talk to us about your needs",
      },
    },
  },

  // ── 4. Manychat ──────────────────────────────────────────────────────────
  {
    slug: "manychat",
    competitorName: "Manychat",
    accentFrom: "from-inbox",
    accentTo: "to-inbox-dark",
    copy: {
      fr: {
        metaTitle: "Aevia vs Manychat — comparatif canaux, IA et prix 2026",
        metaDescription:
          "Manychat ou Aevia Inbox ? Comparatif factuel : automatisation marketing vs agent IA support, canaux, voix, tarifs vérifiés en décembre 2026.",
        badge: "Comparatif · Aevia vs Manychat",
        h1A: "Aevia Inbox ou",
        h1Highlight: "Manychat",
        h1B: "?",
        subtitle:
          "Deux outils qui se croisent sur Instagram/WhatsApp mais répondent à des besoins différents : marketing automation vs support client IA.",
        ctaPrimary: "Voir les tarifs Aevia",
        ctaSecondary: "Discuter de votre besoin",

        positioningTitle: "Qui est fait pour qui",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox est pensé pour le contact client entrant — répondre, qualifier, réserver, prendre une commande — avec un agent IA autonome, y compris au téléphone. Le prix est indépendant du nombre de contacts touchés.",
        positioningCompetitorLabel: "Manychat",
        positioningCompetitor:
          "Manychat est un outil d'automatisation marketing bâti autour d'Instagram, WhatsApp et Messenger : diffusion de messages, séquences de nurturing, capture de leads via des flux visuels (builder de scénarios). C'est un outil de croissance/marketing avant d'être un outil de support.",

        tableTitle: "Comparatif fonctionnel",
        tableSubtitle: "Vérifié sur manychat.com/pricing le 15 décembre 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Instagram, Messenger, WhatsApp, SMS, Telegram, TikTok, email — tous déjà disponibles, sans voix/téléphone" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux", competitor: "Automatisation par flux visuels (scénarios/mots-clés) ; « Manychat AI » (réponses IA en DM et commentaires) incluse à partir de la formule Pro" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS", competitor: "Aucun canal voix ou téléphone sur la page tarifs (Instagram, TikTok, Messenger, WhatsApp, Telegram, SMS, email)" },
          { label: "Tarif d'entrée", aevia: `${INBOX_TARIF_ENTREE} ; prix indépendant du nombre de contacts`, competitor: "Gratuit (25 contacts actifs) ; Essential à partir de 14 $/mois en annuel (250 contacts) — le prix grimpe avec le nombre de contacts actifs" },
          { label: "Complexité de mise en place", aevia: "Compte unique, workflows métiers préconfigurés (réservation, qualification)", competitor: "Selon notre lecture : un builder de flux à construire soi-même (glisser-déposer), rapide à démarrer mais demande du temps pour des scénarios avancés" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous avez besoin d'un canal voix/téléphone — la page tarifs de Manychat n'en liste pas",
          "Vous voulez un agent IA autonome dès la formule d'entrée plutôt que de construire des scénarios",
          "Vous ne voulez pas que votre facture grimpe avec le nombre de contacts actifs",
        ],
        chooseCompetitorTitle: "Choisissez Manychat si…",
        chooseCompetitorPoints: [
          "Votre priorité est la diffusion marketing et la capture de leads sur Instagram/WhatsApp/Messenger, pas le support",
          "Vous voulez garder un contrôle visuel fin sur chaque scénario de conversation (builder de flux)",
          "Vous avez besoin de TikTok ou Telegram, non couverts par Aevia Inbox",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics relevés le 15 décembre 2026 sur la page tarifs de l'éditeur — à reconfirmer avant devis.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "Manychat",
        pricingCompetitor: [
          { plan: "Free", price: "0 $/mois", note: "25 contacts actifs, 2 canaux" },
          { plan: "Essential", price: "14 $/mois", note: "en annuel (17 $ en mensuel) · 250 contacts actifs, 2 canaux" },
          { plan: "Pro", price: "29 $/mois", note: "en annuel (39 $ en mensuel) · 2 500 contacts, 3 canaux dont WhatsApp, Manychat AI incluse" },
          { plan: "Business", price: "69 $/mois", note: "en annuel (99 $ en mensuel) · 7 500 contacts, tous les canaux" },
          { plan: "Advanced", price: "139 $/mois", note: "en annuel (199 $ en mensuel) · 25 000 contacts, tous les canaux" },
        ],
        pricingNote:
          "Manychat facture au nombre de « contacts actifs » : la facture augmente mécaniquement avec votre audience. Aevia facture un forfait fixe par palier de volume (messages ou minutes de voix), indépendant du nombre de contacts.",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Manychat couvre aussi SMS, Telegram et TikTok, qu'Aevia Inbox ne propose pas, et sait diffuser des campagnes et des séquences marketing à toute une audience — Aevia Inbox répond aux messages entrants, il ne fait pas de diffusion. Si la diffusion marketing multi-canal est votre priorité n°1, Manychat a une avance réelle.",

        sourcesNote:
          "Source : manychat.com/pricing (formules, contacts actifs, canaux, Manychat AI), relevée le 15 décembre 2026. Prix en dollars.",
        lastVerified: "Vérifié le 15 décembre 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Manychat — channels, AI and 2026 pricing compared",
        metaDescription:
          "Manychat or Aevia Inbox? A factual comparison: marketing automation vs an AI support agent, channels, voice and pricing checked in December 2026.",
        badge: "Comparison · Aevia vs Manychat",
        h1A: "Aevia Inbox or",
        h1Highlight: "Manychat",
        h1B: "?",
        subtitle:
          "Two tools that overlap on Instagram/WhatsApp but solve different problems: marketing automation vs AI customer support.",
        ctaPrimary: "See Aevia pricing",
        ctaSecondary: "Talk to us about your needs",

        positioningTitle: "Who each tool is built for",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox is built for inbound customer contact — answering, qualifying, booking, taking orders — with an autonomous AI agent, including on the phone. Pricing doesn't depend on how many contacts you reach.",
        positioningCompetitorLabel: "Manychat",
        positioningCompetitor:
          "Manychat is a marketing automation tool built around Instagram, WhatsApp and Messenger: message broadcasts, nurturing sequences and lead capture through visual flows (a scenario builder). It's a growth and marketing tool first, a support tool second.",

        tableTitle: "Feature comparison",
        tableSubtitle: "Checked against manychat.com/pricing on December 15, 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Instagram, Messenger, WhatsApp, SMS, Telegram, TikTok, email — all available today, no voice/phone" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel", competitor: "Visual flow automation (scenarios/keywords); “Manychat AI” (AI replies in DMs and comments) included from the Pro plan" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS", competitor: "No voice or phone channel on the pricing page (Instagram, TikTok, Messenger, WhatsApp, Telegram, SMS, email)" },
          { label: "Starting price", aevia: `${INBOX_TARIF_ENTREE_EN}; price independent of your number of contacts`, competitor: "Free (25 active contacts); Essential from $14/month billed annually (250 contacts) — the price climbs with your number of active contacts" },
          { label: "Setup complexity", aevia: "A single account, preconfigured business workflows (bookings, qualification)", competitor: "In our reading: a flow builder you set up yourself (drag and drop) — quick to start, but advanced scenarios take time" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You need a voice/phone channel — Manychat's pricing page lists none",
          "You want an autonomous AI agent from the entry plan, instead of building scenarios",
          "You don't want your bill to grow with your number of active contacts",
        ],
        chooseCompetitorTitle: "Choose Manychat if…",
        chooseCompetitorPoints: [
          "Your priority is marketing broadcasts and lead capture on Instagram/WhatsApp/Messenger, not support",
          "You want fine-grained visual control over every conversation scenario (flow builder)",
          "You need TikTok or Telegram, which Aevia Inbox doesn't cover",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices recorded on December 15, 2026 from the vendor's pricing page — confirm before quoting.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "Manychat",
        pricingCompetitor: [
          { plan: "Free", price: "$0/month", note: "25 active contacts, 2 channels" },
          { plan: "Essential", price: "$14/month", note: "billed annually ($17 billed monthly) · 250 active contacts, 2 channels" },
          { plan: "Pro", price: "$29/month", note: "billed annually ($39 billed monthly) · 2,500 contacts, 3 channels including WhatsApp, Manychat AI included" },
          { plan: "Business", price: "$69/month", note: "billed annually ($99 billed monthly) · 7,500 contacts, all channels" },
          { plan: "Advanced", price: "$139/month", note: "billed annually ($199 billed monthly) · 25,000 contacts, all channels" },
        ],
        pricingNote:
          "Manychat charges by “active contacts”: your bill grows automatically with your audience. Aevia charges a fixed plan per volume tier (messages or voice minutes), independent of your number of contacts.",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Manychat also covers SMS, Telegram and TikTok, which Aevia Inbox doesn't offer, and can broadcast campaigns and marketing sequences to an entire audience — Aevia Inbox answers inbound messages; it doesn't do broadcasts. If multichannel marketing broadcasts are your #1 priority, Manychat has a real lead.",

        sourcesNote:
          "Source: manychat.com/pricing (plans, active contacts, channels, Manychat AI), recorded on December 15, 2026. Prices in US dollars.",
        lastVerified: "Verified on December 15, 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Want to see Aevia Inbox in action?",
        ctaBody: "We set up your agent with your real channels, your calendar and your processes — not a generic demo.",
        ctaButton: "Talk to us about your needs",
      },
    },
  },

  // ── 5. Respond.io ────────────────────────────────────────────────────────
  {
    slug: "respond-io",
    competitorName: "Respond.io",
    accentFrom: "from-inbox",
    accentTo: "to-inbox-dark",
    copy: {
      fr: {
        metaTitle: "Aevia vs Respond.io — comparatif canaux, IA et prix 2026",
        metaDescription:
          "Respond.io ou Aevia Inbox ? Comparatif factuel des canaux, des agents IA (voix incluse), et des tarifs vérifiés en décembre 2026.",
        badge: "Comparatif · Aevia vs Respond.io",
        h1A: "Aevia Inbox ou",
        h1Highlight: "Respond.io",
        h1B: "?",
        subtitle:
          "Le concurrent le plus proche d'Aevia sur le papier : messagerie multi-canal + IA. Voici où chacun a une vraie longueur d'avance.",
        ctaPrimary: "Voir les tarifs Aevia",
        ctaSecondary: "Discuter de votre besoin",

        positioningTitle: "Qui est fait pour qui",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox cible les petites structures orientées service (réservation, prise de commande, qualification) qui veulent un agent IA capable d'agir — pas seulement répondre — avec un vrai lien vers l'agenda et le point de vente.",
        positioningCompetitorLabel: "Respond.io",
        positioningCompetitor:
          "Respond.io est une plateforme de messagerie multi-canal pensée pour des équipes B2C à fort volume, centrée sur WhatsApp. Sa page tarifs liste désormais des agents IA pour les appels vocaux — une avancée réelle qui la rapproche d'Aevia sur ce terrain précis.",

        tableTitle: "Comparatif fonctionnel",
        tableSubtitle: "Vérifié sur respond.io/pricing le 15 décembre 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "WhatsApp, Instagram, Messenger, SMS, Telegram, email, Viber, LINE — tous déjà disponibles" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux, dès l'entrée de gamme", competitor: "AI Agents inclus à partir de la formule Growth (159 $/mois en annuel), d'après la FAQ de la page tarifs" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS — chaque minute décomptée du quota de la formule", competitor: "Agent vocal IA à partir de la formule Advanced (279 $/mois en annuel) : répond aux appels entrants, les transfère à une personne, passe des appels sortants et peut fixer des rendez-vous ; prise de commande non décrite" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "79 $/mois en annuel (Starter, 99 $ en mensuel, sans agents IA) ; agents IA à partir de 159 $/mois en annuel (Growth)" },
          { label: "Complexité de mise en place", aevia: "Compte unique, workflows métiers préconfigurés (réservation, qualification)", competitor: "Builder de workflows/actions IA à configurer — plus flexible mais plus de paramétrage nécessaire" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous voulez des agents IA, voix comprise, dès la formule d'entrée : chez Respond.io, les agents IA commencent à la formule Growth",
          "Vous voulez un lien natif entre la voix et un système métier (agenda, point de vente) plutôt qu'un agent vocal généraliste",
        ],
        chooseCompetitorTitle: "Choisissez Respond.io si…",
        chooseCompetitorPoints: [
          "Vous avez besoin de TikTok ou d'autres canaux de messagerie qu'Aevia Inbox ne propose pas",
          "Vous gérez une équipe de messagerie B2C à fort volume et voulez une tarification par contacts actifs mensuels",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics relevés le 15 décembre 2026 sur la page tarifs de l'éditeur — à reconfirmer avant devis.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "Respond.io",
        pricingCompetitor: [
          { plan: "Starter", price: "79 $/mois", note: "en annuel (99 $ en mensuel) · sans agents IA" },
          { plan: "Growth", price: "159 $/mois", note: "en annuel (199 $ en mensuel) · AI Agents inclus" },
          { plan: "Advanced", price: "279 $/mois", note: "en annuel (349 $ en mensuel) · AI Agents inclus" },
          { plan: "Enterprise", price: "Sur devis", note: "formule sur mesure" },
        ],
        pricingNote:
          "Chez Respond.io, les agents IA commencent à la formule Growth (159 $/mois en annuel). Chez Aevia, l'IA et la voix sont incluses dès la formule d'entrée à 79 €/mois (200 minutes en voix seule).",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Respond.io est bâti pour les équipes de messagerie à fort volume : tarification par contacts actifs mensuels, enregistrement et transcription des appels par IA, et des canaux qu'Aevia Inbox ne propose pas, comme TikTok. Sur ce terrain, Respond.io a une avance réelle.",

        sourcesNote:
          "Source : respond.io/pricing (formules, FAQ AI Agents, liste des fonctions), relevée le 15 décembre 2026 ; agent vocal relu le 1er janvier 2027. Prix en dollars.",
        lastVerified: "Vérifié le 15 décembre 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Respond.io — channels, AI and 2026 pricing compared",
        metaDescription:
          "Respond.io or Aevia Inbox? A factual comparison of channels, AI agents (voice included) and pricing checked in December 2026.",
        badge: "Comparison · Aevia vs Respond.io",
        h1A: "Aevia Inbox or",
        h1Highlight: "Respond.io",
        h1B: "?",
        subtitle:
          "On paper, Aevia's closest competitor: multichannel messaging plus AI. Here's where each one has a genuine edge.",
        ctaPrimary: "See Aevia pricing",
        ctaSecondary: "Talk to us about your needs",

        positioningTitle: "Who each tool is built for",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox targets small service businesses (bookings, order taking, qualification) that want an AI agent able to act — not just reply — with a real connection to their calendar and point of sale.",
        positioningCompetitorLabel: "Respond.io",
        positioningCompetitor:
          "Respond.io is a multichannel messaging platform built for high-volume B2C teams, centered on WhatsApp. Its pricing page now lists AI agents for voice calls — a real step forward that brings it closer to Aevia on this specific front.",

        tableTitle: "Feature comparison",
        tableSubtitle: "Checked against respond.io/pricing on December 15, 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "WhatsApp, Instagram, Messenger, SMS, Telegram, email, Viber, LINE — all available today" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel, from the entry tier", competitor: "AI Agents included from the Growth plan ($159/month billed annually), per the pricing page FAQ" },
          { label: "AI voice / phone", aevia: "Native voice agent: real-time availability, bookings synced to your calendar, orders sent to your POS — every minute counted against your plan's quota", competitor: "AI voice agent from the Advanced plan ($279/month billed annually): answers inbound calls, transfers them to a person, makes outbound calls and can schedule appointments; order taking not described" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "$79/month billed annually (Starter, $99 billed monthly, no AI agents); AI agents from $159/month billed annually (Growth)" },
          { label: "Setup complexity", aevia: "A single account, preconfigured business workflows (bookings, qualification)", competitor: "A workflow and AI-action builder to configure — more flexible, but more setup required" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You want AI agents, voice included, from the entry plan: at Respond.io, AI agents start on the Growth plan",
          "You want voice natively connected to a business system (calendar, point of sale) rather than a general-purpose voice agent",
        ],
        chooseCompetitorTitle: "Choose Respond.io if…",
        chooseCompetitorPoints: [
          "You need TikTok or other messaging channels that Aevia Inbox doesn't offer",
          "You run a high-volume B2C messaging team and want pricing based on monthly active contacts",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices recorded on December 15, 2026 from the vendor's pricing page — confirm before quoting.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "Respond.io",
        pricingCompetitor: [
          { plan: "Starter", price: "$79/month", note: "billed annually ($99 billed monthly) · no AI agents" },
          { plan: "Growth", price: "$159/month", note: "billed annually ($199 billed monthly) · AI Agents included" },
          { plan: "Advanced", price: "$279/month", note: "billed annually ($349 billed monthly) · AI Agents included" },
          { plan: "Enterprise", price: "Custom quote", note: "custom plan" },
        ],
        pricingNote:
          "At Respond.io, AI agents start on the Growth plan ($159/month billed annually). At Aevia, AI and voice are included from the entry plan at €79/month (200 minutes on voice only).",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Respond.io is built for high-volume messaging teams: pricing by monthly active contacts, AI call recording and transcripts, and channels Aevia Inbox doesn't offer, such as TikTok. On that front, Respond.io has a real lead.",

        sourcesNote:
          "Source: respond.io/pricing (plans, AI Agents FAQ, feature list), recorded on December 15, 2026; voice agent rechecked on January 1, 2027. Prices in US dollars.",
        lastVerified: "Verified on December 15, 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Want to see Aevia Inbox in action?",
        ctaBody: "We set up your agent with your real channels, your calendar and your processes — not a generic demo.",
        ctaButton: "Talk to us about your needs",
      },
    },
  },

  // ── 6. Trengo ────────────────────────────────────────────────────────────
  /*
    Relevé EN DIRECT le 13/12/2026, prix et aide revérifiés le 15/12 (WebFetch) : trengo.com/pricing (grille en
    euros, prix annuel/mensuel, add-ons), trengo.com/products/ai-voice-agent,
    help.trengo.com « how to configure and set up an AI agent for voice »
    (mis à jour le 10/11/2026 : 0,40 €/minute, canal Trengo Voice requis).
    01/01/2027 : rates.trengo.com affiche 0,25 €/minute ; les deux pages sont
    officielles et se contredisent, on donne la fourchette.
    Non écrit sur la page tarifs : ce que Boost et Pro incluent exactement en
    AI Agent (des icônes, pas de texte) — on le dit tel quel. Non décrits
    pour l'agent vocal : réservation, prise de commande, plafond de durée.
  */
  {
    slug: "trengo",
    competitorName: "Trengo",
    accentFrom: "from-inbox",
    accentTo: "to-inbox-dark",
    copy: {
      fr: {
        metaTitle: "Aevia vs Trengo — comparatif canaux, IA, voix, prix 2026",
        metaDescription:
          "Trengo ou Aevia Inbox ? Comparatif factuel des canaux, de l'agent IA, de la voix et des tarifs vérifiés en décembre 2026.",
        badge: "Comparatif · Aevia vs Trengo",
        h1A: "Aevia Inbox ou",
        h1Highlight: "Trengo",
        h1B: "?",
        subtitle:
          "Deux boîtes multicanales avec IA et voix. L'une est faite pour une équipe qui répond à plusieurs, l'autre pour un agent qui répond seul.",
        ctaPrimary: "Voir les tarifs Aevia",
        ctaSecondary: "Discuter de votre besoin",

        positioningTitle: "Qui est fait pour qui",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox s'adresse aux petites structures orientées service (réservation, prise de commande, qualification) qui veulent qu'un agent IA réponde lui-même sur tous les canaux, téléphone compris, avec un lien vers l'agenda et le point de vente. La voix est comprise dans le forfait.",
        positioningCompetitorLabel: "Trengo",
        positioningCompetitor:
          "Trengo est une boîte de réception partagée multicanale (email, WhatsApp, Instagram, Messenger, chat, SMS, TikTok) pensée pour des équipes de service client qui répondent à plusieurs. L'IA (AI Agent, AI Journeys) et la voix s'ajoutent par-dessus, dont un agent vocal IA récent qui répond aux appels entrants et passe la main à un humain.",

        tableTitle: "Comparatif fonctionnel",
        tableSubtitle: "Vérifié sur trengo.com/pricing et help.trengo.com le 15 décembre 2026 (page produit de l'agent vocal le 13 décembre 2026).",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Email, WhatsApp (API officielle, incluse dans toutes les formules), Instagram, Messenger, chat du site, SMS, TikTok ; téléphone via l'add-on Voice" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux", competitor: "AI Agent : « Playground only » sur Base ; chaque conversation traitée par l'IA ajoute 0,30 € (0,25 € en annuel) — la page tarifs ne dit pas en toutes lettres ce que Boost et Pro incluent" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS — chaque minute décomptée du quota de la formule", competitor: "Agent vocal IA (marqué « New ») : répond aux appels entrants, FAQ, qualification, routage, passe la main à un humain, 70+ langues annoncées. Nécessite l'add-on Voice (59 €/mois) et coûte 0,25 à 0,40 €/minute selon la page de Trengo ; réservation et prise de commande non décrites" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "119 €/mois en annuel (149 € en mensuel), formule Base : 3 utilisateurs, 1 200 conversations par an" },
          { label: "Complexité de mise en place", aevia: "Compte unique, workflows métiers préconfigurés (réservation, qualification)", competitor: "Boîte partagée d'équipe avec utilisateurs, règles et parcours IA à configurer ; essai gratuit proposé" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous voulez la voix comprise dans le forfait, plutôt qu'un add-on à 59 €/mois plus 0,25 à 0,40 € par minute d'agent IA",
          "Vous voulez un agent vocal qui prend une réservation ou une commande, relié à l'agenda et au point de vente",
          "Vous êtes une petite structure : la formule d'entrée Aevia est à 79 €/mois (plus 100 € de mise en service unique), contre 119 €/mois en annuel chez Trengo",
        ],
        chooseCompetitorTitle: "Choisissez Trengo si…",
        chooseCompetitorPoints: [
          "Plusieurs personnes répondent aux clients et ont besoin d'une vraie boîte partagée (jusqu'à 20 utilisateurs inclus en Pro)",
          "Vous avez besoin du SMS, de TikTok ou de diffusions WhatsApp (add-on), qu'Aevia Inbox ne propose pas",
          "Votre agent vocal doit surtout répondre aux questions et router les appels, dans plus de 70 langues",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics relevés sur trengo.com le 15 décembre 2026 — à reconfirmer avant devis.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "Trengo",
        pricingCompetitor: [
          { plan: "Base", price: "119 €/mois", note: "en annuel (149 € en mensuel) · 3 utilisateurs · 1 200 conversations par an" },
          { plan: "Boost", price: "299 €/mois", note: "en annuel (349 € en mensuel) · 10 utilisateurs · 6 000 conversations par an" },
          { plan: "Pro", price: "499 €/mois", note: "en annuel (599 € en mensuel) · 20 utilisateurs · 18 000 conversations par an" },
          { plan: "Enterprise", price: "Sur devis", note: "prix non public" },
        ],
        pricingNote:
          "Chez Trengo, plusieurs postes s'ajoutent à la formule : conversations supplémentaires (18 € les 100, 15 € en annuel), supplément IA de 0,30 € par conversation (0,25 € en annuel), add-on Voice à 59 €/mois, puis 0,25 € (rates.trengo.com) à 0,40 € (aide en ligne) par minute d'agent vocal IA et le coût des appels selon le pays. Chez Aevia, IA et voix sont dans le forfait, dans la limite du quota.",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Trengo couvre le SMS et TikTok, qu'Aevia Inbox ne propose pas, sait diffuser des messages WhatsApp en masse (add-on) et est conçu pour une équipe nombreuse qui répond à plusieurs dans une même boîte, avec des parcours IA à construire. Son agent vocal annonce plus de 70 langues. Si votre priorité est une équipe support multicanale plutôt qu'un agent qui agit seul, Trengo est plus adapté.",

        sourcesNote:
          "Sources vérifiées le 15 décembre 2026 : trengo.com/pricing, help.trengo.com (configurer un AI Agent pour la voix, article mis à jour le 10 novembre 2026) ; trengo.com/products/ai-voice-agent relevée le 13 décembre 2026",
        lastVerified: "Vérifié le 15 décembre 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Trengo — channels, AI, voice and 2026 pricing",
        metaDescription:
          "Trengo or Aevia Inbox? A factual comparison of channels, AI agent, voice and pricing checked in December 2026.",
        badge: "Comparison · Aevia vs Trengo",
        h1A: "Aevia Inbox or",
        h1Highlight: "Trengo",
        h1B: "?",
        subtitle:
          "Two multichannel inboxes with AI and voice. One is built for a team answering together, the other for an agent that answers on its own.",
        ctaPrimary: "See Aevia pricing",
        ctaSecondary: "Talk to us about your needs",

        positioningTitle: "Who each tool is built for",
        positioningAeviaLabel: "Aevia Inbox",
        positioningAevia:
          "Aevia Inbox targets small service businesses (bookings, order taking, qualification) that want an AI agent to answer on its own across every channel, phone included, connected to their calendar and point of sale. Voice is included in the plan.",
        positioningCompetitorLabel: "Trengo",
        positioningCompetitor:
          "Trengo is a shared multichannel inbox (email, WhatsApp, Instagram, Messenger, live chat, SMS, TikTok) built for customer service teams that answer together. AI (AI Agent, AI Journeys) and voice sit on top, including a recent voice AI agent that answers inbound calls and hands off to a human.",

        tableTitle: "Feature comparison",
        tableSubtitle: "Checked against trengo.com/pricing and help.trengo.com on December 15, 2026 (voice agent product page on December 13, 2026).",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Email, WhatsApp (official API, included on every plan), Instagram, Messenger, website chat, SMS, TikTok; phone through the Voice add-on" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel", competitor: "AI Agent: “Playground only” on Base; each conversation handled by AI adds €0.30 (€0.25 billed annually) — the pricing page doesn't spell out in words what Boost and Pro include" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS — every minute counted against your plan's quota", competitor: "Voice AI agent (labeled “New”): answers inbound calls, FAQs, qualification, routing, hands off to a human, 70+ languages advertised. Requires the Voice add-on (€59/month) and costs €0.25 to €0.40/minute depending on the Trengo page; bookings and order taking are not described" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "€119/month billed annually (€149 monthly), Base plan: 3 users, 1,200 conversations per year" },
          { label: "Setup complexity", aevia: "A single account, preconfigured business workflows (bookings, qualification)", competitor: "A shared team inbox with users, rules and AI journeys to configure; free trial offered" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You want voice included in your plan, rather than a €59/month add-on plus €0.25 to €0.40 per minute of AI agent",
          "You want a voice agent that takes a booking or an order, connected to your calendar and point of sale",
          "You're a small business: Aevia's entry plan is €79/month (plus a one-time €100 setup fee), versus €119/month billed annually at Trengo",
        ],
        chooseCompetitorTitle: "Choose Trengo if…",
        chooseCompetitorPoints: [
          "Several people answer customers and need a true shared inbox (up to 20 users included on Pro)",
          "You need SMS, TikTok or WhatsApp broadcasts (add-on), which Aevia Inbox doesn't offer",
          "Your voice agent mainly needs to answer questions and route calls, in more than 70 languages",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices recorded on trengo.com on December 15, 2026 — confirm before quoting.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "Trengo",
        pricingCompetitor: [
          { plan: "Base", price: "€119/month", note: "billed annually (€149 monthly) · 3 users · 1,200 conversations per year" },
          { plan: "Boost", price: "€299/month", note: "billed annually (€349 monthly) · 10 users · 6,000 conversations per year" },
          { plan: "Pro", price: "€499/month", note: "billed annually (€599 monthly) · 20 users · 18,000 conversations per year" },
          { plan: "Enterprise", price: "Custom quote", note: "price not public" },
        ],
        pricingNote:
          "At Trengo, several items add up on top of the plan: extra conversations (€18 per 100, €15 billed annually), an AI surcharge of €0.30 per conversation (€0.25 billed annually), the Voice add-on at €59/month, then €0.25 (rates.trengo.com) to €0.40 (help center) per minute of voice AI agent plus call costs by country. At Aevia, AI and voice are included in the plan, up to its quota.",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Trengo covers SMS and TikTok, which Aevia Inbox doesn't offer, can send WhatsApp broadcasts (add-on), and is designed for larger teams answering together in one inbox, with AI journeys to build. Its voice agent advertises more than 70 languages. If your priority is a multichannel support team rather than an agent that acts on its own, Trengo is the better fit.",

        sourcesNote:
          "Sources checked on December 15, 2026: trengo.com/pricing, help.trengo.com (how to configure an AI Agent for voice, article updated November 10, 2026); trengo.com/products/ai-voice-agent recorded on December 13, 2026",
        lastVerified: "Verified on December 15, 2026",
        prixVerifiesLe: "2026-12-15",

        ctaTitle: "Want to see Aevia Inbox in action?",
        ctaBody: "We set up your agent with your real channels, your calendar and your processes — not a generic demo.",
        ctaButton: "Talk to us about your needs",
      },
    },
  },
];

/**
 * La canonique d'une page comparative : sa propre URL quand la langue a son
 * texte, sinon celle de la version française qu'elle affiche en repli.
 */
export function canoniqueVs(slug: string, locale: string, languesAvecTexte: string[]): string {
  const langue = languesAvecTexte.includes(locale) ? locale : "fr";
  return `https://aevia.services/${langue}/vs/${slug}`;
}

/*
  Langues INDEXABLES d'un comparatif (revue Fable, points 7 et 15, 14/12/2026).

  - Le français : les comparatifs d'origine, toujours indexables.
  - Une autre langue seulement si elle a son propre texte ET des prix relevés
    à une date écrite (`prixVerifiesLe`). Les versions anglaises ajoutées le
    13/12 reprenaient les prix relevés en juillet 2026 : elles restaient
    lisibles mais en `noindex`, hors plan de site et hors hreflang, tant que
    les prix n'ont pas été relevés à nouveau. Trengo, relevé le 13/12, l'est.
  - Une langue sans texte (es, de, pt) sert le français en repli : `noindex`.
*/
export function languesIndexablesVs(entry: VsEntry): Locale[] {
  return (Object.keys(entry.copy) as Locale[]).filter(
    (l) => l === "fr" || Boolean(entry.copy[l]?.prixVerifiesLe)
  );
}

export function getVsEntry(slug: string): VsEntry | undefined {
  return VS_PAGES.find((e) => e.slug === slug);
}
