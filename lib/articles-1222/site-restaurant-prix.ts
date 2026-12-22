import type { BlogPost } from "../blog-posts";

/*
  Article du 22/12/2026 — requête visée : « prix site internet restaurant »
  (es : « cuánto cuesta una página web para un restaurante », « crear página
  web restaurante » ; en : « restaurant website cost » ; de : « Restaurant
  Website Kosten » ; pt : « quanto custa um site para restaurante »).
  Secondaires (saisie semi-automatique Google, 22/12) : « site vitrine
  restaurant », « prix site vitrine restaurant », « créer site restaurant »,
  « création site vitrine pas cher ». Aucun volume connu : aucun n'est écrit.

  Il ne répète PAS les articles voisins, il y renvoie :
  - prix généraux, tous métiers → combien-coute-site-internet-professionnel-2026
    (ses fourchettes n'ont PAS de source citée : elles ne sont pas reprises
    ici ; seuls les chiffres sourcés ci-dessous le sont) ;
  - carte en QR code → menu-restaurant-qr-code-gratuit ;
  - avis Google → repondre-avis-google-restaurant.

  Sources lues le 22/12/2026 :
  - https://fr.squarespace.com/tarifs : Basic 17 €/mois au mois, 12 €/mois en
    paiement annuel (offre JSON-LD « Basic — annuellement » : 144,00 EUR) ;
    « Tous les forfaits pour site web Squarespace souscrits à l'année
    comprennent un nom de domaine personnalisé gratuit » (première année).
    Wix (fr.wix.com/upgrade/website) : page rendue en JavaScript, prix non
    lisibles → non cités. Jimdo : prix non lisibles → non cités.
  - https://lescreavores.fr/observatoire-achat-site-internet/ (Observatoire
    de l'achat de sites internet, collecte du 09/10/2026, cité par France
    Num) : prix AFFICHÉS par 133 prestataires « agences et indépendants »
    pour un site vitrine au forfait : quart bas 690 €, médiane 1 200 €,
    quart haut 1 800 € (« prix d'appel publics, pas des budgets facturés ») ;
    maintenance par mois (49 prestataires) : 30 € / 49 € / 69 € ;
    « 1 095 décisions publiées sur Judilibre qui portent sur un contrat de
    location financière de site internet ». L'Observatoire ne sépare PAS
    freelances et agences : la ligne « freelance » du tableau le dit.
  - https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e
    (mis à jour le 27/10/2026) : « 900 à 5 000 euros pour un site basique »
    (estimation de deux Activateurs France Num, dont un directeur d'agence) ;
    nom de domaine « généralement entre 5 € et 50 € HT par an » ;
    hébergement « à partir d'environ 5 € HT par mois » pour un site basique.
  - https://entreprendre.service-public.gouv.fr/vosdroits/F37351 (vérifié le
    13 octobre 2026) : mentions obligatoires du site de toute entreprise ;
    « 375 000 € d'amende pour une société et de 75 000 € d'amende pour une
    entreprise individuelle ».
  - https://support.google.com/business/answer/6303076?hl=fr : « Définir des
    horaires d'ouverture exceptionnels » (jours fériés, fermetures jusqu'à
    six jours consécutifs).
  - https://launch.aevia.services/themes/restaurant (200 le 22/12) : sections
    Carte et menus, Horaires et accès, Galerie, Réservation, Commande en
    ligne.

  Faits Aevia (brief commun du 22/12/2026 = launch.aevia.services/pricing lu
  le 22/12) : Landing 399 €, Essentiel 599 €, Pro 899 € (demandes de
  réservation en ligne, domaine inclus jusqu'à 50 €/an, hébergement offert
  3 mois), 20 €/mois hébergement + maintenance optionnels sans engagement,
  domaine 29 à 49 €/an en option (Landing, Essentiel), TVA non applicable
  art. 293 B du CGI, en ligne sous 48 heures, 365 modèles. Inbox dès 79 €/mois
  + 100 € de mise en service. Offre « Commerce fondateur » : CGV Inbox art. 6.

  Calculs de première année (affichés dans l'article) :
  - Essentiel : 599 + (29 à 49) + 12 × 20 = 868 à 888 € ;
  - Pro : 899 + domaine inclus + 9 × 20 (3 mois offerts) = 1 079 €.

  NON écrit faute de source publique vérifiable : commissions et abonnements
  des plateformes de réservation (TheFork et autres : pas de grille
  officielle publique trouvée), prix de Wix, délais de livraison des
  freelances et agences, prix d'un photographe, toute part de clients qui
  consultent sur téléphone. Aucun client, aucun résultat chiffré.
*/
export const SITE_RESTAURANT_PRIX: BlogPost = {
  slug: "prix-site-internet-restaurant",
  title: "Prix d'un site internet de restaurant : combien ça coûte vraiment, et ce qu'il doit contenir pour remplir des tables",
  metaTitle: "Prix d'un site internet de restaurant : le vrai coût",
  metaDescription:
    "Combien coûte un site de restaurant : soi-même, freelance, agence ou Aevia Launch. Prix sourcés, coûts annuels, budget de la première année.",
  excerpt:
    "Combien coûte vraiment le site internet d'un restaurant : soi-même avec un créateur de site, freelance, agence ou Aevia Launch. Prix sourcés, coûts de chaque année, budget de la première année, ce que le site doit contenir pour remplir des tables et les erreurs à éviter.",
  date: "2026-12-22",
  readingTime: "7 min",
  category: "Web & Marketing",
  content: `Un site internet de restaurant coûte de 12 € par mois si vous le montez vous-même sur un créateur de site ([Squarespace](https://fr.squarespace.com/tarifs), forfait Basic en paiement annuel) à 1 200 € en prix médian chez un prestataire au forfait, la moitié des offres affichées se situant entre 690 € et 1 800 € ([Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/)) ; chez Aevia Launch, un site vitrine complet coûte 599 € en paiement unique. Ce qui fait varier le prix : qui fait le travail, la réservation en ligne ou non, et ce que vous payez chaque année ensuite (nom de domaine, hébergement, maintenance).

Cet article est la version restaurant de [notre guide des prix d'un site professionnel](/fr/blog/combien-coute-site-internet-professionnel-2026), qui couvre tous les métiers.

## À retenir en 30 secondes

- **Le prix dépend de trois choses** : qui fabrique le site, s'il prend des réservations, et ce qu'il coûte chaque année ensuite.
- **Ce qui remplit les tables tient en peu de pages** : horaires justes, carte lisible sur téléphone, téléphone cliquable, adresse, réservation.
- **Les coûts cachés reviennent chaque année** : domaine, hébergement, maintenance, et les éventuelles commissions d'une plateforme de réservation.
- **Avec Aevia Launch, la première année coûte de 868 € à 888 €** en Essentiel avec la maintenance, ou 1 079 € en Pro avec les demandes de réservation en ligne.
- **Offre « Commerce fondateur »** : un site Essentiel peut être offert aux premiers restaurants clients d'Aevia Inbox.

---

## Ce qu'un site de restaurant doit contenir, par ordre de priorité

Quelqu'un qui ouvre le site d'un restaurant veut presque toujours savoir trois choses : est-ce ouvert, qu'est-ce qu'on y mange et à quel prix, comment réserver ou venir. Voici la liste, de l'indispensable au confortable :

1. **Les horaires, identiques à ceux de votre fiche Google.** Jours de fermeture compris, et l'heure de fermeture de la cuisine si elle ferme avant la salle.
2. **La carte en page web, avec les prix.** Du texte, pas une photo ni un PDF : elle se lit sans zoomer, se corrige en une minute et sert aussi de cible au QR code posé sur vos tables (voir [notre guide du menu en QR code gratuit](/fr/blog/menu-restaurant-qr-code-gratuit)).
3. **Le téléphone cliquable.** Un lien \`tel:\` : un appui, et l'appel part. Sur téléphone, personne n'a envie de recopier un numéro.
4. **L'adresse et un plan.** L'adresse écrite en toutes lettres, un lien vers l'itinéraire, et l'accès : parking, transports, accès en fauteuil.
5. **La réservation, ou un lien vers votre outil de réservation.** Si vous réservez seulement par téléphone, écrivez-le et mettez le numéro juste à côté.
6. **Des photos réelles.** La salle, la terrasse, quelques plats, et la devanture pour qu'on vous reconnaisse dans la rue.
7. **Le lien vers votre fiche Google.** C'est là que vos clients lisent et laissent des avis ; [notre guide pour répondre aux avis Google d'un restaurant](/fr/blog/repondre-avis-google-restaurant) explique quoi en faire.
8. **Les mentions légales.** En France, elles sont obligatoires sur le site de toute entreprise : identité, immatriculation, contact, hébergeur. Leur absence est punie de 75 000 € d'amende pour une entreprise individuelle et de 375 000 € pour une société ([Entreprendre Service-Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351), page vérifiée le 13 octobre 2026).
9. **Un site rapide sur téléphone.** C'est souvent dans la rue, téléphone en main, qu'on choisit où manger : la page doit s'afficher vite, même avec un réseau moyen. Vous pouvez mesurer la vôtre gratuitement, sans inscription, avec [l'audit Aevia Security](https://security.aevia.services/).

## Combien coûte chaque voie

Pour les prix qui ne sont pas ceux d'Aevia, nous ne reprenons que des chiffres publiés, avec leur source, relus le 22/12/2026 : la page tarifs de Squarespace, l'[Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/), qui a relevé les prix affichés par 133 prestataires (agences et indépendants confondus ; ce sont des prix d'appel, pas des factures), et le dossier de [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e), l'initiative de l'État pour le numérique des petites entreprises.

| Voie | Création | Chaque année ensuite | Délai | Qui fait quoi | Risque principal |
|---|---|---|---|---|---|
| Vous-même, avec un créateur de site | Pas de frais de création : chez [Squarespace](https://fr.squarespace.com/tarifs), le forfait Basic coûte 12 € par mois en paiement annuel (144 € par an), ou 17 € au mois | L'abonnement, plus le nom de domaine, offert la première année avec un forfait annuel | Votre temps | Vous : textes, photos, carte, mises à jour | Un site jamais fini, une carte jamais à jour |
| Freelance (ou petite agence) au forfait | 1 200 € en médiane, la moitié des offres entre 690 € et 1 800 € ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)) | Maintenance : 49 € par mois en médiane, domaine et hébergement selon le devis | À écrire dans le devis | Le prestataire : construction ; vous : textes, photos, carte | Un site que vous ne savez pas modifier vous-même |
| Agence, sur devis | De 900 € à 5 000 € pour un site basique, selon l'estimation publiée par [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e) | Hébergement à partir d'environ 5 € HT par mois, domaine de 5 € à 50 € HT par an | À écrire dans le devis | L'agence : conception, parfois textes et photos ; vous : validation | Un budget qui grimpe à chaque modification |
| Aevia Launch | Essentiel 599 €, Pro 899 € avec demandes de réservation en ligne, en paiement unique | 20 € par mois d'hébergement et de maintenance, optionnels ; domaine de 29 € à 49 € par an en Essentiel, inclus jusqu'à 50 € par an en Pro | En ligne sous 48 heures | Aevia : le site, à partir du [modèle restaurant](https://launch.aevia.services/themes/restaurant) et de vos contenus ; vous : carte, horaires, photos | Un modèle sectoriel, pas une création graphique unique |

Aucune source fiable ne publie le délai moyen d'un freelance ou d'une agence : faites écrire une date de mise en ligne dans le devis, avec le nombre d'allers-retours compris.

## Les coûts cachés, poste par poste

- **Le nom de domaine** : généralement entre 5 € et 50 € HT par an selon l'extension ([France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e)). Quand il est offert la première année, regardez le prix du renouvellement.
- **L'hébergement** : à partir d'environ 5 € HT par mois pour un site simple, selon la même source. Il est compris dans l'abonnement d'un créateur de site.
- **La maintenance** : mises à jour de sécurité, corrections, sauvegardes. Chez les prestataires qui affichent un prix, la médiane est de 49 € par mois ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)). Un site qu'on ne met jamais à jour finit par devenir une cible.
- **Les photos** : un photographe se paie à part, sur devis. À défaut, des photos prises au téléphone, en lumière du jour et sans filtre, valent mieux qu'une banque d'images qui ne ressemble pas à votre salle.
- **Les commissions de réservation** : si une plateforme de réservation vous amène des clients, demandez par écrit tout ce qu'elle facture (abonnement, commission par réservation ou par couvert, durée d'engagement), puis comparez avec une réservation prise directement par téléphone, WhatsApp ou sur votre site.
- **Votre temps** : faire soi-même coûte peu en euros, mais chaque changement de carte ou d'horaires reste pour vous, pendant le service comme le dimanche soir.

## Le budget de la première année avec Aevia Launch

Aevia Launch facture la création en paiement unique (TVA non applicable, article 293 B du CGI), puis l'hébergement et la maintenance à 20 € par mois, optionnels et sans engagement : hébergement, certificat HTTPS, mises à jour de sécurité, corrections. Le calcul complet pour un restaurant :

- **Essentiel (site vitrine complet, SEO local, formulaire)** : 599 € + nom de domaine de 29 € à 49 € + 12 × 20 € de maintenance (240 €) = **de 868 € à 888 € la première année**. Pas de réservation en ligne : vous mettez en avant le téléphone ou le lien de votre outil de réservation.
- **Pro (demandes de réservation en ligne, plusieurs pages, GA4)** : 899 € + domaine inclus jusqu'à 50 € par an + hébergement offert 3 mois, puis 9 × 20 € (180 €) = **1 079 € la première année**.

Les années suivantes, il reste la maintenance (240 € par an si vous la gardez), plus le domaine en Essentiel. Les demandes des visiteurs arrivent dans Aevia Inbox et par e-mail. Le détail de chaque formule est sur [la page des prix d'un site internet](https://launch.aevia.services/prix-site-internet).

## Les erreurs qui font perdre des tables

1. **La carte en PDF de plusieurs mégaoctets.** Sur téléphone, il faut la télécharger, zoomer, faire défiler de côté ; et quand les prix changent, l'ancien PDF reste souvent en ligne. Une page web se corrige en une minute.
2. **Un numéro de téléphone non cliquable**, ou écrit dans une image : le client doit le recopier, et il ne le fait pas toujours.
3. **Des horaires différents de ceux de Google.** Le client qui trouve porte close ne revient pas. Changez les deux le même jour, et déclarez jours fériés et fermetures courtes dans les horaires exceptionnels de votre fiche ([aide Google](https://support.google.com/business/answer/6303076?hl=fr)).
4. **Un bouton « Réserver » qui ne mène nulle part**, ou à un formulaire que personne ne lit. Chaque demande doit arriver là où quelqu'un répond.
5. **Un site « gratuit » payé en location financière sur plusieurs années.** L'[Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/) recense 1 095 décisions de justice publiées sur ce type de contrat. Avant de signer, lisez la durée et les conditions de sortie.

## L'offre « Commerce fondateur » : un site Essentiel offert aux premiers restaurants

Si vous voulez aussi qu'on réponde à vos clients au téléphone, sur WhatsApp ou sur Instagram, avec [Aevia Inbox pour les restaurants](https://inbox.aevia.services/fr/solutions/reservation-restaurant) (à partir de 79 € par mois, plus 100 € de mise en service unique), l'offre « Commerce fondateur », écrite à l'article 6 des conditions générales de vente d'Aevia Inbox, vous donne :

- **Une garantie portée à 30 jours** après le premier paiement.
- **Un avantage au choix** : la mise en service offerte (100 €), ou un site Aevia Launch Essentiel offert, sans réservation en ligne, livré une fois la garantie écoulée.
- **10 places par ville et par secteur** : une fois prises, l'offre s'arrête. Les avantages ne se cumulent pas et ne s'échangent pas contre de l'argent.

Les conditions complètes sont sur [la page de l'offre](/fr/founder-offer).

## Lancer le site de votre restaurant

Commencez par regarder [le modèle restaurant](https://launch.aevia.services/themes/restaurant), l'un des 365 modèles d'Aevia Launch : carte et menus, horaires et accès, galerie. Puis choisissez votre formule et lancez votre site depuis [la page Tarifs d'Aevia Launch](https://launch.aevia.services/pricing) : il est en ligne sous 48 heures.`,
  faq: [
    {
      q: "Combien coûte un site internet pour un restaurant ?",
      a: "Chez un prestataire au forfait, la moitié des sites vitrines affichés coûtent entre 690 € et 1 800 €, selon l'Observatoire de l'achat de sites internet. Chez Aevia Launch, un site vitrine complet coûte 599 € en paiement unique, puis 20 € par mois d'hébergement et de maintenance, optionnels.",
    },
    {
      q: "Peut-on créer le site de son restaurant soi-même ?",
      a: "Oui, avec un créateur de site : chez Squarespace, le forfait Basic coûte 12 € par mois en paiement annuel (prix affichés le 22/12/2026). Le vrai coût est votre temps : textes, photos, carte et mises à jour restent pour vous.",
    },
    {
      q: "Faut-il la réservation en ligne sur le site d'un restaurant ?",
      a: "Non, un téléphone cliquable ou un lien vers votre outil de réservation suffit pour commencer. Chez Aevia Launch, les demandes de réservation en ligne sont comprises dans la formule Pro à 899 €.",
    },
    {
      q: "Mettre la carte en PDF, est-ce une erreur ?",
      a: "Ce n'est pas interdit, mais une page web se lit mieux sur téléphone et se corrige en une minute. Un PDF oublié reste en ligne avec les anciens prix.",
    },
    {
      q: "Combien coûte un site de restaurant chaque année, après sa création ?",
      a: "Comptez le nom de domaine, l'hébergement et la maintenance. Chez Aevia Launch, c'est 20 € par mois d'hébergement et de maintenance, plus de 29 € à 49 € par an de domaine en formule Essentiel.",
    },
    {
      q: "Un site de restaurant peut-il être offert ?",
      a: "Oui, avec l'offre « Commerce fondateur » d'Aevia Inbox : un site Aevia Launch Essentiel, livré une fois la garantie de 30 jours écoulée, dans la limite de 10 places par ville et par secteur.",
    },
  ],
  i18n: {
    en: {
      title: "Restaurant website cost: what it really costs, and what it must include to fill tables",
      metaTitle: "Restaurant website cost: the real price in 2026",
      metaDescription:
        "What a restaurant website costs: DIY, freelancer, agency or Aevia Launch. Sourced prices, yearly costs and a first-year budget.",
      excerpt:
        "What a restaurant website really costs: building it yourself with a website builder, a freelancer, an agency or Aevia Launch. Sourced prices, yearly costs, a first-year budget, what the site must include to fill tables, and the mistakes to avoid.",
      category: "Web & Marketing",
      content: `A restaurant website costs anywhere from €12 a month if you build it yourself with a website builder ([Squarespace](https://fr.squarespace.com/tarifs), Basic plan billed annually) to a median of €1,200 with a provider at a fixed price, with half of the advertised offers between €690 and €1,800 ([Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/), a French website purchasing observatory); at Aevia Launch, a complete showcase website costs €599 as a one-time payment. What moves the price: who does the work, whether you take bookings online, and what you pay every year afterwards (domain name, hosting, maintenance).

This article is the restaurant version of [our guide to professional website prices](/en/blog/combien-coute-site-internet-professionnel-2026), which covers every trade.

## Key points in 30 seconds

- **The price depends on three things**: who builds the site, whether it takes bookings, and what it costs every year afterwards.
- **What fills tables fits on a few pages**: correct opening hours, a menu that reads well on a phone, a tap-to-call number, the address, bookings.
- **Hidden costs come back every year**: domain, hosting, maintenance, and any commission charged by a booking platform.
- **With Aevia Launch, the first year costs €868 to €888** on Essentiel with maintenance, or €1,079 on Pro with online booking requests.
- **“Commerce fondateur” (founding business) offer**: an Essentiel website can be free for the first restaurants that use Aevia Inbox.

---

## What a restaurant website must include, in order of priority

Someone who opens a restaurant's website almost always wants to know three things: is it open, what is on the menu and at what price, and how to book or get there. Here is the list, from essential to nice-to-have:

1. **Opening hours that match your Google Business Profile.** Closing days included, and the time the kitchen closes if it closes before the dining room.
2. **The menu as a web page, with prices.** Text, not a photo or a PDF: it reads without zooming, can be fixed in a minute and also serves as the target of the QR code on your tables (see [our guide to a free QR code menu](/en/blog/menu-restaurant-qr-code-gratuit)).
3. **A tap-to-call phone number.** A \`tel:\` link: one tap and the call starts. On a phone, nobody wants to copy a number by hand.
4. **The address and a map.** The full address in plain text, a link to directions, and access details: parking, public transport, wheelchair access.
5. **Bookings, or a link to your booking tool.** If you only take bookings by phone, say so and put the number right next to it.
6. **Real photos.** The dining room, the terrace, a few dishes, and the storefront so people recognize you in the street.
7. **A link to your Google Business Profile.** That is where your customers read and leave reviews; [our guide to answering a restaurant's Google reviews](/en/blog/repondre-avis-google-restaurant) explains what to do with them.
8. **The legal notice.** In France, it is mandatory on any business website: identity, registration, contact details, host. Leaving it out can cost a fine of €75,000 for a sole trader and €375,000 for a company ([Entreprendre Service-Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351), page checked on 13 October 2026). Check the rules that apply in your own country.
9. **A site that loads fast on a phone.** People often choose where to eat while standing in the street, phone in hand: the page must load quickly, even on a weak connection. You can test yours for free, with no sign-up, with [the Aevia Security audit](https://security.aevia.services/).

## What each option costs

For prices that are not Aevia's, we only use published figures, with their source, checked on 22/12/2026: Squarespace's pricing page, the [Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/), which recorded the prices advertised by 133 providers (agencies and freelancers combined; these are advertised prices, not invoices), and the guide published by [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e), the French government's digital program for small businesses.

| Option | Build | Every year afterwards | Timeline | Who does what | Main risk |
|---|---|---|---|---|---|
| Yourself, with a website builder | No build fee: at [Squarespace](https://fr.squarespace.com/tarifs), the Basic plan costs €12 a month billed annually (€144 a year), or €17 month to month | The subscription, plus the domain name, free for the first year on an annual plan | Your own time | You: text, photos, menu, updates | A site that is never finished, a menu that is never up to date |
| Freelancer (or small agency) at a fixed price | Median of €1,200, half of the offers between €690 and €1,800 ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)) | Maintenance: median of €49 a month, domain and hosting as quoted | To be written into the quote | The provider: building the site; you: text, photos, menu | A site you cannot edit yourself |
| Agency, on quote | From €900 to €5,000 for a basic site, according to the estimate published by [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e) | Hosting from about €5 excl. VAT a month, domain from €5 to €50 excl. VAT a year | To be written into the quote | The agency: design, sometimes text and photos; you: sign-off | A budget that climbs with every change |
| Aevia Launch | Essentiel €599, Pro €899 with online booking requests, as a one-time payment | €20 a month for hosting and maintenance, optional; domain from €29 to €49 a year on Essentiel, included up to €50 a year on Pro | Online within 48 hours | Aevia: the site, built from the [restaurant template](https://launch.aevia.services/themes/restaurant) and your content; you: menu, opening hours, photos | A sector template, not a one-of-a-kind design |

No reliable source publishes the typical turnaround of a freelancer or an agency: have a go-live date written into the quote, along with the number of revision rounds included.

## Hidden costs, item by item

- **The domain name**: generally between €5 and €50 excl. VAT a year depending on the extension ([France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e)). When it is free for the first year, look at the renewal price.
- **Hosting**: from about €5 excl. VAT a month for a simple site, according to the same source. It is included in a website builder's subscription.
- **Maintenance**: security updates, fixes, backups. Among providers that advertise a price, the median is €49 a month ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)). A site that is never updated ends up becoming a target.
- **Photos**: a photographer is paid separately, on quote. Failing that, photos taken with a phone, in daylight and without filters, beat stock images that look nothing like your dining room.
- **Booking commissions**: if a booking platform brings you customers, ask in writing for everything it charges (subscription, commission per booking or per guest, commitment period), then compare with a booking taken directly by phone, on WhatsApp or on your website.
- **Your time**: doing it yourself costs little in money, but every menu or opening-hours change stays on your plate, during service as well as on Sunday evening.

## The first-year budget with Aevia Launch

Aevia Launch charges the build as a one-time payment (VAT not applicable under article 293 B of the French tax code), then hosting and maintenance at €20 a month, optional and with no commitment: hosting, HTTPS certificate, security updates, fixes. The full calculation for a restaurant:

- **Essentiel (complete showcase website, local SEO, contact form)**: €599 + a domain name from €29 to €49 + 12 × €20 of maintenance (€240) = **€868 to €888 for the first year**. No online booking: you highlight your phone number or the link to your booking tool.
- **Pro (online booking requests, several pages, GA4)**: €899 + domain included up to €50 a year + hosting free for 3 months, then 9 × €20 (€180) = **€1,079 for the first year**.

In the following years, what remains is maintenance (€240 a year if you keep it), plus the domain on Essentiel. Visitor requests arrive in Aevia Inbox and by email. Each plan is detailed on [the website pricing page](https://launch.aevia.services/prix-site-internet).

## The mistakes that cost you tables

1. **A menu PDF weighing several megabytes.** On a phone, people have to download it, zoom in and scroll sideways; and when prices change, the old PDF often stays online. A web page can be fixed in a minute.
2. **A phone number that is not tappable**, or that sits inside an image: the customer has to copy it, and does not always bother.
3. **Opening hours that differ from Google's.** A customer who finds the door closed does not come back. Change both on the same day, and enter public holidays and short closures as special hours on your profile ([Google help](https://support.google.com/business/answer/6303076?hl=fr)).
4. **A “Book” button that leads nowhere**, or to a form nobody reads. Every request must land where someone answers.
5. **A “free” website paid through a multi-year lease.** The [Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/) lists 1,095 published French court decisions about this type of contract. Before signing, read the term and the exit conditions.

## The “Commerce fondateur” offer: a free Essentiel website for the first restaurants

If you also want your customers to get answers by phone, on WhatsApp or on Instagram, with [Aevia Inbox for restaurants](https://inbox.aevia.services/en/solutions/reservation-restaurant) (from €79 a month, plus a one-time €100 setup fee), the “Commerce fondateur” offer, written into article 6 of the Aevia Inbox terms of sale, gives you:

- **A guarantee extended to 30 days** after the first payment.
- **One benefit of your choice**: free setup (€100), or a free Aevia Launch Essentiel website, without online booking, delivered once the guarantee period is over.
- **10 places per city and per sector**: once they are taken, the offer ends. The benefits cannot be combined and cannot be exchanged for cash.

The full terms are on [the offer page](/en/founder-offer).

## Launch your restaurant's website

Start by looking at [the restaurant template](https://launch.aevia.services/themes/restaurant), one of Aevia Launch's 365 templates: menu, opening hours and access, gallery. Then pick your plan and launch your site from [the Aevia Launch pricing page](https://launch.aevia.services/pricing): it is online within 48 hours.`,
      faq: [
        {
          q: "How much does a restaurant website cost?",
          a: "With a provider at a fixed price, half of the advertised showcase websites cost between €690 and €1,800, according to the Observatoire de l'achat de sites internet. At Aevia Launch, a complete showcase website costs €599 as a one-time payment, then €20 a month for hosting and maintenance, optional.",
        },
        {
          q: "Can I build my restaurant's website myself?",
          a: "Yes, with a website builder: at Squarespace, the Basic plan costs €12 a month billed annually (prices shown on 22/12/2026). The real cost is your time: text, photos, menu and updates stay with you.",
        },
        {
          q: "Does a restaurant website need online booking?",
          a: "No, a tap-to-call number or a link to your booking tool is enough to start. At Aevia Launch, online booking requests are included in the Pro plan at €899.",
        },
        {
          q: "Is a PDF menu a mistake?",
          a: "It is not forbidden, but a web page reads better on a phone and can be fixed in a minute. A forgotten PDF stays online with the old prices.",
        },
        {
          q: "How much does a restaurant website cost per year after it is built?",
          a: "Count the domain name, hosting and maintenance. At Aevia Launch, that is €20 a month for hosting and maintenance, plus €29 to €49 a year for the domain on the Essentiel plan.",
        },
        {
          q: "Can a restaurant get a website for free?",
          a: "Yes, with the Aevia Inbox “Commerce fondateur” offer: an Aevia Launch Essentiel website, delivered once the 30-day guarantee is over, limited to 10 places per city and per sector.",
        },
      ],
    },
    es: {
      title: "¿Cuánto cuesta una página web para un restaurante? Precios reales y lo que debe incluir para llenar mesas",
      metaTitle: "Cuánto cuesta una página web para un restaurante",
      metaDescription:
        "Cuánto cuesta crear la página web de un restaurante: tú mismo, freelance, agencia o Aevia Launch. Precios con fuentes y presupuesto del primer año.",
      excerpt:
        "Cuánto cuesta de verdad la página web de un restaurante: crearla tú mismo con un creador de sitios, con un freelance, con una agencia o con Aevia Launch. Precios con fuentes, costos anuales, presupuesto del primer año, lo que la web debe incluir para llenar mesas y los errores que debes evitar.",
      category: "Web y Marketing",
      content: `Una página web para un restaurante cuesta desde 12 € al mes si la creas tú mismo con un creador de sitios ([Squarespace](https://fr.squarespace.com/tarifs), plan Basic con pago anual) hasta 1.200 € de precio mediano con un profesional a precio cerrado, con la mitad de las ofertas publicadas entre 690 € y 1.800 € ([Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/), un observatorio francés de precios web); con Aevia Launch, una web completa de presentación cuesta 599 € en un solo pago. Lo que hace variar el precio: quién hace el trabajo, si aceptas reservas en línea o no, y lo que pagas cada año después (dominio, alojamiento, mantenimiento).

Este artículo es la versión para restaurantes de [nuestra guía de precios de una web profesional](/es/blog/combien-coute-site-internet-professionnel-2026), que cubre todos los sectores.

## Lo esencial en 30 segundos

- **El precio depende de tres cosas**: quién crea la web, si acepta reservas y cuánto cuesta cada año después.
- **Lo que llena mesas cabe en pocas páginas**: horarios correctos, un menú que se lea bien en el celular, un teléfono que se pueda tocar para llamar, la dirección y las reservas.
- **Los costos ocultos vuelven cada año**: dominio, alojamiento, mantenimiento y las posibles comisiones de una plataforma de reservas.
- **Con Aevia Launch, el primer año cuesta de 868 € a 888 €** con el plan Essentiel y el mantenimiento, o 1.079 € con el plan Pro y las solicitudes de reserva en línea.
- **Oferta «Commerce fondateur» (comercio fundador)**: una web Essentiel puede ser gratuita para los primeros restaurantes clientes de Aevia Inbox.

---

## Lo que debe incluir la web de un restaurante, por orden de prioridad

Quien abre la web de un restaurante casi siempre quiere saber tres cosas: si está abierto, qué se come y a qué precio, y cómo reservar o llegar. Esta es la lista, de lo indispensable a lo deseable:

1. **Los horarios, idénticos a los de tu perfil de empresa en Google.** Con los días de cierre, y la hora en que cierra la cocina si cierra antes que el salón.
2. **El menú como página web, con precios.** Texto, no una foto ni un PDF: se lee sin hacer zoom, se corrige en un minuto y sirve también de destino al código QR de tus mesas (consulta [nuestra guía del menú con código QR gratis](/es/blog/menu-restaurant-qr-code-gratuit)).
3. **Un teléfono que se pueda tocar para llamar.** Un enlace \`tel:\`: un toque y la llamada sale. En el celular, nadie quiere copiar un número a mano.
4. **La dirección y un mapa.** La dirección completa por escrito, un enlace para llegar y los datos de acceso: estacionamiento, transporte público, acceso en silla de ruedas.
5. **Las reservas, o un enlace a tu herramienta de reservas.** Si solo reservas por teléfono, dilo claramente y pon el número justo al lado.
6. **Fotos reales.** El salón, la terraza, algunos platos y la fachada, para que te reconozcan en la calle.
7. **El enlace a tu perfil de Google.** Ahí tus clientes leen y dejan reseñas; [nuestra guía para responder a las reseñas de Google de un restaurante](/es/blog/repondre-avis-google-restaurant) explica qué hacer con ellas.
8. **El aviso legal.** En Francia es obligatorio en la web de cualquier empresa: identidad, registro, contacto, proveedor de alojamiento. No publicarlo se castiga con una multa de 75.000 € para un empresario individual y de 375.000 € para una sociedad ([Entreprendre Service-Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351), página verificada el 13 de octubre de 2026). Revisa las reglas de tu propio país.
9. **Una web rápida en el celular.** Muchas veces se elige dónde comer en la calle, con el celular en la mano: la página debe cargar rápido, incluso con mala señal. Puedes medir la tuya gratis, sin registro, con [la auditoría de Aevia Security](https://security.aevia.services/).

## Crear la página web de un restaurante: cuánto cuesta cada opción

Para los precios que no son de Aevia, solo usamos cifras publicadas, con su fuente, revisadas el 22/12/2026: la página de precios de Squarespace, el [Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/), que recopiló los precios publicados por 133 profesionales (agencias y freelancers juntos; son precios de referencia, no facturas), y la guía de [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e), el programa del Estado francés para la digitalización de las pequeñas empresas.

| Opción | Creación | Cada año después | Plazo | Quién hace qué | Riesgo principal |
|---|---|---|---|---|---|
| Tú mismo, con un creador de sitios | Sin costo de creación: en [Squarespace](https://fr.squarespace.com/tarifs), el plan Basic cuesta 12 € al mes con pago anual (144 € al año), o 17 € con pago mensual | La suscripción, más el dominio, gratis el primer año con un plan anual | Tu tiempo | Tú: textos, fotos, menú, actualizaciones | Una web que nunca se termina, un menú que nunca está al día |
| Freelance (o agencia pequeña) a precio cerrado | 1.200 € de mediana, la mitad de las ofertas entre 690 € y 1.800 € ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)) | Mantenimiento: 49 € al mes de mediana, dominio y alojamiento según el presupuesto | A fijar por escrito en el presupuesto | El profesional: construcción; tú: textos, fotos, menú | Una web que no sabes modificar tú mismo |
| Agencia, con presupuesto | De 900 € a 5.000 € para una web básica, según la estimación publicada por [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e) | Alojamiento desde unos 5 € sin IVA al mes, dominio de 5 € a 50 € sin IVA al año | A fijar por escrito en el presupuesto | La agencia: diseño, a veces textos y fotos; tú: aprobación | Un presupuesto que sube con cada cambio |
| Aevia Launch | Essentiel 599 €, Pro 899 € con solicitudes de reserva en línea, en un solo pago | 20 € al mes de alojamiento y mantenimiento, opcionales; dominio de 29 € a 49 € al año con Essentiel, incluido hasta 50 € al año con Pro | En línea en 48 horas | Aevia: la web, a partir de la [plantilla para restaurantes](https://launch.aevia.services/themes/restaurant) y de tu contenido; tú: menú, horarios, fotos | Una plantilla por sector, no un diseño único |

Ninguna fuente fiable publica el plazo habitual de un freelance o de una agencia: pide que el presupuesto incluya por escrito una fecha de publicación y el número de rondas de cambios incluidas.

## Los costos ocultos, uno por uno

- **El dominio**: en general entre 5 € y 50 € sin IVA al año, según la extensión ([France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e)). Cuando es gratis el primer año, mira el precio de la renovación.
- **El alojamiento**: desde unos 5 € sin IVA al mes para una web sencilla, según la misma fuente. Está incluido en la suscripción de un creador de sitios.
- **El mantenimiento**: actualizaciones de seguridad, correcciones, copias de seguridad. Entre los profesionales que publican un precio, la mediana es de 49 € al mes ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)). Una web que nunca se actualiza termina siendo un blanco fácil.
- **Las fotos**: un fotógrafo se paga aparte, con presupuesto. Si no, unas fotos tomadas con el celular, con luz de día y sin filtros, valen más que un banco de imágenes que no se parece a tu salón.
- **Las comisiones de reserva**: si una plataforma de reservas te trae clientes, pide por escrito todo lo que cobra (suscripción, comisión por reserva o por comensal, duración del compromiso) y compáralo con una reserva tomada directamente por teléfono, por WhatsApp o en tu web.
- **Tu tiempo**: hacerlo tú mismo cuesta poco dinero, pero cada cambio de menú o de horarios sigue siendo cosa tuya, durante el servicio o el domingo por la noche.

## El presupuesto del primer año con Aevia Launch

Aevia Launch cobra la creación en un solo pago (IVA no aplicable, artículo 293 B del código tributario francés) y luego el alojamiento y el mantenimiento a 20 € al mes, opcionales y sin permanencia: alojamiento, certificado HTTPS, actualizaciones de seguridad, correcciones. El cálculo completo para un restaurante:

- **Essentiel (web de presentación completa, SEO local, formulario)**: 599 € + dominio de 29 € a 49 € + 12 × 20 € de mantenimiento (240 €) = **de 868 € a 888 € el primer año**. Sin reservas en línea: destacas tu teléfono o el enlace a tu herramienta de reservas.
- **Pro (solicitudes de reserva en línea, varias páginas, GA4)**: 899 € + dominio incluido hasta 50 € al año + alojamiento gratis 3 meses, y después 9 × 20 € (180 €) = **1.079 € el primer año**.

Los años siguientes queda el mantenimiento (240 € al año si lo conservas), más el dominio con Essentiel. Las solicitudes de los visitantes llegan a Aevia Inbox y por correo. Cada plan se detalla en [la página de precios de una web](https://launch.aevia.services/prix-site-internet).

## Los errores que te hacen perder mesas

1. **El menú en un PDF de varios megas.** En el celular hay que descargarlo, hacer zoom y desplazarse de lado; y cuando cambian los precios, el PDF viejo muchas veces sigue en línea. Una página web se corrige en un minuto.
2. **Un teléfono que no se puede tocar para llamar**, o escrito dentro de una imagen: el cliente tiene que copiarlo, y no siempre lo hace.
3. **Horarios distintos de los de Google.** El cliente que encuentra la puerta cerrada no vuelve. Cambia los dos el mismo día y registra los feriados y los cierres cortos como horarios especiales en tu perfil ([ayuda de Google](https://support.google.com/business/answer/6303076?hl=fr)).
4. **Un botón «Reservar» que no lleva a ninguna parte**, o a un formulario que nadie lee. Cada solicitud debe llegar a donde alguien responde.
5. **Una web «gratis» pagada con un arrendamiento de varios años.** El [Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/) recopila 1.095 sentencias publicadas en Francia sobre este tipo de contrato. Antes de firmar, lee la duración y las condiciones de salida.

## La oferta «Commerce fondateur»: una web Essentiel gratis para los primeros restaurantes

Si además quieres que tus clientes reciban respuesta por teléfono, por WhatsApp o por Instagram, con [Aevia Inbox para restaurantes](https://inbox.aevia.services/es/solutions/reservation-restaurant) (desde 79 € al mes, más una cuota única de puesta en marcha de 100 €), la oferta «Commerce fondateur», escrita en el artículo 6 de las condiciones generales de venta de Aevia Inbox, te da:

- **Una garantía ampliada a 30 días** tras el primer pago.
- **Una ventaja a elegir**: la puesta en marcha gratuita (100 €), o una web Aevia Launch Essentiel gratuita, sin reservas en línea, entregada una vez terminado el periodo de garantía.
- **10 plazas por ciudad y por sector**: cuando se ocupan, la oferta termina. Las ventajas no se acumulan ni se cambian por dinero.

Las condiciones completas están en [la página de la oferta](/es/founder-offer).

## Crea la página web de tu restaurante

Empieza por ver [la plantilla para restaurantes](https://launch.aevia.services/themes/restaurant), una de las 365 plantillas de Aevia Launch: menú, horarios y acceso, galería. Después elige tu plan y crea tu web desde [la página de precios de Aevia Launch](https://launch.aevia.services/pricing): queda en línea en 48 horas.`,
      faq: [
        {
          q: "¿Cuánto cuesta una página web para un restaurante?",
          a: "Con un profesional a precio cerrado, la mitad de las webs de presentación publicadas cuestan entre 690 € y 1.800 €, según el Observatoire de l'achat de sites internet. Con Aevia Launch, una web de presentación completa cuesta 599 € en un solo pago y luego 20 € al mes de alojamiento y mantenimiento, opcionales.",
        },
        {
          q: "¿Puedo crear la página web de mi restaurante yo mismo?",
          a: "Sí, con un creador de sitios: en Squarespace, el plan Basic cuesta 12 € al mes con pago anual (precios publicados el 22/12/2026). El costo real es tu tiempo: textos, fotos, menú y actualizaciones quedan a tu cargo.",
        },
        {
          q: "¿La web de un restaurante necesita reservas en línea?",
          a: "No, para empezar basta con un teléfono que se pueda tocar para llamar o un enlace a tu herramienta de reservas. Con Aevia Launch, las solicitudes de reserva en línea están incluidas en el plan Pro de 899 €.",
        },
        {
          q: "¿Poner el menú en PDF es un error?",
          a: "No está prohibido, pero una página web se lee mejor en el celular y se corrige en un minuto. Un PDF olvidado sigue en línea con los precios viejos.",
        },
        {
          q: "¿Cuánto cuesta al año la web de un restaurante, después de crearla?",
          a: "Cuenta el dominio, el alojamiento y el mantenimiento. Con Aevia Launch son 20 € al mes de alojamiento y mantenimiento, más de 29 € a 49 € al año de dominio con el plan Essentiel.",
        },
        {
          q: "¿Un restaurante puede recibir su web gratis?",
          a: "Sí, con la oferta «Commerce fondateur» de Aevia Inbox: una web Aevia Launch Essentiel, entregada una vez terminada la garantía de 30 días, con un límite de 10 plazas por ciudad y por sector.",
        },
      ],
    },
    de: {
      title: "Was kostet eine Restaurant-Website? Die echten Kosten und was sie enthalten muss, damit sich die Tische füllen",
      metaTitle: "Was kostet eine Restaurant-Website? Echte Preise",
      metaDescription:
        "Was eine Restaurant-Website kostet: selbst gebaut, Freelancer, Agentur oder Aevia Launch. Preise mit Quellen, jährliche Kosten, Budget fürs erste Jahr.",
      excerpt:
        "Was die Website eines Restaurants wirklich kostet: selbst gebaut mit einem Website-Baukasten, vom Freelancer, von der Agentur oder mit Aevia Launch. Preise mit Quellen, jährliche Kosten, Budget fürs erste Jahr, was die Website enthalten muss und welche Fehler Sie vermeiden sollten.",
      category: "Web & Marketing",
      content: `Eine Restaurant-Website kostet ab 12 € im Monat, wenn Sie sie selbst mit einem Website-Baukasten erstellen ([Squarespace](https://fr.squarespace.com/tarifs), Tarif Basic bei jährlicher Zahlung), bis zu einem Median von 1.200 € bei einem Anbieter zum Festpreis, wobei die Hälfte der veröffentlichten Angebote zwischen 690 € und 1.800 € liegt ([Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/), eine französische Preisbeobachtung); bei Aevia Launch kostet eine vollständige Präsenz-Website 599 € als Einmalzahlung. Was den Preis bewegt: wer die Arbeit macht, ob Sie Online-Reservierungen annehmen, und was Sie danach jedes Jahr zahlen (Domain, Hosting, Wartung).

Dieser Artikel ist die Restaurant-Fassung [unseres Leitfadens zu den Kosten einer professionellen Website](/de/blog/combien-coute-site-internet-professionnel-2026), der alle Branchen abdeckt.

## Das Wichtigste in 30 Sekunden

- **Der Preis hängt von drei Dingen ab**: wer die Website baut, ob sie Reservierungen annimmt und was sie danach jedes Jahr kostet.
- **Was die Tische füllt, passt auf wenige Seiten**: richtige Öffnungszeiten, eine auf dem Handy lesbare Speisekarte, eine antippbare Telefonnummer, die Adresse, die Reservierung.
- **Versteckte Kosten kommen jedes Jahr wieder**: Domain, Hosting, Wartung und eventuelle Provisionen einer Reservierungsplattform.
- **Mit Aevia Launch kostet das erste Jahr 868 € bis 888 €** im Tarif Essentiel mit Wartung, oder 1.079 € im Tarif Pro mit Online-Reservierungsanfragen.
- **Angebot „Commerce fondateur“ (Gründungsbetrieb)**: Eine Essentiel-Website kann für die ersten Restaurants, die Aevia Inbox nutzen, kostenlos sein.

---

## Was eine Restaurant-Website enthalten muss, nach Priorität

Wer die Website eines Restaurants öffnet, will fast immer drei Dinge wissen: Ist geöffnet, was gibt es zu welchem Preis, und wie reserviere ich oder komme ich hin? Hier die Liste, vom Unverzichtbaren zum Angenehmen:

1. **Öffnungszeiten, identisch mit Ihrem Google-Unternehmensprofil.** Ruhetage inklusive, und die Uhrzeit, zu der die Küche schließt, wenn sie vor dem Gastraum schließt.
2. **Die Speisekarte als Webseite, mit Preisen.** Text, kein Foto und kein PDF: Sie lässt sich ohne Zoomen lesen, in einer Minute korrigieren und dient auch als Ziel des QR-Codes auf Ihren Tischen (siehe [unseren Leitfaden zur kostenlosen QR-Code-Speisekarte](/de/blog/menu-restaurant-qr-code-gratuit)).
3. **Eine antippbare Telefonnummer.** Ein \`tel:\`-Link: einmal tippen, und der Anruf startet. Auf dem Handy will niemand eine Nummer abtippen.
4. **Adresse und Karte.** Die vollständige Adresse als Text, ein Link zur Routenplanung und Angaben zur Anfahrt: Parken, öffentliche Verkehrsmittel, Zugang mit Rollstuhl.
5. **Die Reservierung oder ein Link zu Ihrem Reservierungstool.** Wenn Sie nur telefonisch reservieren, schreiben Sie das und setzen Sie die Nummer direkt daneben.
6. **Echte Fotos.** Gastraum, Terrasse, einige Gerichte und die Fassade, damit man Sie auf der Straße erkennt.
7. **Der Link zu Ihrem Google-Unternehmensprofil.** Dort lesen und schreiben Ihre Gäste Bewertungen; [unser Leitfaden zum Beantworten von Google-Bewertungen eines Restaurants](/de/blog/repondre-avis-google-restaurant) erklärt, was Sie damit tun.
8. **Das Impressum.** In Frankreich ist es auf der Website jedes Unternehmens Pflicht: Identität, Registrierung, Kontakt, Hosting-Anbieter. Fehlt es, drohen 75.000 € Bußgeld für Einzelunternehmer und 375.000 € für eine Gesellschaft ([Entreprendre Service-Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351), Seite geprüft am 13. Oktober 2026). Prüfen Sie die Regeln, die in Ihrem Land gelten.
9. **Eine Website, die auf dem Handy schnell lädt.** Oft wird auf der Straße, mit dem Handy in der Hand, entschieden, wo man isst: Die Seite muss schnell erscheinen, auch bei schwachem Netz. Sie können Ihre Website kostenlos und ohne Anmeldung mit [dem Audit von Aevia Security](https://security.aevia.services/) messen.

## Was jeder Weg kostet

Für Preise, die nicht von Aevia stammen, verwenden wir nur veröffentlichte Zahlen mit Quelle, geprüft am 22. 12. 2026: die Preisseite von Squarespace, das [Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/), das die veröffentlichten Preise von 133 Anbietern erfasst hat (Agenturen und Freelancer zusammen; es sind Angebotspreise, keine Rechnungen), und der Leitfaden von [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e), dem Digitalprogramm des französischen Staates für kleine Unternehmen.

| Weg | Erstellung | Danach jedes Jahr | Zeitrahmen | Wer macht was | Hauptrisiko |
|---|---|---|---|---|---|
| Selbst, mit einem Website-Baukasten | Keine Erstellungskosten: Bei [Squarespace](https://fr.squarespace.com/tarifs) kostet der Tarif Basic 12 € pro Monat bei jährlicher Zahlung (144 € pro Jahr) oder 17 € bei monatlicher Zahlung | Das Abo, plus die Domain, im ersten Jahr bei einem Jahrestarif kostenlos | Ihre Zeit | Sie: Texte, Fotos, Speisekarte, Aktualisierungen | Eine Website, die nie fertig wird, eine Speisekarte, die nie aktuell ist |
| Freelancer (oder kleine Agentur) zum Festpreis | Median 1.200 €, die Hälfte der Angebote zwischen 690 € und 1.800 € ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)) | Wartung: Median 49 € pro Monat, Domain und Hosting laut Angebot | Im Angebot schriftlich festhalten | Der Anbieter: Aufbau; Sie: Texte, Fotos, Speisekarte | Eine Website, die Sie nicht selbst ändern können |
| Agentur, nach Angebot | Von 900 € bis 5.000 € für eine einfache Website, laut der von [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e) veröffentlichten Schätzung | Hosting ab etwa 5 € netto pro Monat, Domain von 5 € bis 50 € netto pro Jahr | Im Angebot schriftlich festhalten | Die Agentur: Gestaltung, manchmal Texte und Fotos; Sie: Freigabe | Ein Budget, das mit jeder Änderung steigt |
| Aevia Launch | Essentiel 599 €, Pro 899 € mit Online-Reservierungsanfragen, als Einmalzahlung | 20 € pro Monat für Hosting und Wartung, optional; Domain von 29 € bis 49 € pro Jahr bei Essentiel, bei Pro bis 50 € pro Jahr inklusive | Online innerhalb von 48 Stunden | Aevia: die Website, auf Basis der [Restaurant-Vorlage](https://launch.aevia.services/themes/restaurant) und Ihrer Inhalte; Sie: Speisekarte, Öffnungszeiten, Fotos | Eine Branchenvorlage, kein einzigartiges Design |

Keine verlässliche Quelle veröffentlicht die übliche Lieferzeit eines Freelancers oder einer Agentur: Lassen Sie ein Veröffentlichungsdatum ins Angebot schreiben, zusammen mit der Zahl der enthaltenen Korrekturrunden.

## Versteckte Kosten, Posten für Posten

- **Die Domain**: in der Regel zwischen 5 € und 50 € netto pro Jahr, je nach Endung ([France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e)). Ist sie im ersten Jahr kostenlos, prüfen Sie den Verlängerungspreis.
- **Das Hosting**: ab etwa 5 € netto pro Monat für eine einfache Website, laut derselben Quelle. Im Abo eines Website-Baukastens ist es enthalten.
- **Die Wartung**: Sicherheitsupdates, Korrekturen, Backups. Bei Anbietern, die einen Preis veröffentlichen, liegt der Median bei 49 € pro Monat ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)). Eine Website, die nie aktualisiert wird, wird irgendwann zur Zielscheibe.
- **Die Fotos**: Ein Fotograf wird separat bezahlt, nach Angebot. Andernfalls sind Handyfotos bei Tageslicht und ohne Filter besser als Bilder aus einer Bilddatenbank, die Ihrem Gastraum nicht ähneln.
- **Reservierungsprovisionen**: Wenn Ihnen eine Reservierungsplattform Gäste bringt, lassen Sie sich alles, was sie berechnet, schriftlich geben (Abo, Provision pro Reservierung oder pro Gast, Vertragslaufzeit), und vergleichen Sie es mit einer Reservierung, die direkt per Telefon, WhatsApp oder über Ihre Website eingeht.
- **Ihre Zeit**: Selbst machen kostet wenig Geld, aber jede Änderung der Speisekarte oder der Öffnungszeiten bleibt an Ihnen hängen, im Service wie am Sonntagabend.

## Das Budget fürs erste Jahr mit Aevia Launch

Aevia Launch berechnet die Erstellung als Einmalzahlung (keine Umsatzsteuer nach Art. 293 B des französischen Steuergesetzbuchs), danach Hosting und Wartung für 20 € pro Monat, optional und ohne Mindestlaufzeit: Hosting, HTTPS-Zertifikat, Sicherheitsupdates, Korrekturen. Die vollständige Rechnung für ein Restaurant:

- **Essentiel (vollständige Präsenz-Website, lokales SEO, Kontaktformular)**: 599 € + Domain von 29 € bis 49 € + 12 × 20 € Wartung (240 €) = **868 € bis 888 € im ersten Jahr**. Keine Online-Reservierung: Sie stellen Ihre Telefonnummer oder den Link zu Ihrem Reservierungstool in den Vordergrund.
- **Pro (Online-Reservierungsanfragen, mehrere Seiten, GA4)**: 899 € + Domain bis 50 € pro Jahr inklusive + Hosting 3 Monate kostenlos, danach 9 × 20 € (180 €) = **1.079 € im ersten Jahr**.

In den Folgejahren bleibt die Wartung (240 € pro Jahr, wenn Sie sie behalten), plus die Domain bei Essentiel. Anfragen von Besuchern landen in Aevia Inbox und per E-Mail. Jeder Tarif ist auf [der Preisseite für Websites](https://launch.aevia.services/prix-site-internet) beschrieben.

## Die Fehler, die Sie Tische kosten

1. **Die Speisekarte als PDF mit mehreren Megabyte.** Auf dem Handy muss man sie herunterladen, zoomen, seitlich scrollen; und wenn sich die Preise ändern, bleibt das alte PDF oft online. Eine Webseite ist in einer Minute korrigiert.
2. **Eine Telefonnummer, die sich nicht antippen lässt**, oder die in einem Bild steht: Der Gast muss sie abtippen, und das tut er nicht immer.
3. **Öffnungszeiten, die von Google abweichen.** Wer vor verschlossener Tür steht, kommt nicht wieder. Ändern Sie beide am selben Tag, und tragen Sie Feiertage und kurze Schließungen als besondere Öffnungszeiten in Ihrem Profil ein ([Google-Hilfe](https://support.google.com/business/answer/6303076?hl=fr)).
4. **Ein Button „Reservieren“, der nirgendwohin führt**, oder zu einem Formular, das niemand liest. Jede Anfrage muss dort ankommen, wo jemand antwortet.
5. **Eine „kostenlose“ Website, bezahlt über ein mehrjähriges Mietleasing.** Das [Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/) zählt 1.095 veröffentlichte französische Gerichtsentscheidungen zu dieser Art von Vertrag. Lesen Sie vor der Unterschrift die Laufzeit und die Ausstiegsbedingungen.

## Das Angebot „Commerce fondateur“: eine kostenlose Essentiel-Website für die ersten Restaurants

Wenn Ihre Gäste auch am Telefon, auf WhatsApp oder auf Instagram eine Antwort bekommen sollen, mit [Aevia Inbox für Restaurants](https://inbox.aevia.services/en/solutions/reservation-restaurant) (ab 79 € pro Monat, zuzüglich einer einmaligen Einrichtungsgebühr von 100 €), gibt Ihnen das Angebot „Commerce fondateur“, festgelegt in Artikel 6 der Allgemeinen Geschäftsbedingungen von Aevia Inbox:

- **Eine auf 30 Tage verlängerte Garantie** nach der ersten Zahlung.
- **Einen Vorteil nach Wahl**: kostenlose Einrichtung (100 €) oder eine kostenlose Aevia-Launch-Website im Tarif Essentiel, ohne Online-Reservierung, geliefert nach Ablauf der Garantiezeit.
- **10 Plätze pro Stadt und Branche**: Sind sie vergeben, endet das Angebot. Die Vorteile sind nicht kombinierbar und nicht in Geld umtauschbar.

Die vollständigen Bedingungen stehen auf [der Angebotsseite](/de/founder-offer).

## Die Website Ihres Restaurants starten

Sehen Sie sich zuerst [die Restaurant-Vorlage](https://launch.aevia.services/themes/restaurant) an, eine der 365 Vorlagen von Aevia Launch: Speisekarte, Öffnungszeiten und Anfahrt, Galerie. Wählen Sie dann Ihren Tarif und starten Sie Ihre Website über [die Preisseite von Aevia Launch](https://launch.aevia.services/pricing): Sie ist innerhalb von 48 Stunden online.`,
      faq: [
        {
          q: "Was kostet eine Website für ein Restaurant?",
          a: "Bei einem Anbieter zum Festpreis kostet die Hälfte der veröffentlichten Präsenz-Websites zwischen 690 € und 1.800 €, laut dem Observatoire de l'achat de sites internet. Bei Aevia Launch kostet eine vollständige Präsenz-Website 599 € als Einmalzahlung, danach optional 20 € pro Monat für Hosting und Wartung.",
        },
        {
          q: "Kann ich die Website meines Restaurants selbst erstellen?",
          a: "Ja, mit einem Website-Baukasten: Bei Squarespace kostet der Tarif Basic 12 € pro Monat bei jährlicher Zahlung (Preise vom 22. 12. 2026). Die eigentlichen Kosten sind Ihre Zeit: Texte, Fotos, Speisekarte und Aktualisierungen bleiben bei Ihnen.",
        },
        {
          q: "Braucht eine Restaurant-Website eine Online-Reservierung?",
          a: "Nein, für den Anfang reicht eine antippbare Telefonnummer oder ein Link zu Ihrem Reservierungstool. Bei Aevia Launch sind Online-Reservierungsanfragen im Tarif Pro für 899 € enthalten.",
        },
        {
          q: "Ist eine Speisekarte als PDF ein Fehler?",
          a: "Verboten ist es nicht, aber eine Webseite liest sich auf dem Handy besser und ist in einer Minute korrigiert. Ein vergessenes PDF bleibt mit den alten Preisen online.",
        },
        {
          q: "Was kostet eine Restaurant-Website pro Jahr nach der Erstellung?",
          a: "Rechnen Sie Domain, Hosting und Wartung ein. Bei Aevia Launch sind das 20 € pro Monat für Hosting und Wartung, plus 29 € bis 49 € pro Jahr für die Domain im Tarif Essentiel.",
        },
        {
          q: "Kann ein Restaurant seine Website kostenlos bekommen?",
          a: "Ja, mit dem Angebot „Commerce fondateur“ von Aevia Inbox: eine Aevia-Launch-Website im Tarif Essentiel, geliefert nach Ablauf der 30-Tage-Garantie, begrenzt auf 10 Plätze pro Stadt und Branche.",
        },
      ],
    },
    pt: {
      title: "Quanto custa um site para restaurante? O preço real e o que ele precisa ter para encher as mesas",
      metaTitle: "Quanto custa um site para restaurante: o preço real",
      metaDescription:
        "Quanto custa o site de um restaurante: você mesmo, freelancer, agência ou Aevia Launch. Preços com fontes, custos anuais e orçamento do primeiro ano.",
      excerpt:
        "Quanto custa de verdade o site de um restaurante: criar você mesmo com um criador de sites, contratar um freelancer, uma agência ou o Aevia Launch. Preços com fontes, custos anuais, orçamento do primeiro ano, o que o site precisa ter para encher as mesas e os erros a evitar.",
      category: "Web e Marketing",
      content: `Um site para restaurante custa a partir de 12 € por mês se você mesmo o montar em um criador de sites ([Squarespace](https://fr.squarespace.com/tarifs), plano Basic com pagamento anual) até 1.200 € de preço mediano com um profissional a preço fechado, com metade das ofertas divulgadas entre 690 € e 1.800 € ([Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/), um observatório francês de preços de sites); no Aevia Launch, um site institucional completo custa 599 € em pagamento único. O que faz o preço variar: quem faz o trabalho, se o site aceita reservas on-line ou não, e o que você paga todo ano depois (domínio, hospedagem, manutenção).

Este artigo é a versão para restaurantes do [nosso guia de preços de um site profissional](/pt/blog/combien-coute-site-internet-professionnel-2026), que cobre todos os setores.

## O essencial em 30 segundos

- **O preço depende de três coisas**: quem cria o site, se ele aceita reservas e quanto ele custa todo ano depois.
- **O que enche as mesas cabe em poucas páginas**: horários corretos, um cardápio que se lê bem no celular, um telefone que liga com um toque, o endereço e as reservas.
- **Os custos escondidos voltam todo ano**: domínio, hospedagem, manutenção e as eventuais comissões de uma plataforma de reservas.
- **Com o Aevia Launch, o primeiro ano custa de 868 € a 888 €** no plano Essentiel com manutenção, ou 1.079 € no plano Pro com pedidos de reserva on-line.
- **Oferta “Commerce fondateur” (comércio fundador)**: um site Essentiel pode ser gratuito para os primeiros restaurantes clientes do Aevia Inbox.

---

## O que o site de um restaurante precisa ter, por ordem de prioridade

Quem abre o site de um restaurante quase sempre quer saber três coisas: se está aberto, o que se come e a que preço, e como reservar ou chegar. Esta é a lista, do indispensável ao desejável:

1. **Os horários, idênticos aos do seu Perfil da Empresa no Google.** Com os dias de folga, e o horário em que a cozinha fecha se ela fechar antes do salão.
2. **O cardápio como página web, com preços.** Texto, não uma foto nem um PDF: ele se lê sem zoom, é corrigido em um minuto e também serve de destino para o QR code das suas mesas (veja [nosso guia do cardápio com QR code grátis](/pt/blog/menu-restaurant-qr-code-gratuit)).
3. **Um telefone que liga com um toque.** Um link \`tel:\`: um toque e a ligação começa. No celular, ninguém quer copiar um número à mão.
4. **O endereço e um mapa.** O endereço completo por escrito, um link para a rota e as informações de acesso: estacionamento, transporte público, acesso para cadeira de rodas.
5. **As reservas, ou um link para a sua ferramenta de reservas.** Se você só aceita reservas por telefone, escreva isso e coloque o número logo ao lado.
6. **Fotos reais.** O salão, a área externa, alguns pratos e a fachada, para que as pessoas reconheçam você na rua.
7. **O link para o seu Perfil da Empresa no Google.** É lá que seus clientes leem e deixam avaliações; [nosso guia para responder às avaliações do Google de um restaurante](/pt/blog/repondre-avis-google-restaurant) explica o que fazer com elas.
8. **As informações legais.** Na França, elas são obrigatórias no site de qualquer empresa: identidade, registro, contato, empresa de hospedagem. A ausência é punida com multa de 75.000 € para um empresário individual e de 375.000 € para uma sociedade ([Entreprendre Service-Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351), página verificada em 13 de outubro de 2026). Confira as regras que valem no seu país.
9. **Um site rápido no celular.** Muitas vezes a escolha de onde comer é feita na rua, com o celular na mão: a página precisa abrir rápido, mesmo com sinal fraco. Você pode medir a sua de graça, sem cadastro, com [a auditoria do Aevia Security](https://security.aevia.services/).

## Quanto custa cada caminho

Para os preços que não são da Aevia, usamos apenas números publicados, com a fonte, conferidos em 22/12/2026: a página de preços do Squarespace, o [Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/), que levantou os preços divulgados por 133 profissionais (agências e freelancers juntos; são preços de vitrine, não faturas), e o guia do [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e), o programa do governo francês para a digitalização das pequenas empresas.

| Caminho | Criação | Todo ano depois | Prazo | Quem faz o quê | Principal risco |
|---|---|---|---|---|---|
| Você mesmo, com um criador de sites | Sem custo de criação: no [Squarespace](https://fr.squarespace.com/tarifs), o plano Basic custa 12 € por mês com pagamento anual (144 € por ano), ou 17 € no plano mensal | A assinatura, mais o domínio, grátis no primeiro ano com um plano anual | O seu tempo | Você: textos, fotos, cardápio, atualizações | Um site que nunca fica pronto, um cardápio que nunca está em dia |
| Freelancer (ou pequena agência) a preço fechado | Mediana de 1.200 €, metade das ofertas entre 690 € e 1.800 € ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)) | Manutenção: mediana de 49 € por mês, domínio e hospedagem conforme o orçamento | A definir por escrito no orçamento | O profissional: construção; você: textos, fotos, cardápio | Um site que você não sabe alterar sozinho |
| Agência, sob orçamento | De 900 € a 5.000 € para um site básico, segundo a estimativa publicada pelo [France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e) | Hospedagem a partir de cerca de 5 € sem impostos por mês, domínio de 5 € a 50 € sem impostos por ano | A definir por escrito no orçamento | A agência: design, às vezes textos e fotos; você: aprovação | Um orçamento que sobe a cada alteração |
| Aevia Launch | Essentiel 599 €, Pro 899 € com pedidos de reserva on-line, em pagamento único | 20 € por mês de hospedagem e manutenção, opcionais; domínio de 29 € a 49 € por ano no Essentiel, incluído até 50 € por ano no Pro | No ar em até 48 horas | Aevia: o site, a partir do [modelo para restaurantes](https://launch.aevia.services/themes/restaurant) e do seu conteúdo; você: cardápio, horários, fotos | Um modelo por setor, não um design exclusivo |

Nenhuma fonte confiável publica o prazo habitual de um freelancer ou de uma agência: peça que o orçamento traga por escrito uma data de publicação e o número de rodadas de ajustes incluídas.

## Os custos escondidos, item por item

- **O domínio**: em geral entre 5 € e 50 € sem impostos por ano, conforme a extensão ([France Num](https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e)). Quando ele é grátis no primeiro ano, olhe o preço da renovação.
- **A hospedagem**: a partir de cerca de 5 € sem impostos por mês para um site simples, segundo a mesma fonte. Ela está incluída na assinatura de um criador de sites.
- **A manutenção**: atualizações de segurança, correções, backups. Entre os profissionais que divulgam um preço, a mediana é de 49 € por mês ([Observatoire](https://lescreavores.fr/observatoire-achat-site-internet/)). Um site que nunca é atualizado acaba virando alvo.
- **As fotos**: um fotógrafo é pago à parte, sob orçamento. Na falta dele, fotos tiradas com o celular, com luz do dia e sem filtro, valem mais que um banco de imagens que não se parece com o seu salão.
- **As comissões de reserva**: se uma plataforma de reservas traz clientes para você, peça por escrito tudo o que ela cobra (assinatura, comissão por reserva ou por pessoa, prazo de fidelidade) e compare com uma reserva feita diretamente por telefone, pelo WhatsApp ou no seu site.
- **O seu tempo**: fazer sozinho custa pouco dinheiro, mas cada mudança de cardápio ou de horário continua com você, durante o serviço ou no domingo à noite.

## O orçamento do primeiro ano com o Aevia Launch

O Aevia Launch cobra a criação em pagamento único (IVA não aplicável, artigo 293 B do código tributário francês) e depois a hospedagem e a manutenção a 20 € por mês, opcionais e sem fidelidade: hospedagem, certificado HTTPS, atualizações de segurança, correções. O cálculo completo para um restaurante:

- **Essentiel (site institucional completo, SEO local, formulário)**: 599 € + domínio de 29 € a 49 € + 12 × 20 € de manutenção (240 €) = **de 868 € a 888 € no primeiro ano**. Sem reservas on-line: você destaca o telefone ou o link da sua ferramenta de reservas.
- **Pro (pedidos de reserva on-line, várias páginas, GA4)**: 899 € + domínio incluído até 50 € por ano + hospedagem grátis por 3 meses, depois 9 × 20 € (180 €) = **1.079 € no primeiro ano**.

Nos anos seguintes, fica a manutenção (240 € por ano se você mantiver), mais o domínio no Essentiel. Os pedidos dos visitantes chegam ao Aevia Inbox e por e-mail. Cada plano está detalhado na [página de preços de um site](https://launch.aevia.services/prix-site-internet).

## Os erros que fazem perder mesas

1. **O cardápio em um PDF de vários megas.** No celular, é preciso baixar, dar zoom e rolar para o lado; e quando os preços mudam, o PDF antigo muitas vezes continua no ar. Uma página web é corrigida em um minuto.
2. **Um telefone que não liga com um toque**, ou escrito dentro de uma imagem: o cliente precisa copiá-lo, e nem sempre faz isso.
3. **Horários diferentes dos do Google.** O cliente que encontra a porta fechada não volta. Mude os dois no mesmo dia e cadastre feriados e fechamentos curtos como horários especiais no seu perfil ([ajuda do Google](https://support.google.com/business/answer/6303076?hl=fr)).
4. **Um botão “Reservar” que não leva a lugar nenhum**, ou a um formulário que ninguém lê. Cada pedido precisa chegar aonde alguém responde.
5. **Um site “grátis” pago com uma locação financeira de vários anos.** O [Observatoire de l'achat de sites internet](https://lescreavores.fr/observatoire-achat-site-internet/) reúne 1.095 decisões judiciais publicadas na França sobre esse tipo de contrato. Antes de assinar, leia o prazo e as condições de saída.

## A oferta “Commerce fondateur”: um site Essentiel grátis para os primeiros restaurantes

Se você também quer que seus clientes recebam resposta por telefone, pelo WhatsApp ou pelo Instagram, com o [Aevia Inbox para restaurantes](https://inbox.aevia.services/pt-br/solutions/reservation-restaurant) (a partir de 79 € por mês, mais uma taxa única de implantação de 100 €), a oferta “Commerce fondateur”, escrita no artigo 6 das condições gerais de venda do Aevia Inbox, dá a você:

- **Uma garantia ampliada para 30 dias** após o primeiro pagamento.
- **Uma vantagem à sua escolha**: a implantação gratuita (100 €), ou um site Aevia Launch Essentiel gratuito, sem reservas on-line, entregue depois do período de garantia.
- **10 vagas por cidade e por setor**: quando acabam, a oferta termina. As vantagens não são cumulativas e não podem ser trocadas por dinheiro.

As condições completas estão na [página da oferta](/pt/founder-offer).

## Lance o site do seu restaurante

Comece olhando [o modelo para restaurantes](https://launch.aevia.services/themes/restaurant), um dos 365 modelos do Aevia Launch: cardápio, horários e acesso, galeria. Depois escolha o seu plano e lance o seu site pela [página de preços do Aevia Launch](https://launch.aevia.services/pricing): ele fica no ar em até 48 horas.`,
      faq: [
        {
          q: "Quanto custa um site para restaurante?",
          a: "Com um profissional a preço fechado, metade dos sites institucionais divulgados custa entre 690 € e 1.800 €, segundo o Observatoire de l'achat de sites internet. No Aevia Launch, um site institucional completo custa 599 € em pagamento único e depois 20 € por mês de hospedagem e manutenção, opcionais.",
        },
        {
          q: "Posso criar o site do meu restaurante sozinho?",
          a: "Sim, com um criador de sites: no Squarespace, o plano Basic custa 12 € por mês com pagamento anual (preços exibidos em 22/12/2026). O custo real é o seu tempo: textos, fotos, cardápio e atualizações ficam com você.",
        },
        {
          q: "O site de um restaurante precisa ter reserva on-line?",
          a: "Não, para começar basta um telefone que liga com um toque ou um link para a sua ferramenta de reservas. No Aevia Launch, os pedidos de reserva on-line estão incluídos no plano Pro de 899 €.",
        },
        {
          q: "Colocar o cardápio em PDF é um erro?",
          a: "Não é proibido, mas uma página web se lê melhor no celular e é corrigida em um minuto. Um PDF esquecido continua no ar com os preços antigos.",
        },
        {
          q: "Quanto custa por ano o site de um restaurante, depois de criado?",
          a: "Conte o domínio, a hospedagem e a manutenção. No Aevia Launch, são 20 € por mês de hospedagem e manutenção, mais de 29 € a 49 € por ano de domínio no plano Essentiel.",
        },
        {
          q: "Um restaurante pode ganhar o site de graça?",
          a: "Sim, com a oferta “Commerce fondateur” do Aevia Inbox: um site Aevia Launch Essentiel, entregue depois da garantia de 30 dias, com limite de 10 vagas por cidade e por setor.",
        },
      ],
    },
  },
};
