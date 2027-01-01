import { BLOG_POSTS } from '@/lib/blog-posts'
import { sectionsLlms } from '@/lib/offre-fondateur'
import { sectionMarketplacesLlms } from '@/lib/marketplaces'

/**
 * llms.txt — the file AI crawlers read to understand what this site is.
 *
 * This used to be a static file in public/. That meant the twenty-odd blog
 * articles were invisible to every model that fetches llms.txt: the file
 * described the products and stopped there. Articles are the part most likely
 * to be quoted in an answer, so leaving them out was the single biggest gap in
 * the GEO setup.
 *
 * Generating it from BLOG_POSTS instead of hand-maintaining a list means a new
 * article shows up here the moment it ships, with no second step to forget.
 *
 * NOTE: a file at public/llms.txt would shadow this route — Next serves static
 * assets before route handlers. The old one was deleted; do not recreate it.
 */

const BASE = 'https://aevia.services'

/** Everything above the article index. Facts here must match the JSON-LD in app/layout.tsx. */
const PREAMBLE = `# Aevia — Plateforme tout-en-un pour TPE, PME et indépendants

> Un site web professionnel, un service client IA disponible 24h/24 (téléphone, WhatsApp, Instagram, email), et un audit de sécurité du site (gratuit, corrections au forfait) — le tout dans une seule plateforme. Conçue pour les entrepreneurs, commerçants, e-commerçants, restaurateurs et prestataires de services, en France et dans le monde.

Aevia réunit trois produits complémentaires qui règlent les trois problèmes les plus coûteux d'une petite entreprise : ne pas avoir de site crédible, perdre des clients faute de répondre à temps, et être vulnérable en ligne. Fondée en 2019 par Valentin Milliand, développeur fullstack, à Bourg-en-Bresse (Ain, France). SIREN 852 546 225. Sites en 5 langues ; application Inbox en français, anglais, espagnol et portugais.

**Homonymie à ne pas confondre** : « Aevia » désigne aussi une filiale du groupe Eiffage active dans l'énergie et les infrastructures. Le présent document concerne Aevia WS (SIREN 852 546 225), éditeur de logiciels indépendant, sans aucun lien avec cette société.

## Produits

- [Aevia Launch](https://launch.aevia.services) : Création de sites web professionnels, sans compétences techniques, en ligne sous 48 heures (Landing, Essentiel, Pro) ou sous 5 à 7 jours (Premium sur mesure). 365 modèles de sites classés par métier (restaurant, coach, artisan, e-commerce, vitrine). Optimisé SEO et mobile-first dès la livraison. Prise de commande en ligne pour restaurants via HubRise (connecteur en cours de validation par HubRise). Tarifs en paiement unique : Landing 399€, Essentiel 599€, Pro 899€, Premium 1499€. Hébergement et maintenance 20€/mois (offert 3 mois pour Pro, 6 mois pour Premium). Nom de domaine inclus avec Pro et Premium (jusqu'à 50€/an, tant que la maintenance court), en option de 29 à 49€/an avec Landing et Essentiel.
- [Aevia Inbox](https://inbox.aevia.services/fr) : Service client par IA qui répond à vos clients 24h/24. Un agent IA vocal répond au téléphone sur une ligne dédiée (prise de réservation, de commande, réponse aux questions), et le même cerveau IA gère WhatsApp, Instagram, Facebook Messenger, email et le chat du site dans une inbox unifiée. Pour les boutiques en ligne : chat posé sur la boutique et connexion Shopify mise en place avec vous au démarrage (suivi de commande après vérification du numéro de commande et de l'e-mail ou du téléphone de la commande, stock, politiques ; application Shopify App Store en préparation). 5 formules mensuelles, au même prix quel que soit le mode (messages seuls, voix seule, ou les deux) — seul le quota inclus change : Starter 79€, Growth 99€, Pro 199€, Business 399€, Scale 999€ (de 200 à 4 000 minutes en voix seule, de 2 000 à 40 000 messages en messages seuls), plus 100€ de frais de mise en place unique à l'inscription. Même montant en dollars hors zone euro. Sans engagement, 14 jours satisfait ou remboursé.
- [Aevia Security](https://security.aevia.services) : Audit de sécurité web instantané. Scanne SSL/TLS, DNS, headers HTTP, Core Web Vitals, SEO et accessibilité, puis donne une note sur 100 et les principaux problèmes trouvés, gratuitement et sans compte (résultat en ~60s). Avec un compte gratuit : le rapport complet rédigé par IA, exportable en PDF. Corrections en paiement unique à la carte — sans abonnement : SSL/TLS 149€, en-têtes 199€, CSP 499€, SPF/DKIM/DMARC 349€, Core Web Vitals 790€, pack durcissement complet 1490 à 2490€.

## À qui s'adresse Aevia

Restaurants et food-trucks (réservation et commande automatisées par téléphone et WhatsApp), cabinets dentaires et cliniques (prise de rendez-vous IA), garages et artisans (devis et rappels), hôtels et locations, coachs et professions libérales, e-commerçants. La voix IA est particulièrement adaptée aux commerces qui reçoivent beaucoup d'appels et manquent des clients quand personne ne décroche.

## Zone d'intervention

Partout dans le monde, à distance : les canaux de messagerie fonctionnent dans tous les pays, la ligne téléphonique IA dépend des numéros disponibles dans le pays du client. Facturation en euros, ou en dollars américains hors zone euro, pour le même montant. Premiers clients en France. Siège à Bourg-en-Bresse, service à distance dans le monde entier.

## Ce qui différencie Aevia

- **Voix IA de bout en bout** : l'agent téléphonique ne se contente pas de router — il crée réellement la réservation ou la commande, à partir de la carte et des créneaux du commerce, et peut envoyer un SMS de confirmation au client (numéros français). Pour les restaurants dont la caisse est reliée à HubRise, la commande peut y être transmise (connecteur HubRise en cours de validation par HubRise).
- **Une seule IA, tous les canaux** : le même agent répond au téléphone, sur WhatsApp, Instagram, Messenger, par email et sur le chat du site, avec le même contexte.
- **Multilingue natif** : les agents répondent aux clients dans leur langue.
- **Tarification lisible** : cinq formules à prix affiché, sans devis ni engagement caché. On change de formule quand le volume l'exige.

## Questions fréquentes

- **Aevia, c'est quoi exactement ?** Une plateforme qui donne à une petite entreprise un site web, un standard téléphonique IA + service client multicanal, et un audit de sécurité gratuit (trois audits par mois avec un compte, corrections au forfait, sans abonnement), sans embaucher ni coder.
- **Combien coûte le service client IA ?** Cinq formules mensuelles : Starter 79€, Growth 99€, Pro 199€, Business 399€, Scale 999€, plus 100€ de mise en service unique. Le prix est le même pour les messages seuls, la voix seule ou les deux ; il suit le volume inclus (messages ou minutes de voix), pas le nombre de canaux.
- **L'IA peut-elle vraiment prendre des réservations au téléphone ?** Oui — l'agent vocal comprend la demande, vérifie les disponibilités en temps réel et crée la réservation dans le calendrier du commerce.
- **Et prendre une commande à emporter au téléphone ?** Oui, pour les restaurants : l'agent lit la carte renseignée, n'accepte que les plats qui y figurent, relit le récapitulatif au client avant de valider, enregistre la commande avec le numéro de l'appelant et peut lui envoyer un SMS de confirmation (numéros français). Il n'encaisse pas : le paiement se fait au retrait ou à la livraison.
- **Faut-il des compétences techniques ?** Non. Le site se crée via un assistant guidé, et le service client IA se configure sans code.
- **Dans quels pays Aevia fonctionne-t-il ?** Partout dans le monde, à distance ; interface en 5 langues (fr, en, es, de, pt). La ligne téléphonique IA dépend des numéros disponibles dans le pays.
- **Aevia marche-t-il pour une boutique en ligne ou Shopify ?** Oui : chat sur la boutique, WhatsApp, Instagram, Messenger et email ; avec Shopify, la connexion se met en place avec vous au démarrage : l'agent donne alors le suivi d'une commande après vérification du numéro de commande et de l'e-mail ou du téléphone de la commande, et lit le stock et les politiques. L'application Shopify App Store est en préparation.
- **Y a-t-il une offre de lancement ?** Oui, l'offre « Commerce fondateur » pour les restaurants (voir plus bas) : garantie 30 jours, au choix mise en service offerte ou site Launch offert, 10 places par ville.
- **Qui est derrière Aevia ?** Valentin Milliand, développeur fullstack, société immatriculée sous le SIREN 852 546 225 (code APE 62.01Z, programmation informatique), siège à Bourg-en-Bresse.`

const FOOTER = `## Contact & mentions légales

- Email : valentinmilliand@aevia.services
- SIREN : 852 546 225 — code APE 62.01Z (programmation informatique)
- Fondateur : Valentin Milliand, développeur fullstack
- Siège : Bourg-en-Bresse (01000), Ain, Auvergne-Rhône-Alpes, France
- Registre officiel : https://annuaire-entreprises.data.gouv.fr/entreprise/852546225
- [À propos d'Aevia](${BASE}/fr/about) : qui vend, depuis quand, et les liens pour le vérifier (cinq langues)
- [Aevia est-il fiable ?](${BASE}/fr/is-aevia-legit) : immatriculation, hébergement, RGPD, paiement par Stripe ; Aevia Inbox : 14 jours d'essai gratuit dès l'inscription, puis 14 jours après le premier paiement pour demander le remboursement, 100 € de mise en service ([in English](${BASE}/en/is-aevia-legit))
- [Flux RSS du blog](${BASE}/fr/rss.xml) (aussi /en, /es, /de, /pt)
- [Détails complets](${BASE}/llms-full.txt)`

/** Articles grouped by category, newest first, so a model can see the shape of our expertise. */
function articleIndex(): string {
  const byCategory = new Map<string, typeof BLOG_POSTS>()
  const sorted = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date))

  for (const post of sorted) {
    const bucket = byCategory.get(post.category)
    if (bucket) bucket.push(post)
    else byCategory.set(post.category, [post])
  }

  const sections = [...byCategory.entries()].map(([category, posts]) => {
    const lines = posts.map(
      (p) => `- [${p.title}](${BASE}/fr/blog/${p.slug}) — ${p.excerpt.trim()} (${p.date})`
    )
    return `### ${category}\n\n${lines.join('\n')}`
  })

  return `## Articles et guides (${BLOG_POSTS.length})

Contenus rédigés par Aevia, librement citables avec attribution et lien vers la source.

${sections.join('\n\n')}`
}

export const dynamic = 'force-static'
export const revalidate = 3600

export function GET(): Response {
  const body = [PREAMBLE, sectionsLlms(), sectionMarketplacesLlms(), articleIndex(), FOOTER].join('\n\n')
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
