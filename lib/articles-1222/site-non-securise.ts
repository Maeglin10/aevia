import type { BlogPost } from "../blog-posts";

/*
  Article du 22/12/2026 — requête visée : « site non sécurisé : que faire »,
  du point de vue du PROPRIÉTAIRE du site (commerçant, restaurateur, artisan)
  dont le site affiche « Non sécurisé ». Secondaires (saisie semi-automatique
  de Google, 22/12) : « site non sécurisé pourquoi », « … chrome »,
  « … risques », « … comment faire », « certificat SSL expiré »,
  « connexion non sécurisée chrome ». (en : « website not secure what to do »,
  es : « sitio web no seguro qué hacer », de : « Website nicht sicher was
  tun », pt : « site não seguro o que fazer ».)

  Il ne répète PAS les articles voisins, il y renvoie :
  - site signalé « Dangereux » / piraté → site-pirate-que-faire ;
  - outils de test gratuits → tester-securite-site-web-gratuit ;
  - audit complet (au-delà du certificat) → audit-securite-site-web.

  Sources relues le 22/12/2026 :
  - https://support.google.com/chrome/answer/95617 (aide Chrome) : « Not
    secure » = le site n'utilise pas de connexion privée, d'autres peuvent
    voir ou modifier ce qui est envoyé ou reçu ; c'est au propriétaire de
    passer en HTTPS ; « Dangerous » = site signalé par Google Safe Browsing ;
    l'option « Always use secure connections » existe.
  - https://blog.google/security/https-by-defau/ (Chrome Security, 28/10/2025) :
    avec Chrome 154 en octobre 2026, « Always Use Secure Connections » activé
    par défaut, Chrome demande l'accord avant le premier accès à un site
    PUBLIC sans HTTPS. Écrit comme une ANNONCE (pas vérifié que le déploiement
    a eu lieu tel quel). Relu le 22/12 : aucune confirmation de déploiement
    trouvée, le texte dit « annoncé pour ».
  - https://chromium.googlesource.com/chromium/src/+/HEAD/net/base/net_error_list.h :
    CERT_COMMON_NAME_INVALID = nom différent de l'hôte ; CERT_DATE_INVALID =
    certificat expiré ou pas encore valide ; CERT_AUTHORITY_INVALID = autorité
    non reconnue.
  - https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content :
    contenu « upgradable » (images, audio, vidéo) passé en HTTPS par le
    navigateur ; contenu « blockable » (scripts, feuilles de style, iframes,
    fetch, polices) bloqué ; la console signale le contenu mixte.
  - https://wordpress.org/documentation/article/settings-general-screen/ :
    champs « WordPress Address (URL) » et « Site Address (URL) » ; grisés
    s'ils sont fixés dans wp-config.php (WP_SITEURL / WP_HOME).
  - https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/ :
    bulletin SC-081v3, vote clos le 11/04/2025, durée maximale de 398 à
    47 jours, de mars 2026 à mars 2029.
  - https://cabforum.org/working-groups/server/baseline-requirements/requirements/
    (BR 2.3.2, section 1.2.2) : 15/03/2026 → 200 jours ; 15/03/2027 → 100
    jours ; 15/03/2029 → 47 jours.
  - https://letsencrypt.org/docs/profiles/ : profil classic (par défaut)
    90 jours aujourd'hui ; tlsserver 45 jours.
  - https://letsencrypt.org/2025/12/02/from-90-to-45 : classic à 64 jours le
    10/02/2027, puis 45 jours le 16/02/2028.
  - https://developers.google.com/search/blog/2014/08/https-as-ranking-signal
    (07/08/2014) : HTTPS signal de classement « very lightweight ».
  - https://developers.google.com/search/docs/appearance/page-experience :
    « Beyond Core Web Vitals, other page experience aspects don't directly
    help your website rank higher » ; recommande de servir les pages en HTTPS.
  - SSL Labs (https://www.ssllabs.com/ssltest/) et letsencrypt.org : 200 le
    22/12/2026.

  Faits Aevia (brief commun du 22/12, pages relues le même jour) :
  - security.aevia.services/pricing : Correction SSL / TLS 149 €, Activation
    HSTS 99 €, au forfait, sans abonnement ; audit gratuit sans inscription
    (~60 s : SSL/TLS, DNS, en-têtes HTTP, fuites d'identifiants, Core Web
    Vitals) ; forfaits pour un accès standard, sinon devis ;
  - launch.aevia.services/pricing : hébergement et maintenance 20 €/mois
    (hébergement, certificat HTTPS, mises à jour de sécurité, corrections),
    sans engagement.

  Ce qui n'est PAS affirmé, faute de source officielle : aucune part de
  sites en HTTP, aucun taux d'abandon des visiteurs devant l'avertissement,
  aucun gain de classement Google chiffré (Google 2014 parlait de moins de 1 %
  des requêtes : non repris), aucun libellé d'interface d'hébergeur précis
  (OVHcloud, Hostinger…), aucun libellé traduit de l'option Chrome « Always
  use secure connections » (décrite sans guillemets), ni la nouvelle icône de
  Chrome à la place du cadenas (l'article dit « l'icône à gauche de l'adresse »).
*/
export const SITE_NON_SECURISE: BlogPost = {
  slug: "site-non-securise-que-faire",
  title: "Site non sécurisé : que faire quand Chrome affiche « Non sécurisé » sur votre site",
  metaTitle: "Site non sécurisé : que faire ? Causes et correction",
  metaDescription:
    "Votre site affiche « Non sécurisé » ? Les cinq causes, le diagnostic gratuit et la correction pas à pas : certificat, redirection HTTPS, contenu mixte.",
  excerpt:
    "Votre site affiche « Non sécurisé » dans Chrome ? Ce que veut dire l'avertissement, les cinq causes possibles, le diagnostic en quelques minutes, la correction pas à pas (certificat gratuit, redirection, contenu mixte) et pourquoi le renouvellement du certificat doit être automatique.",
  date: "2026-12-22",
  readingTime: "8 min",
  category: "Cybersécurité",
  content: `Si Chrome affiche « Non sécurisé » sur votre site, c'est que la page n'est pas servie en HTTPS valide : il faut installer ou renouveler le certificat, puis rediriger tout le site vers HTTPS. Voici comment trouver la cause en quelques minutes et la corriger, cause par cause, même sans être technicien.

## À retenir en 30 secondes

- **« Non sécurisé » veut dire que votre page s'affiche sans HTTPS valide** : soit le site n'a pas de certificat, soit le certificat a expiré ou ne couvre pas la bonne adresse, soit la page charge encore des éléments en HTTP.
- **Que faire : activer un certificat (gratuit avec Let's Encrypt), rediriger tout le site vers HTTPS, puis corriger les éléments restés en HTTP.** C'est une correction de configuration, pas une refonte du site.
- **Le renouvellement doit être automatique** : la durée maximale d'un certificat baisse par étapes, jusqu'à 47 jours en 2029.
- **Le diagnostic est gratuit** : SSL Labs ou l'audit d'Aevia Security vous disent laquelle des cinq causes vous concerne.

---

## Ce que veut dire l'avertissement « Non sécurisé »

Quand un visiteur ouvre votre site, Chrome affiche une icône juste à gauche de l'adresse. D'après [l'aide officielle de Chrome](https://support.google.com/chrome/answer/95617), la mention « Non sécurisé » signale un site qui n'utilise pas de connexion privée : d'autres personnes peuvent voir, voire modifier, ce que le visiteur envoie ou reçoit. Google précise que c'est au propriétaire du site de passer en HTTPS. Autrement dit, ce n'est pas le navigateur du client qui a un souci : c'est votre site.

Trois messages différents correspondent à trois situations différentes :

- **« Non sécurisé » dans la barre d'adresse** : la page est servie en HTTP simple, ou elle est en HTTPS mais charge encore des éléments en HTTP.
- **Une page rouge « Votre connexion n'est pas privée »** : le site a un certificat, mais Chrome le refuse. Le code affiché donne la raison : \`NET::ERR_CERT_DATE_INVALID\` pour un certificat expiré (ou pas encore valide), \`NET::ERR_CERT_COMMON_NAME_INVALID\` pour un certificat émis pour un autre nom, \`NET::ERR_CERT_AUTHORITY_INVALID\` pour une autorité que Chrome ne reconnaît pas ([liste des erreurs de Chromium](https://chromium.googlesource.com/chromium/src/+/HEAD/net/base/net_error_list.h)).
- **« Dangereux »** : là, ce n'est plus une question de certificat. Google Safe Browsing a signalé le site, par exemple parce qu'il a été piraté et sert du contenu malveillant. Dans ce cas, suivez plutôt [notre guide pour un site piraté](/fr/blog/site-pirate-que-faire).

Et cela se durcit : en octobre 2025, Google a annoncé pour octobre 2026, avec Chrome 154, l'activation par défaut de l'option qui impose les connexions sécurisées. Une fois cette option active, Chrome demande l'accord du visiteur avant sa première visite sur un site public sans HTTPS ([annonce de Google](https://blog.google/security/https-by-defau/)).

## Les cinq causes possibles

### 1. Le site n'a pas de certificat

Sans certificat SSL/TLS, le site ne peut répondre qu'en HTTP. C'est le cas d'un vieux site vitrine jamais mis à jour, ou d'un site déménagé chez un nouvel hébergeur sans que personne ne réactive le certificat.

### 2. Le certificat a expiré

Un certificat a une date de fin. S'il n'est pas renouvelé à temps, vos visiteurs tombent sur la page rouge. Grand classique quand le renouvellement était manuel et que la personne qui s'en occupait a changé de poste, ou quand la carte bancaire enregistrée chez le prestataire a expiré.

### 3. Il manque la redirection de HTTP vers HTTPS

Le certificat est en place, mais l'adresse en \`http://\` reste accessible sans renvoyer vers la version sécurisée. Les visiteurs qui tapent l'adresse à la main, ou qui suivent un vieux lien (fiche Google, carte de visite, annuaire), voient « Non sécurisé » alors que la version HTTPS fonctionne très bien.

### 4. La page contient du contenu mixte

La page est en HTTPS, mais elle charge une image, un script, une police ou une vidéo intégrée en HTTP. Selon [la documentation MDN sur le contenu mixte](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content), les navigateurs essaient de passer les images, sons et vidéos en HTTPS, et bloquent les scripts, feuilles de style et cadres intégrés chargés en HTTP. Résultat possible : un menu qui ne s'ouvre plus, une carte qui ne s'affiche plus, un formulaire qui ne part plus.

### 5. Le certificat ne couvre pas la bonne adresse

Un certificat est émis pour des noms précis. S'il couvre \`mon-restaurant.fr\` mais pas \`www.mon-restaurant.fr\`, ou l'inverse, l'une des deux adresses déclenche l'erreur de nom. Même chose après un changement de nom de domaine, si l'ancien certificat est resté en place.

## Le diagnostic en 5 minutes

1. **Tapez votre adresse en commençant par http://** (sans le s). Si elle ne bascule pas d'elle-même en https://, la redirection manque : c'est la cause 3.
2. **Cliquez sur l'icône à gauche de l'adresse**, puis sur la ligne qui parle de la connexion : Chrome indique si elle est sécurisée et permet d'afficher le certificat, avec les noms couverts et la date d'expiration.
3. **Testez les deux adresses**, avec et sans www. Si une seule est en erreur, c'est la cause 5.
4. **Passez votre domaine dans [SSL Labs](https://www.ssllabs.com/ssltest/)**, l'outil gratuit de Qualys : il affiche le certificat, les noms couverts, la date d'expiration et la chaîne de confiance.
5. **Ouvrez la console du navigateur** (touche F12 dans Chrome sous Windows, onglet Console) sur la page qui pose problème : chaque élément chargé en HTTP y est signalé comme contenu mixte.

L'audit gratuit d'Aevia Security fait ces vérifications en une seule passe, sans compte : seul un e-mail est demandé. Pour comparer les outils gratuits entre eux, voyez [notre guide pour tester la sécurité d'un site gratuitement](/fr/blog/tester-securite-site-web-gratuit).

## La correction, cause par cause

### Activer un certificat gratuit

[Let's Encrypt](https://letsencrypt.org/) délivre des certificats gratuits, reconnus par les navigateurs. Vous n'avez en général pas à vous adresser à lui directement : cherchez dans l'espace client de votre hébergeur une rubrique SSL, HTTPS ou certificat, et activez le certificat gratuit s'il est proposé. Si votre hébergeur ne propose rien, posez-lui la question par écrit. Sur un serveur que vous gérez vous-même, un client ACME comme Certbot obtient et renouvelle le certificat.

### Passer l'adresse du site en https

Sur WordPress, ouvrez **Réglages > Général** et remplacez http:// par https:// dans les deux champs **Adresse web de WordPress (URL)** et **Adresse web du site (URL)**, puis enregistrez ([documentation WordPress](https://wordpress.org/documentation/article/settings-general-screen/)). Faites-le APRÈS avoir activé le certificat, sinon vous risquez de ne plus pouvoir vous connecter. Si les champs sont grisés, l'adresse est fixée dans le fichier wp-config.php : voyez avec la personne qui gère l'hébergement.

Sur une plateforme hébergée (constructeur de site ou boutique en ligne), le certificat dépend de la plateforme : vérifiez dans ses réglages de domaine que votre domaine est bien connecté et que le HTTPS est actif.

### Rediriger tout le trafic vers HTTPS

Une redirection permanente (code 301) envoie chaque adresse en http vers la même adresse en https. Si votre hébergeur propose une option pour forcer le HTTPS, activez-la ; sinon, une règle dans le fichier .htaccess (serveur Apache) ou dans la configuration du serveur fait le travail. Vérifiez ensuite que la redirection garde le chemin : la page contact en http doit arriver sur la page contact en https, pas sur l'accueil.

### Chasser le contenu mixte

Reprenez la console (étape 5 du diagnostic) : elle liste chaque élément chargé en HTTP. Les coupables habituels : une image insérée avec son adresse complète en http, un ancien logo, un script de statistiques ou un widget ajouté il y a des années, une police externe. Remplacez http:// par https:// dans ces adresses ; sur WordPress, une recherche-remplacement dans la base de données fait le tour en une fois, après une sauvegarde. Si une ressource n'existe pas en HTTPS, hébergez-la vous-même ou retirez-la.

### Couvrir www et le domaine nu

Demandez un certificat qui couvre les deux noms, avec et sans www, puis redirigez l'un vers l'autre pour n'avoir qu'une seule adresse officielle.

### Verrouiller avec HSTS, en dernier

L'en-tête HSTS dit au navigateur de toujours utiliser HTTPS pour votre domaine, même si quelqu'un tape http. C'est utile, mais à activer seulement quand tout fonctionne en HTTPS, sous-domaines compris : avec HSTS, une erreur de certificat devient infranchissable pour vos visiteurs. Notre [guide des en-têtes HTTP](https://security.aevia.services/guides/en-tetes-http) détaille le réglage.

## Le tableau récapitulatif

| Cause | Ce que voit le visiteur | Correction | Qui s'en charge |
|---|---|---|---|
| Pas de certificat | « Non sécurisé » sur toutes les pages | Activer un certificat gratuit | Hébergeur ou prestataire web |
| Certificat expiré | Page rouge, code ERR_CERT_DATE_INVALID | Renouveler, puis rendre le renouvellement automatique | Hébergeur ou prestataire web |
| Pas de redirection | « Non sécurisé » quand l'adresse est tapée en http | Redirection 301 vers https | Vous (option de l'hébergeur) ou prestataire |
| Contenu mixte | Avertissement sur une page en HTTPS, éléments cassés | Passer chaque ressource en https | Vous ou la personne qui gère le site |
| Mauvais nom couvert | Page rouge, code ERR_CERT_COMMON_NAME_INVALID | Certificat couvrant le domaine avec et sans www | Hébergeur ou prestataire web |

## Pourquoi le renouvellement doit être automatique

Un certificat ne dure pas longtemps, et il va durer de moins en moins. En avril 2025, le CA/Browser Forum, qui réunit les autorités de certification et les éditeurs de navigateurs, a adopté le bulletin SC-081 ([texte du vote](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/)) : la durée maximale d'un certificat passe progressivement de 398 jours à 47 jours. Les étapes sont inscrites dans [les exigences de base du CA/Browser Forum](https://cabforum.org/working-groups/server/baseline-requirements/requirements/) :

| Certificat émis à partir du | Durée maximale |
|---|---|
| 15 mars 2026 | 200 jours |
| 15 mars 2027 | 100 jours |
| 15 mars 2029 | 47 jours |

Chez Let's Encrypt, les certificats du profil par défaut durent aujourd'hui 90 jours ([profils de Let's Encrypt](https://letsencrypt.org/docs/profiles/)). Let's Encrypt a annoncé leur passage à 64 jours le 10 février 2027, puis à 45 jours le 16 février 2028 ([annonce de Let's Encrypt](https://letsencrypt.org/2025/12/02/from-90-to-45)).

À ce rythme, renouveler à la main revient à y penser presque chaque mois, et à l'oublier un jour. La règle est donc simple : demandez à votre hébergeur ou à votre prestataire de confirmer par écrit que le renouvellement est automatique, et qu'une alerte vous prévient s'il échoue.

## Les vrais risques d'un site « Non sécurisé »

- **Votre formulaire de contact** : en HTTP, ce que le client tape (nom, téléphone, message, demande de devis) circule en clair. Sur un wifi public, quelqu'un peut le lire ou le modifier en route, exactement ce que décrit l'aide de Chrome.
- **La confiance** : un visiteur qui voit « Non sécurisé » à côté du nom de votre restaurant ou de votre atelier ne fait pas la différence entre un certificat oublié et un site piraté. Quand l'activation par défaut annoncée pour Chrome 154 est en place, il doit même confirmer qu'il veut entrer.
- **La page rouge ferme votre site** : Chrome déconseille de continuer, et il faut passer par les options avancées pour forcer le passage. Pour qui ne fait pas ce détour, votre site n'existe plus.
- **Google** : en 2014, Google a annoncé utiliser HTTPS comme un signal de classement très léger ([blog Google Search Central](https://developers.google.com/search/blog/2014/08/https-as-ranking-signal)). Sa documentation actuelle sur l'expérience de page indique qu'au-delà des Core Web Vitals, les autres aspects de l'expérience de page n'aident pas directement à mieux se classer, tout en recommandant de servir les pages en HTTPS ([documentation Google](https://developers.google.com/search/docs/appearance/page-experience)). Ne comptez donc pas sur le HTTPS pour grimper dans Google ; comptez plutôt les visiteurs que l'avertissement fait fuir.

Le certificat n'est qu'une partie de la sécurité d'un site : [notre guide de l'audit de sécurité d'un site web](/fr/blog/audit-securite-site-web) passe en revue le reste.

## Faire corriger, et à quel prix

- **L'audit d'Aevia Security est gratuit**, sans inscription : en une minute environ, il vérifie le certificat SSL/TLS, le DNS, les en-têtes HTTP et les Core Web Vitals, et regarde si votre domaine apparaît dans des fuites de données connues.
- **Correction SSL/TLS : 149 €**, au forfait et sans abonnement, pour remettre le certificat et le HTTPS en ordre.
- **Activation HSTS : 99 €**, une fois que le HTTPS fonctionne partout.
- **Les forfaits valent pour un accès standard** (DNS ou registrar, hébergement ou administration du site) ; sinon, c'est sur devis. Tous les prix sont sur [la page Tarifs d'Aevia Security](https://security.aevia.services/pricing).
- **Si vous refaites votre site** : un site Aevia Launch inclut le certificat HTTPS dans l'hébergement et la maintenance à 20 €/mois, avec les mises à jour de sécurité et les corrections, sans engagement ([tarifs d'Aevia Launch](https://launch.aevia.services/pricing)).

**Commencez par le diagnostic : [lancez l'audit gratuit d'Aevia Security](https://security.aevia.services/), et vous saurez en une minute laquelle des cinq causes touche votre site.**`,
  faq: [
    {
      q: "Mon site affiche « Non sécurisé » : est-il piraté ?",
      a: "Pas en soi : « Non sécurisé » signale une connexion sans HTTPS valide. Un site signalé par Google Safe Browsing affiche plutôt « Dangereux », avec une page d'avertissement rouge.",
    },
    {
      q: "Un certificat SSL est-il forcément payant ?",
      a: "Non. Let's Encrypt délivre des certificats gratuits, reconnus par les navigateurs, et de nombreux hébergeurs permettent de les activer depuis l'espace client.",
    },
    {
      q: "Combien de temps dure un certificat SSL ?",
      a: "Au plus 200 jours pour un certificat émis depuis le 15 mars 2026, 100 jours à partir du 15 mars 2027 et 47 jours à partir du 15 mars 2029. Ceux du profil par défaut de Let's Encrypt durent aujourd'hui 90 jours.",
    },
    {
      q: "Pourquoi mon site est-il « Non sécurisé » alors que j'ai un certificat ?",
      a: "Trois causes possibles : l'adresse en http ne redirige pas vers https, la page charge une image ou un script en http (contenu mixte), ou le certificat ne couvre pas l'adresse avec ou sans www.",
    },
    {
      q: "Le HTTPS améliore-t-il le référencement Google ?",
      a: "Google a parlé en 2014 d'un signal très léger, et sa documentation actuelle indique qu'au-delà des Core Web Vitals, les autres aspects de l'expérience de page n'aident pas directement le classement. Le vrai enjeu, ce sont les visiteurs qui repartent devant l'avertissement.",
    },
    {
      q: "Combien coûte la correction chez Aevia Security ?",
      a: "L'audit est gratuit. La correction SSL/TLS coûte 149 € et l'activation HSTS 99 €, au forfait et sans abonnement.",
    },
    {
      q: "Faut-il un prestataire pour corriger ?",
      a: "Pas toujours : si votre hébergeur propose un certificat gratuit à activer, vous pouvez l'activer, mettre en place la redirection et vérifier le contenu mixte vous-même. Sinon, l'hébergeur ou un prestataire s'en charge.",
    },
  ],
  i18n: {
    en: {
      title: "Website not secure: what to do when Chrome shows “Not secure” on your site",
      metaTitle: "Website not secure: what to do, causes and fixes",
      metaDescription:
        "Your site shows “Not secure”? The five causes, the free check and the step-by-step fix: certificate, HTTPS redirect, mixed content.",
      excerpt:
        "Your site shows “Not secure” in Chrome? What the warning means, the five possible causes, a check that takes a few minutes, the step-by-step fix (free certificate, redirect, mixed content) and why certificate renewal has to be automatic.",
      category: "Cybersecurity",
      content: `If Chrome shows “Not secure” on your website, the page is not served over valid HTTPS: you need to install or renew the certificate, then redirect the whole site to HTTPS. Here is how to find the cause in a few minutes and fix it, cause by cause, even if you are not technical.

## Key points in 30 seconds

- **“Not secure” means your page loads without valid HTTPS**: either the site has no certificate, or the certificate has expired or does not cover the right address, or the page still loads items over HTTP.
- **What to do: turn on a certificate (free with Let's Encrypt), redirect the whole site to HTTPS, then fix the items still on HTTP.** It is a configuration fix, not a site rebuild.
- **Renewal has to be automatic**: the maximum lifetime of a certificate is going down step by step, to 47 days in 2029.
- **The check is free**: SSL Labs or the Aevia Security audit tell you which of the five causes applies to you.

---

## What the “Not secure” warning means

When a visitor opens your site, Chrome shows an icon just to the left of the address. According to [Chrome's official help](https://support.google.com/chrome/answer/95617), the “Not secure” label marks a site that does not use a private connection: other people may be able to see, or even change, what the visitor sends or receives. Google states that it is up to the site owner to switch to HTTPS. In other words, the problem is not your customer's browser: it is your site.

Three different messages match three different situations:

- **“Not secure” in the address bar**: the page is served over plain HTTP, or it is on HTTPS but still loads items over HTTP.
- **A red page saying “Your connection is not private”**: the site has a certificate, but Chrome rejects it. The code shown gives the reason: \`NET::ERR_CERT_DATE_INVALID\` for an expired (or not yet valid) certificate, \`NET::ERR_CERT_COMMON_NAME_INVALID\` for a certificate issued for another name, \`NET::ERR_CERT_AUTHORITY_INVALID\` for an authority Chrome does not trust ([Chromium's error list](https://chromium.googlesource.com/chromium/src/+/HEAD/net/base/net_error_list.h)).
- **“Dangerous”**: this is no longer about the certificate. Google Safe Browsing has flagged the site, for example because it was hacked and serves malicious content. In that case, follow [our guide for a hacked website](/en/blog/site-pirate-que-faire) instead.

And it is getting stricter: in October 2025, Google announced for October 2026, with Chrome 154, that the setting enforcing secure connections would be on by default. Once that setting is active, Chrome asks for the visitor's permission before their first visit to a public site without HTTPS ([Google's announcement](https://blog.google/security/https-by-defau/)).

## The five possible causes

### 1. The site has no certificate

Without an SSL/TLS certificate, the site can only answer over HTTP. This happens with an old brochure site that was never updated, or a site moved to a new host where nobody turned the certificate back on.

### 2. The certificate has expired

A certificate has an end date. If it is not renewed in time, your visitors land on the red page. A classic when renewal was manual and the person in charge moved on, or when the card saved with the provider expired.

### 3. The redirect from HTTP to HTTPS is missing

The certificate is in place, but the \`http://\` address stays reachable without sending people to the secure version. Visitors who type the address by hand, or follow an old link (Google listing, business card, directory), see “Not secure” even though the HTTPS version works perfectly well.

### 4. The page contains mixed content

The page is on HTTPS, but it loads an image, a script, a font or an embedded video over HTTP. According to [MDN's documentation on mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content), browsers try to upgrade images, audio and video to HTTPS, and block scripts, stylesheets and embedded frames loaded over HTTP. Possible result: a menu that no longer opens, a map that no longer shows, a form that no longer sends.

### 5. The certificate does not cover the right address

A certificate is issued for specific names. If it covers \`my-restaurant.com\` but not \`www.my-restaurant.com\`, or the other way round, one of the two addresses triggers the name error. Same thing after a domain name change, if the old certificate was left in place.

## The 5-minute check

1. **Type your address starting with http://** (without the s). If it does not switch to https:// by itself, the redirect is missing: that is cause 3.
2. **Click the icon to the left of the address**, then the line about the connection: Chrome tells you whether it is secure and lets you view the certificate, with the names it covers and its expiry date.
3. **Test both addresses**, with and without www. If only one fails, that is cause 5.
4. **Run your domain through [SSL Labs](https://www.ssllabs.com/ssltest/)**, Qualys's free tool: it shows the certificate, the names covered, the expiry date and the chain of trust.
5. **Open the browser console** (F12 in Chrome on Windows, Console tab) on the problem page: every item loaded over HTTP is reported there as mixed content.

The free Aevia Security audit runs these checks in a single pass, with no account: only an email is required. To compare free tools with each other, see [our guide to testing a website's security for free](/en/blog/tester-securite-site-web-gratuit).

## The fix, cause by cause

### Turn on a free certificate

[Let's Encrypt](https://letsencrypt.org/) issues free certificates that browsers trust. You usually do not deal with it directly: look in your host's control panel for an SSL, HTTPS or certificate section, and turn on the free certificate if one is offered. If your host offers nothing, ask them in writing. On a server you manage yourself, an ACME client such as Certbot gets and renews the certificate.

### Switch the site address to https

On WordPress, open **Settings > General** and replace http:// with https:// in both the **WordPress Address (URL)** and **Site Address (URL)** fields, then save ([WordPress documentation](https://wordpress.org/documentation/article/settings-general-screen/)). Do it AFTER turning on the certificate, or you may lock yourself out. If the fields are greyed out, the address is set in the wp-config.php file: check with whoever manages the hosting.

On a hosted platform (site builder or online store), the certificate depends on the platform: check in its domain settings that your domain is properly connected and that HTTPS is active.

### Redirect all traffic to HTTPS

A permanent redirect (code 301) sends every http address to the same address on https. If your host offers an option to force HTTPS, turn it on; otherwise, a rule in the .htaccess file (Apache server) or in the server configuration does the job. Then check that the redirect keeps the path: the contact page on http must land on the contact page on https, not on the home page.

### Hunt down mixed content

Go back to the console (step 5 of the check): it lists every item loaded over HTTP. The usual suspects: an image inserted with its full http address, an old logo, an analytics script or a widget added years ago, an external font. Replace http:// with https:// in those addresses; on WordPress, a search-and-replace in the database covers everything in one go, after a backup. If a resource does not exist over HTTPS, host it yourself or remove it.

### Cover www and the bare domain

Request a certificate that covers both names, with and without www, then redirect one to the other so you have a single official address.

### Lock it in with HSTS, last

The HSTS header tells the browser to always use HTTPS for your domain, even if someone types http. It is useful, but only turn it on once everything works over HTTPS, subdomains included: with HSTS, a certificate error becomes impossible for your visitors to get past. Our [HTTP headers guide](https://security.aevia.services/guides/en-tetes-http) explains the setting.

## The summary table

| Cause | What the visitor sees | Fix | Who handles it |
|---|---|---|---|
| No certificate | “Not secure” on every page | Turn on a free certificate | Host or web provider |
| Expired certificate | Red page, code ERR_CERT_DATE_INVALID | Renew, then make renewal automatic | Host or web provider |
| No redirect | “Not secure” when the address is typed with http | 301 redirect to https | You (host option) or provider |
| Mixed content | Warning on an HTTPS page, broken items | Move every resource to https | You or whoever manages the site |
| Wrong name covered | Red page, code ERR_CERT_COMMON_NAME_INVALID | Certificate covering the domain with and without www | Host or web provider |

## Why renewal has to be automatic

A certificate does not last long, and it will last less and less. In April 2025, the CA/Browser Forum, which brings together certificate authorities and browser makers, adopted ballot SC-081 ([voting record](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/)): the maximum lifetime of a certificate goes down gradually from 398 days to 47 days. The steps are written into [the CA/Browser Forum Baseline Requirements](https://cabforum.org/working-groups/server/baseline-requirements/requirements/):

| Certificate issued on or after | Maximum lifetime |
|---|---|
| March 15, 2026 | 200 days |
| March 15, 2027 | 100 days |
| March 15, 2029 | 47 days |

At Let's Encrypt, certificates from the default profile currently last 90 days ([Let's Encrypt profiles](https://letsencrypt.org/docs/profiles/)). Let's Encrypt has announced a move to 64 days on February 10, 2027, then to 45 days on February 16, 2028 ([Let's Encrypt announcement](https://letsencrypt.org/2025/12/02/from-90-to-45)).

At that pace, renewing by hand means thinking about it almost every month, and forgetting it one day. So the rule is simple: ask your host or your provider to confirm in writing that renewal is automatic, and that an alert warns you if it fails.

## The real risks of a “Not secure” site

- **Your contact form**: over HTTP, what the customer types (name, phone, message, quote request) travels in clear text. On public Wi-Fi, someone can read or change it on the way, exactly what Chrome's help describes.
- **Trust**: a visitor who sees “Not secure” next to the name of your restaurant or your workshop cannot tell a forgotten certificate from a hacked site. Once the default setting announced for Chrome 154 is in place, they even have to confirm that they want to go in.
- **The red page closes your site**: Chrome advises against continuing, and you have to go through the advanced options to force your way in. For anyone who does not take that detour, your site no longer exists.
- **Google**: in 2014, Google announced it was using HTTPS as a very lightweight ranking signal ([Google Search Central blog](https://developers.google.com/search/blog/2014/08/https-as-ranking-signal)). Its current page experience documentation says that beyond Core Web Vitals, other page experience aspects do not directly help a site rank higher, while still recommending serving pages over HTTPS ([Google documentation](https://developers.google.com/search/docs/appearance/page-experience)). So do not count on HTTPS to climb in Google; count instead the visitors the warning drives away.

The certificate is only one part of a website's security: [our guide to website security audits](/en/blog/audit-securite-site-web) covers the rest.

## Getting it fixed, and what it costs

- **The Aevia Security audit is free**, with no sign-up: in about one minute, it checks the SSL/TLS certificate, DNS, HTTP headers and Core Web Vitals, and whether your domain appears in known data breaches.
- **SSL/TLS fix: €149**, flat fee with no subscription, to put the certificate and HTTPS back in order.
- **HSTS activation: €99**, once HTTPS works everywhere.
- **Flat fees apply to standard access** (DNS or registrar, hosting or site admin); otherwise, it is quoted. All prices are on [the Aevia Security pricing page](https://security.aevia.services/pricing).
- **If you are rebuilding your site**: an Aevia Launch site includes the HTTPS certificate in hosting and maintenance at €20/month, with security updates and fixes, no commitment ([Aevia Launch pricing](https://launch.aevia.services/pricing)).

**Start with the check: [run the free Aevia Security audit](https://security.aevia.services/), and within a minute you will know which of the five causes affects your site.**`,
      faq: [
        {
          q: "My site shows “Not secure”: has it been hacked?",
          a: "Not in itself: “Not secure” signals a connection without valid HTTPS. A site flagged by Google Safe Browsing shows “Dangerous” instead, with a red warning page.",
        },
        {
          q: "Does an SSL certificate always cost money?",
          a: "No. Let's Encrypt issues free certificates that browsers trust, and many hosts let you turn them on from the control panel.",
        },
        {
          q: "How long does an SSL certificate last?",
          a: "At most 200 days for a certificate issued since March 15, 2026, 100 days from March 15, 2027 and 47 days from March 15, 2029. Those from Let's Encrypt's default profile currently last 90 days.",
        },
        {
          q: "Why is my site “Not secure” when I have a certificate?",
          a: "Three possible causes: the http address does not redirect to https, the page loads an image or a script over http (mixed content), or the certificate does not cover the address with or without www.",
        },
        {
          q: "Does HTTPS improve Google rankings?",
          a: "Google spoke of a very lightweight signal in 2014, and its current documentation says that beyond Core Web Vitals, other page experience aspects do not directly help ranking. The real issue is the visitors who leave when they see the warning.",
        },
        {
          q: "How much does the fix cost at Aevia Security?",
          a: "The audit is free. The SSL/TLS fix costs €149 and HSTS activation €99, flat fee with no subscription.",
        },
        {
          q: "Do I need a provider to fix it?",
          a: "Not always: if your host offers a free certificate to turn on, you can turn it on, set up the redirect and check for mixed content yourself. Otherwise, the host or a provider takes care of it.",
        },
      ],
    },
    es: {
      title: "Sitio web no seguro: qué hacer cuando Chrome muestra «No seguro» en tu web",
      metaTitle: "Sitio web no seguro: qué hacer, causas y solución",
      metaDescription:
        "¿Tu web muestra «No seguro»? Las cinco causas, el diagnóstico gratuito y la solución paso a paso: certificado, redirección HTTPS, contenido mixto.",
      excerpt:
        "¿Tu web muestra «No seguro» en Chrome? Qué significa el aviso, las cinco causas posibles, un diagnóstico de pocos minutos, la solución paso a paso (certificado gratuito, redirección, contenido mixto) y por qué la renovación del certificado tiene que ser automática.",
      category: "Ciberseguridad",
      content: `Si Chrome muestra que tu sitio no es seguro, la página no se sirve con un HTTPS válido: hay que instalar o renovar el certificado y luego redirigir todo el sitio a HTTPS. Así encontrarás la causa en pocos minutos y la corregirás, causa por causa, aunque no seas técnico.

## Lo esencial en 30 segundos

- **«No seguro» significa que tu página se carga sin HTTPS válido**: o el sitio no tiene certificado, o el certificado caducó o no cubre la dirección correcta, o la página todavía carga elementos por HTTP.
- **Qué hacer: activar un certificado (gratuito con Let's Encrypt), redirigir todo el sitio a HTTPS y luego corregir los elementos que siguen en HTTP.** Es un ajuste de configuración, no rehacer la web.
- **La renovación tiene que ser automática**: la duración máxima de un certificado baja por etapas, hasta 47 días en 2029.
- **El diagnóstico es gratuito**: SSL Labs o la auditoría de Aevia Security te dicen cuál de las cinco causas te afecta.

---

## Qué significa el aviso «No seguro»

Cuando un visitante abre tu web, Chrome muestra un icono justo a la izquierda de la dirección. Según [la ayuda oficial de Chrome](https://support.google.com/chrome/answer/95617), la etiqueta «No seguro» señala un sitio que no usa una conexión privada: otras personas podrían ver, o incluso modificar, lo que el visitante envía o recibe. Google aclara que le corresponde al propietario del sitio pasar a HTTPS. Dicho de otro modo, el problema no está en el navegador de tu cliente: está en tu web.

Tres mensajes distintos corresponden a tres situaciones distintas:

- **«No seguro» en la barra de direcciones**: la página se sirve por HTTP simple, o está en HTTPS pero todavía carga elementos por HTTP.
- **Una página roja que avisa de que la conexión no es privada**: el sitio tiene certificado, pero Chrome lo rechaza. El código que aparece indica el motivo: \`NET::ERR_CERT_DATE_INVALID\` para un certificado caducado (o todavía no válido), \`NET::ERR_CERT_COMMON_NAME_INVALID\` para un certificado emitido para otro nombre, \`NET::ERR_CERT_AUTHORITY_INVALID\` para una autoridad que Chrome no reconoce ([lista de errores de Chromium](https://chromium.googlesource.com/chromium/src/+/HEAD/net/base/net_error_list.h)).
- **«Peligroso»**: aquí ya no se trata del certificado. Google Safe Browsing marcó el sitio, por ejemplo porque fue hackeado y sirve contenido malicioso. En ese caso, sigue mejor [nuestra guía para una web hackeada](/es/blog/site-pirate-que-faire).

Y se endurece: en octubre de 2025, Google anunció para octubre de 2026, con Chrome 154, la activación por defecto de la opción que impone las conexiones seguras. Una vez activa esa opción, Chrome pide permiso al visitante antes de su primera visita a un sitio público sin HTTPS ([anuncio de Google](https://blog.google/security/https-by-defau/)).

## Las cinco causas posibles

### 1. El sitio no tiene certificado

Sin certificado SSL/TLS, el sitio solo puede responder por HTTP. Pasa con una web corporativa antigua que nunca se actualizó, o con un sitio que se mudó a un nuevo hosting sin que nadie volviera a activar el certificado.

### 2. El certificado caducó

Un certificado tiene fecha de vencimiento. Si no se renueva a tiempo, tus visitantes llegan a la página roja. Un clásico cuando la renovación era manual y la persona que se encargaba cambió de puesto, o cuando venció la tarjeta registrada con el proveedor.

### 3. Falta la redirección de HTTP a HTTPS

El certificado está instalado, pero la dirección con \`http://\` sigue accesible sin enviar a la versión segura. Quien escribe la dirección a mano, o sigue un enlace antiguo (ficha de Google, tarjeta de presentación, directorio), ve «No seguro» aunque la versión HTTPS funcione perfectamente.

### 4. La página tiene contenido mixto

La página está en HTTPS, pero carga una imagen, un script, una fuente o un video integrado por HTTP. Según [la documentación de MDN sobre el contenido mixto](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content), los navegadores intentan pasar las imágenes, el audio y los videos a HTTPS, y bloquean los scripts, las hojas de estilo y los marcos integrados cargados por HTTP. Resultado posible: un menú que ya no se abre, un mapa que ya no aparece, un formulario que ya no se envía.

### 5. El certificado no cubre la dirección correcta

Un certificado se emite para nombres concretos. Si cubre \`mi-restaurante.com\` pero no \`www.mi-restaurante.com\`, o al revés, una de las dos direcciones provoca el error de nombre. Lo mismo tras un cambio de dominio, si el certificado antiguo se quedó instalado.

## El diagnóstico en 5 minutos

1. **Escribe tu dirección empezando por http://** (sin la s). Si no cambia sola a https://, falta la redirección: es la causa 3.
2. **Haz clic en el icono a la izquierda de la dirección** y luego en la línea sobre la conexión: Chrome indica si es segura y permite ver el certificado, con los nombres que cubre y la fecha de vencimiento.
3. **Prueba las dos direcciones**, con y sin www. Si solo una da error, es la causa 5.
4. **Analiza tu dominio en [SSL Labs](https://www.ssllabs.com/ssltest/)**, la herramienta gratuita de Qualys: muestra el certificado, los nombres cubiertos, la fecha de vencimiento y la cadena de confianza.
5. **Abre la consola del navegador** (tecla F12 en Chrome en Windows, pestaña Console) en la página con problemas: cada elemento cargado por HTTP aparece ahí como contenido mixto.

La auditoría gratuita de Aevia Security hace estas comprobaciones de una sola vez, sin cuenta: solo se pide un correo. Para comparar las herramientas gratuitas entre sí, consulta [nuestra guía para probar gratis la seguridad de una web](/es/blog/tester-securite-site-web-gratuit).

## La solución, causa por causa

### Activar un certificado gratuito

[Let's Encrypt](https://letsencrypt.org/) emite certificados gratuitos que los navegadores reconocen. Por lo general no tienes que tratar con él directamente: busca en el panel de tu hosting una sección SSL, HTTPS o certificado, y activa el certificado gratuito si lo ofrecen. Si tu hosting no ofrece nada, pregúntale por escrito. En un servidor que gestionas tú mismo, un cliente ACME como Certbot obtiene y renueva el certificado.

### Pasar la dirección del sitio a https

En WordPress, abre **Ajustes > Generales** y sustituye http:// por https:// en los dos campos **Dirección de WordPress (URL)** y **Dirección del sitio (URL)**, y guarda ([documentación de WordPress](https://wordpress.org/documentation/article/settings-general-screen/)). Hazlo DESPUÉS de activar el certificado; si no, podrías quedarte sin acceso. Si los campos aparecen en gris, la dirección está fijada en el archivo wp-config.php: consúltalo con quien gestiona el hosting.

En una plataforma alojada (creador de webs o tienda en línea), el certificado depende de la plataforma: comprueba en sus ajustes de dominio que tu dominio está bien conectado y que el HTTPS está activo.

### Redirigir todo el tráfico a HTTPS

Una redirección permanente (código 301) envía cada dirección con http a la misma dirección con https. Si tu hosting ofrece una opción para forzar HTTPS, actívala; si no, una regla en el archivo .htaccess (servidor Apache) o en la configuración del servidor hace el trabajo. Después comprueba que la redirección conserva la ruta: la página de contacto con http debe llegar a la página de contacto con https, no a la portada.

### Eliminar el contenido mixto

Vuelve a la consola (paso 5 del diagnóstico): lista cada elemento cargado por HTTP. Los culpables habituales: una imagen insertada con su dirección completa en http, un logo antiguo, un script de estadísticas o un widget añadido hace años, una fuente externa. Sustituye http:// por https:// en esas direcciones; en WordPress, una búsqueda y reemplazo en la base de datos lo resuelve de una vez, después de una copia de seguridad. Si un recurso no existe en HTTPS, alójalo tú mismo o quítalo.

### Cubrir www y el dominio sin www

Pide un certificado que cubra los dos nombres, con y sin www, y luego redirige uno al otro para tener una sola dirección oficial.

### Cerrar con HSTS, al final

El encabezado HSTS le dice al navegador que use siempre HTTPS para tu dominio, aunque alguien escriba http. Es útil, pero actívalo solo cuando todo funcione en HTTPS, subdominios incluidos: con HSTS, un error de certificado se vuelve imposible de saltar para tus visitantes. Nuestra [guía de encabezados HTTP](https://security.aevia.services/guides/en-tetes-http) explica el ajuste.

## La tabla resumen

| Causa | Lo que ve el visitante | Solución | Quién se encarga |
|---|---|---|---|
| Sin certificado | «No seguro» en todas las páginas | Activar un certificado gratuito | Hosting o proveedor web |
| Certificado caducado | Página roja, código ERR_CERT_DATE_INVALID | Renovar y luego automatizar la renovación | Hosting o proveedor web |
| Sin redirección | «No seguro» cuando se escribe la dirección con http | Redirección 301 a https | Tú (opción del hosting) o proveedor |
| Contenido mixto | Aviso en una página HTTPS, elementos rotos | Pasar cada recurso a https | Tú o quien gestiona la web |
| Nombre equivocado | Página roja, código ERR_CERT_COMMON_NAME_INVALID | Certificado que cubra el dominio con y sin www | Hosting o proveedor web |

## Por qué la renovación tiene que ser automática

Un certificado no dura mucho, y va a durar cada vez menos. En abril de 2025, el CA/Browser Forum, que reúne a las autoridades de certificación y a los fabricantes de navegadores, aprobó la votación SC-081 ([texto de la votación](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/)): la duración máxima de un certificado baja gradualmente de 398 días a 47 días. Las etapas figuran en [los requisitos básicos del CA/Browser Forum](https://cabforum.org/working-groups/server/baseline-requirements/requirements/):

| Certificado emitido a partir del | Duración máxima |
|---|---|
| 15 de marzo de 2026 | 200 días |
| 15 de marzo de 2027 | 100 días |
| 15 de marzo de 2029 | 47 días |

En Let's Encrypt, los certificados del perfil predeterminado duran hoy 90 días ([perfiles de Let's Encrypt](https://letsencrypt.org/docs/profiles/)). Let's Encrypt anunció que pasarán a 64 días el 10 de febrero de 2027, y luego a 45 días el 16 de febrero de 2028 ([anuncio de Let's Encrypt](https://letsencrypt.org/2025/12/02/from-90-to-45)).

A ese ritmo, renovar a mano significa pensar en ello casi cada mes, y olvidarlo algún día. Así que la regla es simple: pide a tu hosting o a tu proveedor que confirme por escrito que la renovación es automática y que una alerta te avisa si falla.

## Los riesgos reales de una web «No segura»

- **Tu formulario de contacto**: por HTTP, lo que escribe el cliente (nombre, teléfono, mensaje, solicitud de presupuesto) viaja sin cifrar. En una red wifi pública, alguien puede leerlo o modificarlo por el camino, justo lo que describe la ayuda de Chrome.
- **La confianza**: un visitante que ve «No seguro» junto al nombre de tu restaurante o de tu taller no distingue un certificado olvidado de una web hackeada. Cuando la activación por defecto anunciada para Chrome 154 está en marcha, incluso debe confirmar que quiere entrar.
- **La página roja cierra tu web**: Chrome desaconseja continuar, y hay que pasar por las opciones avanzadas para forzar la entrada. Para quien no da ese rodeo, tu web ya no existe.
- **Google**: en 2014, Google anunció que usaba HTTPS como una señal de posicionamiento muy ligera ([blog de Google Search Central](https://developers.google.com/search/blog/2014/08/https-as-ranking-signal)). Su documentación actual sobre la experiencia de página indica que, más allá de las Core Web Vitals, los demás aspectos de la experiencia de página no ayudan directamente a posicionar mejor, aunque recomienda servir las páginas en HTTPS ([documentación de Google](https://developers.google.com/search/docs/appearance/page-experience)). Así que no cuentes con el HTTPS para subir en Google; cuenta más bien los visitantes que el aviso hace huir.

El certificado es solo una parte de la seguridad de una web: [nuestra guía de la auditoría de seguridad de un sitio web](/es/blog/audit-securite-site-web) repasa el resto.

## Hacer que lo corrijan, y a qué precio

- **La auditoría de Aevia Security es gratuita**, sin registro: en un minuto aproximadamente, revisa el certificado SSL/TLS, el DNS, los encabezados HTTP y las Core Web Vitals, y comprueba si tu dominio aparece en filtraciones de datos conocidas.
- **Corrección SSL/TLS: 149 €**, precio cerrado y sin suscripción, para poner en orden el certificado y el HTTPS.
- **Activación de HSTS: 99 €**, una vez que el HTTPS funcione en todas partes.
- **Los precios cerrados valen para un acceso estándar** (DNS o registrador, hosting o administración de la web); si no, es con presupuesto. Todos los precios están en [la página de precios de Aevia Security](https://security.aevia.services/pricing).
- **Si vas a rehacer tu web**: un sitio Aevia Launch incluye el certificado HTTPS en el alojamiento y mantenimiento a 20 €/mes, con las actualizaciones de seguridad y las correcciones, sin permanencia ([precios de Aevia Launch](https://launch.aevia.services/pricing)).

**Empieza por el diagnóstico: [lanza la auditoría gratuita de Aevia Security](https://security.aevia.services/) y en un minuto sabrás cuál de las cinco causas afecta a tu web.**`,
      faq: [
        {
          q: "Mi web muestra «No seguro»: ¿la han hackeado?",
          a: "No por sí mismo: «No seguro» indica una conexión sin HTTPS válido. Un sitio marcado por Google Safe Browsing muestra más bien «Peligroso», con una página de aviso roja.",
        },
        {
          q: "¿Un certificado SSL siempre se paga?",
          a: "No. Let's Encrypt emite certificados gratuitos que los navegadores reconocen, y muchos hostings permiten activarlos desde el panel de cliente.",
        },
        {
          q: "¿Cuánto dura un certificado SSL?",
          a: "Como máximo 200 días para un certificado emitido desde el 15 de marzo de 2026, 100 días a partir del 15 de marzo de 2027 y 47 días a partir del 15 de marzo de 2029. Los del perfil predeterminado de Let's Encrypt duran hoy 90 días.",
        },
        {
          q: "¿Por qué mi web aparece como «No segura» si tengo certificado?",
          a: "Tres causas posibles: la dirección con http no redirige a https, la página carga una imagen o un script por http (contenido mixto), o el certificado no cubre la dirección con o sin www.",
        },
        {
          q: "¿El HTTPS mejora el posicionamiento en Google?",
          a: "Google habló en 2014 de una señal muy ligera, y su documentación actual indica que, más allá de las Core Web Vitals, los demás aspectos de la experiencia de página no ayudan directamente al posicionamiento. Lo que de verdad está en juego son los visitantes que se van al ver el aviso.",
        },
        {
          q: "¿Cuánto cuesta la corrección en Aevia Security?",
          a: "La auditoría es gratuita. La corrección SSL/TLS cuesta 149 € y la activación de HSTS 99 €, a precio cerrado y sin suscripción.",
        },
        {
          q: "¿Hace falta un proveedor para corregirlo?",
          a: "No siempre: si tu hosting ofrece un certificado gratuito para activar, puedes activarlo, configurar la redirección y revisar el contenido mixto tú mismo. Si no, el hosting o un proveedor se encarga.",
        },
      ],
    },
    de: {
      title: "Website nicht sicher: was tun, wenn Chrome bei Ihrer Website „Nicht sicher“ anzeigt",
      metaTitle: "Website nicht sicher: was tun? Ursachen und Lösung",
      metaDescription:
        "Ihre Website zeigt „Nicht sicher“? Fünf Ursachen, kostenlose Prüfung und Lösung Schritt für Schritt: Zertifikat, HTTPS-Weiterleitung, Mixed Content.",
      excerpt:
        "Ihre Website zeigt in Chrome „Nicht sicher“? Was die Warnung bedeutet, die fünf möglichen Ursachen, eine Prüfung in wenigen Minuten, die Lösung Schritt für Schritt (kostenloses Zertifikat, Weiterleitung, Mixed Content) und warum die Verlängerung des Zertifikats automatisch laufen muss.",
      category: "Cybersicherheit",
      content: `Wenn Chrome Ihre Website als „Nicht sicher“ anzeigt, wird die Seite nicht über gültiges HTTPS ausgeliefert: Sie müssen das Zertifikat installieren oder erneuern und dann die ganze Website auf HTTPS umleiten. So finden Sie die Ursache in wenigen Minuten und beheben sie Schritt für Schritt, auch ohne technisches Wissen.

## Das Wichtigste in 30 Sekunden

- **„Nicht sicher“ bedeutet, dass Ihre Seite ohne gültiges HTTPS geladen wird**: Entweder hat die Website kein Zertifikat, oder das Zertifikat ist abgelaufen oder deckt die richtige Adresse nicht ab, oder die Seite lädt noch Elemente über HTTP.
- **Was tun: ein Zertifikat aktivieren (kostenlos mit Let's Encrypt), die ganze Website auf HTTPS umleiten und dann die Elemente korrigieren, die noch über HTTP laufen.** Das ist eine Konfigurationsfrage, kein Neubau der Website.
- **Die Verlängerung muss automatisch laufen**: Die maximale Laufzeit eines Zertifikats sinkt schrittweise, bis auf 47 Tage im Jahr 2029.
- **Die Prüfung ist kostenlos**: SSL Labs oder das Audit von Aevia Security zeigen Ihnen, welche der fünf Ursachen Sie betrifft.

---

## Was die Warnung „Nicht sicher“ bedeutet

Wenn ein Besucher Ihre Website öffnet, zeigt Chrome ein Symbol direkt links neben der Adresse. Laut [der offiziellen Chrome-Hilfe](https://support.google.com/chrome/answer/95617) kennzeichnet der Hinweis „Nicht sicher“ eine Website, die keine private Verbindung nutzt: Andere könnten sehen oder sogar verändern, was der Besucher sendet oder empfängt. Google stellt klar, dass der Websiteinhaber auf HTTPS umstellen muss. Anders gesagt: Das Problem liegt nicht im Browser Ihres Kunden, sondern bei Ihrer Website.

Drei verschiedene Meldungen stehen für drei verschiedene Situationen:

- **„Nicht sicher“ in der Adressleiste**: Die Seite wird über einfaches HTTP ausgeliefert, oder sie läuft über HTTPS, lädt aber noch Elemente über HTTP.
- **Eine rote Seite, die vor einer nicht privaten Verbindung warnt**: Die Website hat ein Zertifikat, aber Chrome lehnt es ab. Der angezeigte Code nennt den Grund: \`NET::ERR_CERT_DATE_INVALID\` für ein abgelaufenes (oder noch nicht gültiges) Zertifikat, \`NET::ERR_CERT_COMMON_NAME_INVALID\` für ein Zertifikat, das für einen anderen Namen ausgestellt wurde, \`NET::ERR_CERT_AUTHORITY_INVALID\` für eine Stelle, die Chrome nicht anerkennt ([Fehlerliste von Chromium](https://chromium.googlesource.com/chromium/src/+/HEAD/net/base/net_error_list.h)).
- **„Gefährlich“**: Hier geht es nicht mehr um das Zertifikat. Google Safe Browsing hat die Website markiert, zum Beispiel weil sie gehackt wurde und Schadinhalte ausliefert. Folgen Sie in diesem Fall besser [unserem Leitfaden für eine gehackte Website](/de/blog/site-pirate-que-faire).

Und es wird strenger: Im Oktober 2025 hat Google für Oktober 2026, mit Chrome 154, angekündigt, die Einstellung für ausschließlich sichere Verbindungen standardmäßig zu aktivieren. Sobald diese Einstellung aktiv ist, bittet Chrome vor dem ersten Besuch einer öffentlichen Website ohne HTTPS um die Zustimmung des Besuchers ([Ankündigung von Google](https://blog.google/security/https-by-defau/)).

## Die fünf möglichen Ursachen

### 1. Die Website hat kein Zertifikat

Ohne SSL/TLS-Zertifikat kann die Website nur über HTTP antworten. Das betrifft etwa eine alte Firmenwebsite, die nie aktualisiert wurde, oder eine Website, die zu einem neuen Hoster umgezogen ist, ohne dass jemand das Zertifikat wieder aktiviert hat.

### 2. Das Zertifikat ist abgelaufen

Ein Zertifikat hat ein Ablaufdatum. Wird es nicht rechtzeitig verlängert, landen Ihre Besucher auf der roten Seite. Ein Klassiker, wenn die Verlängerung manuell lief und die zuständige Person die Stelle gewechselt hat, oder wenn die beim Anbieter hinterlegte Karte abgelaufen ist.

### 3. Die Weiterleitung von HTTP auf HTTPS fehlt

Das Zertifikat ist eingerichtet, aber die Adresse mit \`http://\` bleibt erreichbar, ohne auf die sichere Version umzuleiten. Wer die Adresse von Hand eintippt oder einem alten Link folgt (Google-Eintrag, Visitenkarte, Branchenverzeichnis), sieht „Nicht sicher“, obwohl die HTTPS-Version einwandfrei funktioniert.

### 4. Die Seite enthält Mixed Content

Die Seite läuft über HTTPS, lädt aber ein Bild, ein Skript, eine Schrift oder ein eingebettetes Video über HTTP. Laut [der MDN-Dokumentation zu Mixed Content](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content) versuchen Browser, Bilder, Audio und Videos auf HTTPS umzustellen, und blockieren Skripte, Stylesheets und eingebettete Frames, die über HTTP geladen werden. Mögliche Folge: ein Menü, das sich nicht mehr öffnet, eine Karte, die nicht mehr erscheint, ein Formular, das nicht mehr abschickt.

### 5. Das Zertifikat deckt die richtige Adresse nicht ab

Ein Zertifikat wird für bestimmte Namen ausgestellt. Deckt es \`mein-restaurant.de\` ab, aber nicht \`www.mein-restaurant.de\`, oder umgekehrt, löst eine der beiden Adressen den Namensfehler aus. Dasselbe nach einem Wechsel des Domainnamens, wenn das alte Zertifikat geblieben ist.

## Die Prüfung in 5 Minuten

1. **Tippen Sie Ihre Adresse mit http:// ein** (ohne s). Springt sie nicht von selbst auf https://, fehlt die Weiterleitung: Das ist Ursache 3.
2. **Klicken Sie auf das Symbol links neben der Adresse** und dann auf die Zeile zur Verbindung: Chrome zeigt, ob sie sicher ist, und lässt Sie das Zertifikat anzeigen, mit den abgedeckten Namen und dem Ablaufdatum.
3. **Testen Sie beide Adressen**, mit und ohne www. Schlägt nur eine fehl, ist es Ursache 5.
4. **Prüfen Sie Ihre Domain mit [SSL Labs](https://www.ssllabs.com/ssltest/)**, dem kostenlosen Werkzeug von Qualys: Es zeigt das Zertifikat, die abgedeckten Namen, das Ablaufdatum und die Vertrauenskette.
5. **Öffnen Sie die Browserkonsole** (Taste F12 in Chrome unter Windows, Reiter Console) auf der betroffenen Seite: Jedes über HTTP geladene Element wird dort als Mixed Content gemeldet.

Das kostenlose Audit von Aevia Security erledigt diese Prüfungen in einem Durchgang, ohne Konto: Nur eine E-Mail-Adresse wird verlangt. Einen Vergleich kostenloser Werkzeuge finden Sie in [unserem Leitfaden zum kostenlosen Testen der Website-Sicherheit](/de/blog/tester-securite-site-web-gratuit).

## Die Lösung, Ursache für Ursache

### Ein kostenloses Zertifikat aktivieren

[Let's Encrypt](https://letsencrypt.org/) stellt kostenlose Zertifikate aus, die Browser anerkennen. Meist müssen Sie sich nicht selbst an Let's Encrypt wenden: Suchen Sie im Kundenbereich Ihres Hosters nach einem Bereich SSL, HTTPS oder Zertifikat, und aktivieren Sie das kostenlose Zertifikat, falls es angeboten wird. Bietet Ihr Hoster nichts an, fragen Sie schriftlich nach. Auf einem Server, den Sie selbst verwalten, holt und verlängert ein ACME-Client wie Certbot das Zertifikat.

### Die Adresse der Website auf https umstellen

Öffnen Sie in WordPress **Einstellungen > Allgemein** und ersetzen Sie http:// durch https:// in den beiden Feldern **WordPress-Adresse (URL)** und **Website-Adresse (URL)**, dann speichern ([WordPress-Dokumentation](https://wordpress.org/documentation/article/settings-general-screen/)). Tun Sie das ERST, nachdem das Zertifikat aktiv ist, sonst sperren Sie sich womöglich aus. Sind die Felder ausgegraut, ist die Adresse in der Datei wp-config.php festgelegt: Klären Sie das mit der Person, die das Hosting betreut.

Auf einer gehosteten Plattform (Baukasten oder Onlineshop) hängt das Zertifikat von der Plattform ab: Prüfen Sie in deren Domain-Einstellungen, dass Ihre Domain richtig verbunden und HTTPS aktiv ist.

### Den gesamten Verkehr auf HTTPS umleiten

Eine dauerhafte Weiterleitung (Code 301) schickt jede http-Adresse auf dieselbe Adresse mit https. Bietet Ihr Hoster eine Option, HTTPS zu erzwingen, aktivieren Sie sie; sonst erledigt eine Regel in der Datei .htaccess (Apache-Server) oder in der Serverkonfiguration die Arbeit. Prüfen Sie anschließend, dass die Weiterleitung den Pfad beibehält: Die Kontaktseite mit http muss auf der Kontaktseite mit https landen, nicht auf der Startseite.

### Mixed Content beseitigen

Öffnen Sie wieder die Konsole (Schritt 5 der Prüfung): Sie listet jedes über HTTP geladene Element auf. Die üblichen Verdächtigen: ein Bild, das mit vollständiger http-Adresse eingefügt wurde, ein altes Logo, ein Statistik-Skript oder ein Widget von vor Jahren, eine externe Schrift. Ersetzen Sie in diesen Adressen http:// durch https://; in WordPress erledigt ein Suchen-und-Ersetzen in der Datenbank alles auf einmal, nach einer Sicherung. Gibt es eine Ressource nicht über HTTPS, hosten Sie sie selbst oder entfernen Sie sie.

### www und die Domain ohne www abdecken

Beantragen Sie ein Zertifikat, das beide Namen abdeckt, mit und ohne www, und leiten Sie dann den einen auf den anderen um, damit es nur eine offizielle Adresse gibt.

### Mit HSTS absichern, ganz zum Schluss

Der HSTS-Header weist den Browser an, für Ihre Domain immer HTTPS zu verwenden, selbst wenn jemand http eintippt. Das ist nützlich, aber aktivieren Sie ihn erst, wenn alles über HTTPS läuft, Subdomains eingeschlossen: Mit HSTS wird ein Zertifikatsfehler für Ihre Besucher unüberwindbar. Unser [Leitfaden zu HTTP-Headern](https://security.aevia.services/guides/en-tetes-http) erklärt die Einstellung.

## Die Übersichtstabelle

| Ursache | Was der Besucher sieht | Lösung | Wer es erledigt |
|---|---|---|---|
| Kein Zertifikat | „Nicht sicher“ auf allen Seiten | Ein kostenloses Zertifikat aktivieren | Hoster oder Webdienstleister |
| Abgelaufenes Zertifikat | Rote Seite, Code ERR_CERT_DATE_INVALID | Verlängern, dann die Verlängerung automatisieren | Hoster oder Webdienstleister |
| Keine Weiterleitung | „Nicht sicher“, wenn die Adresse mit http eingetippt wird | Weiterleitung 301 auf https | Sie (Option beim Hoster) oder Dienstleister |
| Mixed Content | Warnung auf einer HTTPS-Seite, defekte Elemente | Jede Ressource auf https umstellen | Sie oder wer die Website betreut |
| Falscher Name abgedeckt | Rote Seite, Code ERR_CERT_COMMON_NAME_INVALID | Zertifikat für die Domain mit und ohne www | Hoster oder Webdienstleister |

## Warum die Verlängerung automatisch laufen muss

Ein Zertifikat hält nicht lange, und es wird immer kürzer halten. Im April 2025 hat das CA/Browser Forum, in dem Zertifizierungsstellen und Browserhersteller zusammenarbeiten, den Beschluss SC-081 angenommen ([Abstimmungstext](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/)): Die maximale Laufzeit eines Zertifikats sinkt schrittweise von 398 Tagen auf 47 Tage. Die Stufen stehen in [den Baseline Requirements des CA/Browser Forum](https://cabforum.org/working-groups/server/baseline-requirements/requirements/):

| Zertifikat ausgestellt ab | Maximale Laufzeit |
|---|---|
| 15. März 2026 | 200 Tage |
| 15. März 2027 | 100 Tage |
| 15. März 2029 | 47 Tage |

Bei Let's Encrypt gelten Zertifikate aus dem Standardprofil derzeit 90 Tage ([Profile von Let's Encrypt](https://letsencrypt.org/docs/profiles/)). Let's Encrypt hat angekündigt, sie am 10. Februar 2027 auf 64 Tage und am 16. Februar 2028 auf 45 Tage zu verkürzen ([Ankündigung von Let's Encrypt](https://letsencrypt.org/2025/12/02/from-90-to-45)).

In diesem Takt heißt Verlängern von Hand, fast jeden Monat daran zu denken und es eines Tages zu vergessen. Die Regel ist also einfach: Lassen Sie sich von Ihrem Hoster oder Dienstleister schriftlich bestätigen, dass die Verlängerung automatisch läuft und dass eine Warnung Sie benachrichtigt, falls sie fehlschlägt.

## Die echten Risiken einer Website mit „Nicht sicher“

- **Ihr Kontaktformular**: Über HTTP läuft, was der Kunde eintippt (Name, Telefon, Nachricht, Angebotsanfrage), unverschlüsselt. In einem öffentlichen WLAN kann jemand es unterwegs mitlesen oder verändern, genau das, was die Chrome-Hilfe beschreibt.
- **Das Vertrauen**: Ein Besucher, der „Nicht sicher“ neben dem Namen Ihres Restaurants oder Ihrer Werkstatt sieht, kann ein vergessenes Zertifikat nicht von einer gehackten Website unterscheiden. Sobald die für Chrome 154 angekündigte Standardeinstellung greift, muss er sogar bestätigen, dass er die Seite betreten will.
- **Die rote Seite schließt Ihre Website**: Chrome rät vom Weitergehen ab, und man muss über die erweiterten Optionen gehen, um sich Zugang zu erzwingen. Für alle, die diesen Umweg nicht nehmen, gibt es Ihre Website nicht mehr.
- **Google**: 2014 hat Google angekündigt, HTTPS als sehr schwaches Rankingsignal zu nutzen ([Blog von Google Search Central](https://developers.google.com/search/blog/2014/08/https-as-ranking-signal)). Die aktuelle Dokumentation zur Nutzerfreundlichkeit von Seiten sagt, dass jenseits der Core Web Vitals die übrigen Aspekte nicht direkt zu einem besseren Ranking verhelfen, empfiehlt aber weiterhin, Seiten über HTTPS auszuliefern ([Google-Dokumentation](https://developers.google.com/search/docs/appearance/page-experience)). Rechnen Sie also nicht damit, dank HTTPS bei Google aufzusteigen; zählen Sie lieber die Besucher, die die Warnung vertreibt.

Das Zertifikat ist nur ein Teil der Sicherheit einer Website: [Unser Leitfaden zum Sicherheitsaudit einer Website](/de/blog/audit-securite-site-web) geht den Rest durch.

## Beheben lassen, und zu welchem Preis

- **Das Audit von Aevia Security ist kostenlos**, ohne Anmeldung: In etwa einer Minute prüft es das SSL/TLS-Zertifikat, das DNS, die HTTP-Header und die Core Web Vitals und ob Ihre Domain in bekannten Datenlecks auftaucht.
- **SSL/TLS-Korrektur: 149 €**, pauschal und ohne Abonnement, um Zertifikat und HTTPS in Ordnung zu bringen.
- **HSTS-Aktivierung: 99 €**, sobald HTTPS überall funktioniert.
- **Die Pauschalen gelten für einen Standardzugang** (DNS oder Registrar, Hosting oder Website-Verwaltung); sonst gibt es ein Angebot. Alle Preise stehen auf [der Preisseite von Aevia Security](https://security.aevia.services/pricing).
- **Wenn Sie Ihre Website neu aufsetzen**: Eine Aevia-Launch-Website enthält das HTTPS-Zertifikat im Hosting und in der Wartung für 20 €/Monat, mit Sicherheitsupdates und Korrekturen, ohne Mindestlaufzeit ([Preise von Aevia Launch](https://launch.aevia.services/pricing)).

**Beginnen Sie mit der Prüfung: [Starten Sie das kostenlose Audit von Aevia Security](https://security.aevia.services/), und in einer Minute wissen Sie, welche der fünf Ursachen Ihre Website betrifft.**`,
      faq: [
        {
          q: "Meine Website zeigt „Nicht sicher“: Wurde sie gehackt?",
          a: "Nicht an sich: „Nicht sicher“ steht für eine Verbindung ohne gültiges HTTPS. Eine von Google Safe Browsing markierte Website zeigt eher „Gefährlich“, mit einer roten Warnseite.",
        },
        {
          q: "Kostet ein SSL-Zertifikat immer Geld?",
          a: "Nein. Let's Encrypt stellt kostenlose Zertifikate aus, die Browser anerkennen, und viele Hoster lassen Sie diese im Kundenbereich aktivieren.",
        },
        {
          q: "Wie lange gilt ein SSL-Zertifikat?",
          a: "Höchstens 200 Tage für ein Zertifikat, das seit dem 15. März 2026 ausgestellt wurde, 100 Tage ab dem 15. März 2027 und 47 Tage ab dem 15. März 2029. Zertifikate aus dem Standardprofil von Let's Encrypt gelten derzeit 90 Tage.",
        },
        {
          q: "Warum ist meine Website „Nicht sicher“, obwohl ich ein Zertifikat habe?",
          a: "Drei mögliche Ursachen: Die http-Adresse leitet nicht auf https um, die Seite lädt ein Bild oder ein Skript über http (Mixed Content), oder das Zertifikat deckt die Adresse mit oder ohne www nicht ab.",
        },
        {
          q: "Verbessert HTTPS das Google-Ranking?",
          a: "Google sprach 2014 von einem sehr schwachen Signal, und die aktuelle Dokumentation sagt, dass jenseits der Core Web Vitals die übrigen Aspekte der Nutzerfreundlichkeit nicht direkt beim Ranking helfen. Entscheidend sind die Besucher, die bei der Warnung wieder gehen.",
        },
        {
          q: "Was kostet die Korrektur bei Aevia Security?",
          a: "Das Audit ist kostenlos. Die SSL/TLS-Korrektur kostet 149 € und die HSTS-Aktivierung 99 €, pauschal und ohne Abonnement.",
        },
        {
          q: "Brauche ich einen Dienstleister für die Korrektur?",
          a: "Nicht immer: Bietet Ihr Hoster ein kostenloses Zertifikat zum Aktivieren an, können Sie es selbst aktivieren, die Weiterleitung einrichten und Mixed Content prüfen. Sonst übernimmt das der Hoster oder ein Dienstleister.",
        },
      ],
    },
    pt: {
      title: "Site não seguro: o que fazer quando o Chrome mostra “Não seguro” no seu site",
      metaTitle: "Site não seguro: o que fazer? Causas e solução",
      metaDescription:
        "Seu site mostra “Não seguro”? As cinco causas, o diagnóstico gratuito e a solução passo a passo: certificado, redirecionamento HTTPS, conteúdo misto.",
      excerpt:
        "Seu site mostra “Não seguro” no Chrome? O que o aviso significa, as cinco causas possíveis, um diagnóstico de poucos minutos, a solução passo a passo (certificado gratuito, redirecionamento, conteúdo misto) e por que a renovação do certificado precisa ser automática.",
      category: "Cibersegurança",
      content: `Se o Chrome mostra “Não seguro” no seu site, a página não é servida com um HTTPS válido: é preciso instalar ou renovar o certificado e depois redirecionar todo o site para HTTPS. Veja como encontrar a causa em poucos minutos e corrigi-la, causa por causa, mesmo sem ser técnico.

## O essencial em 30 segundos

- **“Não seguro” quer dizer que a sua página carrega sem HTTPS válido**: ou o site não tem certificado, ou o certificado expirou ou não cobre o endereço certo, ou a página ainda carrega elementos por HTTP.
- **O que fazer: ativar um certificado (gratuito com o Let's Encrypt), redirecionar o site inteiro para HTTPS e depois corrigir os elementos que continuam em HTTP.** É um ajuste de configuração, não uma reforma do site.
- **A renovação precisa ser automática**: a validade máxima de um certificado cai por etapas, até 47 dias em 2029.
- **O diagnóstico é gratuito**: o SSL Labs ou a auditoria da Aevia Security mostram qual das cinco causas afeta você.

---

## O que significa o aviso “Não seguro”

Quando um visitante abre o seu site, o Chrome mostra um ícone logo à esquerda do endereço. Segundo [a ajuda oficial do Chrome](https://support.google.com/chrome/answer/95617), o aviso “Não seguro” indica um site que não usa uma conexão privada: outras pessoas podem ver, ou até alterar, o que o visitante envia ou recebe. O Google deixa claro que cabe ao dono do site migrar para HTTPS. Em outras palavras, o problema não está no navegador do seu cliente: está no seu site.

Três mensagens diferentes correspondem a três situações diferentes:

- **“Não seguro” na barra de endereço**: a página é servida em HTTP simples, ou está em HTTPS mas ainda carrega elementos por HTTP.
- **Uma página vermelha avisando que a conexão não é particular**: o site tem certificado, mas o Chrome o recusa. O código exibido diz o motivo: \`NET::ERR_CERT_DATE_INVALID\` para um certificado expirado (ou ainda não válido), \`NET::ERR_CERT_COMMON_NAME_INVALID\` para um certificado emitido para outro nome, \`NET::ERR_CERT_AUTHORITY_INVALID\` para uma autoridade que o Chrome não reconhece ([lista de erros do Chromium](https://chromium.googlesource.com/chromium/src/+/HEAD/net/base/net_error_list.h)).
- **“Perigoso”**: aqui já não é questão de certificado. O Google Safe Browsing marcou o site, por exemplo porque ele foi hackeado e serve conteúdo malicioso. Nesse caso, siga [nosso guia para um site hackeado](/pt/blog/site-pirate-que-faire).

E está ficando mais rígido: em outubro de 2025, o Google anunciou para outubro de 2026, com o Chrome 154, a ativação por padrão da opção que impõe conexões seguras. Com essa opção ativa, o Chrome pede a permissão do visitante antes da primeira visita a um site público sem HTTPS ([anúncio do Google](https://blog.google/security/https-by-defau/)).

## As cinco causas possíveis

### 1. O site não tem certificado

Sem certificado SSL/TLS, o site só consegue responder por HTTP. Acontece com um site institucional antigo que nunca foi atualizado, ou com um site que mudou de hospedagem sem que ninguém reativasse o certificado.

### 2. O certificado expirou

Um certificado tem data de validade. Se não for renovado a tempo, seus visitantes caem na página vermelha. Um clássico quando a renovação era manual e a pessoa responsável mudou de função, ou quando o cartão cadastrado no fornecedor venceu.

### 3. Falta o redirecionamento de HTTP para HTTPS

O certificado está instalado, mas o endereço com \`http://\` continua acessível sem levar à versão segura. Quem digita o endereço à mão, ou segue um link antigo (perfil no Google, cartão de visita, guia comercial), vê “Não seguro” mesmo com a versão HTTPS funcionando muito bem.

### 4. A página tem conteúdo misto

A página está em HTTPS, mas carrega uma imagem, um script, uma fonte ou um vídeo incorporado por HTTP. Segundo [a documentação do MDN sobre conteúdo misto](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content), os navegadores tentam passar imagens, áudio e vídeos para HTTPS, e bloqueiam scripts, folhas de estilo e quadros incorporados carregados por HTTP. Resultado possível: um menu que não abre mais, um mapa que não aparece mais, um formulário que não envia mais.

### 5. O certificado não cobre o endereço certo

Um certificado é emitido para nomes específicos. Se ele cobre \`meu-restaurante.com.br\` mas não \`www.meu-restaurante.com.br\`, ou o contrário, um dos dois endereços dispara o erro de nome. O mesmo vale depois de uma troca de domínio, se o certificado antigo ficou no lugar.

## O diagnóstico em 5 minutos

1. **Digite o seu endereço começando por http://** (sem o s). Se ele não mudar sozinho para https://, falta o redirecionamento: é a causa 3.
2. **Clique no ícone à esquerda do endereço** e depois na linha sobre a conexão: o Chrome informa se ela é segura e permite ver o certificado, com os nomes cobertos e a data de validade.
3. **Teste os dois endereços**, com e sem www. Se só um dá erro, é a causa 5.
4. **Passe o seu domínio no [SSL Labs](https://www.ssllabs.com/ssltest/)**, a ferramenta gratuita da Qualys: ela mostra o certificado, os nomes cobertos, a data de validade e a cadeia de confiança.
5. **Abra o console do navegador** (tecla F12 no Chrome no Windows, aba Console) na página com problema: cada elemento carregado por HTTP aparece ali como conteúdo misto.

A auditoria gratuita da Aevia Security faz essas verificações de uma vez só, sem conta: só é pedido um e-mail. Para comparar as ferramentas gratuitas entre si, veja [nosso guia para testar a segurança de um site de graça](/pt/blog/tester-securite-site-web-gratuit).

## A solução, causa por causa

### Ativar um certificado gratuito

O [Let's Encrypt](https://letsencrypt.org/) emite certificados gratuitos, reconhecidos pelos navegadores. Em geral, você não precisa lidar com ele diretamente: procure no painel da sua hospedagem uma seção SSL, HTTPS ou certificado, e ative o certificado gratuito se ele for oferecido. Se a hospedagem não oferecer nada, pergunte por escrito. Em um servidor que você mesmo administra, um cliente ACME como o Certbot obtém e renova o certificado.

### Passar o endereço do site para https

No WordPress, abra **Configurações > Geral** e troque http:// por https:// nos dois campos **Endereço do WordPress (URL)** e **Endereço do site (URL)**, depois salve ([documentação do WordPress](https://wordpress.org/documentation/article/settings-general-screen/)). Faça isso DEPOIS de ativar o certificado, senão você pode perder o acesso. Se os campos estiverem cinza, o endereço está fixado no arquivo wp-config.php: fale com quem cuida da hospedagem.

Em uma plataforma hospedada (criador de sites ou loja virtual), o certificado depende da plataforma: confira nas configurações de domínio dela que o seu domínio está bem conectado e que o HTTPS está ativo.

### Redirecionar todo o tráfego para HTTPS

Um redirecionamento permanente (código 301) envia cada endereço com http para o mesmo endereço com https. Se a sua hospedagem oferece uma opção para forçar HTTPS, ative-a; senão, uma regra no arquivo .htaccess (servidor Apache) ou na configuração do servidor resolve. Depois, confira que o redirecionamento mantém o caminho: a página de contato com http precisa chegar à página de contato com https, não à página inicial.

### Eliminar o conteúdo misto

Volte ao console (passo 5 do diagnóstico): ele lista cada elemento carregado por HTTP. Os suspeitos de sempre: uma imagem inserida com o endereço completo em http, um logo antigo, um script de estatísticas ou um widget adicionado anos atrás, uma fonte externa. Troque http:// por https:// nesses endereços; no WordPress, uma busca e substituição no banco de dados resolve tudo de uma vez, depois de um backup. Se um recurso não existir em HTTPS, hospede-o você mesmo ou remova-o.

### Cobrir o www e o domínio sem www

Peça um certificado que cubra os dois nomes, com e sem www, e depois redirecione um para o outro para ter um único endereço oficial.

### Travar com HSTS, por último

O cabeçalho HSTS diz ao navegador para usar sempre HTTPS no seu domínio, mesmo que alguém digite http. É útil, mas ative-o só quando tudo funcionar em HTTPS, subdomínios incluídos: com HSTS, um erro de certificado fica impossível de contornar para os seus visitantes. O nosso [guia de cabeçalhos HTTP](https://security.aevia.services/guides/en-tetes-http) detalha a configuração.

## A tabela-resumo

| Causa | O que o visitante vê | Solução | Quem cuida |
|---|---|---|---|
| Sem certificado | “Não seguro” em todas as páginas | Ativar um certificado gratuito | Hospedagem ou prestador web |
| Certificado expirado | Página vermelha, código ERR_CERT_DATE_INVALID | Renovar e depois automatizar a renovação | Hospedagem ou prestador web |
| Sem redirecionamento | “Não seguro” quando o endereço é digitado com http | Redirecionamento 301 para https | Você (opção da hospedagem) ou prestador |
| Conteúdo misto | Aviso numa página HTTPS, elementos quebrados | Passar cada recurso para https | Você ou quem cuida do site |
| Nome errado coberto | Página vermelha, código ERR_CERT_COMMON_NAME_INVALID | Certificado que cubra o domínio com e sem www | Hospedagem ou prestador web |

## Por que a renovação precisa ser automática

Um certificado não dura muito, e vai durar cada vez menos. Em abril de 2025, o CA/Browser Forum, que reúne as autoridades certificadoras e os fabricantes de navegadores, aprovou a votação SC-081 ([texto da votação](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/)): a validade máxima de um certificado cai aos poucos de 398 dias para 47 dias. As etapas estão nos [requisitos básicos do CA/Browser Forum](https://cabforum.org/working-groups/server/baseline-requirements/requirements/):

| Certificado emitido a partir de | Validade máxima |
|---|---|
| 15 de março de 2026 | 200 dias |
| 15 de março de 2027 | 100 dias |
| 15 de março de 2029 | 47 dias |

No Let's Encrypt, os certificados do perfil padrão duram hoje 90 dias ([perfis do Let's Encrypt](https://letsencrypt.org/docs/profiles/)). O Let's Encrypt anunciou a passagem para 64 dias em 10 de fevereiro de 2027, e depois para 45 dias em 16 de fevereiro de 2028 ([anúncio do Let's Encrypt](https://letsencrypt.org/2025/12/02/from-90-to-45)).

Nesse ritmo, renovar à mão significa pensar nisso quase todo mês, e esquecer um dia. Então a regra é simples: peça à sua hospedagem ou ao seu prestador que confirme por escrito que a renovação é automática e que um alerta avisa você se ela falhar.

## Os riscos reais de um site “Não seguro”

- **O seu formulário de contato**: em HTTP, o que o cliente digita (nome, telefone, mensagem, pedido de orçamento) trafega sem criptografia. Numa rede Wi-Fi pública, alguém pode ler ou alterar esses dados no caminho, exatamente o que descreve a ajuda do Chrome.
- **A confiança**: um visitante que vê “Não seguro” ao lado do nome do seu restaurante ou da sua oficina não distingue um certificado esquecido de um site hackeado. Quando a ativação por padrão anunciada para o Chrome 154 está em vigor, ele ainda precisa confirmar que quer entrar.
- **A página vermelha fecha o seu site**: o Chrome desaconselha continuar, e é preciso passar pelas opções avançadas para forçar a entrada. Para quem não faz esse desvio, o seu site deixa de existir.
- **Google**: em 2014, o Google anunciou que usava o HTTPS como um sinal de classificação muito leve ([blog do Google Search Central](https://developers.google.com/search/blog/2014/08/https-as-ranking-signal)). A documentação atual sobre experiência na página diz que, além das Core Web Vitals, os outros aspectos da experiência na página não ajudam diretamente a classificar melhor, embora recomende servir as páginas em HTTPS ([documentação do Google](https://developers.google.com/search/docs/appearance/page-experience)). Então não conte com o HTTPS para subir no Google; conte antes os visitantes que o aviso afasta.

O certificado é só uma parte da segurança de um site: [nosso guia de auditoria de segurança de site](/pt/blog/audit-securite-site-web) cobre o resto.

## Mandar corrigir, e por quanto

- **A auditoria da Aevia Security é gratuita**, sem cadastro: em cerca de um minuto, ela verifica o certificado SSL/TLS, o DNS, os cabeçalhos HTTP e as Core Web Vitals, e se o seu domínio aparece em vazamentos de dados conhecidos.
- **Correção SSL/TLS: 149 €**, preço fechado e sem assinatura, para colocar o certificado e o HTTPS em ordem.
- **Ativação do HSTS: 99 €**, quando o HTTPS já funcionar em todo lugar.
- **Os preços fechados valem para um acesso padrão** (DNS ou registrador, hospedagem ou administração do site); senão, é sob orçamento. Todos os preços estão na [página de preços da Aevia Security](https://security.aevia.services/pricing).
- **Se você vai refazer o seu site**: um site Aevia Launch inclui o certificado HTTPS na hospedagem e manutenção por 20 €/mês, com as atualizações de segurança e as correções, sem fidelidade ([preços do Aevia Launch](https://launch.aevia.services/pricing)).

**Comece pelo diagnóstico: [rode a auditoria gratuita da Aevia Security](https://security.aevia.services/) e em um minuto você vai saber qual das cinco causas afeta o seu site.**`,
      faq: [
        {
          q: "Meu site mostra “Não seguro”: ele foi hackeado?",
          a: "Não por si só: “Não seguro” indica uma conexão sem HTTPS válido. Um site marcado pelo Google Safe Browsing mostra “Perigoso”, com uma página de aviso vermelha.",
        },
        {
          q: "Um certificado SSL é sempre pago?",
          a: "Não. O Let's Encrypt emite certificados gratuitos, reconhecidos pelos navegadores, e muitas hospedagens permitem ativá-los pelo painel do cliente.",
        },
        {
          q: "Quanto tempo dura um certificado SSL?",
          a: "No máximo 200 dias para um certificado emitido desde 15 de março de 2026, 100 dias a partir de 15 de março de 2027 e 47 dias a partir de 15 de março de 2029. Os do perfil padrão do Let's Encrypt duram hoje 90 dias.",
        },
        {
          q: "Por que meu site aparece como “Não seguro” se eu tenho certificado?",
          a: "Três causas possíveis: o endereço com http não redireciona para https, a página carrega uma imagem ou um script por http (conteúdo misto), ou o certificado não cobre o endereço com ou sem www.",
        },
        {
          q: "O HTTPS melhora o posicionamento no Google?",
          a: "O Google falou em 2014 de um sinal muito leve, e a documentação atual diz que, além das Core Web Vitals, os outros aspectos da experiência na página não ajudam diretamente a classificação. O que pesa de verdade são os visitantes que vão embora ao ver o aviso.",
        },
        {
          q: "Quanto custa a correção na Aevia Security?",
          a: "A auditoria é gratuita. A correção SSL/TLS custa 149 € e a ativação do HSTS 99 €, com preço fechado e sem assinatura.",
        },
        {
          q: "Preciso de um prestador para corrigir?",
          a: "Nem sempre: se a sua hospedagem oferece um certificado gratuito para ativar, você mesmo pode ativá-lo, configurar o redirecionamento e verificar o conteúdo misto. Senão, a hospedagem ou um prestador cuida disso.",
        },
      ],
    },
  },
};
