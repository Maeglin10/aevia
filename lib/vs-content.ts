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
 * Competitor facts were verified live in July 2026 via WebFetch/WebSearch against
 * each vendor's own pricing/help pages (intercom.com/pricing, zendesk.com/pricing,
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
        metaTitle: "Aevia vs Intercom — comparatif honnête (canaux, IA, prix 2026) | Aevia",
        metaDescription:
          "Intercom ou Aevia Inbox pour votre support client ? Comparatif factuel : canaux, agent IA (Fin vs agents Aevia), voix, tarifs vérifiés en juillet 2026.",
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
        tableSubtitle: "Vérifié sur intercom.com/pricing et la documentation produit en juillet 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Live chat, email, in-app inclus ; SMS, WhatsApp, téléphone en add-on à l'usage" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle (accueil, qualification, closing) sur tous les canaux, inclus dans l'abonnement", competitor: "Fin AI Agent — agent de résolution autonome mature, facturé séparément 0,99 $ par résolution" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, prise de réservation avec sync calendrier, commande envoyée au POS (HubRise, connecteur en cours de validation par HubRise)", competitor: "Fin Voice existe mais est réservé aux clients accompagnés par l'équipe commerciale Intercom — pas de self-service au moment de la vérification" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "À partir d'environ 29-39 $/siège/mois (Essential) + 0,99 $ par résolution Fin, en plus" },
          { label: "Complexité de mise en place", aevia: "Compte unique, pas de gestion de sièges par rôle, workflows métiers préconfigurés", competitor: "Système de ticketing complet à paramétrer (routing, inboxes d'équipe, automatisations) — pensé pour un onboarding accompagné" },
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
        pricingSubtitle: "Prix publics constatés en juillet 2026 — à reconfirmer avant devis, les tarifs SaaS évoluent souvent.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "Intercom",
        pricingCompetitor: [
          { plan: "Essential", price: "≈ 29-39 $/siège/mois", note: "annuel / mensuel, 1 siège minimum" },
          { plan: "Advanced", price: "≈ 85-99 $/siège/mois", note: "+ 20 sièges Lite offerts" },
          { plan: "Expert", price: "≈ 132-139 $/siège/mois", note: "+ 50 sièges Lite offerts, SSO, HIPAA" },
        ],
        pricingNote:
          "Sur toutes les formules Intercom, Fin AI Agent est facturé en plus : 0,99 $ par résolution. Les forfaits Aevia incluent un quota de messages et/ou de minutes de voix, sans facturation à la résolution.",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Intercom propose un véritable système de ticketing multi-agents avec routing, SLA et inboxes d'équipe — Aevia Inbox n'a pas vocation à remplacer un helpdesk d'entreprise. Aevia Inbox n'a pas non plus d'application dans votre produit (messagerie in-app) ni de canal SMS entrant : si votre support passe par là, Intercom est plus adapté.",

        sourcesNote:
          "Sources vérifiées : intercom.com/pricing, intercom.com/help (Fin AI Agent, Fin Voice), recherche web juillet 2026.",
        lastVerified: "Vérifié en juillet 2026",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Intercom — an honest comparison (channels, AI, 2026 pricing) | Aevia",
        metaDescription:
          "Intercom or Aevia Inbox for customer support? A factual comparison of channels, AI agents (Fin vs Aevia's agents), voice and pricing checked in July 2026.",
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
        tableSubtitle: "Checked against intercom.com/pricing and the product documentation in July 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Live chat, email and in-app included; SMS, WhatsApp and phone as usage-based add-ons" },
          { label: "AI agent", aevia: "Role-based autonomous agents (front desk, qualification, closing) across every channel, included in the subscription", competitor: "Fin AI Agent — a mature autonomous resolution agent, billed separately at $0.99 per resolution" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS (HubRise; connector being validated by HubRise)", competitor: "Fin Voice exists but is reserved for customers working with Intercom's sales team — no self-serve option at the time of checking" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "From roughly $29-39/seat/month (Essential), plus $0.99 per Fin resolution on top" },
          { label: "Setup complexity", aevia: "A single account, no per-role seat management, preconfigured business workflows", competitor: "A full ticketing system to configure (routing, team inboxes, automations) — designed for an assisted onboarding" },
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
        pricingSubtitle: "Public prices observed in July 2026 — confirm before quoting, SaaS pricing changes often.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "Intercom",
        pricingCompetitor: [
          { plan: "Essential", price: "≈ $29-39/seat/month", note: "annual / monthly billing, 1 seat minimum" },
          { plan: "Advanced", price: "≈ $85-99/seat/month", note: "+ 20 free Lite seats" },
          { plan: "Expert", price: "≈ $132-139/seat/month", note: "+ 50 free Lite seats, SSO, HIPAA" },
        ],
        pricingNote:
          "On every Intercom plan, Fin AI Agent is billed on top: $0.99 per resolution. Aevia plans include a quota of messages and/or voice minutes, with no per-resolution billing.",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Intercom offers a true multi-agent ticketing system with routing, SLAs and team inboxes — Aevia Inbox isn't meant to replace an enterprise helpdesk. Aevia Inbox also has no in-product (in-app) messenger and no inbound SMS channel: if your support runs through those, Intercom is the better fit.",

        sourcesNote:
          "Sources checked: intercom.com/pricing, intercom.com/help (Fin AI Agent, Fin Voice), web search, July 2026.",
        lastVerified: "Verified in July 2026",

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
        metaTitle: "Aevia vs Zendesk — comparatif honnête (canaux, IA, prix 2026) | Aevia",
        metaDescription:
          "Zendesk ou Aevia Inbox ? Comparatif factuel des canaux, de l'agent IA, de la voix et des tarifs vérifiés en juillet 2026 — sans dénigrement.",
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
        tableSubtitle: "Vérifié sur zendesk.com/pricing et le centre d'aide Zendesk en juillet 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Email, chat, messaging et voix (Zendesk Talk) inclus dès la formule Suite" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux", competitor: "« AI Agents » inclus à partir de Suite Team ; Copilot en add-on (~50 €/agent/mois)" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS", competitor: "Agents IA vocaux annoncés pour Zendesk Talk, mais en Early Access Program (EAP) — nécessite Zendesk Voice + l'add-on Advanced AI, pas encore en disponibilité générale au moment de la vérification" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "À partir de 19 €/agent/mois (Support Team, sans IA) ; IA à partir de 55 €/agent/mois (Suite Team)" },
          { label: "Complexité de mise en place", aevia: "Compte unique, pas de gestion par agent/rôle, workflows métiers préconfigurés", competitor: "Paramétrage de files, routing, SLA — outil conçu pour un déploiement accompagné par un admin" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous n'avez pas d'équipe support organisée en files/SLA et voulez qu'une IA traite directement les échanges",
          "Vous voulez une IA vocale disponible aujourd'hui, pas en accès anticipé réservé aux gros comptes",
          "Vous préférez un tarif par forfait plutôt que par siège + add-on Copilot séparé",
        ],
        chooseCompetitorTitle: "Choisissez Zendesk si…",
        chooseCompetitorPoints: [
          "Vous gérez une équipe support structurée avec plusieurs agents, des SLA et un besoin de reporting fin",
          "Vous voulez un ticketing d'entreprise éprouvé, avec IA ajoutée progressivement dessus",
          "Vous êtes prêt à attendre la disponibilité générale des agents IA vocaux (actuellement en EAP)",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics constatés en juillet 2026 — à reconfirmer avant devis.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "Zendesk",
        pricingCompetitor: [
          { plan: "Support Team", price: "19 €/agent/mois", note: "ticketing de base, sans IA" },
          { plan: "Suite Team", price: "55 €/agent/mois", note: "AI Agents inclus" },
          { plan: "Suite Professional", price: "115 €/agent/mois", note: "IVR, routing par compétences" },
          { plan: "Suite Enterprise + Copilot", price: "Sur devis", note: "IA vocale générative pour le téléphone" },
        ],
        pricingNote:
          "Zendesk facture par agent humain ; le coût total dépend donc de la taille de l'équipe. Aevia facture un forfait indépendant du nombre d'agents humains (puisqu'il n'y en a pas à gérer).",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Zendesk propose un système de ticketing d'entreprise complet (SLA, routing par compétences, reporting avancé) qu'Aevia Inbox ne cherche pas à répliquer. Si votre équipe compte plusieurs agents humains organisés en files, avec des engagements de délai à suivre et à mesurer, Zendesk reste l'outil fait pour ça.",

        sourcesNote:
          "Sources vérifiées : zendesk.com/pricing, zendesk.fr/pricing, support.zendesk.com (Announcing voice AI agents — EAP), recherche web juillet 2026.",
        lastVerified: "Vérifié en juillet 2026",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Zendesk — an honest comparison (channels, AI, 2026 pricing) | Aevia",
        metaDescription:
          "Zendesk or Aevia Inbox? A factual comparison of channels, AI agents, voice and pricing checked in July 2026 — no mudslinging.",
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
        tableSubtitle: "Checked against zendesk.com/pricing and the Zendesk help center in July 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Email, chat, messaging and voice (Zendesk Talk) included from the Suite plans" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel", competitor: "“AI Agents” included from Suite Team; Copilot as an add-on (~€50/agent/month)" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS", competitor: "Voice AI agents announced for Zendesk Talk, but in an Early Access Program (EAP) — requires Zendesk Voice plus the Advanced AI add-on, not generally available at the time of checking" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "From €19/agent/month (Support Team, no AI); AI from €55/agent/month (Suite Team)" },
          { label: "Setup complexity", aevia: "A single account, no per-agent or per-role management, preconfigured business workflows", competitor: "Queues, routing and SLAs to configure — a tool built for a rollout led by an admin" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You don't have a support team organized into queues and SLAs, and want AI to handle conversations directly",
          "You want voice AI available today, not in early access reserved for large accounts",
          "You prefer a flat plan over per-seat pricing plus a separate Copilot add-on",
        ],
        chooseCompetitorTitle: "Choose Zendesk if…",
        chooseCompetitorPoints: [
          "You run a structured support team with several agents, SLAs and a need for detailed reporting",
          "You want proven enterprise ticketing, with AI layered on top over time",
          "You're willing to wait for voice AI agents to reach general availability (currently in EAP)",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices observed in July 2026 — confirm before quoting.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "Zendesk",
        pricingCompetitor: [
          { plan: "Support Team", price: "€19/agent/month", note: "basic ticketing, no AI" },
          { plan: "Suite Team", price: "€55/agent/month", note: "AI Agents included" },
          { plan: "Suite Professional", price: "€115/agent/month", note: "IVR, skills-based routing" },
          { plan: "Suite Enterprise + Copilot", price: "Custom quote", note: "generative voice AI for the phone" },
        ],
        pricingNote:
          "Zendesk charges per human agent, so the total cost depends on the size of your team. Aevia charges a flat plan that doesn't depend on the number of human agents (since there are none to manage).",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Zendesk offers a complete enterprise ticketing system (SLAs, skills-based routing, advanced reporting) that Aevia Inbox doesn't try to replicate. If your team has several human agents organized into queues, with response-time commitments to track and measure, Zendesk remains the tool built for that.",

        sourcesNote:
          "Sources checked: zendesk.com/pricing, zendesk.fr/pricing, support.zendesk.com (Announcing voice AI agents — EAP), web search, July 2026.",
        lastVerified: "Verified in July 2026",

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
        metaTitle: "Aevia vs HubSpot Service Hub — comparatif honnête (prix 2026) | Aevia",
        metaDescription:
          "HubSpot Service Hub ou Aevia Inbox ? Comparatif factuel des canaux, de l'IA Breeze, de la voix et des tarifs vérifiés en juillet 2026.",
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
        tableSubtitle: "Vérifié sur hubspot.com/pricing/service en juillet 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Live chat, email, WhatsApp (plafonné à 1 000 messages/mois), Messenger, téléphone (minutes plafonnées par palier)" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux", competitor: "Breeze Customer Agent — facturation à la conversation résolue (0,50 $, 50 crédits) en plus du siège Pro/Enterprise" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS", competitor: "Canal voix pour Breeze Customer Agent annoncé en bêta au moment de la vérification — pas encore généralement disponible" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "Gratuit (2 utilisateurs, sans IA avancée) ; IA nécessite la formule Professional à partir de 90 $/siège/mois + frais d'onboarding" },
          { label: "Complexité de mise en place", aevia: "Compte unique, pas d'objet CRM à modéliser, workflows métiers préconfigurés", competitor: "Objet CRM complet à paramétrer ; frais d'onboarding 1 500 $ (Pro) à 3 500 $ (Enterprise), 10 sièges minimum en Enterprise" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous voulez une inbox IA autonome sans acheter (ou sans avoir déjà) tout l'écosystème CRM HubSpot",
          "Vous préférez une mise en service unique de 100 € aux frais d'onboarding de 1 500 à 3 500 $, et pas de minimum de 10 sièges comme en Enterprise",
          "Vous voulez un canal voix disponible aujourd'hui plutôt qu'en bêta",
        ],
        chooseCompetitorTitle: "Choisissez HubSpot si…",
        chooseCompetitorPoints: [
          "Vous utilisez déjà (ou prévoyez d'utiliser) HubSpot Marketing/Sales Hub et voulez tout centraliser dans le même CRM",
          "Vous avez besoin d'une modélisation CRM riche (pipelines, propriétés personnalisées, reporting croisé marketing/vente/service)",
          "Le budget d'onboarding et de sièges par agent n'est pas un frein pour votre organisation",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics constatés en juillet 2026 — à reconfirmer avant devis.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "HubSpot Service Hub",
        pricingCompetitor: [
          { plan: "Free", price: "0 $/mois", note: "2 utilisateurs, sans IA avancée" },
          { plan: "Starter", price: "≈ 15 $/siège/mois", note: "promo constatée 7-9 $/siège/mois" },
          { plan: "Professional", price: "≈ 90 $/siège/mois", note: "+ 1 500 $ d'onboarding" },
          { plan: "Enterprise", price: "≈ 150 $/siège/mois", note: "10 sièges minimum + 3 500 $ d'onboarding" },
        ],
        pricingNote:
          "Le prix HubSpot Service Hub affiché exclut les autres Hubs (Marketing, Sales) souvent nécessaires pour exploiter pleinement le CRM. Le tarif Aevia est autonome et complet dès l'entrée.",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Aevia n'est pas un CRM : pas de pipelines commerciaux, pas de modules marketing, pas de reporting croisé multi-hub. Si votre besoin dépasse le contact client (gestion de pipeline de vente complexe, marketing automation), HubSpot reste plus complet.",

        sourcesNote:
          "Sources vérifiées : hubspot.com/pricing/service, knowledge.hubspot.com (Breeze), recherche web juillet 2026.",
        lastVerified: "Vérifié en juillet 2026",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs HubSpot Service Hub — an honest comparison (2026 pricing) | Aevia",
        metaDescription:
          "HubSpot Service Hub or Aevia Inbox? A factual comparison of channels, Breeze AI, voice and pricing checked in July 2026.",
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
        tableSubtitle: "Checked against hubspot.com/pricing/service in July 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Live chat, email, WhatsApp (capped at 1,000 messages/month), Messenger, phone (minutes capped per tier)" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel", competitor: "Breeze Customer Agent — billed per resolved conversation ($0.50, 50 credits) on top of the Pro/Enterprise seat" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS", competitor: "A voice channel for Breeze Customer Agent was announced in beta at the time of checking — not yet generally available" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "Free (2 users, no advanced AI); AI requires the Professional plan, from $90/seat/month plus onboarding fees" },
          { label: "Setup complexity", aevia: "A single account, no CRM objects to model, preconfigured business workflows", competitor: "A full CRM object model to configure; onboarding fees from $1,500 (Pro) to $3,500 (Enterprise), 10-seat minimum on Enterprise" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You want an autonomous AI inbox without buying into (or already running) the whole HubSpot CRM ecosystem",
          "You prefer a one-time €100 setup fee to $1,500 to $3,500 in onboarding fees, and no 10-seat minimum as on Enterprise",
          "You want a voice channel available today rather than in beta",
        ],
        chooseCompetitorTitle: "Choose HubSpot if…",
        chooseCompetitorPoints: [
          "You already use (or plan to use) HubSpot Marketing/Sales Hub and want everything in the same CRM",
          "You need rich CRM modeling (pipelines, custom properties, cross-team marketing/sales/service reporting)",
          "Onboarding costs and per-agent seat pricing aren't a constraint for your organization",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices observed in July 2026 — confirm before quoting.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "HubSpot Service Hub",
        pricingCompetitor: [
          { plan: "Free", price: "$0/month", note: "2 users, no advanced AI" },
          { plan: "Starter", price: "≈ $15/seat/month", note: "promo observed at $7-9/seat/month" },
          { plan: "Professional", price: "≈ $90/seat/month", note: "+ $1,500 onboarding" },
          { plan: "Enterprise", price: "≈ $150/seat/month", note: "10-seat minimum + $3,500 onboarding" },
        ],
        pricingNote:
          "The listed HubSpot Service Hub price excludes the other Hubs (Marketing, Sales) often needed to get full value from the CRM. Aevia's pricing is standalone and complete from the entry plan.",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Aevia is not a CRM: no sales pipelines, no marketing modules, no cross-hub reporting. If your needs go beyond customer contact (managing a complex sales pipeline, marketing automation), HubSpot remains more complete.",

        sourcesNote:
          "Sources checked: hubspot.com/pricing/service, knowledge.hubspot.com (Breeze), web search, July 2026.",
        lastVerified: "Verified in July 2026",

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
        metaTitle: "Aevia vs Manychat — comparatif honnête (canaux, IA, prix 2026) | Aevia",
        metaDescription:
          "Manychat ou Aevia Inbox ? Comparatif factuel : automatisation marketing vs agent IA support, canaux, voix, tarifs vérifiés en juillet 2026.",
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
        tableSubtitle: "Vérifié sur manychat.com/pricing et help.manychat.com en juillet 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Instagram, Messenger, WhatsApp, SMS, Telegram, TikTok, email — tous déjà disponibles, sans voix/téléphone" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux", competitor: "Automatisation par flux visuels (scénarios/mots-clés) par défaut ; comportement IA conversationnel via l'add-on « Manychat AI » (+29 $/mois)" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS", competitor: "Aucune fonctionnalité voix/téléphone au moment de la vérification" },
          { label: "Tarif d'entrée", aevia: `${INBOX_TARIF_ENTREE} ; prix indépendant du nombre de contacts`, competitor: "Gratuit (25 contacts actifs) ; Essential à partir de 14 $/mois (250 contacts) — le prix grimpe avec le nombre de contacts actifs" },
          { label: "Complexité de mise en place", aevia: "Compte unique, workflows métiers préconfigurés (réservation, qualification)", competitor: "Builder de flux à construire soi-même (glisser-déposer), rapide à démarrer mais demande du temps pour des scénarios avancés" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous avez besoin d'un canal voix/téléphone — Manychat n'en propose pas",
          "Vous voulez un agent IA autonome par défaut plutôt que de construire des scénarios et payer un add-on IA séparé",
          "Vous ne voulez pas que votre facture grimpe avec le nombre de contacts actifs",
        ],
        chooseCompetitorTitle: "Choisissez Manychat si…",
        chooseCompetitorPoints: [
          "Votre priorité est la diffusion marketing et la capture de leads sur Instagram/WhatsApp/Messenger, pas le support",
          "Vous voulez garder un contrôle visuel fin sur chaque scénario de conversation (builder de flux)",
          "Vous avez besoin de TikTok ou Telegram, non couverts par Aevia Inbox",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics constatés en juillet 2026 — à reconfirmer avant devis.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "Manychat",
        pricingCompetitor: [
          { plan: "Free", price: "0 $/mois", note: "25 contacts actifs, 2 canaux max" },
          { plan: "Essential", price: "à partir de 14 $/mois", note: "250 contacts actifs" },
          { plan: "Pro", price: "à partir de 29 $/mois", note: "2 500 contacts, WhatsApp inclus, add-on IA +29 $/mois" },
          { plan: "Business", price: "à partir de 69 $/mois", note: "7 500 contacts, tous canaux" },
        ],
        pricingNote:
          "Manychat facture au nombre de « contacts actifs » : la facture augmente mécaniquement avec votre audience. Aevia facture un forfait fixe par palier de volume (messages ou minutes de voix), indépendant du nombre de contacts.",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Manychat couvre aussi SMS, Telegram et TikTok, qu'Aevia Inbox ne propose pas, et sait diffuser des campagnes et des séquences marketing à toute une audience — Aevia Inbox répond aux messages entrants, il ne fait pas de diffusion. Si la diffusion marketing multi-canal est votre priorité n°1, Manychat a une avance réelle.",

        sourcesNote:
          "Sources vérifiées : manychat.com/pricing, help.manychat.com (choix de formule), recherche web juillet 2026.",
        lastVerified: "Vérifié en juillet 2026",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Manychat — an honest comparison (channels, AI, 2026 pricing) | Aevia",
        metaDescription:
          "Manychat or Aevia Inbox? A factual comparison: marketing automation vs an AI support agent, channels, voice and pricing checked in July 2026.",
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
        tableSubtitle: "Checked against manychat.com/pricing and help.manychat.com in July 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Instagram, Messenger, WhatsApp, SMS, Telegram, TikTok, email — all available today, no voice/phone" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel", competitor: "Visual flow automation (scenarios/keywords) by default; conversational AI behavior through the “Manychat AI” add-on (+$29/month)" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS", competitor: "No voice/phone features at the time of checking" },
          { label: "Starting price", aevia: `${INBOX_TARIF_ENTREE_EN}; price independent of your number of contacts`, competitor: "Free (25 active contacts); Essential from $14/month (250 contacts) — the price climbs with your number of active contacts" },
          { label: "Setup complexity", aevia: "A single account, preconfigured business workflows (bookings, qualification)", competitor: "A flow builder you set up yourself (drag and drop) — quick to start, but advanced scenarios take time" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You need a voice/phone channel — Manychat doesn't offer one",
          "You want an autonomous AI agent by default, instead of building scenarios and paying for a separate AI add-on",
          "You don't want your bill to grow with your number of active contacts",
        ],
        chooseCompetitorTitle: "Choose Manychat if…",
        chooseCompetitorPoints: [
          "Your priority is marketing broadcasts and lead capture on Instagram/WhatsApp/Messenger, not support",
          "You want fine-grained visual control over every conversation scenario (flow builder)",
          "You need TikTok or Telegram, which Aevia Inbox doesn't cover",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices observed in July 2026 — confirm before quoting.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "Manychat",
        pricingCompetitor: [
          { plan: "Free", price: "$0/month", note: "25 active contacts, 2 channels max" },
          { plan: "Essential", price: "from $14/month", note: "250 active contacts" },
          { plan: "Pro", price: "from $29/month", note: "2,500 contacts, WhatsApp included, AI add-on +$29/month" },
          { plan: "Business", price: "from $69/month", note: "7,500 contacts, all channels" },
        ],
        pricingNote:
          "Manychat charges by “active contacts”: your bill grows automatically with your audience. Aevia charges a fixed plan per volume tier (messages or voice minutes), independent of your number of contacts.",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Manychat also covers SMS, Telegram and TikTok, which Aevia Inbox doesn't offer, and can broadcast campaigns and marketing sequences to an entire audience — Aevia Inbox answers inbound messages; it doesn't do broadcasts. If multichannel marketing broadcasts are your #1 priority, Manychat has a real lead.",

        sourcesNote:
          "Sources checked: manychat.com/pricing, help.manychat.com (choosing a plan), web search, July 2026.",
        lastVerified: "Verified in July 2026",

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
        metaTitle: "Aevia vs Respond.io — comparatif honnête (canaux, IA, prix 2026) | Aevia",
        metaDescription:
          "Respond.io ou Aevia Inbox ? Comparatif factuel des canaux, des agents IA (voix incluse), et des tarifs vérifiés en juillet 2026.",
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
          "Respond.io est une plateforme de messagerie multi-canal pensée pour des équipes B2C à fort volume (WhatsApp, Instagram, Messenger, SMS, Telegram, Viber, LINE). Elle a ajouté en 2026 un agent IA vocal — une avancée réelle qui la rapproche d'Aevia sur ce terrain précis.",

        tableTitle: "Comparatif fonctionnel",
        tableSubtitle: "Vérifié sur respond.io/pricing et respond.io/help en juillet 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "WhatsApp, Instagram, Messenger, SMS, Telegram, email, Viber, LINE — tous déjà disponibles" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux, dès l'entrée de gamme", competitor: "AI Agents avec actions CRM/API à partir de la formule Growth (159 $/mois) ; AI Prompts/Assist sur toutes les formules" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS — chaque minute décomptée du quota de la formule", competitor: "Voice AI Agent réel, disponible dès la formule Advanced (279 $/mois), 32 langues (ElevenLabs) — mais chaque appel est plafonné à 3 minutes et un humain ne peut pas reprendre la main en cours d'appel" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "À partir de 79 $/mois (Starter, sans agents IA) ; agents IA à partir de 159 $/mois (Growth), voix à partir de 279 $/mois (Advanced)" },
          { label: "Complexité de mise en place", aevia: "Compte unique, workflows métiers préconfigurés (réservation, qualification)", competitor: "Builder de workflows/actions IA à configurer — plus flexible mais plus de paramétrage nécessaire" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous voulez un agent IA vocal dès l'entrée de gamme, sans devoir monter jusqu'à la formule à 279 $/mois",
          "Vos appels dépassent régulièrement 3 minutes (réservation détaillée, prise de commande complexe) — Respond.io plafonne chaque appel IA à 3 minutes",
          "Vous voulez un lien natif entre la voix et un système métier (agenda, point de vente) plutôt qu'un agent vocal généraliste",
        ],
        chooseCompetitorTitle: "Choisissez Respond.io si…",
        chooseCompetitorPoints: [
          "Vous avez besoin de Telegram, Viber, LINE ou du SMS — Aevia Inbox ne les propose pas",
          "Vous gérez un volume de contacts élevé et voulez une tarification à contacts actifs illimités plutôt que par palier de fonctionnalités",
          "Un plafond de 3 minutes par appel IA est acceptable pour votre cas d'usage (support rapide plutôt que réservation détaillée)",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics constatés en juillet 2026 — à reconfirmer avant devis.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE,
        pricingAevia: INBOX_TARIFS,
        pricingCompetitorLabel: "Respond.io",
        pricingCompetitor: [
          { plan: "Starter", price: "79 $/mois", note: "contacts actifs illimités, sans agents IA" },
          { plan: "Growth", price: "159 $/mois", note: "AI Agents inclus" },
          { plan: "Advanced", price: "279 $/mois", note: "Voice AI Agent inclus, appels plafonnés à 3 min" },
          { plan: "Enterprise", price: "Sur devis", note: "utilisateurs et API illimités" },
        ],
        pricingNote:
          "Chez Respond.io, la voix IA n'est disponible qu'à partir de 279 $/mois. Chez Aevia, la voix est incluse dès la formule d'entrée à 79 €/mois (200 minutes en voix seule).",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Respond.io couvre aujourd'hui huit canaux de messagerie, dont Telegram, Viber, LINE et le SMS, qu'Aevia Inbox ne propose pas, avec une tarification à contacts illimités. Sur la largeur de couverture canaux, Respond.io a une avance réelle et vérifiable.",

        sourcesNote:
          "Sources vérifiées : respond.io/pricing, respond.io/help (AI Agent Actions, Handle Calls), respond.io/blog (Voice AI Agents), recherche web juillet 2026.",
        lastVerified: "Vérifié en juillet 2026",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Respond.io — an honest comparison (channels, AI, 2026 pricing) | Aevia",
        metaDescription:
          "Respond.io or Aevia Inbox? A factual comparison of channels, AI agents (voice included) and pricing checked in July 2026.",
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
          "Respond.io is a multichannel messaging platform built for high-volume B2C teams (WhatsApp, Instagram, Messenger, SMS, Telegram, Viber, LINE). In 2026 it added a voice AI agent — a real step forward that brings it closer to Aevia on this specific front.",

        tableTitle: "Feature comparison",
        tableSubtitle: "Checked against respond.io/pricing and respond.io/help in July 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "WhatsApp, Instagram, Messenger, SMS, Telegram, email, Viber, LINE — all available today" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel, from the entry tier", competitor: "AI Agents with CRM/API actions from the Growth plan ($159/month); AI Prompts/Assist on every plan" },
          { label: "AI voice / phone", aevia: "Native voice agent: real-time availability, bookings synced to your calendar, orders sent to your POS — every minute counted against your plan's quota", competitor: "A real Voice AI Agent, available from the Advanced plan ($279/month), 32 languages (ElevenLabs) — but each call is capped at 3 minutes and a human can't take over mid-call" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "From $79/month (Starter, no AI agents); AI agents from $159/month (Growth), voice from $279/month (Advanced)" },
          { label: "Setup complexity", aevia: "A single account, preconfigured business workflows (bookings, qualification)", competitor: "A workflow and AI-action builder to configure — more flexible, but more setup required" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You want a voice AI agent from the entry plan, without moving up to the $279/month plan",
          "Your calls regularly run past 3 minutes (detailed bookings, complex orders) — Respond.io caps every AI call at 3 minutes",
          "You want voice natively connected to a business system (calendar, point of sale) rather than a general-purpose voice agent",
        ],
        chooseCompetitorTitle: "Choose Respond.io if…",
        chooseCompetitorPoints: [
          "You need Telegram, Viber, LINE or SMS — Aevia Inbox doesn't offer them",
          "You handle a high volume of contacts and want pricing with unlimited active contacts rather than feature-based tiers",
          "A 3-minute cap per AI call works for your use case (quick support rather than detailed bookings)",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices observed in July 2026 — confirm before quoting.",
        pricingAeviaLabel: INBOX_TARIFS_LIBELLE_EN,
        pricingAevia: INBOX_TARIFS_EN,
        pricingCompetitorLabel: "Respond.io",
        pricingCompetitor: [
          { plan: "Starter", price: "$79/month", note: "unlimited active contacts, no AI agents" },
          { plan: "Growth", price: "$159/month", note: "AI Agents included" },
          { plan: "Advanced", price: "$279/month", note: "Voice AI Agent included, calls capped at 3 min" },
          { plan: "Enterprise", price: "Custom quote", note: "unlimited users and API" },
        ],
        pricingNote:
          "At Respond.io, voice AI is only available from $279/month. At Aevia, voice is included from the entry plan at €79/month (200 minutes on voice only).",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Respond.io covers eight messaging channels today, including Telegram, Viber, LINE and SMS, which Aevia Inbox doesn't offer, with unlimited-contact pricing. On breadth of channel coverage, Respond.io has a real, verifiable lead.",

        sourcesNote:
          "Sources checked: respond.io/pricing, respond.io/help (AI Agent Actions, Handle Calls), respond.io/blog (Voice AI Agents), web search, July 2026.",
        lastVerified: "Verified in July 2026",

        ctaTitle: "Want to see Aevia Inbox in action?",
        ctaBody: "We set up your agent with your real channels, your calendar and your processes — not a generic demo.",
        ctaButton: "Talk to us about your needs",
      },
    },
  },

  // ── 6. Trengo ────────────────────────────────────────────────────────────
  /*
    Relevé EN DIRECT le 13/12/2026 (WebFetch) : trengo.com/pricing (grille en
    euros, prix annuel/mensuel, add-ons), trengo.com/products/ai-voice-agent,
    help.trengo.com « how to configure and set up an AI agent for voice »
    (mis à jour le 10/11/2026 : 0,40 €/minute, canal Trengo Voice requis).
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
        metaTitle: "Aevia vs Trengo — comparatif honnête (canaux, IA, voix, prix 2026) | Aevia",
        metaDescription:
          "Trengo ou Aevia Inbox ? Comparatif factuel des canaux, de l'agent IA, de la voix et des tarifs vérifiés le 13 décembre 2026.",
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
        tableSubtitle: "Vérifié sur trengo.com/pricing, la page produit de l'agent vocal et help.trengo.com le 13 décembre 2026.",
        tableRows: [
          { label: "Canaux", aevia: INBOX_CANAUX, competitor: "Email, WhatsApp (API officielle, incluse dans toutes les formules), Instagram, Messenger, chat du site, SMS, TikTok ; téléphone via l'add-on Voice" },
          { label: "Agent IA", aevia: "Agents autonomes par rôle inclus dans le forfait, sur tous les canaux", competitor: "AI Agent : « Playground only » sur Base ; chaque conversation traitée par l'IA ajoute 0,30 € (0,25 € en annuel) — la page tarifs ne dit pas en toutes lettres ce que Boost et Pro incluent" },
          { label: "Voix / téléphone IA", aevia: "Agent vocal natif en production : disponibilité en temps réel, réservation avec sync calendrier, commande envoyée au POS — chaque minute décomptée du quota de la formule", competitor: "Agent vocal IA (marqué « New ») : répond aux appels entrants, FAQ, qualification, routage, passe la main à un humain, 70+ langues annoncées. Nécessite l'add-on Voice (59 €/mois) et coûte 0,40 €/minute ; réservation et prise de commande non décrites" },
          { label: "Tarif d'entrée", aevia: INBOX_TARIF_ENTREE, competitor: "119 €/mois en annuel (149 € en mensuel), formule Base : 3 utilisateurs, 1 200 conversations par an" },
          { label: "Complexité de mise en place", aevia: "Compte unique, workflows métiers préconfigurés (réservation, qualification)", competitor: "Boîte partagée d'équipe avec utilisateurs, règles et parcours IA à configurer ; essai gratuit proposé" },
        ],

        chooseTitle: "Comment choisir",
        chooseAeviaTitle: "Choisissez Aevia si…",
        chooseAeviaPoints: [
          "Vous voulez la voix comprise dans le forfait, plutôt qu'un add-on à 59 €/mois plus 0,40 € par minute d'agent IA",
          "Vous voulez un agent vocal qui prend une réservation ou une commande, relié à l'agenda et au point de vente",
          "Vous êtes une petite structure : la formule d'entrée Aevia est à 79 €/mois, contre 119 €/mois en annuel chez Trengo",
        ],
        chooseCompetitorTitle: "Choisissez Trengo si…",
        chooseCompetitorPoints: [
          "Plusieurs personnes répondent aux clients et ont besoin d'une vraie boîte partagée (jusqu'à 20 utilisateurs inclus en Pro)",
          "Vous avez besoin du SMS, de TikTok ou de diffusions WhatsApp (add-on), qu'Aevia Inbox ne propose pas",
          "Votre agent vocal doit surtout répondre aux questions et router les appels, dans plus de 70 langues",
        ],

        pricingTitle: "Tarifs vérifiés",
        pricingSubtitle: "Prix publics constatés sur trengo.com le 13 décembre 2026 — à reconfirmer avant devis.",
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
          "Chez Trengo, plusieurs postes s'ajoutent à la formule : conversations supplémentaires (18 € les 100, 15 € en annuel), supplément IA de 0,30 € par conversation (0,25 € en annuel), add-on Voice à 59 €/mois, puis 0,40 € par minute d'agent vocal IA et le coût des appels selon le pays. Chez Aevia, IA et voix sont dans le forfait, dans la limite du quota.",

        gapTitle: "Ce qu'Aevia ne fait pas (encore)",
        gapBody:
          "Trengo couvre le SMS et TikTok, qu'Aevia Inbox ne propose pas, sait diffuser des messages WhatsApp en masse (add-on) et est conçu pour une équipe nombreuse qui répond à plusieurs dans une même boîte, avec des parcours IA à construire. Son agent vocal annonce plus de 70 langues. Si votre priorité est une équipe support multicanale plutôt qu'un agent qui agit seul, Trengo est plus adapté.",

        sourcesNote:
          "Sources vérifiées le 13 décembre 2026 : trengo.com/pricing, trengo.com/products/ai-voice-agent, help.trengo.com (configurer un AI Agent pour la voix, article mis à jour le 10 novembre 2026)",
        lastVerified: "Vérifié le 13 décembre 2026",
        prixVerifiesLe: "2026-12-13",

        ctaTitle: "Envie de voir Aevia Inbox en action ?",
        ctaBody: "On configure votre agent avec vos vrais canaux, votre agenda et vos process — pas une démo générique.",
        ctaButton: "Discuter de votre besoin",
      },
      en: {
        metaTitle: "Aevia vs Trengo — an honest comparison (channels, AI, voice, 2026 pricing) | Aevia",
        metaDescription:
          "Trengo or Aevia Inbox? A factual comparison of channels, AI agent, voice and pricing checked on December 13, 2026.",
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
        tableSubtitle: "Checked against trengo.com/pricing, the voice agent product page and help.trengo.com on December 13, 2026.",
        tableRows: [
          { label: "Channels", aevia: INBOX_CANAUX_EN, competitor: "Email, WhatsApp (official API, included on every plan), Instagram, Messenger, website chat, SMS, TikTok; phone through the Voice add-on" },
          { label: "AI agent", aevia: "Role-based autonomous agents included in the plan, across every channel", competitor: "AI Agent: “Playground only” on Base; each conversation handled by AI adds €0.30 (€0.25 billed annually) — the pricing page doesn't spell out in words what Boost and Pro include" },
          { label: "AI voice / phone", aevia: "Native voice agent in production: real-time availability, bookings synced to your calendar, orders sent to your POS — every minute counted against your plan's quota", competitor: "Voice AI agent (labeled “New”): answers inbound calls, FAQs, qualification, routing, hands off to a human, 70+ languages advertised. Requires the Voice add-on (€59/month) and costs €0.40/minute; bookings and order taking are not described" },
          { label: "Starting price", aevia: INBOX_TARIF_ENTREE_EN, competitor: "€119/month billed annually (€149 monthly), Base plan: 3 users, 1,200 conversations per year" },
          { label: "Setup complexity", aevia: "A single account, preconfigured business workflows (bookings, qualification)", competitor: "A shared team inbox with users, rules and AI journeys to configure; free trial offered" },
        ],

        chooseTitle: "How to choose",
        chooseAeviaTitle: "Choose Aevia if…",
        chooseAeviaPoints: [
          "You want voice included in your plan, rather than a €59/month add-on plus €0.40 per minute of AI agent",
          "You want a voice agent that takes a booking or an order, connected to your calendar and point of sale",
          "You're a small business: Aevia's entry plan is €79/month, versus €119/month billed annually at Trengo",
        ],
        chooseCompetitorTitle: "Choose Trengo if…",
        chooseCompetitorPoints: [
          "Several people answer customers and need a true shared inbox (up to 20 users included on Pro)",
          "You need SMS, TikTok or WhatsApp broadcasts (add-on), which Aevia Inbox doesn't offer",
          "Your voice agent mainly needs to answer questions and route calls, in more than 70 languages",
        ],

        pricingTitle: "Verified pricing",
        pricingSubtitle: "Public prices observed on trengo.com on December 13, 2026 — confirm before quoting.",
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
          "At Trengo, several items add up on top of the plan: extra conversations (€18 per 100, €15 billed annually), an AI surcharge of €0.30 per conversation (€0.25 billed annually), the Voice add-on at €59/month, then €0.40 per minute of voice AI agent plus call costs by country. At Aevia, AI and voice are included in the plan, up to its quota.",

        gapTitle: "What Aevia doesn't do (yet)",
        gapBody:
          "Trengo covers SMS and TikTok, which Aevia Inbox doesn't offer, can send WhatsApp broadcasts (add-on), and is designed for larger teams answering together in one inbox, with AI journeys to build. Its voice agent advertises more than 70 languages. If your priority is a multichannel support team rather than an agent that acts on its own, Trengo is the better fit.",

        sourcesNote:
          "Sources checked on December 13, 2026: trengo.com/pricing, trengo.com/products/ai-voice-agent, help.trengo.com (how to configure an AI Agent for voice, article updated November 10, 2026)",
        lastVerified: "Verified on December 13, 2026",
        prixVerifiesLe: "2026-12-13",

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
    13/12 reprenaient les prix relevés en juillet 2026 : elles restent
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
