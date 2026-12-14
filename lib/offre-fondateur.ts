/*
  Offre « Commerce fondateur » — annonce publique du 13/12/2026.

  D'OÙ VIENT CHAQUE FAIT (ne rien ajouter qui ne soit pas listé ici) :
  - CGV Aevia Inbox, article 6 « Durée et résiliation », dernier paragraphe
    (skybot-inbox `skybot-inbox-ui/src/lib/legal/legal-docs.fr.ts`) :
      (a) garantie « satisfait ou remboursé » portée de 14 à 30 jours
          calendaires suivant le premier paiement, aux mêmes conditions ;
      (b) UN SEUL avantage au choix, à la souscription : frais de mise en
          service offerts, OU site Aevia Launch offert jusqu'à la formule
          Essentiel incluse, livré une fois la garantie écoulée sans demande
          de remboursement ; domaine, maintenance et options aux conditions
          de Launch ; ni cumulables ni convertibles en argent ;
      « dans la limite des places annoncées ».
  - Arbitrage du 14/12/2026 (revue Fable, point 10) : rien dans le produit ne
    porte l'offre (aucun code promo, aucun compteur de places). Parcours
    UNIQUE = écrire ou appeler AVANT de souscrire ; un abonnement pris seul en
    ligne n'y donne pas droit. Pas de `LimitedAvailability` dans le JSON-LD.
    Le site offert = un site vitrine de niveau Launch Essentiel ; la
    réservation en ligne relève de Launch Pro (lib/geo/faitsAevia.ts de
    skylaunch) et n'est pas comprise.
  - Décision de Valentin du 2026-11-20 (mémoire
    project-decisions-paliers-prospection-2026-11-20) : 10 places par ville
    et par segment. Annonce publique pour les restaurants demandée le
    13/12/2026.
  - PAS de « prix garanti 12 mois » : absent de l'article 6 des CGV et sans
    feu vert explicite, retiré le 13/12/2026. L'offre publique = l'article 6,
    rien de plus ; le test le garde.
  - Prix inchangés : `INBOX_TARIFS` (lib/vs-content.ts), mise en service
    100 € (page Tarifs d'Inbox), Launch Essentiel 599 € et maintenance
    20 €/mois (llms.txt de Launch, lu le 13/12/2026).

  Aucun autre avantage, aucun autre chiffre. Le test
  tests/offre-fondateur.test.mjs vérifie que chaque langue porte les mêmes
  nombres que le français et aucun autre.
*/

export const LANGUES_OFFRE = ["fr", "en", "es", "de", "pt"] as const;
export type LangueOffre = (typeof LANGUES_OFFRE)[number];

export const CHEMIN_OFFRE = "founder-offer";
export const DATE_ANNONCE = "2026-12-13";

/** Faits chiffrés, une seule fois. */
export const FAITS_OFFRE = {
  garantieJours: 30,
  garantieStandardJours: 14,
  placesParVille: 10,
  miseEnServiceEur: 100,
  launchEssentielEur: 599,
  maintenanceLaunchEurMois: 20,
} as const;

/** Inbox n'a pas d'allemand ; le portugais du hub est brésilien. */
const LANGUE_INBOX: Record<LangueOffre, string> = { fr: "fr", en: "en", es: "es", de: "en", pt: "pt-br" };
export const urlTarifsInbox = (l: LangueOffre) => `https://inbox.aevia.services/${LANGUE_INBOX[l]}/pricing`;
export const urlCgvInbox = (l: LangueOffre) => `https://inbox.aevia.services/${LANGUE_INBOX[l]}/legal/terms`;

export interface TexteOffre {
  titreMeta: string;
  descriptionMeta: string;
  badge: string;
  h1: string;
  intro: string;
  dateLabel: string;
  avantagesTitre: string;
  avantages: { titre: string; texte: string }[];
  choixTitre: string;
  choix: { titre: string; texte: string }[];
  choixNote: string;
  placesTitre: string;
  placesTexte: string;
  prixTitre: string;
  prixTexte: string;
  formules: { plan: string; prix: string; note: string }[];
  prixLien: string;
  restoTitre: string;
  resto: string[];
  restoNote: string;
  commentTitre: string;
  comment: string[];
  boutonContact: string;
  conditionsTitre: string;
  conditions: string[];
  cgvLien: string;
  faqTitre: string;
  faq: { q: string; a: string }[];
  /** Bandeau de l'accueil. */
  bandeauTitre: string;
  bandeauTexte: string;
  bandeauBouton: string;
  /** Lien du pied de page. */
  lienPied: string;
  /** Nom de l'offre dans le JSON-LD. */
  nomOffre: string;
}

export const TEXTES_OFFRE: Record<LangueOffre, TexteOffre> = {
  fr: {
    titreMeta: "Offre Commerce fondateur pour les restaurants — Aevia Inbox",
    descriptionMeta:
      "Restaurants : 10 places par ville. Garantie 30 jours satisfait ou remboursé, au choix la mise en service offerte (100 €) ou un site Aevia Launch offert. Prix des formules inchangés, dès 79 €/mois.",
    badge: "Offre Commerce fondateur · restaurants",
    h1: "Offre Commerce fondateur pour les restaurants",
    intro:
      "Aevia Inbox répond à vos clients au téléphone, sur WhatsApp, Instagram, Messenger, par e-mail et sur le chat de votre site, jour et nuit. Pour les premiers restaurants qui nous font confiance, nous ajoutons deux engagements écrits. Les prix des formules ne changent pas.",
    dateLabel: "Annoncée le 13 décembre 2026",
    avantagesTitre: "Ce que vous obtenez",
    avantages: [
      {
        titre: "30 jours satisfait ou remboursé",
        texte:
          "Au lieu de 14 jours : vous pouvez demander le remboursement dans les 30 jours calendaires qui suivent votre premier paiement, sans vous justifier, par e-mail. Une personne d'Aevia traite la demande ; le premier mois et, le cas échéant, la mise en service sont remboursés.",
      },
      {
        titre: "Un avantage au choix",
        texte: "Vous choisissez avec nous, avant de souscrire, l'un des deux avantages ci-dessous. Un seul.",
      },
    ],
    choixTitre: "Les deux avantages possibles",
    choix: [
      {
        titre: "Mise en service offerte",
        texte:
          "Les 100 € de mise en service ne vous sont pas facturés : connexion de vos canaux et configuration de votre agent (carte, horaires, réservations).",
      },
      {
        titre: "Un site Aevia Launch offert",
        texte:
          "Un site vitrine pour votre restaurant, de niveau Aevia Launch Essentiel (599 €) : site complet, SEO local, formulaire de contact, certificat SSL. La réservation en ligne relève de la formule Launch Pro et n'est pas comprise. Livré une fois la période de garantie de 30 jours écoulée sans demande de remboursement. Le nom de domaine, la maintenance (20 €/mois) et les options restent aux conditions d'Aevia Launch.",
      },
    ],
    choixNote: "Les deux avantages ne se cumulent pas et ne s'échangent pas contre de l'argent.",
    placesTitre: "10 places par ville",
    placesTexte:
      "L'offre est limitée à 10 commerces par ville et par secteur d'activité. Cette annonce concerne les restaurants, partout dans le monde : la facturation se fait en euros, ou en dollars américains hors zone euro, pour le même montant.",
    prixTitre: "Les prix ne changent pas",
    prixTexte:
      "Mêmes formules, mêmes prix que pour tout le monde. Le prix est le même en messages seuls, en voix seule ou avec les deux : seul le volume inclus change. Sans engagement.",
    formules: [
      { plan: "Starter", prix: "79 €/mois", note: "1 utilisateur · 2 000 messages, ou 200 min de voix, ou 1 000 messages + 100 min" },
      { plan: "Growth", prix: "99 €/mois", note: "3 utilisateurs · 4 000 messages, ou 400 min, ou 2 000 messages + 200 min" },
      { plan: "Pro", prix: "199 €/mois", note: "5 utilisateurs · 8 000 messages, ou 800 min, ou 4 000 messages + 400 min" },
      { plan: "Business", prix: "399 €/mois", note: "15 utilisateurs · 16 000 messages, ou 1 600 min, ou 8 000 messages + 800 min" },
      { plan: "Scale", prix: "999 €/mois", note: "Utilisateurs illimités · 40 000 messages, ou 4 000 min, ou 20 000 messages + 2 000 min" },
    ],
    prixLien: "Voir la page Tarifs d'Aevia Inbox",
    restoTitre: "Ce qu'Aevia Inbox fait pour un restaurant",
    resto: [
      "Au téléphone, une ligne IA dédiée décroche, vérifie vos créneaux et enregistre la réservation dans votre agenda.",
      "Elle prend aussi une commande à emporter à partir de votre carte, relit le récapitulatif au client et attend son accord. Le paiement se fait au retrait ou à la livraison.",
      "Sur WhatsApp, Instagram, Messenger, par e-mail et sur le chat de votre site, la même IA répond aux questions courantes : horaires, adresse, carte, réservation.",
      "Les allergies, les plaintes et les remboursements sont transmis à une personne : l'IA ne devine pas.",
    ],
    restoNote: "Tout est dans une seule boîte de réception, avec l'historique de chaque client.",
    commentTitre: "Comment en profiter",
    comment: [
      "Écrivez-nous ou appelez le +33 7 43 75 19 80 en mentionnant « Commerce fondateur », avant de souscrire.",
      "Nous vérifions qu'une place est libre dans votre ville et convenons avec vous de la formule et de l'avantage.",
      "Nous ouvrons votre compte avec l'avantage choisi. Un abonnement pris seul en ligne, sans nous avoir contactés, ne donne pas droit à l'offre.",
      "Nous configurons votre agent avec vos vrais horaires, votre carte et vos canaux.",
    ],
    boutonContact: "Écrivez-nous",
    conditionsTitre: "Conditions",
    conditions: [
      "Offre réservée aux nouveaux clients d'Aevia Inbox, dans la limite des places annoncées.",
      "La garantie vaut une seule fois par entreprise et ne s'applique ni aux renouvellements ni aux changements de formule.",
      "Le site Launch offert est livré après les 30 jours de garantie, si aucun remboursement n'a été demandé.",
    ],
    cgvLien: "Conditions générales d'Aevia Inbox, article 6",
    faqTitre: "Questions fréquentes",
    faq: [
      {
        q: "Qu'est-ce que l'offre Commerce fondateur d'Aevia ?",
        a: "Une offre pour les premiers restaurants clients d'Aevia Inbox : garantie satisfait ou remboursé portée à 30 jours après le premier paiement, un avantage au choix (mise en service de 100 € offerte, ou site vitrine Aevia Launch de niveau Essentiel offert, sans réservation en ligne). Limitée à 10 places par ville et par secteur.",
      },
      {
        q: "Les prix sont-ils différents avec cette offre ?",
        a: "Non. Les formules restent à 79, 99, 199, 399 et 999 € par mois. L'offre ajoute une garantie plus longue et un avantage au choix.",
      },
      {
        q: "Peut-on avoir la mise en service offerte et le site offert ?",
        a: "Non. Vous choisissez avec nous un seul des deux avantages, avant de souscrire. Ils ne s'échangent pas contre de l'argent.",
      },
      {
        q: "Comment se passe le remboursement ?",
        a: "Vous écrivez à valentinmilliand@aevia.services dans les 30 jours qui suivent votre premier paiement, sans vous justifier. Une personne d'Aevia traite la demande et rembourse le premier mois et la mise en service éventuelle sous 14 jours ; l'abonnement est résilié.",
      },
      {
        q: "L'offre est-elle réservée à la France ?",
        a: "Non. Elle est ouverte aux restaurants de tous les pays, dans la limite de 10 places par ville. Les prix sont en euros, ou en dollars américains hors zone euro pour le même montant.",
      },
      {
        q: "Aevia Inbox marche-t-il aussi pour une boutique en ligne ?",
        a: "Oui. Le chat se pose sur votre site, et l'IA répond aussi sur WhatsApp, Instagram, Messenger et par e-mail. Avec une boutique Shopify, la connexion se met en place avec vous au démarrage : l'agent donne alors le suivi d'une commande après vérification du numéro de commande et de l'e-mail ou du téléphone de la commande, et lit le stock et vos politiques. Une application Shopify App Store est en préparation.",
      },
    ],
    bandeauTitre: "Restaurants : l'offre Commerce fondateur est ouverte",
    bandeauTexte:
      "30 jours satisfait ou remboursé, et au choix la mise en service offerte ou un site Aevia Launch offert. 10 places par ville.",
    bandeauBouton: "Voir l'offre",
    lienPied: "Offre fondateur (restaurants)",
    nomOffre: "Offre Commerce fondateur — Aevia Inbox pour les restaurants",
  },

  en: {
    titreMeta: "Founding Business offer for restaurants — Aevia Inbox",
    descriptionMeta:
      "Restaurants: 10 places per city. 30-day money-back guarantee, your choice of free setup (€100) or a free Aevia Launch website. Plan prices unchanged, from €79/month.",
    badge: "Founding Business offer · restaurants",
    h1: "Founding Business offer for restaurants",
    intro:
      "Aevia Inbox answers your customers on the phone, on WhatsApp, Instagram, Messenger, by email and on your website chat, day and night. For the first restaurants that trust us, we add two written commitments. Plan prices do not change.",
    dateLabel: "Announced on 13 December 2026",
    avantagesTitre: "What you get",
    avantages: [
      {
        titre: "30-day money-back guarantee",
        texte:
          "Instead of 14 days: you can ask for a refund within 30 calendar days of your first payment, by email, without giving a reason. A person at Aevia handles the request; the first month and, where applicable, the setup fee are refunded.",
      },
      {
        titre: "One benefit of your choice",
        texte: "You pick one of the two benefits below with us, before you subscribe. Only one.",
      },
    ],
    choixTitre: "The two possible benefits",
    choix: [
      {
        titre: "Free setup",
        texte:
          "The €100 setup fee is not charged: we connect your channels and configure your agent (menu, opening hours, bookings).",
      },
      {
        titre: "A free Aevia Launch website",
        texte:
          "A showcase website for your restaurant at the Aevia Launch Essentiel level (€599): full site, local SEO, contact form, SSL certificate. Online booking belongs to the Launch Pro plan and is not included. Delivered once the 30-day guarantee period has passed without a refund request. The domain name, maintenance (€20/month) and options remain on Aevia Launch terms.",
      },
    ],
    choixNote: "The two benefits cannot be combined and cannot be exchanged for cash.",
    placesTitre: "10 places per city",
    placesTexte:
      "The offer is limited to 10 businesses per city and per line of business. This announcement is for restaurants, anywhere in the world: billing is in euros, or in US dollars outside the euro zone, for the same amount.",
    prixTitre: "Prices do not change",
    prixTexte:
      "Same plans, same prices as everyone else. The price is the same for messages only, voice only or both: only the included volume changes. No commitment.",
    formules: [
      { plan: "Starter", prix: "€79/month", note: "1 user · 2,000 messages, or 200 voice min, or 1,000 messages + 100 min" },
      { plan: "Growth", prix: "€99/month", note: "3 users · 4,000 messages, or 400 min, or 2,000 messages + 200 min" },
      { plan: "Pro", prix: "€199/month", note: "5 users · 8,000 messages, or 800 min, or 4,000 messages + 400 min" },
      { plan: "Business", prix: "€399/month", note: "15 users · 16,000 messages, or 1,600 min, or 8,000 messages + 800 min" },
      { plan: "Scale", prix: "€999/month", note: "Unlimited users · 40,000 messages, or 4,000 min, or 20,000 messages + 2,000 min" },
    ],
    prixLien: "See the Aevia Inbox pricing page",
    restoTitre: "What Aevia Inbox does for a restaurant",
    resto: [
      "On the phone, a dedicated AI line picks up, checks your available slots and records the booking in your calendar.",
      "It also takes takeaway orders from your menu, reads the summary back to the customer and waits for their approval. Payment happens at pickup or delivery.",
      "On WhatsApp, Instagram, Messenger, email and your website chat, the same AI answers everyday questions: opening hours, address, menu, bookings.",
      "Allergies, complaints and refunds are passed to a person: the AI does not guess.",
    ],
    restoNote: "Everything sits in a single inbox, with each customer's history.",
    commentTitre: "How to claim it",
    comment: [
      "Write to us or call +33 7 43 75 19 80 and mention “Founding Business”, before you subscribe.",
      "We check that a place is free in your city and agree with you on the plan and the benefit.",
      "We open your account with the benefit you chose. A subscription taken online on your own, without contacting us, does not qualify for the offer.",
      "We set up your agent with your real opening hours, menu and channels.",
    ],
    boutonContact: "Write to us",
    conditionsTitre: "Terms",
    conditions: [
      "Offer reserved for new Aevia Inbox customers, within the announced number of places.",
      "The guarantee applies once per business and does not cover renewals or plan changes.",
      "The free Launch website is delivered after the 30-day guarantee, if no refund was requested.",
    ],
    cgvLien: "Aevia Inbox terms and conditions, article 6",
    faqTitre: "Frequently asked questions",
    faq: [
      {
        q: "What is Aevia's Founding Business offer?",
        a: "An offer for the first restaurants that use Aevia Inbox: a money-back guarantee extended to 30 days after the first payment, one benefit of your choice (free €100 setup, or a free Aevia Launch showcase website at the Essentiel level, without online booking). Limited to 10 places per city and per line of business.",
      },
      {
        q: "Are prices different with this offer?",
        a: "No. Plans stay at €79, €99, €199, €399 and €999 per month. The offer adds a longer guarantee and one benefit of your choice.",
      },
      {
        q: "Can I get both the free setup and the free website?",
        a: "No. You choose one of the two benefits with us, before you subscribe. They cannot be exchanged for cash.",
      },
      {
        q: "How does the refund work?",
        a: "Email valentinmilliand@aevia.services within 30 days of your first payment, without giving a reason. A person at Aevia handles the request and refunds the first month and any setup fee within 14 days; the subscription is cancelled.",
      },
      {
        q: "Is the offer only for France?",
        a: "No. It is open to restaurants in every country, within 10 places per city. Prices are in euros, or in US dollars outside the euro zone for the same amount.",
      },
      {
        q: "Does Aevia Inbox also work for an online store?",
        a: "Yes. The chat goes on your website, and the AI also answers on WhatsApp, Instagram, Messenger and email. With a Shopify store, the connection is set up with you when you start: the agent then gives an order's tracking after checking the order number and the order's email or phone number, and reads stock and your policies. A Shopify App Store app is in preparation.",
      },
    ],
    bandeauTitre: "Restaurants: the Founding Business offer is open",
    bandeauTexte:
      "30-day money-back guarantee, plus your choice of free setup or a free Aevia Launch website. 10 places per city.",
    bandeauBouton: "See the offer",
    lienPied: "Founding offer (restaurants)",
    nomOffre: "Founding Business offer — Aevia Inbox for restaurants",
  },

  es: {
    titreMeta: "Oferta Comercio fundador para restaurantes — Aevia Inbox",
    descriptionMeta:
      "Restaurantes: 10 plazas por ciudad. Garantía de devolución de 30 días, a elegir la puesta en marcha gratis (100 €) o una web Aevia Launch gratis. Precios de los planes sin cambios, desde 79 €/mes.",
    badge: "Oferta Comercio fundador · restaurantes",
    h1: "Oferta Comercio fundador para restaurantes",
    intro:
      "Aevia Inbox responde a tus clientes por teléfono, WhatsApp, Instagram, Messenger, correo electrónico y el chat de tu web, de día y de noche. Para los primeros restaurantes que confían en nosotros, añadimos dos compromisos por escrito. Los precios de los planes no cambian.",
    dateLabel: "Anunciada el 13 de diciembre de 2026",
    avantagesTitre: "Lo que obtienes",
    avantages: [
      {
        titre: "30 días de garantía de devolución",
        texte:
          "En lugar de 14 días: puedes pedir el reembolso en los 30 días naturales siguientes a tu primer pago, por correo electrónico, sin justificarte. Una persona de Aevia gestiona la solicitud; se reembolsan el primer mes y, en su caso, la puesta en marcha.",
      },
      {
        titre: "Una ventaja a elegir",
        texte: "Eliges con nosotros, antes de contratar, una de las dos ventajas siguientes. Solo una.",
      },
    ],
    choixTitre: "Las dos ventajas posibles",
    choix: [
      {
        titre: "Puesta en marcha gratis",
        texte:
          "No se te cobran los 100 € de puesta en marcha: conexión de tus canales y configuración de tu agente (carta, horarios, reservas).",
      },
      {
        titre: "Una web Aevia Launch gratis",
        texte:
          "Una web escaparate para tu restaurante, de nivel Aevia Launch Essentiel (599 €): web completa, SEO local, formulario de contacto, certificado SSL. Las reservas en línea corresponden al plan Launch Pro y no están incluidas. Entregada una vez transcurridos los 30 días de garantía sin solicitud de reembolso. El dominio, el mantenimiento (20 €/mes) y las opciones siguen las condiciones de Aevia Launch.",
      },
    ],
    choixNote: "Las dos ventajas no son acumulables ni canjeables por dinero.",
    placesTitre: "10 plazas por ciudad",
    placesTexte:
      "La oferta está limitada a 10 negocios por ciudad y por sector de actividad. Este anuncio es para restaurantes, en cualquier país: se factura en euros, o en dólares estadounidenses fuera de la zona euro, por el mismo importe.",
    prixTitre: "Los precios no cambian",
    prixTexte:
      "Mismos planes, mismos precios que para todos. El precio es el mismo solo con mensajes, solo con voz o con ambos: solo cambia el volumen incluido. Sin permanencia.",
    formules: [
      { plan: "Starter", prix: "79 €/mes", note: "1 usuario · 2.000 mensajes, o 200 min de voz, o 1.000 mensajes + 100 min" },
      { plan: "Growth", prix: "99 €/mes", note: "3 usuarios · 4.000 mensajes, o 400 min, o 2.000 mensajes + 200 min" },
      { plan: "Pro", prix: "199 €/mes", note: "5 usuarios · 8.000 mensajes, o 800 min, o 4.000 mensajes + 400 min" },
      { plan: "Business", prix: "399 €/mes", note: "15 usuarios · 16.000 mensajes, o 1.600 min, o 8.000 mensajes + 800 min" },
      { plan: "Scale", prix: "999 €/mes", note: "Usuarios ilimitados · 40.000 mensajes, o 4.000 min, o 20.000 mensajes + 2.000 min" },
    ],
    prixLien: "Ver la página de precios de Aevia Inbox",
    restoTitre: "Lo que Aevia Inbox hace por un restaurante",
    resto: [
      "Por teléfono, una línea de IA dedicada contesta, comprueba tus horarios disponibles y registra la reserva en tu agenda.",
      "También toma pedidos para llevar a partir de tu carta, lee el resumen al cliente y espera su confirmación. El pago se hace al recoger o en la entrega.",
      "En WhatsApp, Instagram, Messenger, correo y el chat de tu web, la misma IA responde a las preguntas habituales: horarios, dirección, carta, reservas.",
      "Las alergias, las quejas y los reembolsos pasan a una persona: la IA no adivina.",
    ],
    restoNote: "Todo está en una sola bandeja de entrada, con el historial de cada cliente.",
    commentTitre: "Cómo aprovecharla",
    comment: [
      "Escríbenos o llama al +33 7 43 75 19 80 indicando «Comercio fundador», antes de contratar.",
      "Comprobamos que queda una plaza libre en tu ciudad y acordamos contigo el plan y la ventaja.",
      "Abrimos tu cuenta con la ventaja elegida. Una suscripción contratada por tu cuenta en línea, sin contactarnos, no da derecho a la oferta.",
      "Configuramos tu agente con tus horarios reales, tu carta y tus canales.",
    ],
    boutonContact: "Escríbenos",
    conditionsTitre: "Condiciones",
    conditions: [
      "Oferta reservada a nuevos clientes de Aevia Inbox, dentro del límite de plazas anunciadas.",
      "La garantía se aplica una sola vez por empresa y no cubre renovaciones ni cambios de plan.",
      "La web Launch gratuita se entrega tras los 30 días de garantía, si no se ha pedido ningún reembolso.",
    ],
    cgvLien: "Condiciones generales de Aevia Inbox, artículo 6",
    faqTitre: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Qué es la oferta Comercio fundador de Aevia?",
        a: "Una oferta para los primeros restaurantes clientes de Aevia Inbox: garantía de devolución ampliada a 30 días tras el primer pago, una ventaja a elegir (puesta en marcha de 100 € gratis, o una web escaparate Aevia Launch de nivel Essentiel gratis, sin reservas en línea). Limitada a 10 plazas por ciudad y por sector.",
      },
      {
        q: "¿Cambian los precios con esta oferta?",
        a: "No. Los planes siguen costando 79, 99, 199, 399 y 999 € al mes. La oferta añade una garantía más larga y una ventaja a elegir.",
      },
      {
        q: "¿Se pueden tener la puesta en marcha gratis y la web gratis?",
        a: "No. Eliges con nosotros una sola de las dos ventajas, antes de contratar. No se canjean por dinero.",
      },
      {
        q: "¿Cómo funciona el reembolso?",
        a: "Escribes a valentinmilliand@aevia.services en los 30 días siguientes a tu primer pago, sin justificarte. Una persona de Aevia gestiona la solicitud y reembolsa el primer mes y la posible puesta en marcha en 14 días; la suscripción se cancela.",
      },
      {
        q: "¿La oferta es solo para Francia?",
        a: "No. Está abierta a restaurantes de todos los países, con un límite de 10 plazas por ciudad. Los precios están en euros, o en dólares estadounidenses fuera de la zona euro por el mismo importe.",
      },
      {
        q: "¿Aevia Inbox sirve también para una tienda online?",
        a: "Sí. El chat se instala en tu web y la IA responde también en WhatsApp, Instagram, Messenger y por correo. Con una tienda Shopify, la conexión se configura contigo al empezar: el agente da entonces el seguimiento de un pedido tras comprobar el número de pedido y el correo o el teléfono del pedido, y consulta el stock y tus políticas. Una aplicación para la Shopify App Store está en preparación.",
      },
    ],
    bandeauTitre: "Restaurantes: la oferta Comercio fundador está abierta",
    bandeauTexte:
      "30 días de garantía de devolución y, a elegir, puesta en marcha gratis o una web Aevia Launch gratis. 10 plazas por ciudad.",
    bandeauBouton: "Ver la oferta",
    lienPied: "Oferta fundador (restaurantes)",
    nomOffre: "Oferta Comercio fundador — Aevia Inbox para restaurantes",
  },

  de: {
    titreMeta: "Gründerangebot für Restaurants — Aevia Inbox",
    descriptionMeta:
      "Restaurants: 10 Plätze pro Stadt. 30 Tage Geld-zurück-Garantie, wahlweise kostenlose Einrichtung (100 €) oder eine kostenlose Aevia-Launch-Website. Tarifpreise unverändert, ab 79 €/Monat.",
    badge: "Gründerangebot · Restaurants",
    h1: "Gründerangebot für Restaurants",
    intro:
      "Aevia Inbox antwortet Ihren Gästen am Telefon, auf WhatsApp, Instagram, Messenger, per E-Mail und im Chat Ihrer Website, Tag und Nacht. Für die ersten Restaurants, die uns vertrauen, geben wir zwei schriftliche Zusagen. Die Tarifpreise ändern sich nicht.",
    dateLabel: "Angekündigt am 13. Dezember 2026",
    avantagesTitre: "Was Sie bekommen",
    avantages: [
      {
        titre: "30 Tage Geld-zurück-Garantie",
        texte:
          "Statt 14 Tagen: Sie können innerhalb von 30 Kalendertagen nach Ihrer ersten Zahlung per E-Mail eine Erstattung verlangen, ohne Begründung. Eine Person bei Aevia bearbeitet den Antrag; erstattet werden der erste Monat und gegebenenfalls die Einrichtungsgebühr.",
      },
      {
        titre: "Ein Vorteil nach Wahl",
        texte: "Sie wählen mit uns, vor dem Abschluss, einen der beiden folgenden Vorteile. Nur einen.",
      },
    ],
    choixTitre: "Die beiden möglichen Vorteile",
    choix: [
      {
        titre: "Kostenlose Einrichtung",
        texte:
          "Die Einrichtungsgebühr von 100 € wird nicht berechnet: Anbindung Ihrer Kanäle und Konfiguration Ihres Agenten (Speisekarte, Öffnungszeiten, Reservierungen).",
      },
      {
        titre: "Eine kostenlose Aevia-Launch-Website",
        texte:
          "Eine Präsentationswebsite für Ihr Restaurant auf Niveau Aevia Launch Essentiel (599 €): vollständige Website, lokales SEO, Kontaktformular, SSL-Zertifikat. Online-Reservierungen gehören zum Tarif Launch Pro und sind nicht enthalten. Geliefert nach Ablauf der 30-tägigen Garantiezeit ohne Erstattungsantrag. Domain, Wartung (20 €/Monat) und Optionen gelten zu den Bedingungen von Aevia Launch.",
      },
    ],
    choixNote: "Die beiden Vorteile sind nicht kombinierbar und nicht in Geld umtauschbar.",
    placesTitre: "10 Plätze pro Stadt",
    placesTexte:
      "Das Angebot ist auf 10 Betriebe pro Stadt und Branche begrenzt. Diese Ankündigung gilt für Restaurants weltweit: Abgerechnet wird in Euro oder außerhalb der Eurozone in US-Dollar, zum gleichen Betrag.",
    prixTitre: "Die Preise ändern sich nicht",
    prixTexte:
      "Gleiche Tarife, gleiche Preise wie für alle. Der Preis ist gleich für nur Nachrichten, nur Sprache oder beides: Nur das enthaltene Volumen ändert sich. Ohne Mindestlaufzeit.",
    formules: [
      { plan: "Starter", prix: "79 €/Monat", note: "1 Nutzer · 2.000 Nachrichten, oder 200 Sprachminuten, oder 1.000 Nachrichten + 100 Min." },
      { plan: "Growth", prix: "99 €/Monat", note: "3 Nutzer · 4.000 Nachrichten, oder 400 Min., oder 2.000 Nachrichten + 200 Min." },
      { plan: "Pro", prix: "199 €/Monat", note: "5 Nutzer · 8.000 Nachrichten, oder 800 Min., oder 4.000 Nachrichten + 400 Min." },
      { plan: "Business", prix: "399 €/Monat", note: "15 Nutzer · 16.000 Nachrichten, oder 1.600 Min., oder 8.000 Nachrichten + 800 Min." },
      { plan: "Scale", prix: "999 €/Monat", note: "Unbegrenzte Nutzer · 40.000 Nachrichten, oder 4.000 Min., oder 20.000 Nachrichten + 2.000 Min." },
    ],
    prixLien: "Preisseite von Aevia Inbox ansehen (Englisch)",
    restoTitre: "Was Aevia Inbox für ein Restaurant tut",
    resto: [
      "Am Telefon nimmt eine eigene KI-Leitung ab, prüft Ihre freien Zeiten und trägt die Reservierung in Ihren Kalender ein.",
      "Sie nimmt auch Bestellungen zum Mitnehmen nach Ihrer Speisekarte auf, liest die Zusammenfassung vor und wartet auf die Zustimmung des Gastes. Bezahlt wird bei Abholung oder Lieferung.",
      "Auf WhatsApp, Instagram, Messenger, per E-Mail und im Website-Chat beantwortet dieselbe KI die üblichen Fragen: Öffnungszeiten, Adresse, Speisekarte, Reservierung.",
      "Allergien, Beschwerden und Erstattungen gehen an einen Menschen: Die KI rät nicht.",
    ],
    restoNote: "Alles liegt in einem einzigen Posteingang, mit dem Verlauf jedes Gastes.",
    commentTitre: "So nutzen Sie es",
    comment: [
      "Schreiben Sie uns oder rufen Sie +33 7 43 75 19 80 an und nennen Sie „Gründerangebot“, bevor Sie abschließen.",
      "Wir prüfen, ob in Ihrer Stadt noch ein Platz frei ist, und vereinbaren mit Ihnen Tarif und Vorteil.",
      "Wir eröffnen Ihr Konto mit dem gewählten Vorteil. Ein allein online abgeschlossenes Abo ohne vorherigen Kontakt berechtigt nicht zum Angebot.",
      "Wir richten Ihren Agenten mit Ihren echten Öffnungszeiten, Ihrer Speisekarte und Ihren Kanälen ein.",
    ],
    boutonContact: "Schreiben Sie uns",
    conditionsTitre: "Bedingungen",
    conditions: [
      "Angebot nur für Neukunden von Aevia Inbox, im Rahmen der angekündigten Plätze.",
      "Die Garantie gilt einmal pro Unternehmen und nicht für Verlängerungen oder Tarifwechsel.",
      "Die kostenlose Launch-Website wird nach den 30 Garantietagen geliefert, wenn keine Erstattung verlangt wurde.",
    ],
    cgvLien: "Allgemeine Geschäftsbedingungen von Aevia Inbox, Artikel 6 (Englisch)",
    faqTitre: "Häufige Fragen",
    faq: [
      {
        q: "Was ist das Gründerangebot von Aevia?",
        a: "Ein Angebot für die ersten Restaurants, die Aevia Inbox nutzen: Geld-zurück-Garantie auf 30 Tage nach der ersten Zahlung verlängert, ein Vorteil nach Wahl (kostenlose Einrichtung im Wert von 100 € oder eine kostenlose Aevia-Launch-Präsentationswebsite auf Niveau Essentiel, ohne Online-Reservierung). Begrenzt auf 10 Plätze pro Stadt und Branche.",
      },
      {
        q: "Sind die Preise mit diesem Angebot anders?",
        a: "Nein. Die Tarife kosten weiterhin 79, 99, 199, 399 und 999 € pro Monat. Das Angebot ergänzt eine längere Garantie und einen Vorteil nach Wahl.",
      },
      {
        q: "Kann man die kostenlose Einrichtung und die kostenlose Website bekommen?",
        a: "Nein. Sie wählen mit uns vor dem Abschluss einen der beiden Vorteile. Sie sind nicht in Geld umtauschbar.",
      },
      {
        q: "Wie läuft die Erstattung ab?",
        a: "Sie schreiben innerhalb von 30 Tagen nach Ihrer ersten Zahlung an valentinmilliand@aevia.services, ohne Begründung. Eine Person bei Aevia bearbeitet den Antrag und erstattet den ersten Monat und eine eventuelle Einrichtungsgebühr innerhalb von 14 Tagen; das Abonnement wird gekündigt.",
      },
      {
        q: "Gilt das Angebot nur in Frankreich?",
        a: "Nein. Es steht Restaurants in allen Ländern offen, mit 10 Plätzen pro Stadt. Die Preise gelten in Euro oder außerhalb der Eurozone in US-Dollar zum gleichen Betrag.",
      },
      {
        q: "Funktioniert Aevia Inbox auch für einen Onlineshop?",
        a: "Ja. Der Chat kommt auf Ihre Website, und die KI antwortet auch auf WhatsApp, Instagram, Messenger und per E-Mail. Mit einem Shopify-Shop richten wir die Anbindung beim Start mit Ihnen ein: Der Agent nennt dann den Status einer Bestellung nach Prüfung der Bestellnummer und der E-Mail-Adresse oder Telefonnummer der Bestellung und liest Lagerbestand und Ihre Richtlinien. Eine App für den Shopify App Store ist in Vorbereitung.",
      },
    ],
    bandeauTitre: "Restaurants: Das Gründerangebot ist geöffnet",
    bandeauTexte:
      "30 Tage Geld-zurück-Garantie und wahlweise kostenlose Einrichtung oder eine kostenlose Aevia-Launch-Website. 10 Plätze pro Stadt.",
    bandeauBouton: "Zum Angebot",
    lienPied: "Gründerangebot (Restaurants)",
    nomOffre: "Gründerangebot — Aevia Inbox für Restaurants",
  },

  pt: {
    titreMeta: "Oferta Comércio fundador para restaurantes — Aevia Inbox",
    descriptionMeta:
      "Restaurantes: 10 vagas por cidade. Garantia de 30 dias com reembolso, à escolha a implantação grátis (100 €) ou um site Aevia Launch grátis. Preços dos planos inalterados, a partir de 79 €/mês.",
    badge: "Oferta Comércio fundador · restaurantes",
    h1: "Oferta Comércio fundador para restaurantes",
    intro:
      "O Aevia Inbox responde aos seus clientes por telefone, WhatsApp, Instagram, Messenger, e-mail e no chat do seu site, dia e noite. Para os primeiros restaurantes que confiam em nós, acrescentamos dois compromissos por escrito. Os preços dos planos não mudam.",
    dateLabel: "Anunciada em 13 de dezembro de 2026",
    avantagesTitre: "O que você recebe",
    avantages: [
      {
        titre: "30 dias de garantia com reembolso",
        texte:
          "Em vez de 14 dias: você pode pedir o reembolso nos 30 dias corridos após o primeiro pagamento, por e-mail, sem justificar. Uma pessoa da Aevia cuida do pedido; o primeiro mês e, se for o caso, a implantação são reembolsados.",
      },
      {
        titre: "Uma vantagem à sua escolha",
        texte: "Você escolhe conosco, antes da assinatura, uma das duas vantagens abaixo. Só uma.",
      },
    ],
    choixTitre: "As duas vantagens possíveis",
    choix: [
      {
        titre: "Implantação grátis",
        texte:
          "A taxa de implantação de 100 € não é cobrada: conexão dos seus canais e configuração do seu agente (cardápio, horários, reservas).",
      },
      {
        titre: "Um site Aevia Launch grátis",
        texte:
          "Um site institucional para o seu restaurante, no nível Aevia Launch Essentiel (599 €): site completo, SEO local, formulário de contato, certificado SSL. As reservas online fazem parte do plano Launch Pro e não estão incluídas. Entregue depois dos 30 dias de garantia sem pedido de reembolso. O domínio, a manutenção (20 €/mês) e as opções seguem as condições do Aevia Launch.",
      },
    ],
    choixNote: "As duas vantagens não são cumulativas nem trocáveis por dinheiro.",
    placesTitre: "10 vagas por cidade",
    placesTexte:
      "A oferta é limitada a 10 negócios por cidade e por setor de atividade. Este anúncio é para restaurantes, em qualquer país: a cobrança é em euros, ou em dólares americanos fora da zona do euro, pelo mesmo valor.",
    prixTitre: "Os preços não mudam",
    prixTexte:
      "Mesmos planos, mesmos preços que para todos. O preço é o mesmo só com mensagens, só com voz ou com os dois: só muda o volume incluído. Sem fidelidade.",
    formules: [
      { plan: "Starter", prix: "79 €/mês", note: "1 usuário · 2.000 mensagens, ou 200 min de voz, ou 1.000 mensagens + 100 min" },
      { plan: "Growth", prix: "99 €/mês", note: "3 usuários · 4.000 mensagens, ou 400 min, ou 2.000 mensagens + 200 min" },
      { plan: "Pro", prix: "199 €/mês", note: "5 usuários · 8.000 mensagens, ou 800 min, ou 4.000 mensagens + 400 min" },
      { plan: "Business", prix: "399 €/mês", note: "15 usuários · 16.000 mensagens, ou 1.600 min, ou 8.000 mensagens + 800 min" },
      { plan: "Scale", prix: "999 €/mês", note: "Usuários ilimitados · 40.000 mensagens, ou 4.000 min, ou 20.000 mensagens + 2.000 min" },
    ],
    prixLien: "Ver a página de preços do Aevia Inbox",
    restoTitre: "O que o Aevia Inbox faz por um restaurante",
    resto: [
      "No telefone, uma linha de IA dedicada atende, confere seus horários livres e registra a reserva na sua agenda.",
      "Ela também anota pedidos para viagem a partir do seu cardápio, lê o resumo para o cliente e espera a confirmação. O pagamento é feito na retirada ou na entrega.",
      "No WhatsApp, Instagram, Messenger, e-mail e no chat do site, a mesma IA responde às perguntas do dia a dia: horários, endereço, cardápio, reservas.",
      "Alergias, reclamações e reembolsos vão para uma pessoa: a IA não adivinha.",
    ],
    restoNote: "Tudo fica numa única caixa de entrada, com o histórico de cada cliente.",
    commentTitre: "Como aproveitar",
    comment: [
      "Escreva para nós ou ligue para +33 7 43 75 19 80 mencionando “Comércio fundador”, antes da assinatura.",
      "Verificamos se há uma vaga livre na sua cidade e combinamos com você o plano e a vantagem.",
      "Abrimos sua conta com a vantagem escolhida. Uma assinatura feita sozinha on-line, sem falar conosco, não dá direito à oferta.",
      "Configuramos seu agente com seus horários reais, seu cardápio e seus canais.",
    ],
    boutonContact: "Fale conosco",
    conditionsTitre: "Condições",
    conditions: [
      "Oferta reservada a novos clientes do Aevia Inbox, no limite das vagas anunciadas.",
      "A garantia vale uma única vez por empresa e não se aplica a renovações nem a mudanças de plano.",
      "O site Launch grátis é entregue depois dos 30 dias de garantia, se nenhum reembolso tiver sido pedido.",
    ],
    cgvLien: "Condições gerais do Aevia Inbox, artigo 6",
    faqTitre: "Perguntas frequentes",
    faq: [
      {
        q: "O que é a oferta Comércio fundador da Aevia?",
        a: "Uma oferta para os primeiros restaurantes clientes do Aevia Inbox: garantia com reembolso ampliada para 30 dias após o primeiro pagamento, uma vantagem à escolha (implantação de 100 € grátis, ou um site institucional Aevia Launch grátis no nível Essentiel, sem reservas online). Limitada a 10 vagas por cidade e por setor.",
      },
      {
        q: "Os preços mudam com esta oferta?",
        a: "Não. Os planos continuam custando 79, 99, 199, 399 e 999 € por mês. A oferta acrescenta uma garantia mais longa e uma vantagem à escolha.",
      },
      {
        q: "Dá para ter a implantação grátis e o site grátis?",
        a: "Não. Você escolhe conosco uma das duas vantagens, antes da assinatura. Elas não são trocáveis por dinheiro.",
      },
      {
        q: "Como funciona o reembolso?",
        a: "Você escreve para valentinmilliand@aevia.services nos 30 dias após o primeiro pagamento, sem justificar. Uma pessoa da Aevia cuida do pedido e reembolsa o primeiro mês e a eventual implantação em até 14 dias; a assinatura é cancelada.",
      },
      {
        q: "A oferta é só para a França?",
        a: "Não. Ela está aberta a restaurantes de todos os países, no limite de 10 vagas por cidade. Os preços são em euros, ou em dólares americanos fora da zona do euro pelo mesmo valor.",
      },
      {
        q: "O Aevia Inbox também funciona para uma loja virtual?",
        a: "Sim. O chat fica no seu site, e a IA também responde no WhatsApp, Instagram, Messenger e por e-mail. Com uma loja Shopify, a conexão é configurada com você no início: o agente informa então o rastreio de um pedido depois de conferir o número do pedido e o e-mail ou o telefone do pedido, e consulta o estoque e as suas políticas. Um app para a Shopify App Store está em preparação.",
      },
    ],
    bandeauTitre: "Restaurantes: a oferta Comércio fundador está aberta",
    bandeauTexte:
      "30 dias de garantia com reembolso e, à escolha, implantação grátis ou um site Aevia Launch grátis. 10 vagas por cidade.",
    bandeauBouton: "Ver a oferta",
    lienPied: "Oferta fundador (restaurantes)",
    nomOffre: "Oferta Comércio fundador — Aevia Inbox para restaurantes",
  },
};

/** Positionnement e-commerce + messagerie (accueil). Faits vérifiés sur skybot-inbox origin/main le 13/12/2026. */
export interface TextePret {
  titre: string;
  sousTitre: string;
  ecommerceTitre: string;
  ecommerce: string[];
  messagerieTitre: string;
  messagerie: string[];
  lien: string;
}

export const TEXTES_PRET: Record<LangueOffre, TextePret> = {
  fr: {
    titre: "E-commerce et messagerie : ce qui fonctionne bien",
    sousTitre:
      "Aevia Inbox fonctionne bien pour les boutiques en ligne et pour tous vos messages clients. Voici exactement ce qu'il fait.",
    ecommerceTitre: "Boutiques en ligne et Shopify",
    ecommerce: [
      "Le chat d'Aevia se pose sur votre boutique en ligne, quel que soit l'outil qui la fait tourner.",
      "Connexion Shopify : mise en place avec vous au démarrage. L'agent donne alors le suivi d'une commande après vérification du numéro de commande et de l'e-mail ou du téléphone de la commande, et lit le stock et vos politiques de livraison et de retour.",
      "Les remboursements, retours et annulations sont toujours transmis à une personne.",
      "Une application Aevia Inbox pour le Shopify App Store est en préparation.",
    ],
    messagerieTitre: "Toute la messagerie au même endroit",
    messagerie: [
      "WhatsApp, Instagram (messages privés), Facebook Messenger, e-mail (Gmail, Outlook ou toute adresse IMAP) et le chat de votre site.",
      "L'IA répond dans la langue du client, en quelques secondes, jour et nuit.",
      "Vous décidez canal par canal si l'IA répond seule ; vous gardez la main à tout moment.",
    ],
    lien: "Voir les tarifs d'Aevia Inbox",
  },
  en: {
    titre: "E-commerce and messaging: what works well",
    sousTitre:
      "Aevia Inbox works well for online stores and for all your customer messages. Here is exactly what it does.",
    ecommerceTitre: "Online stores and Shopify",
    ecommerce: [
      "The Aevia chat goes on your online store, whatever platform runs it.",
      "Shopify connection: set up with you when you start. The agent then gives an order's tracking after checking the order number and the order's email or phone number, and reads stock and your shipping and return policies.",
      "Refunds, returns and cancellations are always passed to a person.",
      "An Aevia Inbox app for the Shopify App Store is in preparation.",
    ],
    messagerieTitre: "All your messaging in one place",
    messagerie: [
      "WhatsApp, Instagram (direct messages), Facebook Messenger, email (Gmail, Outlook or any IMAP address) and your website chat.",
      "The AI replies in the customer's language, within seconds, day and night.",
      "You decide channel by channel whether the AI replies on its own; you stay in control at all times.",
    ],
    lien: "See Aevia Inbox pricing",
  },
  es: {
    titre: "Comercio electrónico y mensajería: lo que funciona bien",
    sousTitre:
      "Aevia Inbox funciona bien para tiendas online y para todos los mensajes de tus clientes. Esto es exactamente lo que hace.",
    ecommerceTitre: "Tiendas online y Shopify",
    ecommerce: [
      "El chat de Aevia se instala en tu tienda online, sea cual sea la plataforma que la mueve.",
      "Conexión con Shopify: la configuramos contigo al empezar. El agente da entonces el seguimiento de un pedido tras comprobar el número de pedido y el correo o el teléfono del pedido, y consulta el stock y tus políticas de envío y devolución.",
      "Los reembolsos, devoluciones y cancelaciones siempre pasan a una persona.",
      "Una aplicación de Aevia Inbox para la Shopify App Store está en preparación.",
    ],
    messagerieTitre: "Toda la mensajería en un solo lugar",
    messagerie: [
      "WhatsApp, Instagram (mensajes directos), Facebook Messenger, correo (Gmail, Outlook o cualquier dirección IMAP) y el chat de tu web.",
      "La IA responde en el idioma del cliente, en segundos, de día y de noche.",
      "Decides canal por canal si la IA responde sola; mantienes el control en todo momento.",
    ],
    lien: "Ver precios de Aevia Inbox",
  },
  de: {
    titre: "E-Commerce und Messaging: was gut funktioniert",
    sousTitre:
      "Aevia Inbox funktioniert gut für Onlineshops und für alle Nachrichten Ihrer Kunden. Das leistet es genau:",
    ecommerceTitre: "Onlineshops und Shopify",
    ecommerce: [
      "Der Aevia-Chat kommt auf Ihren Onlineshop, egal mit welcher Plattform er läuft.",
      "Shopify-Anbindung: richten wir beim Start mit Ihnen ein. Der Agent nennt dann den Status einer Bestellung nach Prüfung der Bestellnummer und der E-Mail-Adresse oder Telefonnummer der Bestellung und liest Lagerbestand sowie Ihre Versand- und Rückgaberichtlinien.",
      "Erstattungen, Rücksendungen und Stornierungen gehen immer an einen Menschen.",
      "Eine Aevia-Inbox-App für den Shopify App Store ist in Vorbereitung.",
    ],
    messagerieTitre: "Alle Nachrichten an einem Ort",
    messagerie: [
      "WhatsApp, Instagram (Direktnachrichten), Facebook Messenger, E-Mail (Gmail, Outlook oder jede IMAP-Adresse) und der Chat Ihrer Website.",
      "Die KI antwortet in der Sprache des Kunden, in Sekunden, Tag und Nacht.",
      "Sie entscheiden pro Kanal, ob die KI selbst antwortet; Sie behalten jederzeit die Kontrolle.",
    ],
    lien: "Preise von Aevia Inbox ansehen (Englisch)",
  },
  pt: {
    titre: "E-commerce e mensagens: o que funciona bem",
    sousTitre:
      "O Aevia Inbox funciona bem para lojas virtuais e para todas as mensagens dos seus clientes. Veja exatamente o que ele faz.",
    ecommerceTitre: "Lojas virtuais e Shopify",
    ecommerce: [
      "O chat da Aevia fica na sua loja virtual, qualquer que seja a plataforma dela.",
      "Conexão com a Shopify: configurada com você no início. O agente informa então o rastreio de um pedido depois de conferir o número do pedido e o e-mail ou o telefone do pedido, e consulta o estoque e as suas políticas de entrega e devolução.",
      "Reembolsos, devoluções e cancelamentos sempre vão para uma pessoa.",
      "Um app do Aevia Inbox para a Shopify App Store está em preparação.",
    ],
    messagerieTitre: "Todas as mensagens num só lugar",
    messagerie: [
      "WhatsApp, Instagram (mensagens diretas), Facebook Messenger, e-mail (Gmail, Outlook ou qualquer endereço IMAP) e o chat do seu site.",
      "A IA responde no idioma do cliente, em segundos, dia e noite.",
      "Você decide canal por canal se a IA responde sozinha; você mantém o controle o tempo todo.",
    ],
    lien: "Ver preços do Aevia Inbox",
  },
};

export const estLangueOffre = (l: string): l is LangueOffre =>
  (LANGUES_OFFRE as readonly string[]).includes(l);

const BASE = "https://aevia.services";
export const urlOffre = (l: LangueOffre) => `${BASE}/${l}/${CHEMIN_OFFRE}`;

/**
 * JSON-LD de la page : une `Offer` datée et bornée, rattachée à l'Organization
 * du hub et au service Aevia Inbox, plus la FAQ de la page.
 */
export function jsonLdOffre(l: LangueOffre) {
  const t = TEXTES_OFFRE[l];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Offer",
        "@id": `${urlOffre(l)}#offre`,
        name: t.nomOffre,
        description: t.descriptionMeta,
        url: urlOffre(l),
        validFrom: DATE_ANNONCE,
        category: "Restaurants",
        areaServed: { "@type": "Place", name: "Worldwide" },
        eligibleCustomerType: "https://schema.org/Business",
        seller: { "@id": `${BASE}/#organization` },
        itemOffered: {
          "@type": "Service",
          name: "Aevia Inbox",
          url: urlTarifsInbox(l),
          provider: { "@id": `${BASE}/#organization` },
        },
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: 79,
          maxPrice: 999,
          priceCurrency: "EUR",
          unitText: "MONTH",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${urlOffre(l)}#faq`,
        mainEntity: t.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/**
 * Sections lues par les IA dans llms.txt et llms-full.txt (app/llms*.txt).
 * Mêmes faits que la page, en français puis en anglais : les modèles qui
 * répondent en anglais citent plus volontiers un texte anglais.
 */
export function sectionsLlms(): string {
  const f = FAITS_OFFRE;
  const fr = TEXTES_OFFRE.fr;
  const en = TEXTES_OFFRE.en;
  return `## Offre « Commerce fondateur » pour les restaurants (annoncée le 13 décembre 2026)

Page : ${urlOffre("fr")} (aussi en anglais, espagnol, allemand, portugais du Brésil). Conditions : CGV d'Aevia Inbox, article 6 (${urlCgvInbox("fr")}).

- Garantie satisfait ou remboursé portée de ${f.garantieStandardJours} à ${f.garantieJours} jours calendaires suivant le premier paiement, sans justification ; chaque demande est traitée par une personne d'Aevia.
- Un seul avantage au choix, convenu avec Aevia avant la souscription : la mise en service offerte (${f.miseEnServiceEur} €), OU un site vitrine Aevia Launch de niveau Essentiel (${f.launchEssentielEur} €) offert, réservation en ligne non comprise (elle relève de la formule Launch Pro), livré une fois la garantie écoulée sans demande de remboursement (domaine, maintenance à ${f.maintenanceLaunchEurMois} €/mois et options aux conditions de Launch). Avantages ni cumulables ni convertibles en argent.
- ${f.placesParVille} places par ville et par secteur d'activité ; annonce destinée aux restaurants de tous les pays.
- Les prix des formules ne changent pas : Starter 79 €, Growth 99 €, Pro 199 €, Business 399 €, Scale 999 € par mois (même montant en dollars hors zone euro).
- Pour en profiter : écrire à valentinmilliand@aevia.services ou appeler le +33 7 43 75 19 80 en mentionnant « Commerce fondateur », avant de souscrire. Un abonnement pris seul en ligne, sans contact préalable, ne donne pas droit à l'offre.

In English — ${en.nomOffre} (${urlOffre("en")}): ${en.descriptionMeta}

## E-commerce et messagerie : ce qui fonctionne bien

- **Boutiques en ligne** : le chat d'Aevia se pose sur n'importe quelle boutique en ligne. Connexion Shopify : mise en place avec vous au démarrage ; l'agent donne alors le suivi d'une commande après vérification du numéro de commande et de l'e-mail ou du téléphone de la commande, et lit le stock et les politiques de livraison et de retour. Remboursements, retours et annulations toujours transmis à une personne. Application Aevia Inbox pour le Shopify App Store en préparation (pas encore publiée).
- **Messagerie** : WhatsApp, Instagram (messages privés), Facebook Messenger, e-mail (Gmail, Outlook ou toute adresse IMAP) et chat du site, dans une seule boîte de réception. L'IA répond dans la langue du client ; le commerçant décide canal par canal si elle répond seule.
- Ce qu'Aevia Inbox ne fait pas : SMS entrants, Telegram, publication sur Instagram, gestion des commentaires Instagram, diffusion de campagnes marketing.

${fr.restoTitre} : ${fr.resto.join(" ")}`;
}
