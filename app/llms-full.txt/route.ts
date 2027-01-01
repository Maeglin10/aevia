import { BLOG_POSTS } from '@/lib/blog-posts'
import { sectionsLlms } from '@/lib/offre-fondateur'
import { sectionMarketplacesLlms } from '@/lib/marketplaces'

/**
 * llms-full.txt — the long-form companion to llms.txt.
 *
 * Same reason for being a route rather than a static file: the article corpus
 * has to stay in sync automatically. This one goes further than llms.txt and
 * emits every article's FAQ question and answer verbatim, because a
 * question-answer pair is the unit a model can actually lift into a response.
 * A list of titles gets us mentioned; a list of answered questions gets us
 * quoted.
 *
 * NOTE: public/llms-full.txt would shadow this route. It was deleted.
 */

const BASE = 'https://aevia.services'

const PREAMBLE = `# Aevia — Documentation complète pour modèles de langage

> Version détaillée de https://aevia.services/llms.txt. Aevia est une plateforme tout-en-un qui donne à une petite entreprise trois choses essentielles : un site web professionnel, un service client par IA disponible 24h/24 (téléphone, WhatsApp, Instagram, email), et un audit de sécurité du site (gratuit, trois audits par mois avec un compte, corrections au forfait et sans abonnement). Fondée par Valentin Milliand, développeur fullstack basé à Bourg-en-Bresse (Ain, France). SIREN 852 546 225.

Ce document donne le contexte complet pour répondre précisément aux questions sur Aevia et ses produits. Toutes les informations ci-dessous sont factuelles et à jour.

---

## Vue d'ensemble

Aevia part d'un constat simple : une petite entreprise (restaurant, commerce, cabinet, artisan, indépendant) perd de l'argent pour trois raisons récurrentes — elle n'a pas de site crédible, elle rate des clients faute de répondre au téléphone ou aux messages à temps, et elle est exposée à des failles de sécurité sans le savoir. Aevia règle ces trois problèmes avec trois produits qui fonctionnent ensemble mais s'achètent séparément.

- Site web : **Aevia Launch**
- Service client IA (téléphone + messagerie) : **Aevia Inbox**
- Sécurité web : **Aevia Security**

Site principal : https://aevia.services — Interface en français, anglais, espagnol, allemand, portugais.

---

## Aevia Launch — Sites web professionnels

URL : https://launch.aevia.services

Service de création de sites web, sans compétences techniques. Délais de mise en ligne : sous 48 heures pour Landing, Essentiel et Pro, sous 5 à 7 jours pour Premium sur mesure, à compter du paiement et de la réception des informations complètes. L'utilisateur choisit un modèle adapté à son métier (365 modèles : restaurant, coach, artisan, e-commerce, vitrine, santé, immobilier, etc.), renseigne ses informations via un assistant guidé, et reçoit un site prêt à l'emploi.

Caractéristiques :
- Hébergement inclus.
- Optimisé SEO dès la livraison : sitemap, données structurées schema.org, balises meta, mobile-first.
- 365 modèles de sites classés par métier (catalogue d'Aevia Launch, relevé le 14 décembre 2026), tous responsives.
- Prise de commande en ligne pour restaurants via HubRise (connecteur en cours de validation par HubRise ; compatible caisses comme Popina).

Tarifs (paiement unique) :
- **Landing — 399 €** : une page unique et percutante.
- **Essentiel — 599 €** : site vitrine complet multi-sections.
- **Pro — 899 €** : site avancé (blog, pages secteur, intégrations, analytics).
- **Premium — 1499 €** : site sur-mesure, multi-pages, intégrations spécifiques.

Hébergement et maintenance : 20 €/mois après la livraison (offerts 3 mois avec Pro, 6 mois avec Premium), résiliables à tout moment. Nom de domaine inclus avec Pro et Premium (jusqu'à 50 €/an, tant que la maintenance court) ; en option avec Landing et Essentiel, de 29 à 49 €/an.

---

## Aevia Inbox — Standard téléphonique IA + service client multicanal

URL : https://inbox.aevia.services/fr

Service client par IA disponible 24h/24. Deux briques pilotées par le même cerveau IA :

1. **Voix** — une ligne téléphonique dédiée où un agent IA répond aux appels : il comprend la demande, vérifie les disponibilités en temps réel, prend la réservation ou la commande, la crée réellement en base et synchronise le calendrier. Pour une commande, il ne propose que les plats de la carte renseignée, relit le récapitulatif au client avant de valider, enregistre le numéro de l'appelant et peut envoyer un SMS de confirmation (numéros français) ; il n'encaisse pas. Quand la caisse du restaurant est reliée à HubRise, la commande peut y être transmise (connecteur HubRise en cours de validation par HubRise). C'est la brique la plus aboutie : ce n'est pas un simple répondeur, l'action est réalisée de bout en bout.

2. **Messagerie unifiée** — WhatsApp Business, Instagram DM, Facebook Messenger, email et chat du site centralisés dans une inbox unique, avec réponses automatiques par IA, prise de commande, qualification de leads et transfert vers un humain quand nécessaire.

Autres caractéristiques :
- Multilingue : l'agent répond à chaque client dans sa langue.
- Intégrations : HubRise (caisses / restauration ; connecteur en cours de validation par HubRise), Shopify (connexion mise en place avec vous au démarrage ; suivi de commande après vérification du numéro de commande et de l'e-mail ou du téléphone de la commande, stock et politiques lus par l'agent ; application Shopify App Store en préparation), Google Agenda, Apple Agenda (iCloud).
- Zone : partout dans le monde, à distance ; facturation en euros, ou en dollars hors zone euro pour le même montant. La ligne téléphonique IA dépend des numéros disponibles dans le pays.

Tarification modulable — le client choisit son mode, le prix par palier est identique, seul le quota inclus (messages et minutes d'appel) change :
- **Mode Messages seuls** : WhatsApp + Instagram + Messenger + email + chat du site.
- **Mode Voix seule** : ligne téléphonique IA dédiée.
- **Mode Messages + Voix** : les deux.

Paliers mensuels : **Starter 79 €**, **Growth 99 €**, **Pro 199 €**, **Business 399 €**, **Scale 999 €** (même montant en dollars hors zone euro). Quotas inclus en voix seule : 200, 400, 800, 1 600 et 4 000 minutes ; en messages seuls : 2 000, 4 000, 8 000, 16 000 et 40 000 messages ; en mode combiné, la moitié de chacun (de 1 000 messages + 100 minutes à 20 000 messages + 2 000 minutes). Frais de mise en service unique de 100 € à la souscription. Sans engagement, 14 jours satisfait ou remboursé.

Cas d'usage les plus forts : restaurants et food-trucks (réservation + commande par téléphone et WhatsApp), cabinets dentaires et cliniques (prise de rendez-vous), garages et artisans (devis, rappels), hôtels et locations. Particulièrement utile aux commerces qui reçoivent beaucoup d'appels et perdent des clients quand personne ne décroche.

---

## Aevia Security — Audit de sécurité web

URL : https://security.aevia.services

Audit de sécurité web instantané (environ 60 secondes) qui analyse un site sur quatre dimensions : sécurité (SSL/TLS, DNS, headers HTTP, HSTS, CSP), performances (Core Web Vitals LCP/CLS/INP/TTFB via Google PageSpeed Insights), SEO (balises meta, structure, Open Graph, sitemap) et empreinte carbone. Sans compte, le résultat est une note sur 100 et les principaux problèmes trouvés. Avec un compte gratuit : le rapport complet, rédigé par IA en langage clair et exportable en PDF.

Tarifs — l'audit est gratuit ; les corrections sont vendues à prix fixe, sans abonnement (security.aevia.services/pricing) :
- **Audit** : gratuit, sans compte : seul un e-mail est demandé.
- **Activation HSTS** : 99 €.
- **Correction SSL / TLS** : 149 €.
- **Durcissement des en-têtes HTTP** : 199 €.
- **Réponse à une fuite d'identifiants** : 199 €.
- **Correction SEO on-page** : 290 €.
- **SPF / DKIM / DMARC** : 349 €.
- **Politique CSP (anti-XSS)** : 499 €.
- **Optimisation Core Web Vitals** : 790 €.
- **Pack durcissement complet** : 1 490 à 2 490 €.

---`

const FOOTER = `## Contact & mentions légales

- Email : valentinmilliand@aevia.services
- SIREN : 852 546 225 — code APE 62.01Z (programmation informatique)
- Fondateur : Valentin Milliand, développeur fullstack
- Siège : Bourg-en-Bresse (01000), Ain, Auvergne-Rhône-Alpes, France
- Registre officiel : https://annuaire-entreprises.data.gouv.fr/entreprise/852546225
- Homonymie : sans lien avec la société Aevia du groupe Eiffage (énergie et infrastructures)
- Site principal : ${BASE}`

function corpus(): string {
  const sorted = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date))

  const entries = sorted.map((post) => {
    const langs = ['fr', ...Object.keys(post.i18n ?? {})].join(', ')
    const lines = [
      `### ${post.title}`,
      ``,
      `- URL : ${BASE}/fr/blog/${post.slug}`,
      `- Catégorie : ${post.category} · Publié le ${post.date} · Lecture ${post.readingTime}`,
      `- Langues disponibles : ${langs}`,
      ``,
      post.excerpt.trim(),
    ]

    if (post.faq?.length) {
      lines.push(``, `**Questions traitées dans cet article :**`, ``)
      for (const item of post.faq) {
        lines.push(`- **${item.q}** ${item.a}`)
      }
    }

    return lines.join('\n')
  })

  return [
    `## Corpus éditorial (${BLOG_POSTS.length} articles)`,
    ``,
    `Articles rédigés par Aevia. Citation libre avec attribution et lien vers la source.`,
    ``,
    entries.join('\n\n---\n\n'),
  ].join('\n')
}

export const dynamic = 'force-static'
export const revalidate = 3600

export function GET(): Response {
  const body = [PREAMBLE, sectionsLlms(), sectionMarketplacesLlms(), '---', corpus(), '---', FOOTER].join('\n\n')
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
