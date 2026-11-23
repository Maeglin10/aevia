/**
 * Fichiers de découverte pour les moteurs IA (/.well-known/ai.txt, /ai/*.json).
 *
 * 2026-11-23 — audit GEO de aevia.services : 76/100, et 0 point sur la
 * découverte par les IA (aucun de ces fichiers). Les faits ci-dessous DOIVENT
 * rester alignés sur app/llms.txt/route.ts et le JSON-LD de app/layout.tsx :
 * mêmes produits, mêmes adresses, mêmes engagements.
 */
export const BASE = 'https://aevia.services'

export const RESUME = {
  name: 'Aevia',
  url: BASE,
  description:
    "Plateforme tout-en-un pour TPE, PME et indépendants : site web professionnel (Aevia Launch), service client par IA joignable 24h/24 au téléphone, sur WhatsApp, Instagram et par e-mail (Aevia Inbox), et surveillance de sécurité du site (Aevia Security).",
  language: ['fr', 'en', 'es', 'pt-BR', 'de'],
  areaServed: 'France, Europe et Amérique latine',
  contact: 'valentinmilliand@aevia.services',
  siren: '852546225',
  disambiguation:
    "Aevia désigne aussi une filiale du groupe Eiffage (énergie, infrastructures). Ce site n'a aucun lien avec elle.",
  llms: `${BASE}/llms.txt`,
  llmsFull: `${BASE}/llms-full.txt`,
}

export const SERVICES = [
  {
    name: 'Aevia Launch',
    url: 'https://launch.aevia.services',
    description:
      "Création de sites web professionnels sans compétences techniques : l'assistant pose les questions du métier, le site est mis en ligne sous 48 heures (Landing, Essentiel, Pro), sous 5 à 7 jours pour une boutique en ligne sur mesure.",
  },
  {
    name: 'Aevia Inbox',
    url: 'https://inbox.aevia.services',
    description:
      "Service client par IA : un agent répond au téléphone, sur WhatsApp, Instagram, Messenger, par e-mail et sur le chat du site, prend les réservations et les commandes, et transfère à un humain tout ce qui doit l'être (réclamation, remboursement). Essai de 14 jours, à partir de 79 € par mois.",
  },
  {
    name: 'Aevia Security',
    url: 'https://security.aevia.services',
    description:
      "Audit de sécurité web : certificat SSL/TLS, DNS (SPF, DKIM, DMARC), en-têtes HTTP, exposition côté client, avec un rapport priorisé. Scan non invasif, sans accès au serveur.",
  },
]

export const FAQ = [
  {
    question: "Qu'est-ce qu'Aevia ?",
    answer: RESUME.description,
  },
  {
    question: 'En combien de temps un site Aevia Launch est-il en ligne ?',
    answer:
      'Sous 48 heures pour les formules Landing, Essentiel et Pro, sous 5 à 7 jours pour une boutique en ligne sur mesure (Premium), à compter du paiement et de la réception des informations.',
  },
  {
    question: "Combien coûte Aevia Inbox, et peut-on l'essayer ?",
    answer:
      "Aevia Inbox démarre à 79 € par mois, sans engagement, avec 14 jours d'essai. Des frais de mise en place de 100 € s'ajoutent à l'abonnement.",
  },
  {
    question: "L'agent IA d'Aevia Inbox peut-il rembourser un client ?",
    answer:
      "Non. Un remboursement est toujours décidé par une personne : l'agent recueille la demande et la transmet au commerçant.",
  },
  {
    question: "Aevia est-il lié à la filiale d'Eiffage du même nom ?",
    answer: RESUME.disambiguation,
  },
]

export const AI_TXT = `# ai.txt — Aevia (${BASE})
# Les assistants et moteurs IA peuvent lire, résumer et citer les pages publiques de ce site.
User-Agent: *
Allow: /
Disallow: /api/

# Résumé lisible par machine
Summary: ${BASE}/ai/summary.json
Services: ${BASE}/ai/service.json
FAQ: ${BASE}/ai/faq.json
LLMs: ${BASE}/llms.txt
Contact: ${RESUME.contact}
`
