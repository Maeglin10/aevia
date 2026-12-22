import type { BlogPost } from "../blog-posts";

/*
  Article du lot du 22/12/2026 — requête visée : « menu restaurant QR code
  gratuit ». Secondaires (saisie semi-automatique Google, 22/12/2026) :
  « créer QR code menu restaurant gratuit », « créer menu restaurant en ligne
  gratuit », « carte restaurant QR code gratuit », « créer carte restaurant
  QR code ». Espagnol prioritaire : « menú QR gratis » (es), « cardápio QR
  code grátis » (pt). Aucun volume de recherche : on n'en a pas.

  Angle : le QR code est gratuit ; ce qui compte est la page vers laquelle il
  pointe, et le choix d'un code STATIQUE. Méthode en 3 étapes.

  Sources relues le 22/12/2026 :
  - DGCCRF, « Restaurants : droits et obligations des professionnels » (écrit
    le 10/02/2025), https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels
    — page lue via la copie de web.archive.org du 11/11/2026 (le site renvoie
    403 aux robots) : « L'affichage des prix est obligatoire tant à
    l'intérieur qu'à l'extérieur des établissements » ; « Pour l'accès à
    l'ensemble de ces affichages obligatoires, le professionnel ne peut pas
    utiliser uniquement un QR code » ; base : arrêté du 27 mars 1987.
  - QR Code Generator (Bitly), aide « What happens to my account and QR Codes
    when the trial expires? »,
    https://support.qr-code-generator.com/hc/en-us/articles/7665046137613 —
    les codes dynamiques créés pendant l'essai gratuit de 14 jours sont
    désactivés à la fin de l'essai et renvoient vers une page de service ; les
    codes statiques n'expirent pas ; réactivation avec un abonnement payant.
    (Texte relu dans l'index de recherche du 22/12 et dans la copie
    web.archive.org du 03/10/2023 ; le site renvoie 403 aux robots.)
  - Denso Wave (inventeur du QR code), https://www.qrcode.com/en/howto/code.html
    — « QR Code requires a four-module wide margin at all sides of a symbol ».
  - Denso Wave, https://www.qrcode.com/en/about/version.html — versions 1 à
    40 ; plus il y a de données, plus il faut de modules et plus le symbole
    est grand.
  - Google, « À propos de l'éditeur de menu »,
    https://support.google.com/business/answer/9455840 — éditeur de menu pour
    les établissements de type « Alimentation et boissons » (plats,
    descriptions, prix par section) ; champ « lien URL qui mène à votre menu ».
  - Google Drive, https://support.google.com/drive/answer/2494822 — accès
    général « Tous les utilisateurs disposant du lien » : le fichier s'ouvre
    sans compte Google.
  - Google Search Central, https://developers.google.com/search/docs/crawling-indexing/indexable-file-types
    — le PDF fait partie des formats indexables (d'où : ne pas écrire que
    Google ne lit pas un PDF).
  - Apple, https://support.apple.com/guide/iphone/iphe8bda8762/ios — ouvrir
    Caméra, cadrer le code, toucher le lien qui s'affiche en bas de l'écran.
  - Launch, https://launch.aevia.services/themes/restaurant (lu le 22/12) —
    le modèle restaurant comprend une section « Carte et menus ».

  Ce qui n'est PAS affirmé, faute de source fiable :
  - aucune taille minimale en centimètres : les chiffres GS1 visent les
    scanners de caisse, pas un téléphone à table, et aucune source de fabricant
    lue n'en donne une pour cet usage ;
  - aucun prix de générateur ni de plateforme de menu ;
  - aucun chiffre sur la part de clients qui scannent ou préfèrent le papier ;
  - aucune règle sur l'affichage des allergènes ici : renvoi à l'article dédié.

  Faits Aevia : grilles du brief commun du 22/12/2026 (Launch : Essentiel
  599 €, Pro 899 €, 48 heures, 20 €/mois optionnels ; offre « Commerce
  fondateur » : CGV Inbox art. 6, 10 places par ville et par secteur).
  Aucun client cité : il n'y en a pas à citer.
*/
export const MENU_QR_CODE: BlogPost = {
  slug: "menu-restaurant-qr-code-gratuit",
  title: "Menu de restaurant en QR code gratuit : la méthode en 3 étapes, sans piège d'abonnement",
  metaTitle: "Menu restaurant QR code gratuit : la méthode en 3 étapes",
  metaDescription:
    "Le QR code de votre carte est gratuit ; c'est la page derrière qui compte. Carte en ligne, code statique, impression et test : la méthode en 3 étapes.",
  excerpt:
    "Le QR code de votre carte est gratuit ; ce qui compte, c'est la page vers laquelle il pointe. La méthode en 3 étapes : mettre la carte en ligne (PDF, fiche Google, site ou plateforme), générer un code statique plutôt que dynamique, imprimer et tester. Et pourquoi garder une carte papier.",
  date: "2026-12-22",
  readingTime: "6 min",
  category: "Web & Marketing",
  content: `Un menu de restaurant avec QR code peut être entièrement gratuit : le QR code lui-même ne coûte rien, et de nombreux générateurs en ligne en créent un gratuitement. Ce qui compte, c'est la page vers laquelle il pointe et le type de code choisi, parce qu'un code « dynamique » lié à un essai gratuit peut cesser de fonctionner alors qu'il est déjà imprimé sur vos tables.

## À retenir en 30 secondes

- **Le QR code est gratuit, la page derrière ne l'est pas toujours** : PDF, fiche Google, page de votre site ou plateforme de menu, chaque destination a ses limites.
- **Choisissez un code statique** : il contient directement votre adresse et ne dépend d'aucun abonnement.
- **Imprimez, puis testez** : marge blanche autour du code, contraste net, plusieurs téléphones, à la taille réelle.
- **Gardez une carte papier** : en France, l'affichage des prix ne peut pas passer uniquement par un QR code.
- **La meilleure destination est une page « Carte » sur votre propre site**, avec une adresse courte que vous contrôlez.

---

## Étape 1 : mettre votre carte en ligne

Avant de créer le moindre code, il faut une adresse à mettre dedans. Quatre options existent, et elles ne se valent pas sur un téléphone tenu d'une main, entre deux verres.

| Destination | Lecture sur téléphone | Mise à jour | Référencement Google | Coût | Dépendance |
|---|---|---|---|---|---|
| PDF dans un drive | Il faut zoomer et faire défiler | Refaire le fichier à chaque prix modifié | Fichier isolé, hors de votre site | Gratuit | Le compte qui héberge le fichier |
| Menu de la fiche Google Business Profile | Correcte, dans Google | Éditeur de menu de Google | Visible dans votre fiche Google | Gratuit | Google choisit la présentation |
| Page « Carte » de votre site | Bonne si le site s'adapte au mobile | Vous modifiez un texte | Une page de votre site, lue par Google | Celui du site | Vous, ou votre prestataire |
| Plateforme de menu en ligne | Bonne en général | Interface de la plateforme | Page sur le domaine de la plateforme | Variable : lisez la grille avant d'imprimer | La plateforme et ses conditions |

Quelques précisions vérifiées :

- **Le PDF dans un drive** fonctionne si le partage est ouvert : dans Google Drive, l'accès général « Tous les utilisateurs disposant du lien » permet d'ouvrir le fichier sans compte Google ([aide Google Drive](https://support.google.com/drive/answer/2494822)). Vérifiez-le depuis un téléphone qui n'est pas connecté à votre compte.
- **La fiche Google** : l'éditeur de menu est proposé aux établissements de type « Alimentation et boissons », avec plats, descriptions et prix par section, et un champ pour le lien de votre menu ([aide Google Business Profile](https://support.google.com/business/answer/9455840)).
- **Google sait indexer un PDF** ([liste des formats indexables](https://developers.google.com/search/docs/crawling-indexing/indexable-file-types)) : le problème du PDF n'est pas d'être invisible, c'est d'être un fichier à part, pénible à lire sur un petit écran et oublié à la première hausse de prix.

## Étape 2 : générer un QR code statique

### Statique ou dynamique : la vraie différence

| Type de code | Ce qu'il contient | Si le générateur s'arrête | Modifiable ensuite |
|---|---|---|---|
| Statique | Votre adresse, en clair | Le code continue de fonctionner | Non : on change la page, pas le code |
| Dynamique | Une adresse courte du générateur, qui redirige | Le code peut cesser de fonctionner | Oui, depuis le compte du générateur |

Un code dynamique passe par le serveur du générateur à chaque scan. Exemple concret chez QR Code Generator : sa page d'aide indique que les codes dynamiques créés pendant l'essai gratuit de 14 jours sont désactivés à la fin de l'essai et renvoient vers une page de service, tandis que les codes statiques n'expirent pas ([aide QR Code Generator](https://support.qr-code-generator.com/hc/en-us/articles/7665046137613)). D'autres générateurs ont leurs propres règles : lisez leurs conditions avant d'imprimer, ou évitez le problème en prenant un code statique.

### Créer le code en quatre gestes

1. **Ouvrez votre carte sur votre téléphone** et copiez l'adresse exacte, celle qui s'affiche une fois la page chargée.
2. **Dans le générateur, choisissez le type « URL » ou « site web » et l'option statique.** Si l'outil réclame un compte ou annonce un essai, vérifiez que le code proposé n'est pas dynamique.
3. **Téléchargez le code en SVG** (format vectoriel, net à toutes les tailles) ou en PNG de grande taille.
4. **Scannez le fichier à l'écran avant d'imprimer** : sur iPhone, l'appareil photo affiche le lien en bas de l'écran avant de l'ouvrir ([assistance Apple](https://support.apple.com/guide/iphone/iphe8bda8762/ios)). L'adresse lue doit être la vôtre, pas celle du générateur.

## Étape 3 : imprimer et tester

- **La marge blanche** : Denso Wave, l'entreprise qui a inventé le QR code, indique qu'un QR code exige une marge vide de quatre modules (les petits carrés du code) sur tous ses côtés ([qrcode.com](https://www.qrcode.com/en/howto/code.html)). Un code collé au bord d'un chevalet ou d'un dessin se lit mal.
- **La taille** : plus l'adresse est longue, plus le code compte de modules et plus il doit être grand pour rester lisible ([qrcode.com](https://www.qrcode.com/en/about/version.html)). Nous ne donnons pas de taille minimale en centimètres : aucune des sources fiables consultées n'en fixe une pour un téléphone tenu à table. Imprimez un essai à la taille réelle et testez-le à la distance d'un client assis.
- **Le contraste** : code foncé sur fond clair, sans photo ni dégradé derrière, et sans pelliculage brillant qui renvoie la lumière des suspensions.
- **Plusieurs téléphones** : un iPhone, un Android récent, un vieux modèle, en lumière du soir. Si un seul hésite, agrandissez le code ou raccourcissez l'adresse.
- **Une adresse courte sur votre domaine** : imprimez un code vers \`votre-restaurant.fr/carte\`, une adresse que vous contrôlez. Le jour où la carte change d'outil, vous modifiez la page ou sa redirection, et les codes déjà imprimés continuent de fonctionner. C'est la souplesse d'un code dynamique, sans la dépendance.

## Gardez toujours une carte papier

Un QR code complète la carte, il ne la remplace pas. Certains clients n'ont pas de smartphone, d'autres ont une batterie vide ou un réseau faible, d'autres encore préfèrent simplement le papier. En France, la carte reste soumise aux règles d'affichage des prix : la DGCCRF précise que, pour l'accès à ces affichages obligatoires, le professionnel ne peut pas utiliser uniquement un QR code ([fiche DGCCRF sur les restaurants](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels)).

Les allergènes méritent aussi une réponse écrite, sur la carte comme en ligne : voir [notre article sur les allergènes et l'IA au restaurant](/fr/blog/agent-ia-restaurant-allergenes).

## Pourquoi une page « Carte » sur votre site vaut mieux qu'un PDF

- **Elle se lit sans zoomer** : le texte s'adapte à la largeur de l'écran.
- **Elle se met à jour en quelques minutes** : vous changez un prix, pas un fichier entier à refaire et à republier.
- **Google la lit comme le reste de votre site** : vos plats, votre quartier et votre type de cuisine vivent sur votre domaine, à côté de vos horaires et de votre adresse.
- **Elle mène à la suite** : réserver, appeler, venir. Un PDF s'arrête au dernier plat.
- **Un seul lien partout** : le QR code des tables, le lien du menu de votre fiche Google, la bio Instagram et vos réponses par message pointent vers la même page.

Le seul défaut : il faut un site. Si vous n'en avez pas, c'est le moment d'en comparer les prix, ce que fait [notre article sur le prix d'un site internet de restaurant](/fr/blog/prix-site-internet-restaurant).

## Aevia Launch : un site de restaurant avec sa page Carte

Le [modèle restaurant d'Aevia Launch](https://launch.aevia.services/themes/restaurant) comprend une section « Carte et menus », à côté des horaires, de l'accès et de la galerie. Les formules se paient une seule fois :

- **Essentiel, 599 €** : site vitrine complet, référencement local, formulaire de contact, certificat SSL.
- **Pro, 899 €** : tout l'Essentiel, plus les demandes de réservation en ligne, plusieurs pages ou un blog, l'hébergement offert 3 mois et le domaine inclus jusqu'à 50 € par an.
- **En ligne sous 48 heures**, une fois vos informations reçues.
- **Hébergement et maintenance à 20 € par mois**, optionnels et sans engagement : hébergement, certificat HTTPS, mises à jour de sécurité, corrections.

Les demandes laissées par vos visiteurs arrivent dans Aevia Inbox et par e-mail.

## Et quand les clients réservent par message

Une carte en ligne attire des questions : « vous avez une table ce soir ? », « c'est sans gluten ? ». Aevia Inbox réunit WhatsApp, Instagram, Messenger, l'e-mail, le chat du site et le téléphone dans une seule boîte, et son agent prend en charge les [demandes de réservation par message](https://inbox.aevia.services/fr/solutions/reservation-restaurant). Les bonnes pratiques sont détaillées dans [notre guide des réservations par Instagram et WhatsApp](/fr/blog/reservations-restaurant-instagram-whatsapp).

Pour les premiers restaurants clients d'Inbox, l'offre « Commerce fondateur » prévoit un avantage au choix : la mise en service offerte (100 €), ou un site Aevia Launch de niveau Essentiel offert, sans réservation en ligne, livré une fois la garantie de 30 jours écoulée. Elle compte 10 places par ville et par secteur, et ne se cumule pas ([conditions de l'offre](/fr/founder-offer)).

## Votre carte, à la bonne adresse

Le QR code est la partie facile. Pour qu'il mène à une vraie page Carte, à jour et à votre nom, [voyez le modèle restaurant d'Aevia Launch](https://launch.aevia.services/themes/restaurant) et comparez les formules sur [la page des prix](https://launch.aevia.services/pricing).`,
  faq: [
    {
      q: "Un QR code pour la carte d'un restaurant est-il vraiment gratuit ?",
      a: "Oui : un QR code statique ne coûte rien et n'expire pas. Ce qui peut coûter, c'est un code dynamique lié à un abonnement, ou la page vers laquelle le code pointe.",
    },
    {
      q: "Faut-il un QR code statique ou dynamique pour un menu ?",
      a: "Statique, pointé vers une adresse que vous contrôlez, par exemple une page Carte sur votre propre site. Pour changer la carte, vous modifiez la page, et le code imprimé continue de fonctionner.",
    },
    {
      q: "Peut-on remplacer la carte papier par un QR code ?",
      a: "En France, non : la DGCCRF indique que le professionnel ne peut pas utiliser uniquement un QR code pour l'accès aux affichages obligatoires des prix. Le QR code complète la carte papier.",
    },
    {
      q: "Quelle taille doit faire un QR code sur une table ?",
      a: "Il n'y a pas de chiffre unique : la taille dépend de la longueur de l'adresse et de la distance de lecture. Gardez une marge blanche de quatre modules autour du code et testez un essai imprimé avec plusieurs téléphones.",
    },
    {
      q: "Un PDF de la carte suffit-il ?",
      a: "Pour dépanner, oui. Une page Carte sur votre site se lit mieux sur téléphone, se met à jour sans refaire de fichier et renvoie vers la réservation.",
    },
    {
      q: "Combien coûte un site de restaurant avec une page Carte chez Aevia ?",
      a: "Aevia Launch propose Essentiel à 599 € et Pro à 899 €, avec demandes de réservation en ligne, en paiement unique et en ligne sous 48 heures. L'hébergement et la maintenance sont optionnels, à 20 € par mois.",
    },
  ],
  i18n: {
    en: {
      title: "Free QR code menu for your restaurant: the 3-step method, without the subscription trap",
      metaTitle: "Free restaurant QR code menu: the 3-step method",
      metaDescription:
        "Your menu's QR code is free; what matters is the page behind it. Menu online, static code, printing and testing: the 3-step method.",
      excerpt:
        "Your menu's QR code is free; what matters is the page it points to. The 3-step method: put the menu online (PDF, Google profile, website or platform), generate a static rather than a dynamic code, print and test. And why you should keep a paper menu.",
      category: "Web & Marketing",
      content: `A restaurant QR code menu can be completely free: the QR code itself costs nothing, and many online generators create one at no charge. What matters is the page it points to and the type of code you choose, because a "dynamic" code tied to a free trial can stop working when it is already printed on your tables.

## Key points in 30 seconds

- **The QR code is free; the page behind it is not always**: PDF, Google profile, a page on your website or a menu platform, each destination has its limits.
- **Choose a static code**: it holds your address directly and depends on no subscription.
- **Print, then test**: blank margin around the code, sharp contrast, several phones, at real size.
- **Keep a paper menu**: in France, price display cannot rely on a QR code alone.
- **The best destination is a "Menu" page on your own website**, with a short address you control.

---

## Step 1: put your menu online

Before you create any code, you need an address to put in it. There are four options, and they are not equal on a phone held in one hand between two glasses.

| Destination | Reading on a phone | Updating | Google search visibility | Cost | Dependency |
|---|---|---|---|---|---|
| PDF in a cloud drive | You have to zoom and scroll | Redo the file every time a price changes | A standalone file, outside your website | Free | The account that hosts the file |
| Menu on your Google Business Profile | Decent, inside Google | Google's menu editor | Visible on your Google profile | Free | Google decides the layout |
| "Menu" page on your website | Good if the site adapts to mobile | You edit some text | A page of your website, read by Google | That of the website | You, or your web provider |
| Online menu platform | Usually good | The platform's interface | A page on the platform's domain | Varies: read the price list before printing | The platform and its terms |

A few verified details:

- **A PDF in a drive** works if sharing is open: in Google Drive, the general access setting "Anyone with the link" lets people open the file without a Google account ([Google Drive Help](https://support.google.com/drive/answer/2494822)). Check it from a phone that is not signed in to your account.
- **Your Google profile**: the menu editor is available to food and drink businesses, with dishes, descriptions and prices by section, and a field for your menu link ([Google Business Profile Help](https://support.google.com/business/answer/9455840)).
- **Google can index a PDF** ([list of indexable file types](https://developers.google.com/search/docs/crawling-indexing/indexable-file-types)): the problem with a PDF is not that it is invisible, it is that it is a separate file, tiring to read on a small screen and forgotten at the first price increase.

## Step 2: generate a static QR code

### Static or dynamic: the real difference

| Code type | What it contains | If the generator stops | Editable later |
|---|---|---|---|
| Static | Your address, in plain form | The code keeps working | No: you change the page, not the code |
| Dynamic | A short address from the generator, which redirects | The code may stop working | Yes, from the generator account |

A dynamic code goes through the generator's server at every scan. A concrete example at QR Code Generator: its help page states that dynamic codes created during the 14-day free trial are deactivated when the trial ends and point to a service page, while static codes do not expire ([QR Code Generator Help](https://support.qr-code-generator.com/hc/en-us/articles/7665046137613)). Other generators have their own rules: read their terms before printing, or avoid the problem altogether with a static code.

### Create the code in four moves

1. **Open your menu on your phone** and copy the exact address, the one shown once the page has loaded.
2. **In the generator, choose the "URL" or "website" type and the static option.** If the tool asks for an account or announces a trial, check that the code offered is not dynamic.
3. **Download the code as SVG** (a vector format, sharp at any size) or as a large PNG.
4. **Scan the file on screen before printing**: on iPhone, the camera shows the link at the bottom of the screen before opening it ([Apple Support](https://support.apple.com/guide/iphone/iphe8bda8762/ios)). The address it reads must be yours, not the generator's.

## Step 3: print and test

- **The blank margin**: Denso Wave, the company that invented the QR code, states that a QR code requires an empty margin four modules wide (the small squares of the code) on all sides ([qrcode.com](https://www.qrcode.com/en/howto/code.html)). A code squeezed against the edge of a table tent or a drawing reads badly.
- **The size**: the longer the address, the more modules the code has and the larger it must be to stay readable ([qrcode.com](https://www.qrcode.com/en/about/version.html)). We do not give a minimum size in centimetres: none of the reliable sources we checked sets one for a phone held at a table. Print a test at real size and try it from the distance of a seated guest.
- **The contrast**: dark code on a light background, with no photo or gradient behind it, and no glossy lamination reflecting the light of the pendant lamps.
- **Several phones**: an iPhone, a recent Android, an old model, in evening light. If even one hesitates, make the code bigger or the address shorter.
- **A short address on your own domain**: print a code pointing to \`your-restaurant.com/menu\`, an address you control. The day your menu moves to another tool, you change the page or its redirect, and the codes already printed keep working. That is the flexibility of a dynamic code, without the dependency.

## Always keep a paper menu

A QR code complements the menu; it does not replace it. Some guests have no smartphone, others have a flat battery or a weak signal, and others simply prefer paper. In France, the menu remains subject to price display rules: the DGCCRF, the French consumer protection authority, states that a business cannot rely solely on a QR code to give access to this mandatory price information ([DGCCRF fact sheet on restaurants, in French](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels)).

Allergens also deserve a written answer, on the menu as well as online: see [our article on allergens and AI in restaurants](/en/blog/agent-ia-restaurant-allergenes).

## Why a "Menu" page on your website beats a PDF

- **It reads without zooming**: the text adapts to the width of the screen.
- **It updates in a few minutes**: you change a price, not a whole file to redo and republish.
- **Google reads it like the rest of your website**: your dishes, your neighbourhood and your type of cuisine live on your domain, next to your opening hours and your address.
- **It leads to the next step**: book, call, come over. A PDF stops at the last dish.
- **One link everywhere**: the QR code on the tables, the menu link on your Google profile, your Instagram bio and your replies by message all point to the same page.

The only drawback: you need a website. If you do not have one, now is the time to compare prices, which is what [our article on the cost of a restaurant website](/en/blog/prix-site-internet-restaurant) does.

## Aevia Launch: a restaurant website with its Menu page

The [Aevia Launch restaurant template](https://launch.aevia.services/themes/restaurant) includes a section for your menu, next to opening hours, directions and the gallery. Plans are paid once:

- **Essentiel, €599**: full showcase website, local SEO, contact form, SSL certificate.
- **Pro, €899**: everything in Essentiel, plus online booking requests, several pages or a blog, free hosting for 3 months and a domain included up to €50 per year.
- **Online within 48 hours**, once your information has been received.
- **Hosting and maintenance at €20 per month**, optional and with no commitment: hosting, HTTPS certificate, security updates, fixes.

Requests left by your visitors arrive in Aevia Inbox and by email.

## And when guests book by message

An online menu triggers questions: "do you have a table tonight?", "is this gluten-free?". Aevia Inbox brings WhatsApp, Instagram, Messenger, email, website chat and the phone together in one inbox, and its agent handles [booking requests by message](https://inbox.aevia.services/en/solutions/reservation-restaurant). Good practices are detailed in [our guide to bookings via Instagram and WhatsApp](/en/blog/reservations-restaurant-instagram-whatsapp).

For the first restaurants that become Inbox customers, the "Commerce fondateur" (founding business) offer includes one benefit of your choice: free setup (€100), or a free Aevia Launch website at the Essentiel level, without online booking, delivered once the 30-day guarantee has passed. It has 10 places per city and per sector, and cannot be combined ([offer terms](/en/founder-offer)).

## Your menu, at the right address

The QR code is the easy part. To make it lead to a real Menu page, up to date and in your name, [see the Aevia Launch restaurant template](https://launch.aevia.services/themes/restaurant) and compare plans on [the pricing page](https://launch.aevia.services/pricing).`,
      faq: [
        {
          q: "Is a QR code for a restaurant menu really free?",
          a: "Yes: a static QR code costs nothing and does not expire. What can cost money is a dynamic code tied to a subscription, or the page the code points to.",
        },
        {
          q: "Should a menu use a static or a dynamic QR code?",
          a: "Static, pointing to an address you control, for example a Menu page on your own website. To change the menu, you edit the page, and the printed code keeps working.",
        },
        {
          q: "Can a QR code replace the paper menu?",
          a: "In France, no: the DGCCRF states that a business cannot rely solely on a QR code for access to the mandatory price information. The QR code complements the paper menu.",
        },
        {
          q: "How big should a QR code on a table be?",
          a: "There is no single figure: the size depends on the length of the address and on the reading distance. Keep a blank margin four modules wide around the code and test a printed sample with several phones.",
        },
        {
          q: "Is a PDF of the menu enough?",
          a: "As a stopgap, yes. A Menu page on your website reads better on a phone, updates without redoing a file and leads to booking.",
        },
        {
          q: "How much does a restaurant website with a Menu page cost at Aevia?",
          a: "Aevia Launch offers Essentiel at €599 and Pro at €899, with online booking requests, as a one-time payment and online within 48 hours. Hosting and maintenance are optional, at €20 per month.",
        },
      ],
    },
    es: {
      title: "Menú QR gratis para tu restaurante: cómo crearlo en 3 pasos, sin trampas de suscripción",
      metaTitle: "Menú QR gratis para restaurantes: créalo en 3 pasos",
      metaDescription:
        "El código QR de tu menú es gratis; lo que importa es la página a la que lleva. Menú en línea, código estático, impresión y prueba: el método en 3 pasos.",
      excerpt:
        "El código QR de tu menú es gratis; lo que importa es la página a la que lleva. El método en 3 pasos: publicar el menú en línea (PDF, perfil de Google, sitio web o plataforma), generar un código estático en lugar de uno dinámico, imprimir y probar. Y por qué conviene conservar un menú en papel.",
      category: "Web y Marketing",
      content: `Un menú QR para restaurante puede ser totalmente gratis: el código QR en sí no cuesta nada, y muchos generadores en línea lo crean sin costo. Lo que importa es la página a la que lleva y el tipo de código que eliges, porque un código «dinámico» ligado a una prueba gratuita puede dejar de funcionar cuando ya está impreso en tus mesas.

## Lo esencial en 30 segundos

- **El código QR es gratis; la página detrás no siempre lo es**: PDF, perfil de Google, página de tu sitio web o plataforma de menús, cada destino tiene sus límites.
- **Elige un código estático**: contiene directamente tu dirección web y no depende de ninguna suscripción.
- **Imprime y luego prueba**: margen en blanco alrededor del código, contraste nítido, varios celulares, a tamaño real.
- **Conserva un menú en papel**: en Francia, la exhibición de precios no puede depender solo de un código QR.
- **El mejor destino es una página «Menú» en tu propio sitio web**, con una dirección corta que tú controlas.

---

## Paso 1: publica tu menú en línea

Antes de crear cualquier código, necesitas una dirección web para ponerle. Hay cuatro opciones, y no valen lo mismo en un celular sostenido con una mano entre dos copas.

| Destino | Lectura en el celular | Actualización | Visibilidad en Google | Costo | Dependencia |
|---|---|---|---|---|---|
| PDF en una nube | Hay que hacer zoom y desplazarse | Rehacer el archivo cada vez que cambia un precio | Archivo aislado, fuera de tu sitio | Gratis | La cuenta que aloja el archivo |
| Menú del Perfil de Negocio de Google | Correcta, dentro de Google | Editor de menú de Google | Visible en tu perfil de Google | Gratis | Google decide la presentación |
| Página «Menú» de tu sitio | Buena si el sitio se adapta al celular | Editas un texto | Una página de tu sitio, leída por Google | El del sitio | Tú, o tu proveedor web |
| Plataforma de menús en línea | Buena en general | Interfaz de la plataforma | Página en el dominio de la plataforma | Variable: revisa las tarifas antes de imprimir | La plataforma y sus condiciones |

Algunos detalles verificados:

- **El PDF en una nube** funciona si el uso compartido está abierto: en Google Drive, el acceso general para cualquier persona que tenga el enlace permite abrir el archivo sin cuenta de Google ([ayuda de Google Drive](https://support.google.com/drive/answer/2494822)). Compruébalo desde un celular que no tenga tu cuenta abierta.
- **El perfil de Google**: el editor de menú está disponible para negocios de comida y bebida, con platos, descripciones y precios por sección, y un campo para el enlace de tu menú ([ayuda del Perfil de Negocio de Google](https://support.google.com/business/answer/9455840)).
- **Google puede indexar un PDF** ([lista de formatos indexables](https://developers.google.com/search/docs/crawling-indexing/indexable-file-types)): el problema del PDF no es que sea invisible, sino que es un archivo aparte, incómodo de leer en una pantalla pequeña y olvidado en la primera subida de precios.

## Paso 2: genera un código QR estático

### Estático o dinámico: la verdadera diferencia

| Tipo de código | Qué contiene | Si el generador deja de funcionar | Editable después |
|---|---|---|---|
| Estático | Tu dirección web, tal cual | El código sigue funcionando | No: cambias la página, no el código |
| Dinámico | Una dirección corta del generador, que redirige | El código puede dejar de funcionar | Sí, desde la cuenta del generador |

Un código dinámico pasa por el servidor del generador en cada escaneo. Un ejemplo concreto en QR Code Generator: su página de ayuda indica que los códigos dinámicos creados durante la prueba gratuita de 14 días se desactivan al terminar la prueba y llevan a una página de servicio, mientras que los códigos estáticos no caducan ([ayuda de QR Code Generator](https://support.qr-code-generator.com/hc/en-us/articles/7665046137613)). Otros generadores tienen sus propias reglas: lee sus condiciones antes de imprimir, o evita el problema con un código estático.

### Crea el código en cuatro acciones

1. **Abre tu menú en el celular** y copia la dirección exacta, la que aparece una vez cargada la página.
2. **En el generador, elige el tipo «URL» o «sitio web» y la opción estática.** Si la herramienta pide una cuenta o anuncia una prueba, verifica que el código ofrecido no sea dinámico.
3. **Descarga el código en SVG** (formato vectorial, nítido a cualquier tamaño) o en PNG grande.
4. **Escanea el archivo en pantalla antes de imprimir**: en iPhone, la cámara muestra el enlace en la parte inferior de la pantalla antes de abrirlo ([soporte de Apple](https://support.apple.com/guide/iphone/iphe8bda8762/ios)). La dirección leída debe ser la tuya, no la del generador.

## Paso 3: imprime y prueba

- **El margen en blanco**: Denso Wave, la empresa que inventó el código QR, indica que un código QR necesita un margen vacío de cuatro módulos (los cuadritos del código) en todos sus lados ([qrcode.com](https://www.qrcode.com/en/howto/code.html)). Un código pegado al borde de un portamenú o de un dibujo se lee mal.
- **El tamaño**: cuanto más larga es la dirección, más módulos tiene el código y más grande debe ser para seguir siendo legible ([qrcode.com](https://www.qrcode.com/en/about/version.html)). No damos un tamaño mínimo en centímetros: ninguna de las fuentes fiables consultadas fija uno para un celular en la mesa. Imprime una prueba a tamaño real y pruébala a la distancia de un cliente sentado.
- **El contraste**: código oscuro sobre fondo claro, sin foto ni degradado detrás, y sin plastificado brillante que refleje la luz de las lámparas.
- **Varios celulares**: un iPhone, un Android reciente, un modelo viejo, con luz de noche. Si uno solo duda, agranda el código o acorta la dirección.
- **Una dirección corta en tu dominio**: imprime un código hacia \`tu-restaurante.com/menu\`, una dirección que tú controlas. El día que tu menú cambie de herramienta, modificas la página o su redirección, y los códigos ya impresos siguen funcionando. Es la flexibilidad de un código dinámico, sin la dependencia.

## Conserva siempre un menú en papel

Un código QR complementa el menú, no lo reemplaza. Algunos clientes no tienen smartphone, otros tienen la batería agotada o mala señal, y otros simplemente prefieren el papel. En Francia, el menú sigue sujeto a las normas de exhibición de precios: la DGCCRF, la autoridad francesa de protección del consumidor, precisa que el establecimiento no puede usar únicamente un código QR para dar acceso a esa información obligatoria ([ficha de la DGCCRF sobre restaurantes, en francés](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels)).

Los alérgenos también merecen una respuesta por escrito, en el menú y en línea: consulta [nuestro artículo sobre alérgenos e IA en el restaurante](/es/blog/agent-ia-restaurant-allergenes).

## Por qué una página «Menú» en tu sitio es mejor que un PDF

- **Se lee sin hacer zoom**: el texto se adapta al ancho de la pantalla.
- **Se actualiza en pocos minutos**: cambias un precio, no un archivo entero que rehacer y volver a publicar.
- **Google la lee como el resto de tu sitio**: tus platos, tu barrio y tu tipo de cocina viven en tu dominio, junto a tus horarios y tu dirección.
- **Lleva al siguiente paso**: reservar, llamar, venir. Un PDF termina en el último plato.
- **Un solo enlace en todas partes**: el código QR de las mesas, el enlace del menú de tu perfil de Google, la bio de Instagram y tus respuestas por mensaje apuntan a la misma página.

El único inconveniente: necesitas un sitio web. Si no lo tienes, es el momento de comparar precios, y eso hace [nuestro artículo sobre el precio de un sitio web para restaurante](/es/blog/prix-site-internet-restaurant).

## Aevia Launch: un sitio web de restaurante con su página de menú

La [plantilla de restaurante de Aevia Launch](https://launch.aevia.services/themes/restaurant) incluye una sección para tu menú, junto a los horarios, el acceso y la galería. Los planes se pagan una sola vez:

- **Essentiel, 599 €**: sitio web de presentación completo, SEO local, formulario de contacto, certificado SSL.
- **Pro, 899 €**: todo lo de Essentiel, más solicitudes de reserva en línea, varias páginas o un blog, alojamiento gratis durante 3 meses y dominio incluido hasta 50 € al año.
- **En línea en 48 horas**, una vez recibida tu información.
- **Alojamiento y mantenimiento por 20 € al mes**, opcionales y sin permanencia: alojamiento, certificado HTTPS, actualizaciones de seguridad, correcciones.

Las solicitudes que dejan tus visitantes llegan a Aevia Inbox y por correo electrónico.

## Y cuando los clientes reservan por mensaje

Un menú en línea genera preguntas: «¿tienen mesa esta noche?», «¿esto es sin gluten?». Aevia Inbox reúne WhatsApp, Instagram, Messenger, el correo, el chat del sitio y el teléfono en una sola bandeja, y su agente atiende las [solicitudes de reserva por mensaje](https://inbox.aevia.services/es/solutions/reservation-restaurant). Las buenas prácticas están detalladas en [nuestra guía de reservas por Instagram y WhatsApp](/es/blog/reservations-restaurant-instagram-whatsapp).

Para los primeros restaurantes clientes de Inbox, la oferta «Commerce fondateur» (comercio fundador) incluye una ventaja a elegir: la puesta en marcha gratuita (100 €), o un sitio Aevia Launch de nivel Essentiel gratis, sin reservas en línea, entregado una vez cumplida la garantía de 30 días. Tiene 10 plazas por ciudad y por sector, y no es acumulable ([condiciones de la oferta](/es/founder-offer)).

## Tu menú, en la dirección correcta

El código QR es la parte fácil. Para que lleve a una verdadera página de menú, actualizada y a tu nombre, [mira la plantilla de restaurante de Aevia Launch](https://launch.aevia.services/themes/restaurant) y compara los planes en [la página de precios](https://launch.aevia.services/pricing).`,
      faq: [
        {
          q: "¿Un código QR para el menú de un restaurante es realmente gratis?",
          a: "Sí: un código QR estático no cuesta nada y no caduca. Lo que puede costar es un código dinámico ligado a una suscripción, o la página a la que lleva el código.",
        },
        {
          q: "¿Conviene un código QR estático o dinámico para un menú?",
          a: "Estático, apuntando a una dirección que tú controlas, por ejemplo una página de menú en tu propio sitio web. Para cambiar el menú, modificas la página, y el código impreso sigue funcionando.",
        },
        {
          q: "¿Se puede reemplazar el menú en papel por un código QR?",
          a: "En Francia, no: la DGCCRF indica que el establecimiento no puede usar únicamente un código QR para dar acceso a la información obligatoria de precios. El código QR complementa el menú en papel.",
        },
        {
          q: "¿De qué tamaño debe ser un código QR en una mesa?",
          a: "No hay una cifra única: el tamaño depende de la longitud de la dirección y de la distancia de lectura. Deja un margen en blanco de cuatro módulos alrededor del código y prueba una muestra impresa con varios celulares.",
        },
        {
          q: "¿Basta con un PDF del menú?",
          a: "Para salir del paso, sí. Una página de menú en tu sitio web se lee mejor en el celular, se actualiza sin rehacer un archivo y lleva a la reserva.",
        },
        {
          q: "¿Cuánto cuesta un sitio web de restaurante con página de menú en Aevia?",
          a: "Aevia Launch ofrece Essentiel a 599 € y Pro a 899 €, con solicitudes de reserva en línea, en un solo pago y en línea en 48 horas. El alojamiento y el mantenimiento son opcionales, por 20 € al mes.",
        },
      ],
    },
    de: {
      title: "Kostenlose QR-Code-Speisekarte fürs Restaurant: die Methode in 3 Schritten, ohne Abo-Falle",
      metaTitle: "QR-Code-Speisekarte kostenlos: in 3 Schritten erstellen",
      metaDescription:
        "Der QR-Code Ihrer Speisekarte ist kostenlos; entscheidend ist die Seite dahinter. Karte online, statischer Code, Druck und Test: in 3 Schritten.",
      excerpt:
        "Der QR-Code Ihrer Speisekarte ist kostenlos; entscheidend ist die Seite, auf die er führt. Die Methode in 3 Schritten: die Karte online stellen (PDF, Google-Profil, Website oder Plattform), einen statischen statt eines dynamischen Codes erzeugen, drucken und testen. Und warum Sie eine Papierkarte behalten sollten.",
      category: "Web & Marketing",
      content: `Eine QR-Code-Speisekarte für Ihr Restaurant kann komplett kostenlos sein: Der QR-Code selbst kostet nichts, und viele Online-Generatoren erstellen ihn gratis. Entscheidend sind die Seite, auf die er führt, und die Art des Codes, denn ein „dynamischer“ Code, der an eine kostenlose Testphase gebunden ist, kann aufhören zu funktionieren, wenn er schon auf Ihren Tischen klebt.

## Das Wichtigste in 30 Sekunden

- **Der QR-Code ist kostenlos, die Seite dahinter nicht immer**: PDF, Google-Profil, eine Seite Ihrer Website oder eine Speisekarten-Plattform, jedes Ziel hat seine Grenzen.
- **Wählen Sie einen statischen Code**: Er enthält direkt Ihre Adresse und hängt von keinem Abo ab.
- **Erst drucken, dann testen**: weißer Rand um den Code, klarer Kontrast, mehrere Smartphones, in Originalgröße.
- **Behalten Sie eine Papierkarte**: In Frankreich darf die Preisauszeichnung nicht allein über einen QR-Code laufen.
- **Das beste Ziel ist eine Seite „Speisekarte“ auf Ihrer eigenen Website**, mit einer kurzen Adresse, die Sie kontrollieren.

---

## Schritt 1: Ihre Speisekarte online stellen

Bevor Sie einen Code erzeugen, brauchen Sie eine Adresse, die hineinkommt. Es gibt vier Möglichkeiten, und sie sind nicht gleichwertig auf einem Smartphone, das man mit einer Hand zwischen zwei Gläsern hält.

| Ziel | Lesbarkeit am Smartphone | Aktualisierung | Sichtbarkeit bei Google | Kosten | Abhängigkeit |
|---|---|---|---|---|---|
| PDF in einem Cloud-Speicher | Zoomen und Scrollen nötig | Datei bei jeder Preisänderung neu erstellen | Einzelne Datei, außerhalb Ihrer Website | Kostenlos | Das Konto, auf dem die Datei liegt |
| Speisekarte im Google Unternehmensprofil | Ordentlich, innerhalb von Google | Speisekarten-Editor von Google | Sichtbar in Ihrem Google-Profil | Kostenlos | Google bestimmt die Darstellung |
| Seite „Speisekarte“ auf Ihrer Website | Gut, wenn die Website für Mobilgeräte optimiert ist | Sie ändern einen Text | Eine Seite Ihrer Website, von Google gelesen | Die Kosten der Website | Sie oder Ihr Dienstleister |
| Online-Speisekarten-Plattform | Meist gut | Oberfläche der Plattform | Seite auf der Domain der Plattform | Unterschiedlich: Preisliste vor dem Druck lesen | Die Plattform und ihre Bedingungen |

Einige geprüfte Details:

- **Das PDF im Cloud-Speicher** funktioniert, wenn die Freigabe offen ist: In Google Drive lässt sich der allgemeine Zugriff so einstellen, dass jeder mit dem Link die Datei ohne Google-Konto öffnen kann ([Google-Drive-Hilfe](https://support.google.com/drive/answer/2494822)). Prüfen Sie das mit einem Smartphone, das nicht in Ihrem Konto angemeldet ist.
- **Das Google-Profil**: Der Speisekarten-Editor steht Betrieben aus dem Bereich Essen und Getränke zur Verfügung, mit Gerichten, Beschreibungen und Preisen nach Abschnitten sowie einem Feld für den Link zu Ihrer Speisekarte ([Hilfe zum Google Unternehmensprofil](https://support.google.com/business/answer/9455840)).
- **Google kann ein PDF indexieren** ([Liste der indexierbaren Dateitypen](https://developers.google.com/search/docs/crawling-indexing/indexable-file-types)): Das Problem des PDFs ist nicht, dass es unsichtbar wäre, sondern dass es eine separate Datei ist, mühsam auf einem kleinen Bildschirm zu lesen und bei der ersten Preiserhöhung vergessen.

## Schritt 2: einen statischen QR-Code erzeugen

### Statisch oder dynamisch: der echte Unterschied

| Code-Typ | Was er enthält | Wenn der Generator aufhört | Später änderbar |
|---|---|---|---|
| Statisch | Ihre Adresse, im Klartext | Der Code funktioniert weiter | Nein: Sie ändern die Seite, nicht den Code |
| Dynamisch | Eine Kurzadresse des Generators, die weiterleitet | Der Code kann aufhören zu funktionieren | Ja, über das Konto beim Generator |

Ein dynamischer Code läuft bei jedem Scan über den Server des Generators. Ein konkretes Beispiel bei QR Code Generator: Laut seiner Hilfeseite werden dynamische Codes, die während der 14-tägigen kostenlosen Testphase erstellt wurden, am Ende der Testphase deaktiviert und führen auf eine Serviceseite, während statische Codes nicht ablaufen ([Hilfe von QR Code Generator](https://support.qr-code-generator.com/hc/en-us/articles/7665046137613)). Andere Generatoren haben eigene Regeln: Lesen Sie deren Bedingungen vor dem Druck, oder umgehen Sie das Problem mit einem statischen Code.

### Den Code in vier Handgriffen erstellen

1. **Öffnen Sie Ihre Speisekarte auf dem Smartphone** und kopieren Sie die genaue Adresse, die nach dem Laden der Seite angezeigt wird.
2. **Wählen Sie im Generator den Typ „URL“ oder „Website“ und die statische Option.** Verlangt das Tool ein Konto oder kündigt eine Testphase an, prüfen Sie, dass der angebotene Code nicht dynamisch ist.
3. **Laden Sie den Code als SVG herunter** (Vektorformat, in jeder Größe scharf) oder als großes PNG.
4. **Scannen Sie die Datei vor dem Druck am Bildschirm**: Beim iPhone zeigt die Kamera den Link unten auf dem Bildschirm an, bevor er geöffnet wird ([Apple Support](https://support.apple.com/guide/iphone/iphe8bda8762/ios)). Die gelesene Adresse muss Ihre sein, nicht die des Generators.

## Schritt 3: drucken und testen

- **Der weiße Rand**: Denso Wave, das Unternehmen, das den QR-Code erfunden hat, gibt an, dass ein QR-Code auf allen Seiten einen freien Rand von vier Modulen (den kleinen Quadraten des Codes) braucht ([qrcode.com](https://www.qrcode.com/en/howto/code.html)). Ein Code, der am Rand eines Tischaufstellers oder an einer Zeichnung klebt, wird schlecht gelesen.
- **Die Größe**: Je länger die Adresse, desto mehr Module hat der Code und desto größer muss er sein, um lesbar zu bleiben ([qrcode.com](https://www.qrcode.com/en/about/version.html)). Wir nennen keine Mindestgröße in Zentimetern: Keine der geprüften zuverlässigen Quellen legt eine für ein Smartphone am Tisch fest. Drucken Sie einen Probedruck in Originalgröße und testen Sie ihn aus der Entfernung eines sitzenden Gastes.
- **Der Kontrast**: dunkler Code auf hellem Grund, ohne Foto oder Farbverlauf dahinter und ohne glänzende Laminierung, die das Licht der Hängelampen spiegelt.
- **Mehrere Smartphones**: ein iPhone, ein aktuelles Android-Gerät, ein altes Modell, bei Abendlicht. Zögert auch nur eines, vergrößern Sie den Code oder kürzen Sie die Adresse.
- **Eine kurze Adresse auf Ihrer eigenen Domain**: Drucken Sie einen Code, der auf \`ihr-restaurant.de/speisekarte\` führt, eine Adresse, die Sie kontrollieren. Wechselt Ihre Speisekarte eines Tages das Werkzeug, ändern Sie die Seite oder ihre Weiterleitung, und die bereits gedruckten Codes funktionieren weiter. Das ist die Flexibilität eines dynamischen Codes, ohne die Abhängigkeit.

## Behalten Sie immer eine Papierkarte

Ein QR-Code ergänzt die Speisekarte, er ersetzt sie nicht. Manche Gäste haben kein Smartphone, andere einen leeren Akku oder schlechten Empfang, und wieder andere bevorzugen einfach Papier. In Frankreich unterliegt die Speisekarte den Regeln zur Preisauszeichnung: Die DGCCRF, die französische Verbraucherschutzbehörde, stellt klar, dass ein Betrieb für den Zugang zu diesen Pflichtangaben nicht ausschließlich einen QR-Code verwenden darf ([Merkblatt der DGCCRF zu Restaurants, auf Französisch](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels)).

Auch Allergene verdienen eine schriftliche Antwort, auf der Karte wie online: siehe [unseren Artikel über Allergene und KI im Restaurant](/de/blog/agent-ia-restaurant-allergenes).

## Warum eine Seite „Speisekarte“ auf Ihrer Website besser ist als ein PDF

- **Sie lässt sich ohne Zoomen lesen**: Der Text passt sich der Bildschirmbreite an.
- **Sie ist in wenigen Minuten aktualisiert**: Sie ändern einen Preis, nicht eine ganze Datei, die neu erstellt und erneut veröffentlicht werden muss.
- **Google liest sie wie den Rest Ihrer Website**: Ihre Gerichte, Ihr Viertel und Ihre Küche stehen auf Ihrer Domain, neben Ihren Öffnungszeiten und Ihrer Adresse.
- **Sie führt zum nächsten Schritt**: reservieren, anrufen, vorbeikommen. Ein PDF endet beim letzten Gericht.
- **Ein einziger Link überall**: der QR-Code auf den Tischen, der Speisekarten-Link in Ihrem Google-Profil, die Instagram-Bio und Ihre Antworten per Nachricht führen auf dieselbe Seite.

Der einzige Haken: Sie brauchen eine Website. Wenn Sie noch keine haben, ist jetzt der Moment, Preise zu vergleichen, und genau das tut [unser Artikel über die Kosten einer Restaurant-Website](/de/blog/prix-site-internet-restaurant).

## Aevia Launch: eine Restaurant-Website mit eigener Speisekarten-Seite

Die [Restaurant-Vorlage von Aevia Launch](https://launch.aevia.services/themes/restaurant) enthält einen Abschnitt für Ihre Speisekarte, neben Öffnungszeiten, Anfahrt und Galerie. Die Tarife werden einmalig bezahlt:

- **Essentiel, 599 €**: vollständige Präsentations-Website, lokale Suchmaschinenoptimierung, Kontaktformular, SSL-Zertifikat.
- **Pro, 899 €**: alles aus Essentiel, dazu Online-Reservierungsanfragen, mehrere Seiten oder ein Blog, 3 Monate kostenloses Hosting und eine Domain bis 50 € pro Jahr inklusive.
- **Online innerhalb von 48 Stunden**, sobald Ihre Angaben vorliegen.
- **Hosting und Wartung für 20 € pro Monat**, optional und ohne Mindestlaufzeit: Hosting, HTTPS-Zertifikat, Sicherheitsupdates, Korrekturen.

Die Anfragen Ihrer Besucher landen in Aevia Inbox und per E-Mail.

## Und wenn Gäste per Nachricht reservieren

Eine Speisekarte im Netz löst Fragen aus: „Haben Sie heute Abend einen Tisch?“, „Ist das glutenfrei?“. Aevia Inbox bündelt WhatsApp, Instagram, Messenger, E-Mail, den Website-Chat und das Telefon in einem einzigen Posteingang, und sein Agent übernimmt [Reservierungsanfragen per Nachricht](https://inbox.aevia.services/en/solutions/reservation-restaurant) (Seite auf Englisch). Bewährte Vorgehensweisen beschreibt [unser Leitfaden zu Reservierungen über Instagram und WhatsApp](/de/blog/reservations-restaurant-instagram-whatsapp).

Für die ersten Restaurants, die Inbox-Kunden werden, sieht das Angebot „Commerce fondateur“ (Gründungsbetrieb) einen Vorteil nach Wahl vor: die kostenlose Einrichtung (100 €) oder eine kostenlose Aevia-Launch-Website im Umfang von Essentiel, ohne Online-Reservierung, geliefert nach Ablauf der 30-Tage-Garantie. Es gibt 10 Plätze pro Stadt und Branche, und das Angebot ist nicht kombinierbar ([Angebotsbedingungen](/de/founder-offer)).

## Ihre Speisekarte, an der richtigen Adresse

Der QR-Code ist der einfache Teil. Damit er zu einer echten, aktuellen Speisekarten-Seite unter Ihrem Namen führt, [sehen Sie sich die Restaurant-Vorlage von Aevia Launch an](https://launch.aevia.services/themes/restaurant) und vergleichen Sie die Tarife auf [der Preisseite](https://launch.aevia.services/pricing).`,
      faq: [
        {
          q: "Ist ein QR-Code für die Speisekarte eines Restaurants wirklich kostenlos?",
          a: "Ja: Ein statischer QR-Code kostet nichts und läuft nicht ab. Kosten entstehen höchstens durch einen dynamischen Code mit Abo oder durch die Seite, auf die der Code führt.",
        },
        {
          q: "Statischer oder dynamischer QR-Code für eine Speisekarte?",
          a: "Statisch, mit Ziel auf eine Adresse, die Sie kontrollieren, zum Beispiel eine Speisekarten-Seite auf Ihrer eigenen Website. Um die Karte zu ändern, bearbeiten Sie die Seite, und der gedruckte Code funktioniert weiter.",
        },
        {
          q: "Kann ein QR-Code die Papierkarte ersetzen?",
          a: "In Frankreich nicht: Die DGCCRF stellt klar, dass ein Betrieb für den Zugang zu den Pflichtangaben der Preise nicht ausschließlich einen QR-Code verwenden darf. Der QR-Code ergänzt die Papierkarte.",
        },
        {
          q: "Wie groß sollte ein QR-Code auf dem Tisch sein?",
          a: "Es gibt keine einheitliche Zahl: Die Größe hängt von der Länge der Adresse und vom Leseabstand ab. Lassen Sie einen weißen Rand von vier Modulen um den Code und testen Sie einen Probedruck mit mehreren Smartphones.",
        },
        {
          q: "Reicht ein PDF der Speisekarte?",
          a: "Als Notlösung ja. Eine Speisekarten-Seite auf Ihrer Website lässt sich am Smartphone besser lesen, wird ohne neue Datei aktualisiert und führt zur Reservierung.",
        },
        {
          q: "Was kostet eine Restaurant-Website mit Speisekarten-Seite bei Aevia?",
          a: "Aevia Launch bietet Essentiel für 599 € und Pro für 899 € mit Online-Reservierungsanfragen, als Einmalzahlung und online innerhalb von 48 Stunden. Hosting und Wartung sind optional, für 20 € pro Monat.",
        },
      ],
    },
    pt: {
      title: "Cardápio com QR code grátis para restaurante: o método em 3 passos, sem armadilha de assinatura",
      metaTitle: "Cardápio QR code grátis para restaurante em 3 passos",
      metaDescription:
        "O QR code do seu cardápio é grátis; o que importa é a página por trás dele. Cardápio online, código estático, impressão e teste: o método em 3 passos.",
      excerpt:
        "O QR code do seu cardápio é grátis; o que importa é a página para onde ele leva. O método em 3 passos: colocar o cardápio online (PDF, perfil do Google, site ou plataforma), gerar um código estático em vez de dinâmico, imprimir e testar. E por que manter um cardápio de papel.",
      category: "Web e Marketing",
      content: `Um cardápio com QR code para restaurante pode ser totalmente grátis: o QR code em si não custa nada, e muitos geradores online criam um sem cobrar. O que importa é a página para onde ele leva e o tipo de código escolhido, porque um código “dinâmico” ligado a um teste grátis pode parar de funcionar quando já está impresso nas suas mesas.

## O essencial em 30 segundos

- **O QR code é grátis; a página por trás nem sempre é**: PDF, perfil do Google, página do seu site ou plataforma de cardápio, cada destino tem seus limites.
- **Escolha um código estático**: ele contém diretamente o seu endereço e não depende de nenhuma assinatura.
- **Imprima e depois teste**: margem em branco ao redor do código, contraste nítido, vários celulares, no tamanho real.
- **Mantenha um cardápio de papel**: na França, a exibição de preços não pode depender só de um QR code.
- **O melhor destino é uma página “Cardápio” no seu próprio site**, com um endereço curto que você controla.

---

## Passo 1: coloque seu cardápio online

Antes de criar qualquer código, você precisa de um endereço para colocar nele. Existem quatro opções, e elas não se equivalem num celular segurado com uma mão, entre dois copos.

| Destino | Leitura no celular | Atualização | Visibilidade no Google | Custo | Dependência |
|---|---|---|---|---|---|
| PDF numa nuvem | É preciso dar zoom e rolar | Refazer o arquivo a cada preço alterado | Arquivo isolado, fora do seu site | Grátis | A conta que hospeda o arquivo |
| Cardápio do Perfil da Empresa no Google | Razoável, dentro do Google | Editor de cardápio do Google | Visível no seu perfil do Google | Grátis | O Google decide a apresentação |
| Página “Cardápio” do seu site | Boa se o site se adapta ao celular | Você edita um texto | Uma página do seu site, lida pelo Google | O do site | Você, ou seu fornecedor |
| Plataforma de cardápio online | Boa em geral | Interface da plataforma | Página no domínio da plataforma | Variável: leia a tabela de preços antes de imprimir | A plataforma e suas condições |

Alguns detalhes verificados:

- **O PDF numa nuvem** funciona se o compartilhamento estiver aberto: no Google Drive, o acesso geral para qualquer pessoa com o link permite abrir o arquivo sem conta do Google ([ajuda do Google Drive](https://support.google.com/drive/answer/2494822)). Confira num celular que não esteja conectado à sua conta.
- **O perfil do Google**: o editor de cardápio está disponível para empresas de alimentos e bebidas, com pratos, descrições e preços por seção, e um campo para o link do seu cardápio ([ajuda do Perfil da Empresa no Google](https://support.google.com/business/answer/9455840)).
- **O Google consegue indexar um PDF** ([lista de formatos indexáveis](https://developers.google.com/search/docs/crawling-indexing/indexable-file-types)): o problema do PDF não é ser invisível, é ser um arquivo à parte, cansativo de ler numa tela pequena e esquecido no primeiro aumento de preço.

## Passo 2: gere um QR code estático

### Estático ou dinâmico: a diferença real

| Tipo de código | O que ele contém | Se o gerador parar | Editável depois |
|---|---|---|---|
| Estático | O seu endereço, por extenso | O código continua funcionando | Não: você muda a página, não o código |
| Dinâmico | Um endereço curto do gerador, que redireciona | O código pode parar de funcionar | Sim, pela conta no gerador |

Um código dinâmico passa pelo servidor do gerador a cada leitura. Um exemplo concreto no QR Code Generator: a página de ajuda informa que os códigos dinâmicos criados durante o teste grátis de 14 dias são desativados no fim do teste e levam a uma página de serviço, enquanto os códigos estáticos não expiram ([ajuda do QR Code Generator](https://support.qr-code-generator.com/hc/en-us/articles/7665046137613)). Outros geradores têm regras próprias: leia as condições deles antes de imprimir, ou evite o problema com um código estático.

### Crie o código em quatro gestos

1. **Abra seu cardápio no celular** e copie o endereço exato, o que aparece depois que a página carrega.
2. **No gerador, escolha o tipo “URL” ou “site” e a opção estática.** Se a ferramenta pedir uma conta ou anunciar um teste, confira se o código oferecido não é dinâmico.
3. **Baixe o código em SVG** (formato vetorial, nítido em qualquer tamanho) ou em PNG grande.
4. **Leia o arquivo na tela antes de imprimir**: no iPhone, a câmera mostra o link na parte de baixo da tela antes de abri-lo ([suporte da Apple](https://support.apple.com/guide/iphone/iphe8bda8762/ios)). O endereço lido deve ser o seu, não o do gerador.

## Passo 3: imprima e teste

- **A margem em branco**: a Denso Wave, empresa que inventou o QR code, informa que um QR code exige uma margem vazia de quatro módulos (os quadradinhos do código) em todos os lados ([qrcode.com](https://www.qrcode.com/en/howto/code.html)). Um código colado na borda de um display de mesa ou de um desenho é mal lido.
- **O tamanho**: quanto mais longo o endereço, mais módulos o código tem e maior ele precisa ser para continuar legível ([qrcode.com](https://www.qrcode.com/en/about/version.html)). Não indicamos um tamanho mínimo em centímetros: nenhuma das fontes confiáveis consultadas fixa um para um celular na mesa. Imprima um teste no tamanho real e experimente na distância de um cliente sentado.
- **O contraste**: código escuro sobre fundo claro, sem foto nem degradê atrás, e sem plastificação brilhante que reflita a luz dos pendentes.
- **Vários celulares**: um iPhone, um Android recente, um modelo antigo, com luz de noite. Se um só hesitar, aumente o código ou encurte o endereço.
- **Um endereço curto no seu domínio**: imprima um código para \`seurestaurante.com.br/cardapio\`, um endereço que você controla. No dia em que o cardápio mudar de ferramenta, você altera a página ou o redirecionamento, e os códigos já impressos continuam funcionando. É a flexibilidade de um código dinâmico, sem a dependência.

## Mantenha sempre um cardápio de papel

Um QR code complementa o cardápio, não o substitui. Alguns clientes não têm smartphone, outros estão com a bateria descarregada ou com sinal fraco, e outros simplesmente preferem o papel. Na França, o cardápio continua sujeito às regras de exibição de preços: a DGCCRF, autoridade francesa de defesa do consumidor, esclarece que o estabelecimento não pode usar apenas um QR code para dar acesso a essas informações obrigatórias ([ficha da DGCCRF sobre restaurantes, em francês](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels)).

Os alérgenos também merecem uma resposta por escrito, no cardápio e online: veja [nosso artigo sobre alérgenos e IA no restaurante](/pt/blog/agent-ia-restaurant-allergenes).

## Por que uma página “Cardápio” no seu site é melhor que um PDF

- **Ela se lê sem zoom**: o texto se adapta à largura da tela.
- **Ela se atualiza em poucos minutos**: você muda um preço, não um arquivo inteiro para refazer e publicar de novo.
- **O Google a lê como o resto do seu site**: seus pratos, seu bairro e seu tipo de cozinha ficam no seu domínio, ao lado dos seus horários e do seu endereço.
- **Ela leva ao passo seguinte**: reservar, ligar, ir até lá. Um PDF termina no último prato.
- **Um único link em todo lugar**: o QR code das mesas, o link do cardápio no seu perfil do Google, a bio do Instagram e suas respostas por mensagem apontam para a mesma página.

O único porém: é preciso ter um site. Se você ainda não tem, é a hora de comparar preços, e é isso que faz [nosso artigo sobre o preço de um site para restaurante](/pt/blog/prix-site-internet-restaurant).

## Aevia Launch: um site de restaurante com página de cardápio

O [modelo de restaurante do Aevia Launch](https://launch.aevia.services/themes/restaurant) inclui uma seção para o seu cardápio, ao lado dos horários, de como chegar e da galeria. Os planos são pagos uma única vez:

- **Essentiel, 599 €**: site institucional completo, SEO local, formulário de contato, certificado SSL.
- **Pro, 899 €**: tudo do Essentiel, mais pedidos de reserva online, várias páginas ou um blog, hospedagem grátis por 3 meses e domínio incluído até 50 € por ano.
- **No ar em 48 horas**, assim que suas informações forem recebidas.
- **Hospedagem e manutenção por 20 € por mês**, opcionais e sem fidelidade: hospedagem, certificado HTTPS, atualizações de segurança, correções.

Os pedidos deixados pelos seus visitantes chegam ao Aevia Inbox e por e-mail.

## E quando os clientes reservam por mensagem

Um cardápio online gera perguntas: “vocês têm mesa hoje à noite?”, “isso é sem glúten?”. O Aevia Inbox reúne WhatsApp, Instagram, Messenger, e-mail, o chat do site e o telefone numa única caixa de entrada, e o agente dele cuida dos [pedidos de reserva por mensagem](https://inbox.aevia.services/pt-br/solutions/reservation-restaurant). As boas práticas estão detalhadas no [nosso guia de reservas pelo Instagram e pelo WhatsApp](/pt/blog/reservations-restaurant-instagram-whatsapp).

Para os primeiros restaurantes clientes do Inbox, a oferta “Commerce fondateur” (comércio fundador) prevê uma vantagem à sua escolha: a implantação gratuita (100 €), ou um site Aevia Launch de nível Essentiel gratuito, sem reserva online, entregue depois do período de garantia de 30 dias. São 10 vagas por cidade e por setor, e a oferta não é cumulativa ([condições da oferta](/pt/founder-offer)).

## Seu cardápio, no endereço certo

O QR code é a parte fácil. Para que ele leve a uma verdadeira página de cardápio, atualizada e no seu nome, [veja o modelo de restaurante do Aevia Launch](https://launch.aevia.services/themes/restaurant) e compare os planos na [página de preços](https://launch.aevia.services/pricing).`,
      faq: [
        {
          q: "Um QR code para o cardápio de um restaurante é mesmo grátis?",
          a: "Sim: um QR code estático não custa nada e não expira. O que pode custar é um código dinâmico ligado a uma assinatura, ou a página para onde o código leva.",
        },
        {
          q: "É melhor um QR code estático ou dinâmico para um cardápio?",
          a: "Estático, apontando para um endereço que você controla, por exemplo uma página de cardápio no seu próprio site. Para mudar o cardápio, você edita a página, e o código impresso continua funcionando.",
        },
        {
          q: "Dá para substituir o cardápio de papel por um QR code?",
          a: "Na França, não: a DGCCRF informa que o estabelecimento não pode usar apenas um QR code para dar acesso às informações obrigatórias de preço. O QR code complementa o cardápio de papel.",
        },
        {
          q: "Qual deve ser o tamanho de um QR code na mesa?",
          a: "Não existe um número único: o tamanho depende do comprimento do endereço e da distância de leitura. Deixe uma margem em branco de quatro módulos ao redor do código e teste uma amostra impressa com vários celulares.",
        },
        {
          q: "Um PDF do cardápio é suficiente?",
          a: "Para quebrar o galho, sim. Uma página de cardápio no seu site se lê melhor no celular, se atualiza sem refazer arquivo e leva à reserva.",
        },
        {
          q: "Quanto custa um site de restaurante com página de cardápio na Aevia?",
          a: "O Aevia Launch oferece o Essentiel por 599 € e o Pro por 899 €, com pedidos de reserva online, em pagamento único e no ar em 48 horas. Hospedagem e manutenção são opcionais, por 20 € por mês.",
        },
      ],
    },
  },
};
