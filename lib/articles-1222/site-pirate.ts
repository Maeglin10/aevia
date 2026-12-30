import type { BlogPost } from "../blog-posts";

/*
  Article du 22/12/2026 — requête visée : « mon site a été piraté : que faire »
  (secondaires relevées par la saisie semi-automatique de Google le 22/12 :
  « site WordPress piraté que faire », « site WordPress piraté redirection »,
  « nettoyer site WordPress piraté », « urgence site WordPress piraté »,
  « mon site internet a été piraté »). Aucun volume : on n'en a pas.

  Angle : la check-list d'un commerçant, dans l'ordre — 30 premières minutes,
  24 premières heures, jours suivants (Google), obligations, prévention.

  Sources relues le 22/12/2026 :
  - https://wordpress.org/documentation/article/faq-my-site-was-hacked/
    (« FAQ My site was hacked », mis à jour le 26/07/2026) : documenter d'abord
    (ce qu'on voit, l'heure, les changements récents) ; scanner aussi
    l'ordinateur local (des chevaux de Troie y récupèrent les accès FTP et
    /wp-admin) ; vérifier auprès de l'hébergeur (mutualisé : d'autres sites
    touchés) ; changer TOUS les accès (FTP/SFTP, wp-admin, panneau de
    l'hébergeur, MySQL) ; double authentification ; nouvelles clés secrètes
    dans wp-config pour déconnecter tout le monde ; prendre un dernier
    instantané même infecté avant de nettoyer ; remplacer /wp-admin et
    /wp-includes par la même version via FTP/SFTP, pas par le réinstalleur
    de l'admin (il écrase sans retirer les fichiers ajoutés) ; surveiller
    .htaccess, index.php, header.php, footer.php ; mettre à jour (« Older
    versions are more prone to hacks ») ; changer les mots de passe une
    seconde fois une fois le site propre.
    NON repris : « Google blacklist 9 500 à 10 000 sites par jour » (chiffre
    de seconde main, sans source primaire Google).
  - https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/defiguration-de-site-internet
    (« Défiguration de site Internet, que faire ? ») : conserver les journaux,
    photographier l'écran ; copie des machines ; notifier la CNIL en cas de
    violation de données présentant un risque ; trouver le vecteur
    d'intrusion ; plainte au commissariat, à la gendarmerie ou par écrit au
    procureur de la République, avec les preuves ; corriger, mettre à jour,
    changer tous les mots de passe avant remise en ligne ; contacter
    l'hébergeur ; se faire aider par un professionnel via le diagnostic.
    Infractions : articles 323-1 à 323-7 du Code pénal (STAD). Les peines et
    amendes pénales ne sont PAS reprises.
  - https://17cyber.gouv.fr/ : service « proposé par la Police Nationale, la
    Gendarmerie Nationale et Cybermalveillance.gouv.fr », diagnostic par
    questionnaire et recommandations par menace.
  - https://support.google.com/webmasters/answer/9044101 (rapport
    « Problèmes de sécurité ») : types (contenu piraté, logiciels malveillants
    et indésirables, ingénierie sociale) ; corriger sur tout le site ;
    « Demander un examen » en expliquant le problème, les mesures et les
    résultats ; délai « plusieurs jours, voire plusieurs semaines » ; e-mail
    à la réception et à la fin ; ne pas renvoyer de demande avant la réponse,
    une demande pour un site non corrigé ralentit la suivante et peut faire
    marquer le site « récidiviste ». Libellés relus dans l'aide localisée :
    es-419 « Problemas de seguridad » / « Solicitar revisión » ; de
    « Sicherheitsprobleme » / « Überprüfung anfordern » ; pt-BR « Relatório
    de problemas de segurança » / « Solicitar revisão ».
  - https://www.cnil.fr/fr/services-en-ligne/notifier-une-violation-de-donnees-personnelles
    (l'ancienne adresse /fr/notifier-une-violation-de-donnees-personnelles
    redirige ici) : notifier « dans les meilleurs délais », notification
    initiale possible dans les 72 heures, motifs à donner au-delà,
    complément ensuite ; article 33 du RGPD (CNIL), article 34 (personnes
    concernées en cas de risque élevé) ; documenter l'incident en interne
    dans tous les cas. AUCUN montant d'amende CNIL cité.

  Faits Aevia (brief du lot 22/12, grilles de prix) : audit gratuit sans
  inscription en ~60 s ; Réponse à une fuite d'identifiants 199 € ;
  Durcissement des en-têtes 199 € ; Pack durcissement complet 1 490–2 490 € ;
  forfaits pour un accès standard, sinon devis ; Launch hébergement et
  maintenance 20 €/mois (hébergement, HTTPS, mises à jour de sécurité,
  corrections), sans engagement. Aevia ne NETTOIE PAS un site piraté : ce
  n'est pas dans la grille, l'article le dit.
  Aucune statistique, aucun client, aucun avis.
*/
export const SITE_PIRATE: BlogPost = {
  slug: "site-pirate-que-faire",
  title: "Mon site a été piraté : que faire ? La check-list heure par heure d'un commerçant",
  metaTitle: "Site piraté : que faire ? La check-list heure par heure",
  metaDescription:
    "Site piraté ? La check-list d'un commerçant, dans l'ordre : preuves, mots de passe, nettoyage, avertissement Google, plainte et CNIL.",
  excerpt:
    "Votre site a été piraté : ce qu'il faut faire dans les 30 premières minutes (copie, mots de passe, hébergeur), comment nettoyer ou restaurer, sortir de la liste noire de Google, porter plainte et prévenir la CNIL, avec un tableau symptôme par symptôme.",
  date: "2026-12-22",
  readingTime: "8 min",
  category: "Cybersécurité",
  content: `Votre site a été piraté ? Dans la première demi-heure, ne supprimez rien : faites une copie de tout pour la preuve, changez vos mots de passe depuis un appareil sain, activez la double authentification et prévenez votre hébergeur. Ensuite seulement, restaurez une sauvegarde saine ou nettoyez, demandez à Google de retirer son avertissement, portez plainte et, si des données de clients ont fuité, notifiez la CNIL, si possible dans les 72 heures.

## À retenir en 30 secondes

- **Ne pas tout effacer** : un site effacé dans la panique, c'est la preuve perdue et la porte d'entrée jamais trouvée.
- **Les mots de passe se changent depuis un appareil sain** : si l'ordinateur qui sert à gérer le site est infecté, les nouveaux mots de passe partent directement chez l'attaquant.
- **Restaurer n'est pas réparer** : une sauvegarde saine ramène le site d'avant, avec la même faille, tant qu'elle n'est pas corrigée.
- **Google retire son avertissement sur demande**, depuis la Search Console, une fois tout le site corrigé.
- **Données personnelles touchées** : notification à la CNIL, si possible dans les 72 heures (article 33 du RGPD).

---

## Les 30 premières minutes : ne rien aggraver

Le réflexe naturel est de tout supprimer et de tout réinstaller. C'est le pire : vous effacez la trace de ce qui s'est passé, et l'attaquant revient par la même porte. Dans l'ordre :

1. **Notez ce que vous voyez, et l'heure.** Qu'est-ce qui vous fait dire que le site est piraté ? Depuis quand ? Qu'avez-vous changé récemment : une extension installée, un thème modifié ? La [documentation officielle de WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/) en fait la toute première étape : c'est la base de votre rapport d'incident.
2. **Gardez une copie pour la preuve.** Captures d'écran datées, copie des fichiers et de la base de données, journaux du serveur (votre hébergeur peut vous les fournir). La [fiche « Défiguration de site Internet, que faire ? »](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/defiguration-de-site-internet) de Cybermalveillance.gouv.fr demande de conserver les journaux et de photographier l'écran au besoin.
3. **Changez les mots de passe depuis un appareil sain.** WordPress rappelle que l'attaque commence souvent sur l'ordinateur de l'administrateur, où un logiciel espion récupère les accès FTP ou d'administration. Passez un antivirus complet, ou prenez un autre appareil. Changez tout : administration du site, espace client de l'hébergeur, FTP ou SFTP, base de données, messagerie liée au site, compte du nom de domaine. Pour la méthode, voir [notre guide des mots de passe des comptes pros](/fr/blog/securite-mots-de-passe-comptes-pros).
4. **Activez la double authentification** partout où elle existe, en commençant par l'hébergeur, le nom de domaine et la boîte mail qui reçoit les réinitialisations : c'est elle qui permet de reprendre tous les autres comptes.
5. **Prévenez votre hébergeur.** Sur un hébergement mutualisé, l'attaque peut toucher d'autres sites que le vôtre ; l'hébergeur a peut-être déjà suspendu le site, et il garde souvent des sauvegardes que vous ne voyez pas.
6. **Si le site redirige vos visiteurs vers une arnaque, coupez-le** : une page de maintenance vaut mieux qu'un client envoyé vers une fausse page de paiement.

## Symptôme par symptôme : ce que ça veut dire

| Symptôme | Ce que ça veut dire | Première action |
|---|---|---|
| Les visiteurs atterrissent sur un site de jeux ou de pharmacie, surtout depuis Google ou sur mobile | Une redirection a été injectée, souvent dans \`.htaccess\` ou \`index.php\`, et ne se déclenche que pour certains visiteurs | Tester depuis un téléphone en navigation privée, copier les fichiers, ouvrir \`.htaccess\` |
| La page d'accueil affiche un message de revendication | Une défiguration : l'attaquant montre qu'il contrôle le site | Captures d'écran, copie, plainte |
| Chrome affiche un grand écran rouge d'avertissement avant votre site | La navigation sécurisée de Google a repéré un logiciel malveillant ou une page d'hameçonnage | Ouvrir le rapport « Problèmes de sécurité » de la Search Console |
| Des pages en japonais ou de faux produits apparaissent dans Google sous votre nom | Des pages de spam ont été créées sur votre site pour profiter de son référencement | Chercher \`site:votredomaine\` dans Google, repérer les pages et les fichiers créés |
| Un administrateur inconnu dans la liste des utilisateurs | Un compte créé par l'attaquant pour revenir | Le noter, le supprimer après la copie, réinitialiser tous les mots de passe |
| Vous ne pouvez plus vous connecter à l'administration | Le mot de passe ou l'adresse e-mail du compte a été changé | Réinitialiser l'accès par la base de données, avec l'aide de l'hébergeur |
| L'hébergeur a suspendu le site, ou vos e-mails partent en spam | Le site sert à envoyer du spam ou à attaquer d'autres sites | Appeler l'hébergeur avant toute autre chose |

Si votre navigateur affiche seulement « Non sécurisé » à côté de l'adresse, ce n'est pas un piratage : c'est un problème de certificat HTTPS, traité dans [notre article sur le site non sécurisé](/fr/blog/site-non-securise-que-faire).

## Les 24 premières heures : restaurer ou nettoyer

### Restaurer une sauvegarde saine, nettoyer, ou reconstruire ?

| Option | Quand la choisir | Ce qu'il faut savoir |
|---|---|---|
| Restaurer une sauvegarde | Vous avez une sauvegarde datée d'avant l'intrusion | La faille revient avec elle : mettez tout à jour, changez les mots de passe juste après, et ressaisissez les commandes ou messages reçus depuis |
| Nettoyer le site en place | Aucune sauvegarde saine, ou date de l'intrusion inconnue | Une seule porte dérobée oubliée suffit à tout recommencer |
| Reconstruire | Petit site vitrine, contenu facile à recopier | Plus long, mais rien de l'ancien code ne survit |

Avant de toucher à quoi que ce soit, WordPress conseille de prendre un dernier instantané du site, même infecté : si le nettoyage tourne mal, vous aurez au moins cette copie.

### Ce qu'il faut chercher

- **Les comptes administrateurs** : supprimez ceux que vous ne connaissez pas, et ceux des anciens prestataires.
- **Les extensions et les thèmes** : supprimez ceux que vous n'utilisez plus ou qui ne sont plus maintenus, et réinstallez les autres depuis leur source officielle.
- **Les fichiers sensibles** : \`.htaccess\`, \`index.php\`, \`header.php\` et \`footer.php\` touchent toutes les pages, ce sont des cibles de choix.
- **Les portes dérobées** : fichiers PHP dans le dossier des images envoyées, fichiers aux noms aléatoires, fichiers modifiés le jour de l'attaque.
- **Le cœur de WordPress** : WordPress conseille de remplacer les dossiers \`wp-admin\` et \`wp-includes\` par la même version, par SFTP et non par le bouton de réinstallation de l'administration, qui écrase les fichiers existants sans retirer ceux que l'attaque a ajoutés.
- **Les sessions ouvertes** : de nouvelles clés secrètes dans \`wp-config.php\` déconnectent tout le monde, attaquant compris.

Une fois le site propre, mettez tout à jour, puis **changez les mots de passe une seconde fois** : ceux de la première demi-heure ont peut-être été changés alors que l'attaquant était encore dans les murs.

## Les jours suivants : sortir de la liste noire de Google

Tant que Google signale votre site, Chrome affiche un avertissement et beaucoup de visiteurs font demi-tour. La marche à suivre est décrite dans [l'aide de la Search Console](https://support.google.com/webmasters/answer/9044101) :

1. **Validez votre site dans la Search Console**, si ce n'est pas déjà fait.
2. **Ouvrez le rapport « Problèmes de sécurité »** : il indique le type de problème (contenu piraté, logiciel malveillant, ingénierie sociale) et des exemples de pages.
3. **Corrigez sur tout le site**, pas seulement sur les pages citées en exemple.
4. **Cliquez sur « Demander un examen »** et expliquez le problème, ce que vous avez fait, et le résultat obtenu.
5. **Attendez la réponse** : Google parle de quelques jours à quelques semaines selon le cas, et confirme par e-mail. N'envoyez pas de seconde demande avant la réponse : une demande pour un site encore infecté ralentit la suivante et peut faire classer le site comme récidiviste.

## Les obligations : aide, plainte, CNIL

- **Se faire aider** : le diagnostic [17Cyber](https://17cyber.gouv.fr/), proposé par la Police nationale, la Gendarmerie nationale et Cybermalveillance.gouv.fr, identifie l'attaque en quelques questions et donne les recommandations qui vont avec.
- **Porter plainte** : au commissariat, à la gendarmerie, ou par écrit au procureur de la République, avec toutes les preuves gardées dans la première demi-heure. La fiche de Cybermalveillance.gouv.fr cite les articles 323-1 à 323-7 du Code pénal (atteintes aux systèmes de traitement automatisé de données).
- **Prévenir la CNIL si des données personnelles sont touchées** : fichier clients copié, comptes modifiés, commandes rendues inaccessibles. Si cela présente un risque pour les personnes, la [notification à la CNIL](https://www.cnil.fr/fr/services-en-ligne/notifier-une-violation-de-donnees-personnelles) se fait dans les meilleurs délais, si possible dans les 72 heures après la découverte (article 33 du RGPD), quitte à la compléter ensuite ; au-delà, il faut expliquer le retard.
- **Informer les clients** si le risque pour eux est élevé (article 34 du RGPD), et dans tous les cas documenter l'incident en interne : ce qui s'est passé, les données concernées, les mesures prises.

## Après : ne plus se faire pirater

- **Les mises à jour** : le cœur du site, les extensions et les thèmes, dès leur sortie. WordPress rappelle que les anciennes versions sont plus exposées.
- **Des sauvegardes hors du serveur** : au moins une copie ailleurs que chez l'hébergeur du site, et une restauration testée au moins une fois. Une sauvegarde rangée sur le serveur piraté peut être piratée avec lui.
- **Aucune extension « nulled »** : une extension payante récupérée gratuitement sur un site de téléchargement vient d'une source que personne ne contrôle. Personne ne sait ce qu'on y a ajouté, et elle ne reçoit plus les mises à jour de sécurité de l'éditeur.
- **Des comptes nominatifs** : un compte par personne, avec le rôle minimal ; pas de compte « admin » partagé ; les accès d'un prestataire se retirent à la fin de sa mission.
- **La double authentification** sur l'administration du site, l'hébergeur et le nom de domaine.
- **Des en-têtes de sécurité** : une politique CSP limite ce qu'un script injecté peut faire dans le navigateur de vos visiteurs (voir [le guide CSP d'Aevia Security](https://security.aevia.services/guides/csp)).
- **Un contrôle régulier** : [tester la sécurité de son site gratuitement](/fr/blog/tester-securite-site-web-gratuit) prend quelques minutes.

## Ce qu'Aevia peut faire, et ce qu'il ne fait pas

Aevia ne nettoie pas les sites piratés : ce n'est pas dans sa grille. Pour le nettoyage, voyez votre hébergeur, un prestataire spécialisé, ou le diagnostic de Cybermalveillance.gouv.fr qui oriente vers des professionnels. Ce que la grille d'Aevia Security couvre, sans abonnement :

- **Audit gratuit**, sans inscription, résultat en 60 secondes environ : en-têtes HTTP, certificat SSL, et présence de votre domaine dans des fuites de données connues. Utile pour vérifier le site une fois nettoyé.
- **Réponse à une fuite d'identifiants** : 199 €.
- **Durcissement des en-têtes** : 199 €.
- **Pack durcissement complet** : de 1 490 à 2 490 €.

Les forfaits valent pour un accès standard (nom de domaine, hébergement ou administration du site) ; sinon, c'est sur devis. Le détail est sur [la page Tarifs d'Aevia Security](https://security.aevia.services/pricing). Pour un site créé avec Aevia Launch, l'hébergement et la maintenance à 20 € par mois incluent les mises à jour de sécurité, le certificat HTTPS et les corrections, sans engagement ([tarifs d'Aevia Launch](https://launch.aevia.services/pricing)).

**Votre site est propre ? Vérifiez-le : lancez l'[audit gratuit d'Aevia Security](https://security.aevia.services/), sans compte (seul un e-mail est demandé), et voyez en une minute ce qu'un attaquant verrait de l'extérieur.**`,
  faq: [
    {
      q: "Faut-il supprimer tout de suite un site piraté ?",
      a: "Non. Faites d'abord une copie des fichiers, de la base de données et des journaux, avec des captures d'écran datées : c'est la preuve, et c'est ce qui permet de trouver la porte d'entrée. Si le site redirige vos visiteurs, mettez-le en maintenance.",
    },
    {
      q: "Combien de temps Google met-il à retirer l'avertissement ?",
      a: "Après la demande d'examen dans la Search Console, Google indique de quelques jours à quelques semaines selon le problème. N'envoyez pas de nouvelle demande avant d'avoir reçu la réponse.",
    },
    {
      q: "Faut-il prévenir la CNIL après un piratage ?",
      a: "Oui, si des données personnelles ont été copiées, modifiées ou rendues inaccessibles et que cela présente un risque pour les personnes : dans les meilleurs délais, si possible dans les 72 heures (article 33 du RGPD).",
    },
    {
      q: "Faut-il porter plainte quand son site est piraté ?",
      a: "Cybermalveillance.gouv.fr le recommande : au commissariat, à la gendarmerie ou par écrit au procureur de la République, avec les preuves conservées.",
    },
    {
      q: "Restaurer une sauvegarde suffit-il ?",
      a: "Non. La sauvegarde ramène le site d'avant, avec la faille qui a servi à entrer. Mettez tout à jour et changez tous les mots de passe juste après la restauration.",
    },
    {
      q: "Aevia peut-il nettoyer mon site piraté ?",
      a: "Non, le nettoyage n'est pas dans la grille d'Aevia Security. Elle propose un audit gratuit pour vérifier le site après nettoyage, la réponse à une fuite d'identifiants à 199 €, le durcissement des en-têtes à 199 € et un pack durcissement complet de 1 490 à 2 490 €.",
    },
    {
      q: "Combien coûte une maintenance qui fait les mises à jour de sécurité ?",
      a: "Pour un site Aevia Launch, l'hébergement et la maintenance coûtent 20 € par mois, sans engagement, mises à jour de sécurité comprises.",
    },
  ],
  i18n: {
    en: {
      title: "My website has been hacked: what to do? An hour-by-hour checklist for small businesses",
      metaTitle: "Website hacked? What to do, hour by hour",
      metaDescription:
        "Website hacked? A small business checklist, in order: evidence, passwords, clean-up, Google warning, police report and data protection.",
      excerpt:
        "Your website has been hacked: what to do in the first 30 minutes (copy, passwords, hosting provider), how to clean up or restore, get off Google's blacklist, report it to the police and notify the data protection authority, with a symptom-by-symptom table.",
      category: "Cybersecurity",
      content: `Has your website been hacked? In the first half hour, delete nothing: copy everything as evidence, change your passwords from a clean device, turn on two-factor authentication and alert your hosting provider. Only then restore a clean backup or clean up, ask Google to remove its warning, report the attack to the police and, if customer data has leaked, notify the data protection authority, within 72 hours if possible.

## Key points in 30 seconds

- **Do not wipe everything**: a site wiped in a panic means lost evidence and an entry point that is never found.
- **Passwords are changed from a clean device**: if the computer you use to manage the site is infected, the new passwords go straight to the attacker.
- **Restoring is not repairing**: a clean backup brings back the old site, with the same flaw, until that flaw is fixed.
- **Google removes its warning on request**, from Search Console, once the whole site is fixed.
- **Personal data affected**: notify the data protection authority (the CNIL in France), within 72 hours if possible (Article 33 of the GDPR).

---

## The first 30 minutes: don't make it worse

The natural reflex is to delete everything and reinstall. It is the worst one: you erase the trace of what happened, and the attacker comes back through the same door. In this order:

1. **Write down what you see, and the time.** What makes you think the site has been hacked? Since when? What did you change recently: a new plugin, a modified theme? The [official WordPress documentation](https://wordpress.org/documentation/article/faq-my-site-was-hacked/) makes this the very first step: it is the basis of your incident report.
2. **Keep a copy as evidence.** Dated screenshots, a copy of the files and the database, server logs (your host can provide them). The [website defacement fact sheet](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/defiguration-de-site-internet) from Cybermalveillance.gouv.fr, the French government's victim assistance service, asks you to keep the logs and photograph the screen if needed.
3. **Change passwords from a clean device.** WordPress points out that attacks often start on the administrator's computer, where spyware grabs FTP or admin credentials. Run a full antivirus scan, or use another device. Change everything: site admin, hosting account, FTP or SFTP, database, email linked to the site, domain name account. For the method, see [our guide to business account passwords](/en/blog/securite-mots-de-passe-comptes-pros).
4. **Turn on two-factor authentication** wherever it exists, starting with the host, the domain name and the mailbox that receives password resets: that mailbox is what lets someone take over every other account.
5. **Alert your hosting provider.** On shared hosting, the attack can reach other sites besides yours; the host may already have suspended the site, and it often keeps backups you cannot see.
6. **If the site redirects your visitors to a scam, take it offline**: a maintenance page is better than a customer sent to a fake payment page.

## Symptom by symptom: what it means

| Symptom | What it means | First action |
|---|---|---|
| Visitors land on a gambling or pharmacy site, mostly when coming from Google or on mobile | A redirect has been injected, often into \`.htaccess\` or \`index.php\`, and only fires for some visitors | Test from a phone in a private window, copy the files, open \`.htaccess\` |
| The home page shows a message claiming the attack | A defacement: the attacker is showing they control the site | Screenshots, copy, police report |
| Chrome shows a big red warning screen before your site | Google Safe Browsing has detected malware or a phishing page | Open the “Security Issues” report in Search Console |
| Pages in Japanese or fake products show up on Google under your name | Spam pages have been created on your site to ride on its search ranking | Search \`site:yourdomain\` on Google, list the pages and files created |
| An unknown administrator in the user list | An account created by the attacker to come back | Note it, delete it after the copy, reset every password |
| You can no longer log in to the admin area | The account's password or email address has been changed | Reset access through the database, with your host's help |
| The host has suspended the site, or your emails land in spam | The site is being used to send spam or attack other sites | Call the host before anything else |

If your browser only shows “Not secure” next to the address, that is not a hack: it is an HTTPS certificate problem, covered in [our article on websites marked not secure](/en/blog/site-non-securise-que-faire).

## The first 24 hours: restore or clean up

### Restore a clean backup, clean up, or rebuild?

| Option | When to choose it | What to know |
|---|---|---|
| Restore a backup | You have a backup dated before the intrusion | The flaw comes back with it: update everything, change the passwords right after, and re-enter the orders or messages received since |
| Clean the site in place | No clean backup, or the date of the intrusion is unknown | A single forgotten backdoor is enough to start it all over again |
| Rebuild | Small showcase site, content easy to copy over | Longer, but none of the old code survives |

Before touching anything, WordPress advises taking one last snapshot of the site, even infected: if the clean-up goes wrong, you will at least have that copy.

### What to look for

- **Administrator accounts**: delete the ones you do not recognize, and those of former contractors.
- **Plugins and themes**: delete the ones you no longer use or that are no longer maintained, and reinstall the others from their official source.
- **Sensitive files**: \`.htaccess\`, \`index.php\`, \`header.php\` and \`footer.php\` affect every page, which makes them prime targets.
- **Backdoors**: PHP files in the uploaded images folder, files with random names, files modified on the day of the attack.
- **The WordPress core**: WordPress advises replacing the \`wp-admin\` and \`wp-includes\` folders with the same version, over SFTP and not with the admin's reinstall button, which overwrites existing files without removing the ones the attack added.
- **Open sessions**: new secret keys in \`wp-config.php\` log everyone out, the attacker included.

Once the site is clean, update everything, then **change the passwords a second time**: the ones from the first half hour may have been changed while the attacker was still inside.

## The following days: getting off Google's blacklist

As long as Google flags your site, Chrome shows a warning and many visitors turn back. The steps are described in [the Search Console help](https://support.google.com/webmasters/answer/9044101):

1. **Verify your site in Search Console**, if you have not done so already.
2. **Open the “Security Issues” report**: it shows the type of problem (hacked content, malware, social engineering) and sample pages.
3. **Fix it across the whole site**, not only on the sample pages.
4. **Click “Request Review”** and explain the problem, what you did, and the result.
5. **Wait for the answer**: Google talks about a few days to a few weeks depending on the case, and confirms by email. Do not send a second request before the answer: a request for a site that is still infected slows down the next one and can get the site classed as a repeat offender.

## Obligations: help, police report, data protection authority

- **Get help**: if your business is in France, the [17Cyber](https://17cyber.gouv.fr/) diagnostic, run by the National Police, the National Gendarmerie and Cybermalveillance.gouv.fr, identifies the attack in a few questions and gives the matching recommendations.
- **Report it to the police**: in France, at a police station, at the gendarmerie, or in writing to the public prosecutor, with all the evidence kept in the first half hour. The Cybermalveillance.gouv.fr fact sheet cites Articles 323-1 to 323-7 of the French Criminal Code (attacks on automated data processing systems).
- **Notify the authority if personal data is affected**: customer file copied, accounts modified, orders made inaccessible. If this creates a risk for the people concerned, the [notification to the CNIL](https://www.cnil.fr/fr/services-en-ligne/notifier-une-violation-de-donnees-personnelles) (in France; elsewhere in the EU, your national authority) is made without undue delay, within 72 hours of discovery if possible (Article 33 of the GDPR), and can be completed later; beyond that, you must explain the delay.
- **Inform your customers** if the risk to them is high (Article 34 of the GDPR), and in every case document the incident internally: what happened, the data concerned, the measures taken.

## Afterwards: not getting hacked again

- **Updates**: the site core, plugins and themes, as soon as they come out. WordPress points out that older versions are more exposed.
- **Backups off the server**: at least one copy somewhere other than the site's host, and a restore tested at least once. A backup stored on the hacked server can be hacked along with it.
- **No “nulled” plugins**: a paid plugin downloaded for free from a download site comes from a source nobody controls. Nobody knows what was added to it, and it no longer gets the vendor's security updates.
- **Named accounts**: one account per person, with the minimum role; no shared “admin” account; a contractor's access is removed at the end of the job.
- **Two-factor authentication** on the site admin, the host and the domain name.
- **Security headers**: a CSP policy limits what an injected script can do in your visitors' browsers (see [the Aevia Security CSP guide](https://security.aevia.services/guides/csp)).
- **Regular checks**: [testing your website's security for free](/en/blog/tester-securite-site-web-gratuit) takes a few minutes.

## What Aevia can do, and what it doesn't

Aevia does not clean hacked websites: it is not on its price list. For the clean-up, ask your host, a specialist provider, or, in France, the Cybermalveillance.gouv.fr diagnostic, which points you to professionals. What the Aevia Security price list covers, with no subscription:

- **Free audit**, no sign-up, results in about 60 seconds: HTTP headers, SSL certificate, and whether your domain appears in known data breaches. Useful to check the site once it is clean.
- **Leaked credentials response**: €199.
- **Header hardening**: €199.
- **Full hardening pack**: from €1,490 to €2,490.

The fixed prices apply to standard access (domain name, hosting or site admin); otherwise, it is quoted. Details are on [the Aevia Security pricing page](https://security.aevia.services/pricing). For a site built with Aevia Launch, hosting and maintenance at €20 per month include security updates, the HTTPS certificate and fixes, with no commitment ([Aevia Launch pricing](https://launch.aevia.services/pricing)).

**Is your site clean? Check it: run the [free Aevia Security audit](https://security.aevia.services/), no account needed (only an email is required), and see in one minute what an attacker would see from the outside.**`,
      faq: [
        {
          q: "Should I delete a hacked website right away?",
          a: "No. First copy the files, the database and the logs, with dated screenshots: that is your evidence, and it is what lets you find the entry point. If the site redirects your visitors, put it in maintenance mode.",
        },
        {
          q: "How long does Google take to remove the warning?",
          a: "After the review request in Search Console, Google says it takes from a few days to a few weeks depending on the problem. Do not send a new request before you get the answer.",
        },
        {
          q: "Do I have to notify the data protection authority after a hack?",
          a: "Yes, if personal data was copied, modified or made inaccessible and this creates a risk for the people concerned: without undue delay, within 72 hours if possible (Article 33 of the GDPR). In France, that authority is the CNIL.",
        },
        {
          q: "Should I report a hacked website to the police?",
          a: "Cybermalveillance.gouv.fr recommends it in France: at a police station, at the gendarmerie or in writing to the public prosecutor, with the evidence you kept.",
        },
        {
          q: "Is restoring a backup enough?",
          a: "No. The backup brings back the old site, along with the flaw that was used to get in. Update everything and change every password right after the restore.",
        },
        {
          q: "Can Aevia clean my hacked website?",
          a: "No, clean-up is not on the Aevia Security price list. It offers a free audit to check the site after the clean-up, a leaked credentials response at €199, header hardening at €199 and a full hardening pack from €1,490 to €2,490.",
        },
        {
          q: "How much does maintenance with security updates cost?",
          a: "For an Aevia Launch site, hosting and maintenance cost €20 per month, with no commitment, security updates included.",
        },
      ],
    },
    es: {
      title: "Hackearon mi página web: ¿qué hacer? La lista de pasos, hora por hora, para un negocio",
      metaTitle: "Hackearon mi página web: qué hacer, hora por hora",
      metaDescription:
        "¿Hackearon tu web? La lista de un negocio, en orden: pruebas, contraseñas, limpieza, aviso de Google, denuncia y protección de datos.",
      excerpt:
        "Hackearon tu página web: lo que hay que hacer en los primeros 30 minutos (copia, contraseñas, proveedor de hosting), cómo limpiar o restaurar, salir de la lista negra de Google, denunciar y avisar a la autoridad de protección de datos, con una tabla síntoma por síntoma.",
      category: "Ciberseguridad",
      content: `¿Hackearon tu página web? En la primera media hora, no borres nada: haz una copia de todo como prueba, cambia tus contraseñas desde un dispositivo limpio, activa la verificación en dos pasos y avisa a tu proveedor de hosting. Solo después restaura una copia de seguridad limpia o limpia el sitio, pide a Google que retire su aviso, presenta una denuncia y, si se filtraron datos de clientes, notifica a la autoridad de protección de datos, en las 72 horas si es posible.

## Lo esencial en 30 segundos

- **No lo borres todo**: un sitio borrado con prisas es una prueba perdida y una puerta de entrada que nunca se encuentra.
- **Las contraseñas se cambian desde un dispositivo limpio**: si la computadora con la que administras el sitio está infectada, las nuevas contraseñas van directo al atacante.
- **Restaurar no es reparar**: una copia limpia devuelve el sitio de antes, con la misma falla, mientras no se corrija.
- **Google retira su aviso cuando lo pides**, desde Search Console, una vez corregido todo el sitio.
- **Datos personales afectados**: notificación a la autoridad de protección de datos (la CNIL en Francia), en las 72 horas si es posible (artículo 33 del RGPD).

---

## Los primeros 30 minutos: no empeorar las cosas

El reflejo natural es borrarlo todo y reinstalarlo. Es el peor: borras el rastro de lo que pasó y el atacante vuelve por la misma puerta. En este orden:

1. **Anota lo que ves, y la hora.** ¿Qué te hace pensar que hackearon el sitio? ¿Desde cuándo? ¿Qué cambiaste hace poco: un plugin nuevo, un tema modificado? La [documentación oficial de WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/) lo pone como primer paso: es la base de tu informe de incidente.
2. **Guarda una copia como prueba.** Capturas de pantalla con fecha, copia de los archivos y de la base de datos, registros del servidor (tu proveedor de hosting puede dártelos). La [ficha sobre la desfiguración de sitios web](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/defiguration-de-site-internet) de Cybermalveillance.gouv.fr, el servicio público francés de asistencia a víctimas, pide conservar los registros y fotografiar la pantalla si hace falta.
3. **Cambia las contraseñas desde un dispositivo limpio.** WordPress recuerda que el ataque empieza a menudo en la computadora del administrador, donde un programa espía roba los accesos FTP o de administración. Pasa un antivirus completo o usa otro dispositivo. Cambia todo: administración del sitio, cuenta del hosting, FTP o SFTP, base de datos, correo vinculado al sitio, cuenta del dominio. Para el método, consulta [nuestra guía de contraseñas para cuentas de empresa](/es/blog/securite-mots-de-passe-comptes-pros).
4. **Activa la verificación en dos pasos** donde exista, empezando por el hosting, el dominio y el buzón que recibe los restablecimientos de contraseña: ese buzón es el que permite recuperar todas las demás cuentas.
5. **Avisa a tu proveedor de hosting.** En un hosting compartido, el ataque puede alcanzar otros sitios además del tuyo; quizá el proveedor ya suspendió el sitio, y a menudo guarda copias de seguridad que tú no ves.
6. **Si el sitio redirige a tus visitantes a una estafa, desconéctalo**: una página de mantenimiento es mejor que un cliente enviado a una página de pago falsa.

## Síntoma por síntoma: qué significa

| Síntoma | Qué significa | Primera acción |
|---|---|---|
| Los visitantes terminan en un sitio de apuestas o de farmacia, sobre todo desde Google o en el celular | Se inyectó una redirección, a menudo en \`.htaccess\` o \`index.php\`, que solo se activa para algunos visitantes | Probar desde un teléfono en modo incógnito, copiar los archivos, abrir \`.htaccess\` |
| La página de inicio muestra un mensaje que reivindica el ataque | Una desfiguración: el atacante muestra que controla el sitio | Capturas de pantalla, copia, denuncia |
| Chrome muestra una gran pantalla roja de advertencia antes de tu sitio | La navegación segura de Google detectó software malicioso o una página de phishing | Abrir el informe «Problemas de seguridad» de Search Console |
| Aparecen en Google páginas en japonés o productos falsos con tu nombre | Se crearon páginas de spam en tu sitio para aprovechar su posicionamiento | Buscar \`site:tudominio\` en Google, localizar las páginas y los archivos creados |
| Un administrador desconocido en la lista de usuarios | Una cuenta creada por el atacante para volver | Anotarla, borrarla después de la copia, restablecer todas las contraseñas |
| Ya no puedes entrar a la administración | Cambiaron la contraseña o el correo de la cuenta | Restablecer el acceso por la base de datos, con ayuda del hosting |
| El hosting suspendió el sitio, o tus correos llegan a spam | El sitio se usa para enviar spam o atacar otros sitios | Llamar al hosting antes que nada |

Si tu navegador solo indica que el sitio no es seguro junto a la dirección, no es un hackeo: es un problema de certificado HTTPS, que tratamos en [nuestro artículo sobre el sitio no seguro](/es/blog/site-non-securise-que-faire).

## Las primeras 24 horas: restaurar o limpiar

### ¿Restaurar una copia limpia, limpiar o reconstruir?

| Opción | Cuándo elegirla | Lo que hay que saber |
|---|---|---|
| Restaurar una copia de seguridad | Tienes una copia con fecha anterior a la intrusión | La falla vuelve con ella: actualiza todo, cambia las contraseñas justo después y vuelve a cargar los pedidos o mensajes recibidos desde entonces |
| Limpiar el sitio tal como está | No hay copia limpia, o no se sabe cuándo empezó la intrusión | Una sola puerta trasera olvidada basta para que todo vuelva a empezar |
| Reconstruir | Sitio de presentación pequeño, contenido fácil de copiar | Más largo, pero nada del código antiguo sobrevive |

Antes de tocar nada, WordPress aconseja hacer una última copia del sitio, aunque esté infectado: si la limpieza sale mal, al menos tendrás esa copia.

### Qué buscar

- **Las cuentas de administrador**: borra las que no reconozcas y las de antiguos proveedores.
- **Los plugins y los temas**: borra los que ya no usas o que ya no tienen mantenimiento, y reinstala los demás desde su fuente oficial.
- **Los archivos sensibles**: \`.htaccess\`, \`index.php\`, \`header.php\` y \`footer.php\` afectan a todas las páginas, por eso son blancos preferidos.
- **Las puertas traseras**: archivos PHP en la carpeta de imágenes subidas, archivos con nombres aleatorios, archivos modificados el día del ataque.
- **El núcleo de WordPress**: WordPress aconseja reemplazar las carpetas \`wp-admin\` y \`wp-includes\` por la misma versión, por SFTP y no con el botón de reinstalación de la administración, que sobrescribe los archivos existentes sin quitar los que el ataque añadió.
- **Las sesiones abiertas**: nuevas claves secretas en \`wp-config.php\` cierran la sesión de todos, atacante incluido.

Con el sitio limpio, actualiza todo y luego **cambia las contraseñas por segunda vez**: las de la primera media hora quizá se cambiaron cuando el atacante todavía estaba dentro.

## Los días siguientes: salir de la lista negra de Google

Mientras Google marque tu sitio, Chrome muestra una advertencia y muchos visitantes se dan la vuelta. El procedimiento está descrito en [la ayuda de Search Console](https://support.google.com/webmasters/answer/9044101):

1. **Verifica tu sitio en Search Console**, si todavía no lo hiciste.
2. **Abre el informe «Problemas de seguridad»**: indica el tipo de problema (contenido hackeado, software malicioso, ingeniería social) y páginas de ejemplo.
3. **Corrige en todo el sitio**, no solo en las páginas de ejemplo.
4. **Haz clic en «Solicitar revisión»** y explica el problema, lo que hiciste y el resultado obtenido.
5. **Espera la respuesta**: Google habla de unos días a unas semanas según el caso, y lo confirma por correo. No envíes una segunda solicitud antes de la respuesta: una solicitud para un sitio todavía infectado retrasa la siguiente y puede hacer que el sitio se clasifique como reincidente.

## Las obligaciones: ayuda, denuncia, protección de datos

- **Pedir ayuda**: si tu negocio está en Francia, el diagnóstico [17Cyber](https://17cyber.gouv.fr/), ofrecido por la Policía Nacional, la Gendarmería Nacional y Cybermalveillance.gouv.fr, identifica el ataque con unas pocas preguntas y da las recomendaciones que corresponden.
- **Presentar una denuncia**: en Francia, en la comisaría, en la gendarmería o por escrito ante el fiscal, con todas las pruebas guardadas en la primera media hora. La ficha de Cybermalveillance.gouv.fr cita los artículos 323-1 a 323-7 del Código Penal francés (ataques a sistemas de tratamiento automatizado de datos).
- **Avisar a la autoridad si hay datos personales afectados**: archivo de clientes copiado, cuentas modificadas, pedidos inaccesibles. Si eso supone un riesgo para las personas, la [notificación a la CNIL](https://www.cnil.fr/fr/services-en-ligne/notifier-une-violation-de-donnees-personnelles) (en Francia; en otro país de la UE, tu autoridad nacional) se hace sin dilación indebida, en las 72 horas siguientes al descubrimiento si es posible (artículo 33 del RGPD), y se puede completar después; pasado ese plazo, hay que explicar el retraso.
- **Informar a tus clientes** si el riesgo para ellos es alto (artículo 34 del RGPD) y, en todos los casos, documentar el incidente internamente: qué pasó, qué datos están afectados, qué medidas se tomaron.

## Después: que no te vuelvan a hackear

- **Las actualizaciones**: el núcleo del sitio, los plugins y los temas, en cuanto salen. WordPress recuerda que las versiones antiguas están más expuestas.
- **Copias de seguridad fuera del servidor**: al menos una copia en otro lugar que el hosting del sitio, y una restauración probada al menos una vez. Una copia guardada en el servidor hackeado puede caer junto con él.
- **Ningún plugin «nulled»**: un plugin de pago descargado gratis en un sitio de descargas viene de una fuente que nadie controla. Nadie sabe qué le añadieron, y ya no recibe las actualizaciones de seguridad del desarrollador.
- **Cuentas nominativas**: una cuenta por persona, con el rol mínimo; ninguna cuenta «admin» compartida; los accesos de un proveedor se retiran al terminar su trabajo.
- **La verificación en dos pasos** en la administración del sitio, el hosting y el dominio.
- **Encabezados de seguridad**: una política CSP limita lo que un script inyectado puede hacer en el navegador de tus visitantes (consulta [la guía CSP de Aevia Security](https://security.aevia.services/guides/csp)).
- **Un control regular**: [probar la seguridad de tu web gratis](/es/blog/tester-securite-site-web-gratuit) lleva unos minutos.

## Lo que Aevia puede hacer, y lo que no hace

Aevia no limpia sitios hackeados: no está en su lista de precios. Para la limpieza, recurre a tu hosting, a un proveedor especializado o, en Francia, al diagnóstico de Cybermalveillance.gouv.fr, que orienta hacia profesionales. Lo que cubre la lista de precios de Aevia Security, sin suscripción:

- **Auditoría gratuita**, sin registro, resultado en unos 60 segundos: encabezados HTTP, certificado SSL y si tu dominio aparece en filtraciones de datos conocidas. Útil para comprobar el sitio una vez limpio.
- **Respuesta a una filtración de credenciales**: 199 €.
- **Refuerzo de los encabezados**: 199 €.
- **Paquete de refuerzo completo**: de 1.490 € a 2.490 €.

Los precios fijos valen para un acceso estándar (dominio, hosting o administración del sitio); si no, se hace un presupuesto. El detalle está en [la página de precios de Aevia Security](https://security.aevia.services/pricing). Para un sitio creado con Aevia Launch, el hosting y el mantenimiento a 20 € al mes incluyen las actualizaciones de seguridad, el certificado HTTPS y las correcciones, sin permanencia ([precios de Aevia Launch](https://launch.aevia.services/pricing)).

**¿Tu sitio está limpio? Compruébalo: lanza la [auditoría gratuita de Aevia Security](https://security.aevia.services/), sin cuenta (solo se pide un correo), y ve en un minuto lo que un atacante vería desde fuera.**`,
      faq: [
        {
          q: "¿Hay que borrar de inmediato una web hackeada?",
          a: "No. Primero copia los archivos, la base de datos y los registros, con capturas de pantalla con fecha: es la prueba, y es lo que permite encontrar la puerta de entrada. Si el sitio redirige a tus visitantes, ponlo en mantenimiento.",
        },
        {
          q: "¿Cuánto tarda Google en retirar la advertencia?",
          a: "Después de la solicitud de revisión en Search Console, Google indica de unos días a unas semanas según el problema. No envíes una nueva solicitud antes de recibir la respuesta.",
        },
        {
          q: "¿Hay que avisar a la autoridad de protección de datos después de un hackeo?",
          a: "Sí, si se copiaron, modificaron o volvieron inaccesibles datos personales y eso supone un riesgo para las personas: sin dilación indebida, en las 72 horas si es posible (artículo 33 del RGPD). En Francia, esa autoridad es la CNIL.",
        },
        {
          q: "¿Hay que presentar una denuncia si hackean tu web?",
          a: "Cybermalveillance.gouv.fr lo recomienda en Francia: en la comisaría, en la gendarmería o por escrito ante el fiscal, con las pruebas que guardaste.",
        },
        {
          q: "¿Basta con restaurar una copia de seguridad?",
          a: "No. La copia devuelve el sitio de antes, con la falla que sirvió para entrar. Actualiza todo y cambia todas las contraseñas justo después de la restauración.",
        },
        {
          q: "¿Aevia puede limpiar mi web hackeada?",
          a: "No, la limpieza no está en la lista de precios de Aevia Security. Ofrece una auditoría gratuita para comprobar el sitio después de la limpieza, la respuesta a una filtración de credenciales por 199 €, el refuerzo de los encabezados por 199 € y un paquete de refuerzo completo de 1.490 € a 2.490 €.",
        },
        {
          q: "¿Cuánto cuesta un mantenimiento que haga las actualizaciones de seguridad?",
          a: "Para un sitio de Aevia Launch, el hosting y el mantenimiento cuestan 20 € al mes, sin permanencia, con las actualizaciones de seguridad incluidas.",
        },
      ],
    },
    de: {
      title: "Meine Website wurde gehackt: was tun? Die Checkliste Stunde für Stunde für kleine Betriebe",
      metaTitle: "Website gehackt: was tun? Checkliste Stunde für Stunde",
      metaDescription:
        "Website gehackt? Die Checkliste für kleine Betriebe, in der richtigen Reihenfolge: Beweise, Passwörter, Bereinigung, Google, Anzeige, Datenschutz.",
      excerpt:
        "Ihre Website wurde gehackt: was in den ersten 30 Minuten zu tun ist (Kopie, Passwörter, Hoster), wie Sie bereinigen oder wiederherstellen, von der schwarzen Liste von Google herunterkommen, Anzeige erstatten und die Datenschutzbehörde informieren, mit einer Tabelle Symptom für Symptom.",
      category: "Cybersicherheit",
      content: `Wurde Ihre Website gehackt? In der ersten halben Stunde löschen Sie nichts: Sichern Sie alles als Beweis, ändern Sie Ihre Passwörter von einem sauberen Gerät aus, aktivieren Sie die Zwei-Faktor-Authentifizierung und informieren Sie Ihren Hoster. Erst danach stellen Sie eine saubere Sicherung wieder her oder bereinigen, bitten Google, die Warnung zu entfernen, erstatten Anzeige und melden, falls Kundendaten abgeflossen sind, den Vorfall der Datenschutzbehörde, möglichst binnen 72 Stunden.

## Das Wichtigste in 30 Sekunden

- **Nicht alles löschen**: Eine in Panik gelöschte Website bedeutet verlorene Beweise und eine Einfallstür, die nie gefunden wird.
- **Passwörter werden von einem sauberen Gerät aus geändert**: Ist der Computer, mit dem Sie die Website verwalten, infiziert, landen die neuen Passwörter direkt beim Angreifer.
- **Wiederherstellen ist nicht reparieren**: Eine saubere Sicherung bringt die alte Website zurück, mit derselben Lücke, solange sie nicht geschlossen ist.
- **Google entfernt seine Warnung auf Antrag**, über die Search Console, sobald die ganze Website bereinigt ist.
- **Personenbezogene Daten betroffen**: Meldung an die Datenschutzbehörde (in Frankreich die CNIL), möglichst binnen 72 Stunden (Artikel 33 DSGVO).

---

## Die ersten 30 Minuten: nichts verschlimmern

Der natürliche Reflex ist, alles zu löschen und neu zu installieren. Es ist der schlechteste: Sie löschen die Spur dessen, was passiert ist, und der Angreifer kommt durch dieselbe Tür zurück. In dieser Reihenfolge:

1. **Notieren Sie, was Sie sehen, und die Uhrzeit.** Woran erkennen Sie, dass die Website gehackt wurde? Seit wann? Was haben Sie zuletzt geändert: ein neues Plugin, ein geändertes Theme? Die [offizielle Dokumentation von WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/) nennt das als allerersten Schritt: Es ist die Grundlage Ihres Vorfallberichts.
2. **Bewahren Sie eine Kopie als Beweis auf.** Datierte Screenshots, eine Kopie der Dateien und der Datenbank, Serverprotokolle (Ihr Hoster kann sie Ihnen liefern). Das [Merkblatt zur Defacement-Attacke auf Websites](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/defiguration-de-site-internet) von Cybermalveillance.gouv.fr, dem staatlichen französischen Hilfsdienst für Opfer, verlangt, die Protokolle aufzubewahren und den Bildschirm bei Bedarf zu fotografieren.
3. **Ändern Sie die Passwörter von einem sauberen Gerät aus.** WordPress weist darauf hin, dass Angriffe oft auf dem Computer des Administrators beginnen, wo Spähsoftware FTP- oder Admin-Zugänge abgreift. Führen Sie einen vollständigen Virenscan durch oder nehmen Sie ein anderes Gerät. Ändern Sie alles: Website-Verwaltung, Kundenkonto beim Hoster, FTP oder SFTP, Datenbank, mit der Website verknüpftes E-Mail-Postfach, Konto der Domain. Zur Methode siehe [unseren Leitfaden zu Passwörtern für Geschäftskonten](/de/blog/securite-mots-de-passe-comptes-pros).
4. **Aktivieren Sie die Zwei-Faktor-Authentifizierung** überall, wo es sie gibt, zuerst beim Hoster, bei der Domain und beim Postfach, das die Passwort-Zurücksetzungen empfängt: Über dieses Postfach lassen sich alle anderen Konten übernehmen.
5. **Informieren Sie Ihren Hoster.** Beim Shared Hosting kann der Angriff auch andere Websites treffen; vielleicht hat der Hoster die Website schon gesperrt, und oft hat er Sicherungen, die Sie nicht sehen.
6. **Leitet die Website Ihre Besucher auf einen Betrug um, nehmen Sie sie vom Netz**: Eine Wartungsseite ist besser als ein Kunde, der auf eine gefälschte Zahlungsseite geschickt wird.

## Symptom für Symptom: was es bedeutet

| Symptom | Was es bedeutet | Erste Maßnahme |
|---|---|---|
| Besucher landen auf einer Glücksspiel- oder Apothekenseite, vor allem von Google aus oder auf dem Handy | Eine Weiterleitung wurde eingeschleust, oft in \`.htaccess\` oder \`index.php\`, die nur bei manchen Besuchern greift | Vom Telefon im privaten Modus testen, die Dateien kopieren, \`.htaccess\` öffnen |
| Die Startseite zeigt ein Bekennerschreiben | Ein Defacement: Der Angreifer zeigt, dass er die Website kontrolliert | Screenshots, Kopie, Anzeige |
| Chrome zeigt vor Ihrer Website einen großen roten Warnbildschirm | Google Safe Browsing hat Schadsoftware oder eine Phishing-Seite erkannt | Den Bericht „Sicherheitsprobleme“ in der Search Console öffnen |
| Seiten auf Japanisch oder gefälschte Produkte erscheinen bei Google unter Ihrem Namen | Auf Ihrer Website wurden Spam-Seiten angelegt, um ihr Ranking auszunutzen | Bei Google nach \`site:ihredomain\` suchen, die angelegten Seiten und Dateien erfassen |
| Ein unbekannter Administrator in der Benutzerliste | Ein Konto, das der Angreifer für die Rückkehr angelegt hat | Notieren, nach der Kopie löschen, alle Passwörter zurücksetzen |
| Sie können sich nicht mehr in der Verwaltung anmelden | Passwort oder E-Mail-Adresse des Kontos wurde geändert | Den Zugang über die Datenbank zurücksetzen, mit Hilfe des Hosters |
| Der Hoster hat die Website gesperrt, oder Ihre E-Mails landen im Spam | Die Website wird für Spam oder Angriffe auf andere Websites missbraucht | Vor allem anderen den Hoster anrufen |

Zeigt Ihr Browser neben der Adresse nur „Nicht sicher“ an, ist das kein Hack: Es ist ein Problem mit dem HTTPS-Zertifikat, das [unser Artikel über als nicht sicher markierte Websites](/de/blog/site-non-securise-que-faire) behandelt.

## Die ersten 24 Stunden: wiederherstellen oder bereinigen

### Saubere Sicherung wiederherstellen, bereinigen oder neu aufbauen?

| Option | Wann wählen | Was Sie wissen sollten |
|---|---|---|
| Eine Sicherung wiederherstellen | Sie haben eine Sicherung aus der Zeit vor dem Einbruch | Die Lücke kommt mit ihr zurück: alles aktualisieren, gleich danach die Passwörter ändern und die seither eingegangenen Bestellungen oder Nachrichten nachtragen |
| Die Website an Ort und Stelle bereinigen | Keine saubere Sicherung, oder der Zeitpunkt des Einbruchs ist unbekannt | Eine einzige vergessene Hintertür genügt, und alles beginnt von vorn |
| Neu aufbauen | Kleine Visitenkarten-Website, Inhalte leicht zu übernehmen | Dauert länger, aber nichts vom alten Code überlebt |

Bevor Sie irgendetwas anfassen, rät WordPress zu einem letzten Abbild der Website, auch im infizierten Zustand: Geht die Bereinigung schief, haben Sie wenigstens diese Kopie.

### Wonach Sie suchen sollten

- **Die Administratorkonten**: Löschen Sie die, die Sie nicht kennen, und die ehemaliger Dienstleister.
- **Plugins und Themes**: Löschen Sie die, die Sie nicht mehr nutzen oder die nicht mehr gepflegt werden, und installieren Sie die übrigen aus ihrer offiziellen Quelle neu.
- **Die sensiblen Dateien**: \`.htaccess\`, \`index.php\`, \`header.php\` und \`footer.php\` wirken auf jede Seite und sind deshalb beliebte Ziele.
- **Die Hintertüren**: PHP-Dateien im Ordner der hochgeladenen Bilder, Dateien mit zufälligen Namen, Dateien, die am Tag des Angriffs geändert wurden.
- **Der WordPress-Kern**: WordPress rät, die Ordner \`wp-admin\` und \`wp-includes\` durch dieselbe Version zu ersetzen, per SFTP und nicht über die Neuinstallations-Schaltfläche der Verwaltung, die vorhandene Dateien überschreibt, ohne die vom Angriff hinzugefügten zu entfernen.
- **Die offenen Sitzungen**: Neue geheime Schlüssel in \`wp-config.php\` melden alle ab, den Angreifer eingeschlossen.

Ist die Website sauber, aktualisieren Sie alles und **ändern Sie die Passwörter ein zweites Mal**: Die aus der ersten halben Stunde wurden womöglich geändert, als der Angreifer noch im System war.

## Die folgenden Tage: von der schwarzen Liste von Google herunterkommen

Solange Google Ihre Website markiert, zeigt Chrome eine Warnung, und viele Besucher kehren um. Das Vorgehen beschreibt [die Hilfe der Search Console](https://support.google.com/webmasters/answer/9044101):

1. **Bestätigen Sie Ihre Website in der Search Console**, falls noch nicht geschehen.
2. **Öffnen Sie den Bericht „Sicherheitsprobleme“**: Er nennt die Art des Problems (gehackte Inhalte, Schadsoftware, Social Engineering) und Beispielseiten.
3. **Beheben Sie das Problem auf der ganzen Website**, nicht nur auf den Beispielseiten.
4. **Klicken Sie auf „Überprüfung anfordern“** und erklären Sie das Problem, was Sie getan haben und mit welchem Ergebnis.
5. **Warten Sie die Antwort ab**: Google spricht je nach Fall von einigen Tagen bis einigen Wochen und bestätigt per E-Mail. Senden Sie vor der Antwort keinen zweiten Antrag: Ein Antrag für eine noch infizierte Website verzögert den nächsten und kann dazu führen, dass die Website als Wiederholungstäter eingestuft wird.

## Die Pflichten: Hilfe, Anzeige, Datenschutz

- **Hilfe holen**: Sitzt Ihr Betrieb in Frankreich, ermittelt die Diagnose [17Cyber](https://17cyber.gouv.fr/), angeboten von der Nationalen Polizei, der Nationalen Gendarmerie und Cybermalveillance.gouv.fr, den Angriff mit wenigen Fragen und gibt die passenden Empfehlungen.
- **Anzeige erstatten**: in Frankreich bei der Polizei, bei der Gendarmerie oder schriftlich bei der Staatsanwaltschaft, mit allen Beweisen aus der ersten halben Stunde. Das Merkblatt von Cybermalveillance.gouv.fr nennt die Artikel 323-1 bis 323-7 des französischen Strafgesetzbuchs (Angriffe auf automatisierte Datenverarbeitungssysteme).
- **Die Behörde informieren, wenn personenbezogene Daten betroffen sind**: Kundendatei kopiert, Konten geändert, Bestellungen unzugänglich. Besteht dadurch ein Risiko für die Betroffenen, erfolgt die [Meldung an die CNIL](https://www.cnil.fr/fr/services-en-ligne/notifier-une-violation-de-donnees-personnelles) (in Frankreich; in Deutschland und anderen EU-Ländern an Ihre zuständige Aufsichtsbehörde) unverzüglich, möglichst binnen 72 Stunden nach Bekanntwerden (Artikel 33 DSGVO), und lässt sich später ergänzen; danach müssen Sie die Verzögerung begründen.
- **Ihre Kunden benachrichtigen**, wenn das Risiko für sie hoch ist (Artikel 34 DSGVO), und in jedem Fall den Vorfall intern dokumentieren: was passiert ist, welche Daten betroffen sind, welche Maßnahmen ergriffen wurden.

## Danach: nicht noch einmal gehackt werden

- **Die Updates**: Kern der Website, Plugins und Themes, sobald sie erscheinen. WordPress weist darauf hin, dass ältere Versionen anfälliger sind.
- **Sicherungen außerhalb des Servers**: mindestens eine Kopie an einem anderen Ort als beim Hoster der Website, und eine Wiederherstellung, die mindestens einmal getestet wurde. Eine Sicherung auf dem gehackten Server kann mit ihm zusammen kompromittiert werden.
- **Keine „nulled“ Plugins**: Ein kostenpflichtiges Plugin, kostenlos von einer Download-Seite geholt, stammt aus einer Quelle, die niemand kontrolliert. Niemand weiß, was hinzugefügt wurde, und es erhält keine Sicherheitsupdates des Herstellers mehr.
- **Persönliche Konten**: ein Konto pro Person, mit der kleinstmöglichen Rolle; kein gemeinsames „admin“-Konto; die Zugänge eines Dienstleisters werden am Ende seines Auftrags entfernt.
- **Die Zwei-Faktor-Authentifizierung** für die Website-Verwaltung, den Hoster und die Domain.
- **Sicherheits-Header**: Eine CSP-Richtlinie begrenzt, was ein eingeschleustes Skript im Browser Ihrer Besucher tun kann (siehe [den CSP-Leitfaden von Aevia Security](https://security.aevia.services/guides/csp)).
- **Eine regelmäßige Kontrolle**: [die Sicherheit Ihrer Website kostenlos testen](/de/blog/tester-securite-site-web-gratuit) dauert wenige Minuten.

## Was Aevia tun kann, und was nicht

Aevia bereinigt keine gehackten Websites: Das steht nicht in seiner Preisliste. Für die Bereinigung wenden Sie sich an Ihren Hoster, an einen spezialisierten Dienstleister oder, in Frankreich, an die Diagnose von Cybermalveillance.gouv.fr, die an Fachleute vermittelt. Was die Preisliste von Aevia Security abdeckt, ohne Abonnement:

- **Kostenloses Audit**, ohne Anmeldung, Ergebnis in etwa 60 Sekunden: HTTP-Header, SSL-Zertifikat und ob Ihre Domain in bekannten Datenlecks auftaucht. Nützlich, um die Website nach der Bereinigung zu prüfen.
- **Reaktion auf geleakte Zugangsdaten**: 199 €.
- **Härtung der Header**: 199 €.
- **Komplettpaket Härtung**: 1.490 € bis 2.490 €.

Die Festpreise gelten für einen Standardzugang (Domain, Hosting oder Website-Verwaltung); andernfalls gibt es ein Angebot. Die Details stehen auf [der Preisseite von Aevia Security](https://security.aevia.services/pricing). Für eine mit Aevia Launch erstellte Website umfassen Hosting und Wartung für 20 € pro Monat die Sicherheitsupdates, das HTTPS-Zertifikat und Korrekturen, ohne Mindestlaufzeit ([Preise von Aevia Launch](https://launch.aevia.services/pricing)).

**Ist Ihre Website sauber? Prüfen Sie es: Starten Sie das [kostenlose Audit von Aevia Security](https://security.aevia.services/), ohne Konto (nur eine E-Mail-Adresse wird verlangt), und sehen Sie in einer Minute, was ein Angreifer von außen sehen würde.**`,
      faq: [
        {
          q: "Sollte ich eine gehackte Website sofort löschen?",
          a: "Nein. Kopieren Sie zuerst die Dateien, die Datenbank und die Protokolle, mit datierten Screenshots: Das ist der Beweis, und damit finden Sie die Einfallstür. Leitet die Website Ihre Besucher um, schalten Sie sie in den Wartungsmodus.",
        },
        {
          q: "Wie lange braucht Google, um die Warnung zu entfernen?",
          a: "Nach dem Antrag auf Überprüfung in der Search Console nennt Google je nach Problem einige Tage bis einige Wochen. Senden Sie keinen neuen Antrag, bevor die Antwort da ist.",
        },
        {
          q: "Muss ich nach einem Hack die Datenschutzbehörde informieren?",
          a: "Ja, wenn personenbezogene Daten kopiert, geändert oder unzugänglich gemacht wurden und daraus ein Risiko für die Betroffenen entsteht: unverzüglich, möglichst binnen 72 Stunden (Artikel 33 DSGVO). In Frankreich ist das die CNIL.",
        },
        {
          q: "Sollte ich Anzeige erstatten, wenn meine Website gehackt wurde?",
          a: "Cybermalveillance.gouv.fr empfiehlt es in Frankreich: bei der Polizei, bei der Gendarmerie oder schriftlich bei der Staatsanwaltschaft, mit den aufbewahrten Beweisen.",
        },
        {
          q: "Genügt es, eine Sicherung wiederherzustellen?",
          a: "Nein. Die Sicherung bringt die alte Website zurück, samt der Lücke, über die der Angreifer hereinkam. Aktualisieren Sie alles und ändern Sie alle Passwörter direkt nach der Wiederherstellung.",
        },
        {
          q: "Kann Aevia meine gehackte Website bereinigen?",
          a: "Nein, die Bereinigung steht nicht in der Preisliste von Aevia Security. Angeboten werden ein kostenloses Audit zur Prüfung nach der Bereinigung, die Reaktion auf geleakte Zugangsdaten für 199 €, die Härtung der Header für 199 € und ein Komplettpaket Härtung für 1.490 € bis 2.490 €.",
        },
        {
          q: "Was kostet eine Wartung, die die Sicherheitsupdates übernimmt?",
          a: "Für eine Aevia-Launch-Website kosten Hosting und Wartung 20 € pro Monat, ohne Mindestlaufzeit, Sicherheitsupdates inklusive.",
        },
      ],
    },
    pt: {
      title: "Meu site foi hackeado: o que fazer? O checklist hora a hora para pequenos negócios",
      metaTitle: "Meu site foi hackeado: o que fazer, hora a hora",
      metaDescription:
        "Site hackeado? O checklist de um pequeno negócio, na ordem: provas, senhas, limpeza, alerta do Google, queixa e proteção de dados.",
      excerpt:
        "Seu site foi hackeado: o que fazer nos primeiros 30 minutos (cópia, senhas, provedor de hospedagem), como limpar ou restaurar, sair da lista negra do Google, registrar queixa e avisar a autoridade de proteção de dados, com uma tabela sintoma por sintoma.",
      category: "Cibersegurança",
      content: `Seu site foi hackeado? Na primeira meia hora, não apague nada: faça uma cópia de tudo como prova, troque suas senhas a partir de um aparelho limpo, ative a verificação em duas etapas e avise seu provedor de hospedagem. Só depois restaure um backup limpo ou faça a limpeza, peça ao Google para retirar o alerta, registre queixa e, se dados de clientes vazaram, notifique a autoridade de proteção de dados, se possível em até 72 horas.

## O essencial em 30 segundos

- **Não apague tudo**: um site apagado no desespero é prova perdida e uma porta de entrada que nunca será encontrada.
- **As senhas se trocam a partir de um aparelho limpo**: se o computador que você usa para gerenciar o site estiver infectado, as novas senhas vão direto para o atacante.
- **Restaurar não é consertar**: um backup limpo traz de volta o site antigo, com a mesma falha, enquanto ela não for corrigida.
- **O Google retira o alerta quando você pede**, pelo Search Console, depois que o site inteiro estiver corrigido.
- **Dados pessoais atingidos**: notificação à autoridade de proteção de dados (a CNIL, na França), se possível em até 72 horas (artigo 33 do RGPD).

---

## Os primeiros 30 minutos: não piorar a situação

O reflexo natural é apagar tudo e reinstalar. É o pior: você apaga o rastro do que aconteceu, e o atacante volta pela mesma porta. Nesta ordem:

1. **Anote o que você está vendo, e o horário.** O que faz você achar que o site foi hackeado? Desde quando? O que você mudou recentemente: um plugin novo, um tema alterado? A [documentação oficial do WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/) coloca isso como primeiro passo: é a base do seu relatório de incidente.
2. **Guarde uma cópia como prova.** Capturas de tela com data, cópia dos arquivos e do banco de dados, logs do servidor (seu provedor de hospedagem pode fornecê-los). A [ficha sobre desfiguração de sites](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/defiguration-de-site-internet) do Cybermalveillance.gouv.fr, o serviço público francês de assistência às vítimas, pede para guardar os logs e fotografar a tela se necessário.
3. **Troque as senhas a partir de um aparelho limpo.** O WordPress lembra que o ataque muitas vezes começa no computador do administrador, onde um programa espião captura os acessos FTP ou de administração. Rode um antivírus completo ou use outro aparelho. Troque tudo: painel do site, conta da hospedagem, FTP ou SFTP, banco de dados, e-mail ligado ao site, conta do domínio. Para o método, veja [nosso guia de senhas para contas profissionais](/pt/blog/securite-mots-de-passe-comptes-pros).
4. **Ative a verificação em duas etapas** onde ela existir, começando pela hospedagem, pelo domínio e pela caixa de e-mail que recebe as redefinições de senha: é ela que permite retomar todas as outras contas.
5. **Avise seu provedor de hospedagem.** Em uma hospedagem compartilhada, o ataque pode atingir outros sites além do seu; o provedor talvez já tenha suspendido o site, e muitas vezes guarda backups que você não vê.
6. **Se o site redireciona seus visitantes para um golpe, tire-o do ar**: uma página de manutenção é melhor do que um cliente enviado para uma página de pagamento falsa.

## Sintoma por sintoma: o que significa

| Sintoma | O que significa | Primeira ação |
|---|---|---|
| Os visitantes caem em um site de apostas ou de farmácia, principalmente vindo do Google ou no celular | Um redirecionamento foi injetado, muitas vezes em \`.htaccess\` ou \`index.php\`, e só dispara para alguns visitantes | Testar pelo celular em aba anônima, copiar os arquivos, abrir \`.htaccess\` |
| A página inicial mostra uma mensagem reivindicando o ataque | Uma desfiguração: o atacante mostra que controla o site | Capturas de tela, cópia, queixa |
| O Chrome mostra uma grande tela vermelha de alerta antes do seu site | A navegação segura do Google detectou um software malicioso ou uma página de phishing | Abrir o relatório de problemas de segurança no Search Console |
| Páginas em japonês ou produtos falsos aparecem no Google com o seu nome | Páginas de spam foram criadas no seu site para aproveitar o posicionamento dele | Pesquisar \`site:seudominio\` no Google, levantar as páginas e os arquivos criados |
| Um administrador desconhecido na lista de usuários | Uma conta criada pelo atacante para voltar | Anotar, apagar depois da cópia, redefinir todas as senhas |
| Você não consegue mais entrar no painel | A senha ou o e-mail da conta foi alterado | Redefinir o acesso pelo banco de dados, com a ajuda da hospedagem |
| A hospedagem suspendeu o site, ou seus e-mails caem no spam | O site está sendo usado para enviar spam ou atacar outros sites | Ligar para a hospedagem antes de qualquer outra coisa |

Se o seu navegador mostra apenas “Não seguro” ao lado do endereço, isso não é um ataque: é um problema de certificado HTTPS, tratado no [nosso artigo sobre o site não seguro](/pt/blog/site-non-securise-que-faire).

## As primeiras 24 horas: restaurar ou limpar

### Restaurar um backup limpo, limpar ou reconstruir?

| Opção | Quando escolher | O que é preciso saber |
|---|---|---|
| Restaurar um backup | Você tem um backup anterior à invasão | A falha volta junto: atualize tudo, troque as senhas logo depois e lance de novo os pedidos ou mensagens recebidos desde então |
| Limpar o site no lugar | Nenhum backup limpo, ou a data da invasão é desconhecida | Uma única porta dos fundos esquecida basta para tudo recomeçar |
| Reconstruir | Site institucional pequeno, conteúdo fácil de copiar | Mais demorado, mas nada do código antigo sobrevive |

Antes de mexer em qualquer coisa, o WordPress aconselha tirar uma última cópia do site, mesmo infectado: se a limpeza der errado, você terá pelo menos essa cópia.

### O que procurar

- **As contas de administrador**: apague as que você não conhece e as de antigos prestadores de serviço.
- **Os plugins e os temas**: apague os que você não usa mais ou que não recebem mais manutenção, e reinstale os outros a partir da fonte oficial.
- **Os arquivos sensíveis**: \`.htaccess\`, \`index.php\`, \`header.php\` e \`footer.php\` afetam todas as páginas, por isso são alvos preferidos.
- **As portas dos fundos**: arquivos PHP na pasta de imagens enviadas, arquivos com nomes aleatórios, arquivos alterados no dia do ataque.
- **O núcleo do WordPress**: o WordPress aconselha substituir as pastas \`wp-admin\` e \`wp-includes\` pela mesma versão, por SFTP e não pelo botão de reinstalação do painel, que sobrescreve os arquivos existentes sem remover os que o ataque adicionou.
- **As sessões abertas**: novas chaves secretas no \`wp-config.php\` desconectam todo mundo, inclusive o atacante.

Com o site limpo, atualize tudo e depois **troque as senhas uma segunda vez**: as da primeira meia hora podem ter sido trocadas enquanto o atacante ainda estava lá dentro.

## Os dias seguintes: sair da lista negra do Google

Enquanto o Google sinalizar o seu site, o Chrome mostra um alerta e muitos visitantes desistem. O passo a passo está descrito na [ajuda do Search Console](https://support.google.com/webmasters/answer/9044101):

1. **Verifique o seu site no Search Console**, se ainda não fez isso.
2. **Abra o relatório de problemas de segurança**: ele indica o tipo de problema (conteúdo hackeado, software malicioso, engenharia social) e páginas de exemplo.
3. **Corrija no site inteiro**, não só nas páginas de exemplo.
4. **Clique em “Solicitar revisão”** e explique o problema, o que você fez e o resultado obtido.
5. **Aguarde a resposta**: o Google fala de alguns dias a algumas semanas, conforme o caso, e confirma por e-mail. Não envie uma segunda solicitação antes da resposta: uma solicitação para um site ainda infectado atrasa a próxima e pode fazer o site ser classificado como reincidente.

## As obrigações: ajuda, queixa, proteção de dados

- **Pedir ajuda**: se o seu negócio fica na França, o diagnóstico [17Cyber](https://17cyber.gouv.fr/), oferecido pela Polícia Nacional, pela Gendarmaria Nacional e pelo Cybermalveillance.gouv.fr, identifica o ataque com algumas perguntas e dá as recomendações correspondentes.
- **Registrar queixa**: na França, na delegacia, na gendarmaria ou por escrito ao promotor público, com todas as provas guardadas na primeira meia hora. A ficha do Cybermalveillance.gouv.fr cita os artigos 323-1 a 323-7 do Código Penal francês (ataques a sistemas de tratamento automatizado de dados).
- **Avisar a autoridade se dados pessoais foram atingidos**: arquivo de clientes copiado, contas alteradas, pedidos inacessíveis. Se isso representa um risco para as pessoas, a [notificação à CNIL](https://www.cnil.fr/fr/services-en-ligne/notifier-une-violation-de-donnees-personnelles) (na França; em outro país da UE, a sua autoridade nacional) é feita sem demora injustificada, se possível em até 72 horas após a descoberta (artigo 33 do RGPD), e pode ser completada depois; passado esse prazo, é preciso explicar o atraso.
- **Informar os seus clientes** se o risco para eles for alto (artigo 34 do RGPD) e, em todos os casos, documentar o incidente internamente: o que aconteceu, os dados envolvidos, as medidas tomadas.

## Depois: não ser hackeado de novo

- **As atualizações**: o núcleo do site, os plugins e os temas, assim que saem. O WordPress lembra que as versões antigas ficam mais expostas.
- **Backups fora do servidor**: pelo menos uma cópia em outro lugar que não a hospedagem do site, e uma restauração testada pelo menos uma vez. Um backup guardado no servidor hackeado pode ser comprometido junto com ele.
- **Nenhum plugin “nulled”**: um plugin pago baixado de graça em um site de downloads vem de uma fonte que ninguém controla. Ninguém sabe o que foi adicionado a ele, e ele não recebe mais as atualizações de segurança do desenvolvedor.
- **Contas nominais**: uma conta por pessoa, com o papel mínimo; nenhuma conta “admin” compartilhada; os acessos de um prestador são retirados no fim do trabalho.
- **A verificação em duas etapas** no painel do site, na hospedagem e no domínio.
- **Cabeçalhos de segurança**: uma política CSP limita o que um script injetado pode fazer no navegador dos seus visitantes (veja [o guia de CSP do Aevia Security](https://security.aevia.services/guides/csp)).
- **Uma verificação regular**: [testar a segurança do seu site de graça](/pt/blog/tester-securite-site-web-gratuit) leva poucos minutos.

## O que a Aevia pode fazer, e o que ela não faz

A Aevia não limpa sites hackeados: isso não está na sua tabela de preços. Para a limpeza, procure sua hospedagem, um prestador especializado ou, na França, o diagnóstico do Cybermalveillance.gouv.fr, que encaminha para profissionais. O que a tabela de preços do Aevia Security cobre, sem assinatura:

- **Auditoria gratuita**, sem cadastro, resultado em cerca de 60 segundos: cabeçalhos HTTP, certificado SSL e se o seu domínio aparece em vazamentos de dados conhecidos. Útil para verificar o site depois da limpeza.
- **Resposta a um vazamento de credenciais**: 199 €.
- **Reforço dos cabeçalhos**: 199 €.
- **Pacote de reforço completo**: de 1.490 € a 2.490 €.

Os preços fixos valem para um acesso padrão (domínio, hospedagem ou painel do site); caso contrário, é sob orçamento. Os detalhes estão na [página de preços do Aevia Security](https://security.aevia.services/pricing). Para um site criado com o Aevia Launch, a hospedagem e a manutenção por 20 € por mês incluem as atualizações de segurança, o certificado HTTPS e as correções, sem fidelidade ([preços do Aevia Launch](https://launch.aevia.services/pricing)).

**Seu site está limpo? Confira: rode a [auditoria gratuita do Aevia Security](https://security.aevia.services/), sem conta (só é pedido um e-mail), e veja em um minuto o que um atacante veria de fora.**`,
      faq: [
        {
          q: "É preciso apagar na hora um site hackeado?",
          a: "Não. Primeiro copie os arquivos, o banco de dados e os logs, com capturas de tela com data: é a prova, e é o que permite encontrar a porta de entrada. Se o site redireciona seus visitantes, coloque-o em manutenção.",
        },
        {
          q: "Quanto tempo o Google leva para retirar o alerta?",
          a: "Depois da solicitação de revisão no Search Console, o Google indica de alguns dias a algumas semanas, conforme o problema. Não envie uma nova solicitação antes de receber a resposta.",
        },
        {
          q: "É preciso avisar a autoridade de proteção de dados depois de um ataque?",
          a: "Sim, se dados pessoais foram copiados, alterados ou ficaram inacessíveis e isso representa um risco para as pessoas: sem demora injustificada, se possível em até 72 horas (artigo 33 do RGPD). Na França, essa autoridade é a CNIL.",
        },
        {
          q: "É preciso registrar queixa quando o site é hackeado?",
          a: "O Cybermalveillance.gouv.fr recomenda isso na França: na delegacia, na gendarmaria ou por escrito ao promotor público, com as provas guardadas.",
        },
        {
          q: "Restaurar um backup é suficiente?",
          a: "Não. O backup traz de volta o site antigo, com a falha que serviu para entrar. Atualize tudo e troque todas as senhas logo depois da restauração.",
        },
        {
          q: "A Aevia pode limpar meu site hackeado?",
          a: "Não, a limpeza não está na tabela de preços do Aevia Security. Ela oferece uma auditoria gratuita para verificar o site depois da limpeza, a resposta a um vazamento de credenciais por 199 €, o reforço dos cabeçalhos por 199 € e um pacote de reforço completo de 1.490 € a 2.490 €.",
        },
        {
          q: "Quanto custa uma manutenção que faz as atualizações de segurança?",
          a: "Para um site Aevia Launch, a hospedagem e a manutenção custam 20 € por mês, sem fidelidade, com as atualizações de segurança incluídas.",
        },
      ],
    },
  },
};
