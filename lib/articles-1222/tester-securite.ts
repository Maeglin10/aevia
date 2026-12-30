import type { BlogPost } from "../blog-posts";

/*
  Article du 22/12/2026 — requête visée : « tester la sécurité de son site web
  gratuitement ». Secondaires (saisie semi-automatique Google, 22/12) : « test
  sécurité site web gratuit », « tester sécurité site web en ligne », « vérifier
  sécurité site web », « audit sécurité site web en ligne », « audit sécurité
  site web gratuit ». Aucun volume connu : aucun n'est écrit.

  Angle : la méthode d'un non-technicien en 15 minutes, outil par outil, et
  surtout comment LIRE les résultats et quoi corriger en premier. Le « pourquoi »
  d'un audit est laissé à l'article plus ancien audit-securite-site-web.

  Sources lues le 22/12/2026 (chaque outil ouvert sur son site officiel) :
  - https://security.aevia.services/ (200) : JSON-LD de la page = scan gratuit
    « sans compte » + 9 forfaits aux prix de la grille du brief ;
    https://security.aevia.services/pricing (200) : « accès standard au site
    (DNS/registrar, hébergement ou admin CMS). Si l'accès est limité, le prix
    est ajusté au devis ».
  - https://www.ssllabs.com/ssltest/ : « free online service » qui « performs
    a deep analysis of the configuration of any SSL web server on the public
    Internet » ; un seul champ (aucune inscription) ; case « Do not show the
    results on the boards ». Aucune limite d'usage affichée : aucune n'est écrite.
  - https://developer.mozilla.org/en-US/observatory (200 ; l'ancienne adresse
    observatory.mozilla.org redirige en 301 vers elle) et
    https://developer.mozilla.org/en-US/observatory/docs/faq : évaluation des
    en-têtes HTTP « and other key security configurations » ; « A site can only
    be scanned and a new result returned every 60 seconds » ; « the scan history
    for each domain is public » ; ancien Observatory arrêté en octobre 2024.
  - https://sitecheck.sucuri.net/ : « free website security scanner » ; malware
    connu, listes noires (Google, PhishTank…), logiciel obsolète, erreurs ;
    « Remote scanners have limited access and results are not guaranteed » ;
    « will not detect anything on the server-side ».
  - https://haveibeenpwned.com/Subscription : formule gratuite « Monitor domains
    with up to 10 breached addresses » ; « You'll need to prove ownership or
    control of the domain before you can search it » ; abonnement au-delà.
    (FAQ https://haveibeenpwned.com/FAQs : vérification préalable obligatoire.)
    /DomainSearch redirige vers le tableau de bord (compte requis).
  - https://transparencyreport.google.com/safe-browsing/search (200) et
    https://developers.google.com/search/blog/2017/03/updates-to-google-safe-browsings-site :
    l'outil d'état des sites permet de « check the current safety status of a
    web page (without having to visit it) » ; diagnostic détaillé pour les
    propriétaires dans la Search Console.
  - https://mxtoolbox.com/DMARC.aspx : « free and needs no account » ; vérifie
    présence, syntaxe, politique, adresses de rapport ; le suivi des rapports
    dans la durée relève d'un service payant. https://mxtoolbox.com/spf.aspx (200).
  - https://pagespeed.web.dev/ (200) et
    https://developers.google.com/speed/docs/insights/v5/about : données réelles
    (CrUX) + test Lighthouse ; pas de données réelles sans assez de visites.
  - Article 323-1 du Code pénal : section Légifrance LEGISCTA000006149839 (texte
    en vigueur depuis la loi n° 2023-22) ; la page Légifrance renvoie 403 aux
    robots, les peines sont donc citées d'après la fiche officielle
    https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/piratage-de-compte :
    « passible de trois ans d'emprisonnement et de 100 000 euros d'amende ».

  NON écrit, faute de preuve :
  - securityheaders.com : page de contrôle anti-robots (403) le 22/12/2026,
    impossible de relire ses conditions ; seules des sources secondaires parlent
    de l'arrêt de son API. L'article le dit et ne le décrit pas.
  - aucune limite d'usage pour SSL Labs, aucun prix d'abonnement HIBP, aucune
    échelle de notes détaillée, aucune statistique d'attaques, aucun client.
*/
export const TESTER_SECURITE: BlogPost = {
  slug: "tester-securite-site-web-gratuit",
  title: "Tester la sécurité de son site web gratuitement : la méthode en 15 minutes, outil par outil",
  metaTitle: "Tester la sécurité de son site web gratuitement en 15 min",
  metaDescription:
    "8 outils gratuits pour tester la sécurité de votre site, lire les résultats et savoir quoi corriger en premier. Méthode pas à pas en 15 minutes.",
  excerpt:
    "Huit outils gratuits vérifiés le 22 décembre 2026 pour tester la sécurité de votre site web, la méthode en 15 minutes pour un non-technicien, comment lire les résultats, quoi corriger en premier et quand payer quelqu'un.",
  date: "2026-12-22",
  readingTime: "8 min",
  category: "Cybersécurité",
  content: `Pour tester la sécurité de son site web gratuitement, il suffit de lancer quelques scanners en ligne sur sa propre adresse : un audit global, un test du chiffrement HTTPS, un test des en-têtes HTTP, une recherche de logiciel malveillant et un contrôle des e-mails. Comptez 15 minutes, presque toujours sans inscription, puis classez ce qui a été trouvé par ordre d'urgence.

## À retenir en 30 secondes

- **Un test externe voit ce que voit un visiteur** : certificat, en-têtes, DNS, listes noires, code malveillant visible dans les pages. Il ne lit ni le code de votre serveur ni votre espace d'administration.
- **Huit outils gratuits suffisent**, chacun sur son terrain ; le tableau ci-dessous dit ce que chacun vérifie, s'il demande une inscription et quelle est sa limite.
- **La note compte moins que l'ordre des corrections** : listes noires, certificat et identifiants qui ont fuité d'abord, e-mails et en-têtes ensuite, le reste quand le temps le permet.
- **Ne testez que votre propre site** : l'accès frauduleux à un système informatique est un délit en France.

---

## Ce qu'un test gratuit voit, et ce qu'il ne voit pas

Un scanner en ligne se place là où se tient un visiteur ou un robot : devant la porte. Il lit ce que votre serveur répond à n'importe qui. C'est déjà beaucoup, mais ce n'est pas tout.

| Ce qu'un test externe voit | Ce qu'il ne voit pas |
|---|---|
| Le certificat HTTPS, sa date d'expiration et les protocoles acceptés | Les mots de passe de votre espace d'administration, et qui les connaît |
| Les en-têtes de sécurité envoyés par le serveur | Les extensions installées mais désactivées, les fichiers oubliés sur le serveur |
| Les enregistrements DNS publics : SPF, DMARC, serveurs de messagerie | Une porte dérobée cachée dans un fichier qu'aucune page n'appelle |
| Les signalements sur les listes noires (Google Safe Browsing, PhishTank…) | Vos sauvegardes : existent-elles, et savez-vous les restaurer ? |
| Le code malveillant injecté dans les pages publiques | Les failles de votre code, que trouvent un test d'intrusion ou une relecture |

Sucuri le dit lui-même sur la page de son scanner : un scanner distant a un accès limité et ne détecte rien côté serveur ([sitecheck.sucuri.net](https://sitecheck.sucuri.net/)). Un résultat propre signifie donc « rien de visible de l'extérieur », pas « rien du tout ». Pour comprendre pourquoi un audit plus complet compte, voir [notre article sur l'audit de sécurité d'un site web](/fr/blog/audit-securite-site-web).

## Les 8 outils gratuits, vérifiés le 22 décembre 2026

Chaque outil a été ouvert sur son site officiel le 22 décembre 2026. Les conditions changent : relisez-les avant de vous fier à une limite.

| Outil | Ce qu'il vérifie | Inscription ? | Limite à connaître |
|---|---|---|---|
| [Aevia Security](https://security.aevia.services/) | Certificat SSL/TLS, DNS, en-têtes HTTP, fuites de données connues du domaine, Core Web Vitals | Non (un e-mail pour recevoir le résultat) | Sans compte : la note et les principaux problèmes ; rapport complet avec un compte gratuit. C'est notre outil, gardez un œil critique |
| [Qualys SSL Labs](https://www.ssllabs.com/ssltest/) | Configuration HTTPS en profondeur : certificat, chaîne, protocoles, suites de chiffrement | Non | Ne regarde que le chiffrement ; une case évite d'afficher le résultat sur les tableaux publics du site |
| [Mozilla HTTP Observatory](https://developer.mozilla.org/en-US/observatory) | En-têtes HTTP de sécurité et autres réglages clés | Non | Un nouveau résultat par site toutes les 60 secondes au plus ; l'historique des scans de chaque domaine est public ([FAQ](https://developer.mozilla.org/en-US/observatory/docs/faq)) |
| [Sucuri SiteCheck](https://sitecheck.sucuri.net/) | Logiciel malveillant connu, listes noires, logiciels obsolètes, erreurs | Non | Scanner distant : ne voit rien côté serveur |
| [Have I Been Pwned](https://haveibeenpwned.com/) | Adresses e-mail de votre domaine apparues dans des fuites de données | Oui, avec preuve que le domaine est à vous | Gratuit jusqu'à 10 adresses touchées sur le domaine, abonnement au-delà ([conditions](https://haveibeenpwned.com/Subscription)) |
| [Google Safe Browsing](https://transparencyreport.google.com/safe-browsing/search) | Si Google signale le site comme dangereux, d'après sa dernière analyse | Non | Dit seulement « signalé ou non » ; le détail est dans la Search Console |
| [MXToolbox DMARC](https://mxtoolbox.com/DMARC.aspx) | Présence, syntaxe et politique de l'enregistrement DMARC (outil SPF à côté) | Non | Le suivi des rapports DMARC dans la durée est un service payant |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Core Web Vitals mesurés chez de vrais visiteurs, et test en laboratoire | Non | Pas de données réelles si le site reçoit trop peu de visites |

securityheaders.com, cité dans la plupart des listes d'outils, n'a pas pu être ouvert par nos outils de vérification le 22 décembre 2026 (page de contrôle anti-robots) : faute d'avoir pu relire ses conditions ce jour-là, nous ne le décrivons pas. Quant à l'outil d'état des sites de Google, Google le présente comme un moyen de connaître l'état de sécurité actuel d'une page sans avoir à la visiter ([blog Google Search Central](https://developers.google.com/search/blog/2017/03/updates-to-google-safe-browsings-site)).

## La méthode en 15 minutes, étape par étape

1. **Notez l'adresse exacte de votre site**, avec et sans « www ». Testez les deux : une version mal configurée passe souvent inaperçue.
2. **Lancez l'audit global** sur Aevia Security. En une minute environ, vous avez une note sur 100 et les principaux problèmes ; le rapport complet demande un compte gratuit.
3. **Testez le chiffrement** sur SSL Labs. Regardez trois choses : la note, la date d'expiration du certificat, et la mention d'anciens protocoles encore acceptés.
4. **Testez les en-têtes** sur Mozilla HTTP Observatory. La liste des en-têtes absents est plus utile que la note ; [notre guide des en-têtes HTTP](https://security.aevia.services/guides/en-tetes-http) explique chacun d'eux.
5. **Cherchez un logiciel malveillant** avec Sucuri SiteCheck, puis vérifiez l'état du site chez Google Safe Browsing. Un signalement ici passe avant tout le reste.
6. **Contrôlez vos e-mails** avec MXToolbox : un domaine sans SPF ni DMARC peut être usurpé par un escroc, et vos propres messages risquent d'être classés en spam ([notre guide DMARC](https://security.aevia.services/guides/dmarc), et [pourquoi vos mails arrivent dans les spams](/fr/blog/mails-arrivent-dans-les-spams)).
7. **Cherchez les fuites d'identifiants** sur Have I Been Pwned, après avoir prouvé que le domaine est le vôtre. Une adresse professionnelle trouvée, c'est un mot de passe à changer.
8. **Notez tout** dans un tableau simple : date, outil, constat, priorité. Au prochain test, vous saurez si les choses ont bougé.

## Comment lire les résultats sans être technicien

Les rapports sont écrits pour des techniciens, souvent en anglais. Voici comment traduire les constats les plus courants :

- **Certificat expiré, ou qui expire dans quelques jours** : les navigateurs afficheront un avertissement plein écran. C'est urgent, et en général simple : l'hébergeur renouvelle le certificat. Si le navigateur affiche déjà « Non sécurisé », voir [notre article dédié](/fr/blog/site-non-securise-que-faire).
- **Anciens protocoles acceptés** : le site accepte encore des versions du chiffrement jugées faibles. Pas d'urgence absolue, mais demandez à l'hébergeur de les couper.
- **HSTS absent** : le navigateur peut encore arriver en HTTP simple avant d'être redirigé. Correction courte, à faire ce mois-ci.
- **Content-Security-Policy absente** : rien de dramatique à elle seule, mais c'est la protection principale contre l'injection de scripts. Elle demande des tests, car une politique trop stricte casse des pages.
- **Pas d'enregistrement DMARC, ou \`p=none\`** : n'importe qui peut envoyer des e-mails « de » votre domaine sans être bloqué. \`p=none\` observe sans bloquer.
- **Version de CMS ou d'extension obsolète** : une faille connue publiquement peut viser cette version. Mettez à jour après une sauvegarde.
- **Site sur une liste noire** : vos visiteurs voient un avertissement rouge. Voir [que faire si votre site est piraté](/fr/blog/site-pirate-que-faire).

## Quoi corriger en premier

| Quand | Ce que le test a trouvé | Pourquoi cette place |
|---|---|---|
| Cette semaine | Site signalé par Google Safe Browsing ou Sucuri | Vos visiteurs sont bloqués ou en danger dès maintenant |
| Cette semaine | Certificat expiré, absent ou invalide | Avertissement du navigateur, formulaires exposés |
| Cette semaine | Adresse professionnelle dans une fuite | Mot de passe à changer et double authentification à activer |
| Ce mois-ci | Ni SPF ni DMARC | Usurpation de votre domaine par e-mail |
| Ce mois-ci | HSTS absent, HTTP non redirigé vers HTTPS | Première visite non chiffrée |
| Ce mois-ci | CMS, thème ou extensions pas à jour | Failles connues et publiées |
| Bon à avoir | Politique CSP | Protection forte, mais à régler page par page |
| Bon à avoir | Autres en-têtes (Referrer-Policy, Permissions-Policy) | Gain réel mais modeste |
| Bon à avoir | Core Web Vitals lents | Confort et référencement, pas sécurité |

## Les pièges à connaître

### Une note A+ ne veut pas dire « site sûr »

Une excellente note sur le chiffrement ou les en-têtes prouve que la porte d'entrée est bien réglée. Elle ne dit rien d'un mot de passe d'administration réutilisé, d'une extension abandonnée ou d'une sauvegarde absente. À l'inverse, une note moyenne sur un site vitrine sans formulaire n'est pas une alerte rouge.

### Les faux positifs existent

Un scanner peut signaler une version « obsolète » alors que l'hébergeur a corrigé la faille sans changer le numéro, ou s'inquiéter d'un en-tête inutile pour votre site. Avant de payer une correction, croisez avec un deuxième outil : un constat confirmé par deux outils mérite d'être traité.

### Ne testez que votre propre site

Les outils de ce guide se comportent pour l'essentiel comme un visiteur et lisent ce que le site montre à tout le monde. Mais dès qu'on passe à des scanners de vulnérabilités qui envoient des requêtes d'attaque, tester le site d'un autre sans autorisation écrite peut constituer une infraction. En France, l'article 323-1 du Code pénal ([Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070719/LEGISCTA000006149839/)) réprime le fait d'accéder ou de se maintenir frauduleusement dans un système informatique : trois ans d'emprisonnement et 100 000 € d'amende, selon [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/piratage-de-compte). Règle simple : votre site, ou un site dont le propriétaire a donné son accord par écrit.

## Quand payer quelqu'un

Les outils gratuits trouvent ; ils ne corrigent pas. Faites appel à quelqu'un quand :

- **le site est signalé ou piraté** : nettoyer sans trouver la porte d'entrée, c'est se faire pirater de nouveau ;
- **le site encaisse des paiements ou stocke des données clients** : un audit du code ou un test d'intrusion va plus loin que n'importe quel scanner externe ;
- **vous envoyez des e-mails depuis plusieurs services** (boîte pro, boutique en ligne, outil de lettre d'information) : un DMARC mal réglé bloque vos propres messages ;
- **la correction touche la configuration du serveur** et vous n'avez ni l'accès ni l'envie d'y toucher ;
- **vous n'avez pas une heure à y consacrer** : c'est une raison valable.

## Ce que coûtent les corrections chez Aevia Security

L'audit est gratuit. Les corrections sont vendues au forfait, sans abonnement :

| Prestation | Prix | Ce qu'elle règle |
|---|---|---|
| Audit de sécurité et de performance | Gratuit | Note sur 100 et principaux problèmes, sans inscription |
| Correction SSL/TLS | 149 € | Certificat, chaîne, protocoles |
| Activation HSTS | 99 € | HTTPS imposé au navigateur |
| Durcissement des en-têtes | 199 € | En-têtes de sécurité manquants |
| Politique CSP | 499 € | Protection contre l'injection de scripts |
| SPF/DKIM/DMARC | 349 € | Authentification de vos e-mails |
| Réponse à une fuite d'identifiants | 199 € | Comptes exposés à sécuriser |
| Optimisation Core Web Vitals | 790 € | Vitesse et stabilité des pages |
| Correction SEO on-page | 290 € | Balises et structure des pages |
| Pack durcissement complet | 1 490 – 2 490 € | Plusieurs corrections regroupées, selon le site |

Les forfaits supposent un accès standard (DNS ou bureau d'enregistrement du domaine, hébergement ou administration du CMS) ; sinon, c'est sur devis. Le détail est sur la [page Tarifs d'Aevia Security](https://security.aevia.services/pricing).

Si le site est trop ancien pour être réparé proprement, le refaire peut coûter moins cher que les rustines : Aevia Launch met un site en ligne sous 48 heures, à partir de 399 € en paiement unique, avec hébergement et maintenance (certificat HTTPS, mises à jour de sécurité) à 20 €/mois en option, sans engagement ([tarifs Launch](https://launch.aevia.services/pricing)).

**Lancez l'audit gratuit sur [security.aevia.services](https://security.aevia.services/)** : entrez l'adresse de votre site et votre e-mail : la note et les principaux problèmes arrivent en une à deux minutes, sans inscription. Vous aurez la première ligne de votre tableau de priorités.`,
  faq: [
    {
      q: "Peut-on vraiment tester la sécurité de son site web gratuitement ?",
      a: "Oui, pour tout ce qui se voit de l'extérieur : certificat, en-têtes, DNS, listes noires, code malveillant visible. Un test gratuit ne lit ni votre code ni votre administration, il ne remplace donc pas un audit de code ou un test d'intrusion.",
    },
    {
      q: "Combien de temps faut-il pour tester son site ?",
      a: "Environ 15 minutes pour la méthode complète de ce guide. L'audit d'Aevia Security, à lui seul, donne sa note en 60 secondes environ.",
    },
    {
      q: "Ai-je le droit de tester le site d'un concurrent ?",
      a: "Seulement avec l'accord écrit de son propriétaire. En France, l'article 323-1 du Code pénal punit l'accès ou le maintien frauduleux dans un système informatique de trois ans d'emprisonnement et de 100 000 € d'amende.",
    },
    {
      q: "Une note A+ veut-elle dire que mon site est sûr ?",
      a: "Non. Elle prouve que le chiffrement ou les en-têtes sont bien réglés, pas que vos mots de passe, vos extensions et vos sauvegardes le sont.",
    },
    {
      q: "À quelle fréquence faut-il refaire le test ?",
      a: "Après chaque changement important (nouvelle extension, changement d'hébergeur, refonte) et au moins une fois par trimestre. Un certificat qui expire n'attend pas l'audit annuel.",
    },
    {
      q: "Combien coûte une correction si le test trouve un problème ?",
      a: "Chez Aevia Security, de 99 € pour activer HSTS à 1 490 – 2 490 € pour le pack de durcissement complet, au forfait et sans abonnement. L'audit, lui, est gratuit.",
    },
  ],
  i18n: {
    en: {
      title: "How to test your website's security for free: the 15-minute method, tool by tool",
      metaTitle: "Test your website's security for free in 15 minutes",
      metaDescription:
        "8 free tools to test your website's security, read the results and know what to fix first. A step-by-step method in 15 minutes.",
      excerpt:
        "Eight free tools checked on December 22, 2026 to test your website's security, the 15-minute method for non-technical owners, how to read the results, what to fix first and when to pay someone.",
      category: "Cybersecurity",
      content: `To test your website's security for free, run a few online scanners on your own address: an overall audit, an HTTPS encryption test, an HTTP header test, a malware check and an email check. Allow 15 minutes, almost always without signing up, then sort what they find by urgency.

## Key points in 30 seconds

- **An external test sees what a visitor sees**: certificate, headers, DNS, blocklists, malicious code visible in your pages. It reads neither your server code nor your admin area.
- **Eight free tools are enough**, each in its own area; the table below says what each one checks, whether it asks you to sign up and what its limit is.
- **The grade matters less than the order of fixes**: blocklists, certificate and leaked credentials first, email and headers next, the rest when time allows.
- **Only test your own site**: fraudulent access to a computer system is a criminal offence in France.

---

## What a free test sees, and what it does not

An online scanner stands where a visitor or a bot stands: outside the front door. It reads what your server answers to anyone. That is already a lot, but it is not everything.

| What an external test sees | What it does not see |
|---|---|
| The HTTPS certificate, its expiry date and the protocols accepted | Your admin passwords, and who knows them |
| The security headers sent by the server | Plugins installed but disabled, files forgotten on the server |
| Public DNS records: SPF, DMARC, mail servers | A backdoor hidden in a file that no page ever calls |
| Blocklist flags (Google Safe Browsing, PhishTank…) | Your backups: do they exist, and can you restore them? |
| Malicious code injected into public pages | Flaws in your code, which a penetration test or a code review finds |

Sucuri says so itself on its scanner page: a remote scanner has limited access and detects nothing on the server side ([sitecheck.sucuri.net](https://sitecheck.sucuri.net/)). A clean result therefore means "nothing visible from outside", not "nothing at all". To understand why a fuller audit matters, see [our article on website security audits](/en/blog/audit-securite-site-web).

## The 8 free tools, checked on December 22, 2026

Each tool was opened on its official website on December 22, 2026. Terms change: read them again before relying on a limit.

| Tool | What it checks | Sign-up? | Limit to know |
|---|---|---|---|
| [Aevia Security](https://security.aevia.services/) | SSL/TLS certificate, DNS, HTTP headers, known data breaches of the domain, Core Web Vitals | No (an email to receive the result) | Without an account: the score and the main issues; full report with a free account. It is our own tool, so keep a critical eye |
| [Qualys SSL Labs](https://www.ssllabs.com/ssltest/) | In-depth HTTPS configuration: certificate, chain, protocols, cipher suites | No | Only looks at encryption; a checkbox keeps the result off the site's public boards |
| [Mozilla HTTP Observatory](https://developer.mozilla.org/en-US/observatory) | HTTP security headers and other key settings | No | At most one new result per site every 60 seconds; each domain's scan history is public ([FAQ](https://developer.mozilla.org/en-US/observatory/docs/faq)) |
| [Sucuri SiteCheck](https://sitecheck.sucuri.net/) | Known malware, blocklists, outdated software, errors | No | Remote scanner: sees nothing on the server side |
| [Have I Been Pwned](https://haveibeenpwned.com/) | Email addresses on your domain that appeared in data breaches | Yes, with proof that the domain is yours | Free up to 10 breached addresses on the domain, subscription beyond that ([terms](https://haveibeenpwned.com/Subscription)) |
| [Google Safe Browsing](https://transparencyreport.google.com/safe-browsing/search) | Whether Google flags the site as dangerous, based on its latest analysis | No | Only says "flagged or not"; the details are in Search Console |
| [MXToolbox DMARC](https://mxtoolbox.com/DMARC.aspx) | Presence, syntax and policy of the DMARC record (SPF tool next to it) | No | Tracking DMARC reports over time is a paid service |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Core Web Vitals measured on real visitors, plus a lab test | No | No real-user data if the site gets too few visits |

securityheaders.com, cited in most tool lists, could not be opened by our checking tools on December 22, 2026 (anti-bot challenge page): since we could not reread its terms that day, we do not describe it. As for Google's site status tool, Google presents it as a way to check the current safety status of a page without having to visit it ([Google Search Central blog](https://developers.google.com/search/blog/2017/03/updates-to-google-safe-browsings-site)).

## The 15-minute method, step by step

1. **Write down your site's exact address**, with and without "www". Test both: a misconfigured version often goes unnoticed.
2. **Run the overall audit** on Aevia Security. In about one minute you get a score out of 100 and the main issues; the full report needs a free account.
3. **Test encryption** on SSL Labs. Look at three things: the grade, the certificate's expiry date, and any mention of old protocols still accepted.
4. **Test the headers** on Mozilla HTTP Observatory. The list of missing headers is more useful than the grade; [our HTTP headers guide](https://security.aevia.services/guides/en-tetes-http) explains each one.
5. **Look for malware** with Sucuri SiteCheck, then check the site's status on Google Safe Browsing. A flag here comes before everything else.
6. **Check your email setup** with MXToolbox: a domain without SPF or DMARC can be spoofed by a scammer, and your own messages risk being filed as spam ([our DMARC guide](https://security.aevia.services/guides/dmarc), and [why your emails land in spam](/en/blog/mails-arrivent-dans-les-spams)).
7. **Look for leaked credentials** on Have I Been Pwned, after proving that the domain is yours. A business address found there means a password to change.
8. **Write everything down** in a simple table: date, tool, finding, priority. At the next test, you will know whether things have moved.

## How to read the results without being technical

Reports are written for technicians and full of jargon. Here is how to translate the most common findings:

- **Certificate expired, or expiring in a few days**: browsers will show a full-screen warning. It is urgent and usually simple: your host renews the certificate. If the browser already shows "Not secure", see [our dedicated article](/en/blog/site-non-securise-que-faire).
- **Old protocols accepted**: the site still accepts encryption versions considered weak. Not an emergency, but ask your host to switch them off.
- **HSTS missing**: the browser can still arrive over plain HTTP before being redirected. A short fix, to do this month.
- **Content-Security-Policy missing**: nothing dramatic on its own, but it is the main protection against script injection. It needs testing, because a policy that is too strict breaks pages.
- **No DMARC record, or \`p=none\`**: anyone can send emails "from" your domain without being blocked. \`p=none\` watches without blocking.
- **Outdated CMS or plugin version**: a publicly known flaw may target that version. Update it after taking a backup.
- **Site on a blocklist**: your visitors see a red warning. See [what to do if your site has been hacked](/en/blog/site-pirate-que-faire).

## What to fix first

| When | What the test found | Why it ranks there |
|---|---|---|
| This week | Site flagged by Google Safe Browsing or Sucuri | Your visitors are blocked or at risk right now |
| This week | Certificate expired, missing or invalid | Browser warning, exposed forms |
| This week | Business address in a data breach | Password to change and two-factor authentication to turn on |
| This month | No SPF and no DMARC | Your domain can be spoofed by email |
| This month | HSTS missing, HTTP not redirected to HTTPS | First visit not encrypted |
| This month | CMS, theme or plugins not up to date | Known, published flaws |
| Nice to have | CSP policy | Strong protection, but it needs tuning page by page |
| Nice to have | Other headers (Referrer-Policy, Permissions-Policy) | Real but modest gain |
| Nice to have | Slow Core Web Vitals | Comfort and SEO, not security |

## Traps to know about

### An A+ grade does not mean "secure site"

A top grade on encryption or headers proves that the front door is well set up. It says nothing about a reused admin password, an abandoned plugin or a missing backup. Conversely, an average grade on a brochure site with no form is not a red alert.

### False positives exist

A scanner may flag an "outdated" version when your host patched the flaw without changing the number, or worry about a header your site does not need. Before paying for a fix, cross-check with a second tool: a finding confirmed by two tools deserves to be dealt with.

### Only test your own site

The tools in this guide mostly behave like a visitor and read what the site shows everyone. But once you move to vulnerability scanners that send attack requests, testing someone else's site without written permission can be a criminal offence. In France, Article 323-1 of the Criminal Code ([Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070719/LEGISCTA000006149839/)) punishes fraudulently accessing or remaining in a computer system: three years in prison and a €100,000 fine, according to [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/piratage-de-compte). Simple rule: your own site, or a site whose owner has agreed in writing.

## When to pay someone

Free tools find; they do not fix. Call someone in when:

- **the site is flagged or hacked**: cleaning up without finding the way in means getting hacked again;
- **the site takes payments or stores customer data**: a code audit or a penetration test goes further than any external scanner;
- **you send emails from several services** (business mailbox, online shop, newsletter tool): a badly set DMARC blocks your own messages;
- **the fix touches the server configuration** and you have neither the access nor the wish to touch it;
- **you cannot spare an hour for it**: that is a valid reason.

## What fixes cost at Aevia Security

The audit is free. Fixes are sold as fixed-price packages, with no subscription:

| Service | Price | What it fixes |
|---|---|---|
| Security and performance audit | Free | Score out of 100 and main issues, no sign-up |
| SSL/TLS fix | €149 | Certificate, chain, protocols |
| HSTS activation | €99 | HTTPS enforced in the browser |
| Header hardening | €199 | Missing security headers |
| CSP policy | €499 | Protection against script injection |
| SPF/DKIM/DMARC | €349 | Authentication of your emails |
| Credential leak response | €199 | Exposed accounts to secure |
| Core Web Vitals optimisation | €790 | Page speed and stability |
| On-page SEO fix | €290 | Tags and page structure |
| Full hardening pack | €1,490 – 2,490 | Several fixes bundled, depending on the site |

The packages assume standard access (DNS or domain registrar, hosting or CMS admin); otherwise, it is quoted. Details are on the [Aevia Security pricing page](https://security.aevia.services/pricing).

If the site is too old to be repaired properly, rebuilding it can cost less than patching: Aevia Launch puts a site online within 48 hours, from €399 as a one-time payment, with optional hosting and maintenance (HTTPS certificate, security updates) at €20/month, no commitment ([Launch pricing](https://launch.aevia.services/pricing)).

**Run the free audit on [security.aevia.services](https://security.aevia.services/)**: enter your website address and your email: the score and the main issues arrive in one to two minutes, no sign-up. You will have the first row of your priority table.`,
      faq: [
        {
          q: "Can you really test your website's security for free?",
          a: "Yes, for everything visible from outside: certificate, headers, DNS, blocklists, visible malicious code. A free test reads neither your code nor your admin area, so it does not replace a code audit or a penetration test.",
        },
        {
          q: "How long does it take to test a website?",
          a: "About 15 minutes for the full method in this guide. The Aevia Security audit alone gives its score in about 60 seconds.",
        },
        {
          q: "Am I allowed to test a competitor's website?",
          a: "Only with the owner's written consent. In France, Article 323-1 of the Criminal Code punishes fraudulent access to or remaining in a computer system with three years in prison and a €100,000 fine.",
        },
        {
          q: "Does an A+ grade mean my site is secure?",
          a: "No. It proves that encryption or headers are well configured, not that your passwords, plugins and backups are.",
        },
        {
          q: "How often should I run the test again?",
          a: "After every major change (new plugin, new host, redesign) and at least once a quarter. An expiring certificate does not wait for the yearly audit.",
        },
        {
          q: "How much does a fix cost if the test finds a problem?",
          a: "At Aevia Security, from €99 to enable HSTS to €1,490 – 2,490 for the full hardening pack, fixed price and no subscription. The audit itself is free.",
        },
      ],
    },
    es: {
      title: "Cómo probar la seguridad de tu sitio web gratis: el método en 15 minutos, herramienta por herramienta",
      metaTitle: "Probar la seguridad de tu sitio web gratis en 15 minutos",
      metaDescription:
        "8 herramientas gratuitas para probar la seguridad de tu sitio, leer los resultados y saber qué corregir primero. Método paso a paso en 15 minutos.",
      excerpt:
        "Ocho herramientas gratuitas revisadas el 22 de diciembre de 2026 para probar la seguridad de tu sitio web, el método en 15 minutos para quien no es técnico, cómo leer los resultados, qué corregir primero y cuándo pagarle a alguien.",
      category: "Ciberseguridad",
      content: `Para probar la seguridad de tu sitio web gratis, basta con pasar unos cuantos escáneres en línea sobre tu propia dirección: una auditoría general, una prueba del cifrado HTTPS, una prueba de las cabeceras HTTP, una búsqueda de malware y un control del correo. Calcula 15 minutos, casi siempre sin registro, y luego ordena lo que encuentren por urgencia.

## Lo esencial en 30 segundos

- **Una prueba externa ve lo que ve un visitante**: certificado, cabeceras, DNS, listas negras, código malicioso visible en las páginas. No lee ni el código de tu servidor ni tu panel de administración.
- **Ocho herramientas gratuitas bastan**, cada una en su terreno; la tabla de abajo dice qué revisa cada una, si pide registro y cuál es su límite.
- **La nota importa menos que el orden de las correcciones**: listas negras, certificado y credenciales filtradas primero; correo y cabeceras después; el resto cuando haya tiempo.
- **Prueba solo tu propio sitio**: el acceso fraudulento a un sistema informático es un delito en Francia.

---

## Lo que ve una prueba gratuita, y lo que no ve

Un escáner en línea se coloca donde está un visitante o un robot: frente a la puerta. Lee lo que tu servidor responde a cualquiera. Ya es mucho, pero no es todo.

| Lo que ve una prueba externa | Lo que no ve |
|---|---|
| El certificado HTTPS, su fecha de caducidad y los protocolos aceptados | Las contraseñas de tu panel de administración, y quién las conoce |
| Las cabeceras de seguridad que envía el servidor | Los plugins instalados pero desactivados, los archivos olvidados en el servidor |
| Los registros DNS públicos: SPF, DMARC, servidores de correo | Una puerta trasera escondida en un archivo que ninguna página llama |
| Las alertas en listas negras (Google Safe Browsing, PhishTank…) | Tus copias de seguridad: ¿existen, y sabes restaurarlas? |
| El código malicioso inyectado en las páginas públicas | Los fallos de tu código, que encuentra una prueba de intrusión o una revisión |

El propio Sucuri lo dice en la página de su escáner: un escáner remoto tiene un acceso limitado y no detecta nada del lado del servidor ([sitecheck.sucuri.net](https://sitecheck.sucuri.net/)). Un resultado limpio significa «nada visible desde fuera», no «nada en absoluto». Para entender por qué importa una auditoría más completa, consulta [nuestro artículo sobre la auditoría de seguridad de un sitio web](/es/blog/audit-securite-site-web).

## Las 8 herramientas gratuitas, revisadas el 22 de diciembre de 2026

Cada herramienta se abrió en su sitio oficial el 22 de diciembre de 2026. Las condiciones cambian: vuelve a leerlas antes de fiarte de un límite.

| Herramienta | Qué revisa | ¿Registro? | Límite que conviene saber |
|---|---|---|---|
| [Aevia Security](https://security.aevia.services/) | Certificado SSL/TLS, DNS, cabeceras HTTP, filtraciones de datos conocidas del dominio, Core Web Vitals | No (un correo para recibir el resultado) | Sin cuenta: la nota y los principales problemas; informe completo con una cuenta gratuita. Es nuestra herramienta, mantén la mirada crítica |
| [Qualys SSL Labs](https://www.ssllabs.com/ssltest/) | Configuración HTTPS a fondo: certificado, cadena, protocolos, conjuntos de cifrado | No | Solo mira el cifrado; una casilla evita mostrar el resultado en los tableros públicos del sitio |
| [Mozilla HTTP Observatory](https://developer.mozilla.org/en-US/observatory) | Cabeceras HTTP de seguridad y otros ajustes clave | No | Como máximo un resultado nuevo por sitio cada 60 segundos; el historial de análisis de cada dominio es público ([FAQ](https://developer.mozilla.org/en-US/observatory/docs/faq)) |
| [Sucuri SiteCheck](https://sitecheck.sucuri.net/) | Malware conocido, listas negras, software desactualizado, errores | No | Escáner remoto: no ve nada del lado del servidor |
| [Have I Been Pwned](https://haveibeenpwned.com/) | Direcciones de correo de tu dominio aparecidas en filtraciones de datos | Sí, con prueba de que el dominio es tuyo | Gratis hasta 10 direcciones afectadas en el dominio, suscripción a partir de ahí ([condiciones](https://haveibeenpwned.com/Subscription)) |
| [Google Safe Browsing](https://transparencyreport.google.com/safe-browsing/search) | Si Google marca el sitio como peligroso, según su último análisis | No | Solo dice «marcado o no»; el detalle está en Search Console |
| [MXToolbox DMARC](https://mxtoolbox.com/DMARC.aspx) | Presencia, sintaxis y política del registro DMARC (herramienta SPF al lado) | No | El seguimiento de los informes DMARC en el tiempo es un servicio de pago |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Core Web Vitals medidos en visitantes reales, y prueba de laboratorio | No | Sin datos reales si el sitio recibe muy pocas visitas |

securityheaders.com, citado en la mayoría de las listas de herramientas, no se pudo abrir con nuestras herramientas de verificación el 22 de diciembre de 2026 (página de control antirrobots): como no pudimos releer sus condiciones ese día, no lo describimos. En cuanto a la herramienta de estado de sitios de Google, Google la presenta como una forma de conocer el estado de seguridad actual de una página sin tener que visitarla ([blog de Google Search Central](https://developers.google.com/search/blog/2017/03/updates-to-google-safe-browsings-site)).

## El método en 15 minutos, paso a paso

1. **Anota la dirección exacta de tu sitio**, con y sin «www». Prueba las dos: una versión mal configurada suele pasar desapercibida.
2. **Lanza la auditoría general** en Aevia Security. En un minuto aproximadamente tienes una nota sobre 100 y los principales problemas; el informe completo requiere una cuenta gratuita.
3. **Prueba el cifrado** en SSL Labs. Mira tres cosas: la nota, la fecha de caducidad del certificado y cualquier mención de protocolos antiguos todavía aceptados.
4. **Prueba las cabeceras** en Mozilla HTTP Observatory. La lista de cabeceras ausentes es más útil que la nota; [nuestra guía de cabeceras HTTP](https://security.aevia.services/guides/en-tetes-http) explica cada una.
5. **Busca malware** con Sucuri SiteCheck y luego revisa el estado del sitio en Google Safe Browsing. Una alerta aquí va antes que todo lo demás.
6. **Revisa tu correo** con MXToolbox: un dominio sin SPF ni DMARC puede ser suplantado por un estafador, y tus propios mensajes corren el riesgo de acabar en spam ([nuestra guía DMARC](https://security.aevia.services/guides/dmarc), y [por qué tus correos llegan a spam](/es/blog/mails-arrivent-dans-les-spams)).
7. **Busca credenciales filtradas** en Have I Been Pwned, después de demostrar que el dominio es tuyo. Una dirección profesional encontrada significa una contraseña que cambiar.
8. **Apúntalo todo** en una tabla sencilla: fecha, herramienta, hallazgo, prioridad. En la próxima prueba sabrás si algo ha cambiado.

## Cómo leer los resultados sin ser técnico

Los informes están escritos para técnicos y llenos de jerga. Así se traducen los hallazgos más comunes:

- **Certificado caducado, o que caduca en pocos días**: los navegadores mostrarán un aviso a pantalla completa. Es urgente y suele ser sencillo: tu proveedor de hosting renueva el certificado. Si el navegador ya muestra «No seguro», consulta [nuestro artículo dedicado](/es/blog/site-non-securise-que-faire).
- **Protocolos antiguos aceptados**: el sitio todavía acepta versiones del cifrado consideradas débiles. No es una emergencia, pero pide a tu hosting que las desactive.
- **HSTS ausente**: el navegador todavía puede llegar por HTTP simple antes de ser redirigido. Corrección corta, para este mes.
- **Content-Security-Policy ausente**: nada grave por sí sola, pero es la protección principal contra la inyección de scripts. Requiere pruebas, porque una política demasiado estricta rompe páginas.
- **Sin registro DMARC, o \`p=none\`**: cualquiera puede enviar correos «desde» tu dominio sin ser bloqueado. \`p=none\` observa sin bloquear.
- **Versión de CMS o de plugin desactualizada**: una falla conocida públicamente puede atacar esa versión. Actualiza después de hacer una copia de seguridad.
- **Sitio en una lista negra**: tus visitantes ven un aviso rojo. Consulta [qué hacer si hackearon tu sitio](/es/blog/site-pirate-que-faire).

## Qué corregir primero

| Cuándo | Lo que encontró la prueba | Por qué va en ese lugar |
|---|---|---|
| Esta semana | Sitio marcado por Google Safe Browsing o Sucuri | Tus visitantes están bloqueados o en peligro ahora mismo |
| Esta semana | Certificado caducado, ausente o no válido | Aviso del navegador, formularios expuestos |
| Esta semana | Dirección profesional en una filtración | Contraseña que cambiar y verificación en dos pasos que activar |
| Este mes | Ni SPF ni DMARC | Suplantación de tu dominio por correo |
| Este mes | HSTS ausente, HTTP no redirigido a HTTPS | Primera visita sin cifrar |
| Este mes | CMS, tema o plugins sin actualizar | Fallos conocidos y publicados |
| Conviene tenerlo | Política CSP | Protección fuerte, pero hay que ajustarla página por página |
| Conviene tenerlo | Otras cabeceras (Referrer-Policy, Permissions-Policy) | Mejora real pero modesta |
| Conviene tenerlo | Core Web Vitals lentos | Comodidad y SEO, no seguridad |

## Las trampas que conviene conocer

### Una nota A+ no significa «sitio seguro»

Una nota excelente en cifrado o en cabeceras demuestra que la puerta de entrada está bien ajustada. No dice nada de una contraseña de administración reutilizada, de un plugin abandonado ni de una copia de seguridad inexistente. A la inversa, una nota mediocre en un sitio vitrina sin formulario no es una alerta roja.

### Los falsos positivos existen

Un escáner puede señalar una versión «desactualizada» cuando el proveedor ya corrigió la falla sin cambiar el número, o preocuparse por una cabecera que tu sitio no necesita. Antes de pagar una corrección, contrasta con una segunda herramienta: un hallazgo confirmado por dos herramientas merece atención.

### Prueba solo tu propio sitio

Las herramientas de esta guía se comportan, en lo esencial, como un visitante y leen lo que el sitio muestra a todo el mundo. Pero en cuanto pasas a escáneres de vulnerabilidades que envían peticiones de ataque, probar el sitio de otra persona sin autorización escrita puede constituir un delito. En Francia, el artículo 323-1 del Código Penal ([Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070719/LEGISCTA000006149839/)) castiga el acceso o la permanencia fraudulenta en un sistema informático: tres años de prisión y 100.000 € de multa, según [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/piratage-de-compte). Regla simple: tu propio sitio, o un sitio cuyo dueño haya dado su acuerdo por escrito.

## Cuándo pagarle a alguien

Las herramientas gratuitas encuentran; no corrigen. Recurre a alguien cuando:

- **el sitio está marcado o hackeado**: limpiar sin encontrar la puerta de entrada es exponerse a otro ataque;
- **el sitio cobra pagos o guarda datos de clientes**: una auditoría de código o una prueba de intrusión llega más lejos que cualquier escáner externo;
- **envías correos desde varios servicios** (buzón profesional, tienda en línea, herramienta de newsletter): un DMARC mal configurado bloquea tus propios mensajes;
- **la corrección toca la configuración del servidor** y no tienes ni el acceso ni las ganas de tocarla;
- **no tienes una hora para dedicarle**: es un motivo válido.

## Lo que cuestan las correcciones en Aevia Security

La auditoría es gratuita. Las correcciones se venden por paquete cerrado, sin suscripción:

| Servicio | Precio | Lo que resuelve |
|---|---|---|
| Auditoría de seguridad y rendimiento | Gratis | Nota sobre 100 y principales problemas, sin registro |
| Corrección SSL/TLS | 149 € | Certificado, cadena, protocolos |
| Activación de HSTS | 99 € | HTTPS impuesto al navegador |
| Refuerzo de cabeceras | 199 € | Cabeceras de seguridad que faltan |
| Política CSP | 499 € | Protección contra la inyección de scripts |
| SPF/DKIM/DMARC | 349 € | Autenticación de tus correos |
| Respuesta a una filtración de credenciales | 199 € | Cuentas expuestas que proteger |
| Optimización de Core Web Vitals | 790 € | Velocidad y estabilidad de las páginas |
| Corrección SEO on-page | 290 € | Etiquetas y estructura de las páginas |
| Paquete de refuerzo completo | 1.490 – 2.490 € | Varias correcciones agrupadas, según el sitio |

Los paquetes suponen un acceso estándar (DNS o registrador del dominio, hosting o administración del CMS); si no, se cotiza aparte. El detalle está en la [página de precios de Aevia Security](https://security.aevia.services/pricing).

Si el sitio es demasiado antiguo para repararlo bien, rehacerlo puede costar menos que los parches: Aevia Launch pone un sitio en línea en un plazo de 48 horas, desde 399 € en pago único, con hosting y mantenimiento opcionales (certificado HTTPS, actualizaciones de seguridad) a 20 €/mes, sin permanencia ([precios de Launch](https://launch.aevia.services/pricing)).

**Lanza la auditoría gratuita en [security.aevia.services](https://security.aevia.services/)**: escribe la dirección de tu web y tu correo: la nota y los principales problemas llegan en uno o dos minutos, sin registro. Tendrás la primera línea de tu tabla de prioridades.`,
      faq: [
        {
          q: "¿De verdad se puede probar la seguridad de un sitio web gratis?",
          a: "Sí, para todo lo que se ve desde fuera: certificado, cabeceras, DNS, listas negras, código malicioso visible. Una prueba gratuita no lee ni tu código ni tu administración, así que no sustituye una auditoría de código ni una prueba de intrusión.",
        },
        {
          q: "¿Cuánto tiempo hace falta para probar un sitio?",
          a: "Unos 15 minutos para el método completo de esta guía. La auditoría de Aevia Security, por sí sola, da su nota en unos 60 segundos.",
        },
        {
          q: "¿Puedo probar el sitio de un competidor?",
          a: "Solo con el acuerdo escrito de su dueño. En Francia, el artículo 323-1 del Código Penal castiga el acceso o la permanencia fraudulenta en un sistema informático con tres años de prisión y 100.000 € de multa.",
        },
        {
          q: "¿Una nota A+ significa que mi sitio es seguro?",
          a: "No. Demuestra que el cifrado o las cabeceras están bien configurados, no que tus contraseñas, tus plugins y tus copias de seguridad lo estén.",
        },
        {
          q: "¿Cada cuánto hay que repetir la prueba?",
          a: "Después de cada cambio importante (plugin nuevo, cambio de hosting, rediseño) y al menos una vez por trimestre. Un certificado que caduca no espera a la auditoría anual.",
        },
        {
          q: "¿Cuánto cuesta una corrección si la prueba encuentra un problema?",
          a: "En Aevia Security, desde 99 € para activar HSTS hasta 1.490 – 2.490 € para el paquete de refuerzo completo, a precio cerrado y sin suscripción. La auditoría es gratuita.",
        },
      ],
    },
    de: {
      title: "Website-Sicherheit kostenlos testen: die 15-Minuten-Methode, Werkzeug für Werkzeug",
      metaTitle: "Website-Sicherheit kostenlos testen in 15 Minuten",
      metaDescription:
        "8 kostenlose Werkzeuge, um die Sicherheit Ihrer Website zu testen, die Ergebnisse zu lesen und zu wissen, was zuerst zu beheben ist. In 15 Minuten.",
      excerpt:
        "Acht kostenlose Werkzeuge, geprüft am 22. Dezember 2026, um die Sicherheit Ihrer Website zu testen: die 15-Minuten-Methode für Nicht-Techniker, wie Sie die Ergebnisse lesen, was zuerst zu beheben ist und wann sich eine Fachkraft lohnt.",
      category: "Cybersicherheit",
      content: `Um die Sicherheit Ihrer Website kostenlos zu testen, lassen Sie einige Online-Scanner über Ihre eigene Adresse laufen: ein Gesamtaudit, einen Test der HTTPS-Verschlüsselung, einen Test der HTTP-Header, eine Malware-Suche und eine Prüfung Ihrer E-Mail-Einstellungen. Rechnen Sie mit 15 Minuten, fast immer ohne Registrierung, und ordnen Sie die Funde danach nach Dringlichkeit.

## Das Wichtigste in 30 Sekunden

- **Ein externer Test sieht, was ein Besucher sieht**: Zertifikat, Header, DNS, Sperrlisten, sichtbaren Schadcode in den Seiten. Er liest weder den Code Ihres Servers noch Ihren Administrationsbereich.
- **Acht kostenlose Werkzeuge genügen**, jedes in seinem Bereich; die Tabelle unten zeigt, was jedes prüft, ob es eine Registrierung verlangt und wo seine Grenze liegt.
- **Die Note zählt weniger als die Reihenfolge der Korrekturen**: Sperrlisten, Zertifikat und geleakte Zugangsdaten zuerst, E-Mail und Header danach, der Rest, wenn Zeit bleibt.
- **Testen Sie nur Ihre eigene Website**: Der unbefugte Zugriff auf ein IT-System ist in Frankreich eine Straftat.

---

## Was ein kostenloser Test sieht – und was nicht

Ein Online-Scanner steht dort, wo auch ein Besucher oder ein Bot steht: vor der Haustür. Er liest, was Ihr Server jedem antwortet. Das ist schon viel, aber nicht alles.

| Was ein externer Test sieht | Was er nicht sieht |
|---|---|
| Das HTTPS-Zertifikat, sein Ablaufdatum und die akzeptierten Protokolle | Die Passwörter Ihres Administrationsbereichs und wer sie kennt |
| Die Sicherheits-Header, die der Server sendet | Installierte, aber deaktivierte Plugins, vergessene Dateien auf dem Server |
| Die öffentlichen DNS-Einträge: SPF, DMARC, Mailserver | Eine Hintertür in einer Datei, die keine Seite aufruft |
| Einträge auf Sperrlisten (Google Safe Browsing, PhishTank…) | Ihre Backups: Gibt es sie, und können Sie sie wiederherstellen? |
| In öffentliche Seiten eingeschleuster Schadcode | Schwachstellen in Ihrem Code, die ein Penetrationstest oder ein Code-Review findet |

Sucuri sagt es selbst auf der Seite seines Scanners: Ein Remote-Scanner hat nur begrenzten Zugriff und erkennt nichts auf der Serverseite ([sitecheck.sucuri.net](https://sitecheck.sucuri.net/)). Ein sauberes Ergebnis heißt also „nichts von außen sichtbar“, nicht „gar nichts“. Warum ein umfassenderes Audit wichtig ist, erklärt [unser Artikel zum Sicherheitsaudit einer Website](/de/blog/audit-securite-site-web).

## Die 8 kostenlosen Werkzeuge, geprüft am 22. Dezember 2026

Jedes Werkzeug wurde am 22. Dezember 2026 auf seiner offiziellen Website geöffnet. Bedingungen ändern sich: Lesen Sie sie erneut, bevor Sie sich auf eine Grenze verlassen.

| Werkzeug | Was es prüft | Registrierung? | Grenze, die Sie kennen sollten |
|---|---|---|---|
| [Aevia Security](https://security.aevia.services/) | SSL/TLS-Zertifikat, DNS, HTTP-Header, bekannte Datenlecks der Domain, Core Web Vitals | Nein (eine E-Mail-Adresse, um das Ergebnis zu erhalten) | Ohne Konto: die Note und die wichtigsten Probleme; vollständiger Bericht mit einem kostenlosen Konto. Es ist unser eigenes Werkzeug, bleiben Sie kritisch |
| [Qualys SSL Labs](https://www.ssllabs.com/ssltest/) | HTTPS-Konfiguration im Detail: Zertifikat, Kette, Protokolle, Cipher-Suites | Nein | Prüft nur die Verschlüsselung; ein Kästchen verhindert, dass das Ergebnis auf den öffentlichen Listen der Website erscheint |
| [Mozilla HTTP Observatory](https://developer.mozilla.org/en-US/observatory) | Sicherheits-Header und weitere wichtige Einstellungen | Nein | Höchstens ein neues Ergebnis pro Website alle 60 Sekunden; der Scan-Verlauf jeder Domain ist öffentlich ([FAQ](https://developer.mozilla.org/en-US/observatory/docs/faq)) |
| [Sucuri SiteCheck](https://sitecheck.sucuri.net/) | Bekannte Malware, Sperrlisten, veraltete Software, Fehler | Nein | Remote-Scanner: sieht nichts auf der Serverseite |
| [Have I Been Pwned](https://haveibeenpwned.com/) | E-Mail-Adressen Ihrer Domain, die in Datenlecks aufgetaucht sind | Ja, mit Nachweis, dass die Domain Ihnen gehört | Kostenlos bis 10 betroffene Adressen auf der Domain, darüber Abonnement ([Bedingungen](https://haveibeenpwned.com/Subscription)) |
| [Google Safe Browsing](https://transparencyreport.google.com/safe-browsing/search) | Ob Google die Website nach seiner letzten Analyse als gefährlich markiert | Nein | Sagt nur „markiert oder nicht“; Details stehen in der Search Console |
| [MXToolbox DMARC](https://mxtoolbox.com/DMARC.aspx) | Vorhandensein, Syntax und Richtlinie des DMARC-Eintrags (SPF-Werkzeug daneben) | Nein | Die Auswertung von DMARC-Berichten über längere Zeit ist ein kostenpflichtiger Dienst |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Core Web Vitals, gemessen bei echten Besuchern, plus Labortest | Nein | Keine echten Nutzerdaten, wenn die Website zu wenige Besuche hat |

securityheaders.com, das in den meisten Werkzeuglisten steht, ließ sich am 22. Dezember 2026 mit unseren Prüfwerkzeugen nicht öffnen (Anti-Bot-Seite): Da wir seine Bedingungen an diesem Tag nicht nachlesen konnten, beschreiben wir es nicht. Das Statuswerkzeug von Google wiederum stellt Google selbst als Möglichkeit vor, den aktuellen Sicherheitsstatus einer Seite zu prüfen, ohne sie besuchen zu müssen ([Blog von Google Search Central](https://developers.google.com/search/blog/2017/03/updates-to-google-safe-browsings-site)).

## Die Methode in 15 Minuten, Schritt für Schritt

1. **Notieren Sie die genaue Adresse Ihrer Website**, mit und ohne „www“. Testen Sie beide: Eine falsch konfigurierte Variante bleibt oft unbemerkt.
2. **Starten Sie das Gesamtaudit** bei Aevia Security. In etwa einer Minute haben Sie eine Note von maximal 100 Punkten und die wichtigsten Probleme; für den vollständigen Bericht brauchen Sie ein kostenloses Konto.
3. **Testen Sie die Verschlüsselung** bei SSL Labs. Achten Sie auf drei Dinge: die Note, das Ablaufdatum des Zertifikats und Hinweise auf alte, noch akzeptierte Protokolle.
4. **Testen Sie die Header** beim Mozilla HTTP Observatory. Die Liste der fehlenden Header ist nützlicher als die Note; [unser Leitfaden zu HTTP-Headern](https://security.aevia.services/guides/en-tetes-http) erklärt jeden einzelnen.
5. **Suchen Sie nach Malware** mit Sucuri SiteCheck und prüfen Sie dann den Status der Website bei Google Safe Browsing. Eine Markierung hier geht allem anderen vor.
6. **Prüfen Sie Ihre E-Mail-Einstellungen** mit MXToolbox: Eine Domain ohne SPF und DMARC kann von Betrügern missbraucht werden, und Ihre eigenen Nachrichten laufen Gefahr, im Spam zu landen ([unser DMARC-Leitfaden](https://security.aevia.services/guides/dmarc) und [warum Ihre E-Mails im Spam landen](/de/blog/mails-arrivent-dans-les-spams)).
7. **Suchen Sie nach geleakten Zugangsdaten** bei Have I Been Pwned, nachdem Sie nachgewiesen haben, dass die Domain Ihnen gehört. Eine gefundene geschäftliche Adresse bedeutet: Passwort ändern.
8. **Notieren Sie alles** in einer einfachen Tabelle: Datum, Werkzeug, Befund, Priorität. Beim nächsten Test wissen Sie, ob sich etwas bewegt hat.

## Ergebnisse lesen, ohne Techniker zu sein

Die Berichte sind für Techniker geschrieben und voller Fachbegriffe. So übersetzen Sie die häufigsten Befunde:

- **Zertifikat abgelaufen oder läuft in wenigen Tagen ab**: Browser zeigen eine ganzseitige Warnung. Das ist dringend und meist einfach: Ihr Hoster erneuert das Zertifikat. Zeigt der Browser bereits „Nicht sicher“, lesen Sie [unseren Artikel dazu](/de/blog/site-non-securise-que-faire).
- **Alte Protokolle akzeptiert**: Die Website akzeptiert noch Verschlüsselungsversionen, die als schwach gelten. Kein Notfall, aber lassen Sie sie von Ihrem Hoster abschalten.
- **HSTS fehlt**: Der Browser kann noch über einfaches HTTP ankommen, bevor er umgeleitet wird. Eine kurze Korrektur, diesen Monat zu erledigen.
- **Content-Security-Policy fehlt**: Allein nicht dramatisch, aber der wichtigste Schutz gegen eingeschleuste Skripte. Sie muss getestet werden, denn eine zu strenge Richtlinie macht Seiten kaputt.
- **Kein DMARC-Eintrag oder \`p=none\`**: Jeder kann E-Mails „von“ Ihrer Domain senden, ohne blockiert zu werden. \`p=none\` beobachtet nur, ohne zu blockieren.
- **Veraltete CMS- oder Plugin-Version**: Eine öffentlich bekannte Schwachstelle kann genau diese Version treffen. Aktualisieren Sie nach einem Backup.
- **Website auf einer Sperrliste**: Ihre Besucher sehen eine rote Warnung. Lesen Sie, [was zu tun ist, wenn Ihre Website gehackt wurde](/de/blog/site-pirate-que-faire).

## Was zuerst beheben

| Wann | Was der Test gefunden hat | Warum dieser Platz |
|---|---|---|
| Diese Woche | Website von Google Safe Browsing oder Sucuri markiert | Ihre Besucher sind jetzt blockiert oder gefährdet |
| Diese Woche | Zertifikat abgelaufen, fehlend oder ungültig | Browserwarnung, ungeschützte Formulare |
| Diese Woche | Geschäftliche Adresse in einem Datenleck | Passwort ändern und Zwei-Faktor-Authentifizierung aktivieren |
| Diesen Monat | Weder SPF noch DMARC | Missbrauch Ihrer Domain per E-Mail |
| Diesen Monat | HSTS fehlt, HTTP nicht auf HTTPS umgeleitet | Erster Besuch unverschlüsselt |
| Diesen Monat | CMS, Theme oder Plugins nicht aktuell | Bekannte, veröffentlichte Schwachstellen |
| Gut zu haben | CSP-Richtlinie | Starker Schutz, aber Seite für Seite einzustellen |
| Gut zu haben | Weitere Header (Referrer-Policy, Permissions-Policy) | Echter, aber bescheidener Gewinn |
| Gut zu haben | Langsame Core Web Vitals | Komfort und SEO, nicht Sicherheit |

## Fallen, die Sie kennen sollten

### Eine A+-Note heißt nicht „sichere Website“

Eine Bestnote bei Verschlüsselung oder Headern beweist, dass die Eingangstür gut eingestellt ist. Sie sagt nichts über ein wiederverwendetes Admin-Passwort, ein verwaistes Plugin oder ein fehlendes Backup. Umgekehrt ist eine mittelmäßige Note bei einer einfachen Firmenwebsite ohne Formular kein Alarmsignal.

### Fehlalarme gibt es

Ein Scanner kann eine „veraltete“ Version melden, obwohl der Hoster die Lücke ohne neue Versionsnummer geschlossen hat, oder einen Header anmahnen, den Ihre Website nicht braucht. Bevor Sie für eine Korrektur bezahlen, prüfen Sie mit einem zweiten Werkzeug gegen: Ein Befund, den zwei Werkzeuge bestätigen, verdient Aufmerksamkeit.

### Testen Sie nur Ihre eigene Website

Die Werkzeuge in diesem Leitfaden verhalten sich im Wesentlichen wie ein Besucher und lesen, was die Website allen zeigt. Sobald Sie aber zu Schwachstellenscannern übergehen, die Angriffsanfragen senden, kann das Testen einer fremden Website ohne schriftliche Erlaubnis eine Straftat sein. In Frankreich bestraft Artikel 323-1 des Strafgesetzbuchs ([Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070719/LEGISCTA000006149839/)) das unbefugte Eindringen oder Verbleiben in einem IT-System: drei Jahre Haft und 100.000 € Geldstrafe, laut [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/piratage-de-compte). Einfache Regel: Ihre eigene Website oder eine Website, deren Eigentümer schriftlich zugestimmt hat.

## Wann sich eine Fachkraft lohnt

Kostenlose Werkzeuge finden; sie beheben nicht. Holen Sie Hilfe, wenn:

- **die Website markiert oder gehackt ist**: Wer aufräumt, ohne die Einstiegsstelle zu finden, wird erneut gehackt;
- **die Website Zahlungen annimmt oder Kundendaten speichert**: Ein Code-Audit oder ein Penetrationstest geht weiter als jeder externe Scanner;
- **Sie E-Mails über mehrere Dienste versenden** (geschäftliches Postfach, Onlineshop, Newsletter-Werkzeug): Ein falsch eingestelltes DMARC blockiert Ihre eigenen Nachrichten;
- **die Korrektur die Serverkonfiguration betrifft** und Sie weder den Zugang noch die Lust haben, daran etwas zu ändern;
- **Sie keine Stunde dafür übrig haben**: Das ist ein berechtigter Grund.

## Was die Korrekturen bei Aevia Security kosten

Das Audit ist kostenlos. Korrekturen werden als Pauschalpakete verkauft, ohne Abonnement:

| Leistung | Preis | Was sie löst |
|---|---|---|
| Sicherheits- und Performance-Audit | Kostenlos | Note von maximal 100 Punkten und wichtigste Probleme, ohne Registrierung |
| SSL/TLS-Korrektur | 149 € | Zertifikat, Kette, Protokolle |
| HSTS-Aktivierung | 99 € | HTTPS für den Browser erzwungen |
| Header-Härtung | 199 € | Fehlende Sicherheits-Header |
| CSP-Richtlinie | 499 € | Schutz gegen eingeschleuste Skripte |
| SPF/DKIM/DMARC | 349 € | Authentifizierung Ihrer E-Mails |
| Reaktion auf ein Leck von Zugangsdaten | 199 € | Betroffene Konten absichern |
| Core-Web-Vitals-Optimierung | 790 € | Geschwindigkeit und Stabilität der Seiten |
| On-Page-SEO-Korrektur | 290 € | Tags und Seitenstruktur |
| Komplettes Härtungspaket | 1.490 – 2.490 € | Mehrere Korrekturen gebündelt, je nach Website |

Die Pakete setzen einen Standardzugang voraus (DNS oder Domain-Registrar, Hosting oder CMS-Administration); andernfalls gibt es ein individuelles Angebot. Details finden Sie auf der [Preisseite von Aevia Security](https://security.aevia.services/pricing).

Ist die Website zu alt für eine saubere Reparatur, kann ein Neuaufbau weniger kosten als Flickwerk: Aevia Launch stellt eine Website innerhalb von 48 Stunden online, ab 399 € als Einmalzahlung, mit optionalem Hosting und Wartung (HTTPS-Zertifikat, Sicherheitsupdates) für 20 €/Monat, ohne Mindestlaufzeit ([Preise von Launch](https://launch.aevia.services/pricing)).

**Starten Sie das kostenlose Audit auf [security.aevia.services](https://security.aevia.services/)**: Geben Sie die Adresse Ihrer Website und Ihre E-Mail-Adresse ein: Die Note und die wichtigsten Probleme kommen in ein bis zwei Minuten, ohne Registrierung. Damit haben Sie die erste Zeile Ihrer Prioritätentabelle.`,
      faq: [
        {
          q: "Kann man die Sicherheit einer Website wirklich kostenlos testen?",
          a: "Ja, für alles, was von außen sichtbar ist: Zertifikat, Header, DNS, Sperrlisten, sichtbarer Schadcode. Ein kostenloser Test liest weder Ihren Code noch Ihre Administration und ersetzt daher kein Code-Audit und keinen Penetrationstest.",
        },
        {
          q: "Wie lange dauert der Test einer Website?",
          a: "Etwa 15 Minuten für die vollständige Methode in diesem Leitfaden. Das Audit von Aevia Security allein liefert seine Note in etwa 60 Sekunden.",
        },
        {
          q: "Darf ich die Website eines Mitbewerbers testen?",
          a: "Nur mit schriftlicher Zustimmung des Eigentümers. In Frankreich bestraft Artikel 323-1 des Strafgesetzbuchs das unbefugte Eindringen oder Verbleiben in einem IT-System mit drei Jahren Haft und 100.000 € Geldstrafe.",
        },
        {
          q: "Bedeutet eine A+-Note, dass meine Website sicher ist?",
          a: "Nein. Sie beweist, dass Verschlüsselung oder Header gut eingestellt sind, nicht aber Ihre Passwörter, Plugins und Backups.",
        },
        {
          q: "Wie oft sollte man den Test wiederholen?",
          a: "Nach jeder größeren Änderung (neues Plugin, neuer Hoster, Relaunch) und mindestens einmal pro Quartal. Ein ablaufendes Zertifikat wartet nicht auf das jährliche Audit.",
        },
        {
          q: "Was kostet eine Korrektur, wenn der Test ein Problem findet?",
          a: "Bei Aevia Security von 99 € für die Aktivierung von HSTS bis 1.490 – 2.490 € für das komplette Härtungspaket, pauschal und ohne Abonnement. Das Audit selbst ist kostenlos.",
        },
      ],
    },
    pt: {
      title: "Como testar a segurança do seu site de graça: o método em 15 minutos, ferramenta por ferramenta",
      metaTitle: "Testar a segurança do seu site de graça em 15 minutos",
      metaDescription:
        "8 ferramentas gratuitas para testar a segurança do seu site, ler os resultados e saber o que corrigir primeiro. Método passo a passo em 15 minutos.",
      excerpt:
        "Oito ferramentas gratuitas verificadas em 22 de dezembro de 2026 para testar a segurança do seu site, o método em 15 minutos para quem não é técnico, como ler os resultados, o que corrigir primeiro e quando pagar alguém.",
      category: "Cibersegurança",
      content: `Para testar a segurança do seu site de graça, basta passar alguns scanners online no seu próprio endereço: uma auditoria geral, um teste da criptografia HTTPS, um teste dos cabeçalhos HTTP, uma busca por malware e uma verificação do e-mail. Reserve 15 minutos, quase sempre sem cadastro, e depois organize o que for encontrado por urgência.

## O essencial em 30 segundos

- **Um teste externo vê o que um visitante vê**: certificado, cabeçalhos, DNS, listas de bloqueio, código malicioso visível nas páginas. Ele não lê nem o código do seu servidor nem o seu painel de administração.
- **Oito ferramentas gratuitas bastam**, cada uma na sua área; a tabela abaixo mostra o que cada uma verifica, se pede cadastro e qual é o limite dela.
- **A nota importa menos que a ordem das correções**: listas de bloqueio, certificado e credenciais vazadas primeiro, e-mail e cabeçalhos depois, o resto quando houver tempo.
- **Teste apenas o seu próprio site**: o acesso fraudulento a um sistema informático é crime na França.

---

## O que um teste gratuito vê, e o que ele não vê

Um scanner online fica onde fica um visitante ou um robô: na porta de entrada. Ele lê o que o seu servidor responde a qualquer pessoa. Já é muito, mas não é tudo.

| O que um teste externo vê | O que ele não vê |
|---|---|
| O certificado HTTPS, a data de validade e os protocolos aceitos | As senhas do seu painel de administração, e quem as conhece |
| Os cabeçalhos de segurança enviados pelo servidor | Plugins instalados mas desativados, arquivos esquecidos no servidor |
| Os registros DNS públicos: SPF, DMARC, servidores de e-mail | Uma porta dos fundos escondida em um arquivo que nenhuma página chama |
| Os alertas em listas de bloqueio (Google Safe Browsing, PhishTank…) | Os seus backups: eles existem, e você sabe restaurá-los? |
| O código malicioso injetado nas páginas públicas | As falhas do seu código, que um teste de invasão ou uma revisão encontra |

A própria Sucuri diz isso na página do scanner: um scanner remoto tem acesso limitado e não detecta nada do lado do servidor ([sitecheck.sucuri.net](https://sitecheck.sucuri.net/)). Um resultado limpo significa "nada visível de fora", e não "nada de nada". Para entender por que uma auditoria mais completa importa, veja [nosso artigo sobre auditoria de segurança de site](/pt/blog/audit-securite-site-web).

## As 8 ferramentas gratuitas, verificadas em 22 de dezembro de 2026

Cada ferramenta foi aberta no site oficial em 22 de dezembro de 2026. As condições mudam: releia antes de confiar em um limite.

| Ferramenta | O que verifica | Cadastro? | Limite a conhecer |
|---|---|---|---|
| [Aevia Security](https://security.aevia.services/) | Certificado SSL/TLS, DNS, cabeçalhos HTTP, vazamentos de dados conhecidos do domínio, Core Web Vitals | Não (um e-mail para receber o resultado) | Sem conta: a nota e os principais problemas; relatório completo com uma conta gratuita. É a nossa ferramenta, mantenha o olhar crítico |
| [Qualys SSL Labs](https://www.ssllabs.com/ssltest/) | Configuração HTTPS a fundo: certificado, cadeia, protocolos, conjuntos de cifras | Não | Só olha a criptografia; uma caixa evita mostrar o resultado nos quadros públicos do site |
| [Mozilla HTTP Observatory](https://developer.mozilla.org/en-US/observatory) | Cabeçalhos HTTP de segurança e outras configurações importantes | Não | No máximo um resultado novo por site a cada 60 segundos; o histórico de análises de cada domínio é público ([FAQ](https://developer.mozilla.org/en-US/observatory/docs/faq)) |
| [Sucuri SiteCheck](https://sitecheck.sucuri.net/) | Malware conhecido, listas de bloqueio, software desatualizado, erros | Não | Scanner remoto: não vê nada do lado do servidor |
| [Have I Been Pwned](https://haveibeenpwned.com/) | Endereços de e-mail do seu domínio que apareceram em vazamentos de dados | Sim, com prova de que o domínio é seu | Grátis até 10 endereços afetados no domínio, assinatura acima disso ([condições](https://haveibeenpwned.com/Subscription)) |
| [Google Safe Browsing](https://transparencyreport.google.com/safe-browsing/search) | Se o Google marca o site como perigoso, segundo a análise mais recente | Não | Só diz "marcado ou não"; os detalhes ficam no Search Console |
| [MXToolbox DMARC](https://mxtoolbox.com/DMARC.aspx) | Presença, sintaxe e política do registro DMARC (ferramenta SPF ao lado) | Não | O acompanhamento dos relatórios DMARC ao longo do tempo é um serviço pago |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Core Web Vitals medidos com visitantes reais, e teste de laboratório | Não | Sem dados reais se o site receber poucas visitas |

O securityheaders.com, citado na maioria das listas de ferramentas, não pôde ser aberto pelas nossas ferramentas de verificação em 22 de dezembro de 2026 (página de bloqueio antirrobô): como não conseguimos reler as condições naquele dia, não o descrevemos. Já a ferramenta de status de sites do Google é apresentada pelo próprio Google como uma forma de saber o status de segurança atual de uma página sem precisar visitá-la ([blog do Google Search Central](https://developers.google.com/search/blog/2017/03/updates-to-google-safe-browsings-site)).

## O método em 15 minutos, passo a passo

1. **Anote o endereço exato do seu site**, com e sem "www". Teste os dois: uma versão mal configurada costuma passar despercebida.
2. **Rode a auditoria geral** no Aevia Security. Em cerca de um minuto você tem uma nota de até 100 e os principais problemas; o relatório completo exige uma conta gratuita.
3. **Teste a criptografia** no SSL Labs. Observe três coisas: a nota, a data de validade do certificado e qualquer menção a protocolos antigos ainda aceitos.
4. **Teste os cabeçalhos** no Mozilla HTTP Observatory. A lista de cabeçalhos ausentes é mais útil que a nota; [nosso guia de cabeçalhos HTTP](https://security.aevia.services/guides/en-tetes-http) explica cada um.
5. **Procure malware** com o Sucuri SiteCheck e depois confira o status do site no Google Safe Browsing. Um alerta aqui vem antes de todo o resto.
6. **Verifique o seu e-mail** com o MXToolbox: um domínio sem SPF nem DMARC pode ser usado por golpistas, e as suas próprias mensagens correm o risco de cair no spam ([nosso guia DMARC](https://security.aevia.services/guides/dmarc) e [por que seus e-mails caem no spam](/pt/blog/mails-arrivent-dans-les-spams)).
7. **Procure credenciais vazadas** no Have I Been Pwned, depois de provar que o domínio é seu. Um endereço profissional encontrado significa uma senha a trocar.
8. **Anote tudo** em uma tabela simples: data, ferramenta, constatação, prioridade. No próximo teste, você vai saber se algo mudou.

## Como ler os resultados sem ser técnico

Os relatórios são escritos para técnicos e cheios de jargão. Veja como traduzir as constatações mais comuns:

- **Certificado vencido, ou vencendo em poucos dias**: os navegadores vão mostrar um aviso em tela cheia. É urgente e costuma ser simples: a sua hospedagem renova o certificado. Se o navegador já mostra "Não seguro", veja [nosso artigo sobre o assunto](/pt/blog/site-non-securise-que-faire).
- **Protocolos antigos aceitos**: o site ainda aceita versões de criptografia consideradas fracas. Não é emergência, mas peça à sua hospedagem para desativá-las.
- **HSTS ausente**: o navegador ainda pode chegar por HTTP simples antes de ser redirecionado. Correção rápida, para fazer neste mês.
- **Content-Security-Policy ausente**: nada dramático sozinha, mas é a principal proteção contra injeção de scripts. Exige testes, porque uma política rígida demais quebra páginas.
- **Sem registro DMARC, ou \`p=none\`**: qualquer pessoa pode enviar e-mails "em nome" do seu domínio sem ser bloqueada. \`p=none\` observa sem bloquear.
- **Versão de CMS ou de plugin desatualizada**: uma falha conhecida publicamente pode atingir essa versão. Atualize depois de fazer um backup.
- **Site em uma lista de bloqueio**: seus visitantes veem um aviso vermelho. Veja [o que fazer se o seu site foi hackeado](/pt/blog/site-pirate-que-faire).

## O que corrigir primeiro

| Quando | O que o teste encontrou | Por que fica nessa posição |
|---|---|---|
| Esta semana | Site marcado pelo Google Safe Browsing ou pela Sucuri | Seus visitantes estão bloqueados ou em risco agora |
| Esta semana | Certificado vencido, ausente ou inválido | Aviso do navegador, formulários expostos |
| Esta semana | Endereço profissional em um vazamento | Senha a trocar e verificação em duas etapas a ativar |
| Este mês | Nem SPF nem DMARC | Uso indevido do seu domínio por e-mail |
| Este mês | HSTS ausente, HTTP não redirecionado para HTTPS | Primeira visita sem criptografia |
| Este mês | CMS, tema ou plugins desatualizados | Falhas conhecidas e publicadas |
| Bom ter | Política CSP | Proteção forte, mas precisa ser ajustada página por página |
| Bom ter | Outros cabeçalhos (Referrer-Policy, Permissions-Policy) | Ganho real, porém modesto |
| Bom ter | Core Web Vitals lentos | Conforto e SEO, não segurança |

## As armadilhas que você precisa conhecer

### Uma nota A+ não quer dizer "site seguro"

Uma nota excelente em criptografia ou cabeçalhos prova que a porta de entrada está bem ajustada. Ela não diz nada sobre uma senha de administração reutilizada, um plugin abandonado ou um backup inexistente. Por outro lado, uma nota mediana em um site institucional sem formulário não é um alerta vermelho.

### Falsos positivos existem

Um scanner pode apontar uma versão "desatualizada" quando a hospedagem já corrigiu a falha sem mudar o número, ou se preocupar com um cabeçalho de que o seu site não precisa. Antes de pagar por uma correção, confira com uma segunda ferramenta: uma constatação confirmada por duas ferramentas merece atenção.

### Teste apenas o seu próprio site

As ferramentas deste guia se comportam, no essencial, como um visitante e leem o que o site mostra a todos. Mas quando você passa para scanners de vulnerabilidades que enviam requisições de ataque, testar o site de outra pessoa sem autorização por escrito pode ser crime. Na França, o artigo 323-1 do Código Penal ([Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070719/LEGISCTA000006149839/)) pune quem acessa ou permanece de forma fraudulenta em um sistema informático: três anos de prisão e multa de 100.000 €, segundo o [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/piratage-de-compte). Regra simples: o seu próprio site, ou um site cujo dono tenha concordado por escrito.

## Quando pagar alguém

As ferramentas gratuitas encontram; elas não corrigem. Chame alguém quando:

- **o site estiver marcado ou hackeado**: limpar sem achar a porta de entrada é ser hackeado de novo;
- **o site recebe pagamentos ou guarda dados de clientes**: uma auditoria de código ou um teste de invasão vai além de qualquer scanner externo;
- **você envia e-mails por vários serviços** (caixa profissional, loja virtual, ferramenta de newsletter): um DMARC mal configurado bloqueia as suas próprias mensagens;
- **a correção mexe na configuração do servidor** e você não tem nem o acesso nem a vontade de mexer nisso;
- **você não tem uma hora para dedicar a isso**: é um motivo válido.

## Quanto custam as correções no Aevia Security

A auditoria é gratuita. As correções são vendidas em pacotes fechados, sem assinatura:

| Serviço | Preço | O que resolve |
|---|---|---|
| Auditoria de segurança e desempenho | Grátis | Nota de até 100 e principais problemas, sem cadastro |
| Correção SSL/TLS | 149 € | Certificado, cadeia, protocolos |
| Ativação de HSTS | 99 € | HTTPS imposto ao navegador |
| Reforço dos cabeçalhos | 199 € | Cabeçalhos de segurança ausentes |
| Política CSP | 499 € | Proteção contra injeção de scripts |
| SPF/DKIM/DMARC | 349 € | Autenticação dos seus e-mails |
| Resposta a um vazamento de credenciais | 199 € | Contas expostas a proteger |
| Otimização de Core Web Vitals | 790 € | Velocidade e estabilidade das páginas |
| Correção de SEO on-page | 290 € | Tags e estrutura das páginas |
| Pacote de reforço completo | 1.490 – 2.490 € | Várias correções agrupadas, conforme o site |

Os pacotes pressupõem um acesso padrão (DNS ou registrador do domínio, hospedagem ou administração do CMS); caso contrário, é feito um orçamento. Os detalhes estão na [página de preços do Aevia Security](https://security.aevia.services/pricing).

Se o site for antigo demais para ser consertado direito, refazê-lo pode custar menos que remendos: o Aevia Launch coloca um site no ar em até 48 horas, a partir de 399 € em pagamento único, com hospedagem e manutenção opcionais (certificado HTTPS, atualizações de segurança) por 20 €/mês, sem fidelidade ([preços do Launch](https://launch.aevia.services/pricing)).

**Rode a auditoria gratuita em [security.aevia.services](https://security.aevia.services/)**: digite o endereço do seu site e o seu e-mail: a nota e os principais problemas chegam em um a dois minutos, sem cadastro. Você terá a primeira linha da sua tabela de prioridades.`,
      faq: [
        {
          q: "Dá mesmo para testar a segurança de um site de graça?",
          a: "Sim, para tudo o que se vê de fora: certificado, cabeçalhos, DNS, listas de bloqueio, código malicioso visível. Um teste gratuito não lê nem o seu código nem a sua administração, então não substitui uma auditoria de código ou um teste de invasão.",
        },
        {
          q: "Quanto tempo leva para testar um site?",
          a: "Cerca de 15 minutos para o método completo deste guia. A auditoria do Aevia Security, sozinha, dá a nota em cerca de 60 segundos.",
        },
        {
          q: "Posso testar o site de um concorrente?",
          a: "Só com a autorização por escrito do dono. Na França, o artigo 323-1 do Código Penal pune o acesso ou a permanência fraudulenta em um sistema informático com três anos de prisão e multa de 100.000 €.",
        },
        {
          q: "Uma nota A+ quer dizer que o meu site é seguro?",
          a: "Não. Ela prova que a criptografia ou os cabeçalhos estão bem configurados, não que as suas senhas, os seus plugins e os seus backups estejam.",
        },
        {
          q: "Com que frequência devo refazer o teste?",
          a: "Depois de cada mudança importante (plugin novo, troca de hospedagem, reformulação) e pelo menos uma vez por trimestre. Um certificado que vence não espera a auditoria anual.",
        },
        {
          q: "Quanto custa uma correção se o teste encontrar um problema?",
          a: "No Aevia Security, de 99 € para ativar o HSTS até 1.490 – 2.490 € para o pacote de reforço completo, com preço fechado e sem assinatura. A auditoria em si é gratuita.",
        },
      ],
    },
  },
};
