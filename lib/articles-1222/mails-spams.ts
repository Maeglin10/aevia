import type { BlogPost } from "../blog-posts";

/*
  Article du 22/12/2026 — requête visée : « mes mails arrivent dans les spams »
  (adresse professionnelle sur son propre nom de domaine). Secondaires relevées
  par la saisie semi-automatique de Google le 22/12 : « pourquoi mes messages
  arrivent dans les spams », « mails qui arrivent dans les spams », « adresse
  mail usurpée », « mon adresse mail est utilisée pour envoyer des spams ».
  Aucun volume connu : aucun n'est écrit.
  (en : « my emails are going to spam », es : « mis correos llegan a spam »,
  de : « meine E-Mails landen im Spam », pt : « meus e-mails caindo no spam ».)

  Angle : les pages de résultats (Brevo, Mailjet, PowerDMARC, Mailchimp)
  parlent d'e-mailing de masse. Ici, le commerçant ou l'artisan dont les
  devis, confirmations de réservation et factures finissent en spam, et/ou
  dont l'adresse est usurpée.

  Sources relues le 22/12/2026 :
  - https://support.google.com/a/answer/81126 (Consignes pour les expéditeurs,
    FR et EN) : depuis le 1er février 2024 ; TOUS les expéditeurs : SPF ou
    DKIM, DNS direct et inverse valides, TLS, taux de spam Postmaster Tools
    sous 0,3 %, format RFC 5322 ; PLUS DE 5 000 messages par jour vers des
    comptes Gmail : SPF et DKIM, DMARC (règle « none » acceptée), domaine
    « De » correspondant au domaine SPF ou DKIM, désabonnement en un clic.
    Un message non authentifié « might be marked as spam or rejected with a
    5.7.26 error ». La page ne parle PAS d'un durcissement en novembre 2025 :
    rien écrit là-dessus.
  - https://senders.yahooinc.com/best-practices/ : « Beginning in February
    2024 » ; tous : « SPF or DKIM at a minimum », spam sous 0,3 % ; bulk :
    SPF et DKIM, DMARC valide « at least p=none - DMARC must pass »,
    désabonnement en un clic. La page ne donne pas de seuil chiffré de
    « bulk » : aucun écrit pour Yahoo.
  - Annonce Microsoft (techcommunity, 2 avril 2025, mise à jour le 30/04) :
    Outlook.com (hotmail.com, live.com, outlook.com), domaines envoyant plus de
    5 000 e-mails par jour ; SPF « Must Pass », DKIM « Must Pass », DMARC « At
    least p=none and align with either SPF or DKIM » ; « After May 5th, 2025 »,
    routage vers Junk, puis « may eventually be rejected ».
  - https://www.rfc-editor.org/rfc/rfc7208.html : §4.6.4, include, a, mx,
    ptr, exists et redirect comptent ; « MUST limit the total number of those
    terms to 10 », sinon « permerror » ; §3.2 « MUST NOT have multiple
    records » et §4.5 : plus d'un enregistrement → « permerror ». §5.5 : ptr
    « SHOULD NOT be published ».
  - https://www.rfc-editor.org/rfc/rfc7489.html : §6.3, définitions de
    none / quarantine / reject et de rua ; pas de mention « Obsoleted by ».
  - https://support.google.com/mail/answer/29436 : icône « Plus » à côté de
    Répondre, puis « Afficher l'original » (en : More / Show original ;
    es-419 : Más / Mostrar versión original ; de : Mehr / Original anzeigen ;
    pt-BR : Mais / Mostrar original).
  - https://knowledge.workspace.google.com/admin/security/set-up-dkim (ancien
    support.google.com/a/answer/174124, redirigé) : Gmail > Authentifier les
    e-mails, générer l'enregistrement, 2 048 bits recommandés si l'hébergeur
    l'accepte, sélecteur par défaut « google », TXT sur google._domainkey,
    « Lancer l'authentification », « un délai maximal de 48 heures ».
    La page « troubleshoot-dmarc-issues » de Google dit que l'en-tête
    contient les résultats SPF, DKIM et DMARC ; la page DKIM cite la ligne
    Authentication-Results et « DKIM=pass ».
  - https://learn.microsoft.com/defender-office-365/email-authentication-dkim-configure :
    « no DKIM signing occurs for outbound mail from custom domains » tant que
    ce n'est pas configuré ; deux CNAME selector1._domainkey et
    selector2._domainkey, valeurs à lire dans le portail Defender ; bascule
    « Sign messages for this domain with DKIM signatures » ; sous-domaine
    conseillé pour les services d'envoi en masse.
  - https://toolbox.googleapps.com/apps/messageheader/ et
    https://mxtoolbox.com/blacklists.aspx : 200 le 22/12.
  - Aevia Security : security.aevia.services/pricing (SPF / DKIM / DMARC
    349 €, « Prix fixes, sans abonnement », accès standard sinon devis ;
    audit gratuit, sans inscription, ~60 secondes). Le contrôle SPF (qualifier,
    nombre de recherches) et DMARC (p=, rua=) de l'audit : skysecurity
    origin/main, apps/api/src/analyzers/analyzers.service.ts. L'audit ne
    devine pas le sélecteur DKIM : on ne dit PAS qu'il vérifie DKIM.

  Non écrit faute de preuve : « la cause la plus fréquente » chiffrée, tout
  pourcentage de mails en spam, le contenu détaillé du forfait à 349 €, un
  durcissement Gmail en novembre 2025, un seuil « bulk » chez Yahoo, un
  include SPF réel d'un outil tiers (exemples génériques à la place).
  Aucun client, aucun résultat chiffré : il n'y en a pas à citer.
*/
export const MAILS_SPAMS: BlogPost = {
  slug: "mails-arrivent-dans-les-spams",
  title: "Mes mails arrivent dans les spams : vérifier et corriger son domaine (SPF, DKIM, DMARC)",
  metaTitle: "Mes mails arrivent dans les spams : causes et solutions",
  metaDescription:
    "Devis et factures en spam ? Vérifiez SPF, DKIM et DMARC en 5 minutes, corrigez votre domaine et protégez votre adresse contre l'usurpation.",
  excerpt:
    "Devis, confirmations de réservation et factures qui finissent en spam, ou adresse usurpée : comment vérifier SPF, DKIM et DMARC en 5 minutes avec Gmail, ce qu'exigent Gmail, Yahoo et Outlook.com, les deux pièges du SPF et les autres causes une fois le domaine propre.",
  date: "2026-12-22",
  readingTime: "8 min",
  category: "Cybersécurité",
  content: `Si vos mails professionnels arrivent dans les spams, commencez par vérifier que votre nom de domaine est authentifié avec SPF, DKIM et DMARC : sans eux, Gmail, Yahoo et Outlook.com se méfient de vos messages. Voici comment le vérifier vous-même en quelques minutes, puis le corriger chez votre fournisseur.

## À retenir en 30 secondes

- **Quand les mails d'une adresse professionnelle arrivent dans les spams, la première chose à vérifier est l'authentification du domaine** : les trois enregistrements SPF, DKIM et DMARC.
- **Le test prend 5 minutes** : envoyez-vous un mail sur une adresse Gmail, ouvrez « Afficher l'original » et lisez PASS ou FAIL en face de chaque ligne.
- **Gmail, Yahoo et Outlook.com l'exigent désormais** : SPF ou DKIM pour tout le monde, les trois pour les gros expéditeurs.
- **Une fois le domaine propre**, il reste le contenu, les liens, les pièces jointes et la réputation : on les regarde ensuite, pas avant.

---

## Pourquoi vos devis et vos factures finissent en spam

Vous envoyez un devis depuis l'adresse de votre entreprise, une confirmation de réservation, une facture. Le client ne la voit jamais, ou la retrouve trois jours plus tard dans ses indésirables. Avant d'accuser votre texte, regardez ailleurs : la messagerie du client doit d'abord pouvoir prouver que le message vient bien de vous.

Le protocole d'envoi des e-mails, à lui seul, ne vérifie pas l'expéditeur : n'importe qui peut écrire votre adresse dans le champ « De ». Les messageries s'appuient donc sur trois contrôles publiés dans le DNS de votre domaine, cette fiche technique qui dit au monde où se trouvent votre site et vos mails. Sans eux, votre devis ressemble à n'importe quel faux mail à votre nom, et il est traité comme tel.

## SPF, DKIM et DMARC sans jargon

Pensez à un courrier important : SPF est la liste des facteurs autorisés à le porter, DKIM le cachet de cire sur l'enveloppe, DMARC la consigne laissée au gardien quand l'un des deux manque.

| Contrôle | Son rôle | Où ça se règle | Exemple de valeur |
|---|---|---|---|
| SPF | Liste les serveurs qui ont le droit d'envoyer avec votre domaine | Un enregistrement TXT sur le domaine, chez votre registrar ou votre hébergeur DNS | \`v=spf1 include:_spf.google.com ~all\` |
| DKIM | Signe chaque message : la messagerie du client vérifie qu'il vient de votre domaine et n'a pas été modifié | Une clé créée dans votre messagerie (Google Workspace, Microsoft 365…), publiée dans le DNS | \`v=DKIM1; k=rsa; p=MIIBIjAN…\` |
| DMARC | Dit quoi faire d'un mail qui échoue aux deux autres contrôles, et où vous envoyer des rapports | Un enregistrement TXT sur \`_dmarc.exemple.fr\` | \`v=DMARC1; p=none; rua=mailto:dmarc@exemple.fr\` |

Un détail fait toute la différence : pour que DMARC réussisse, SPF ou DKIM doit réussir **avec le même domaine que celui de l'adresse affichée dans « De »**. Un logiciel de facturation qui envoie au nom de contact@exemple.fr mais signe avec son propre domaine passe ses contrôles à lui, et échoue les vôtres. Les [consignes de Google pour les expéditeurs](https://support.google.com/a/answer/81126) demandent d'ailleurs que le domaine « De » corresponde au domaine SPF ou DKIM.

## Le test en 5 minutes

1. Depuis votre adresse professionnelle, envoyez un mail à une adresse Gmail personnelle (créez-en une si besoin, c'est gratuit).
2. Ouvrez-le dans Gmail sur un ordinateur, cliquez sur l'icône **Plus** (les trois points) à côté du bouton Répondre, puis sur **Afficher l'original** ([aide Gmail](https://support.google.com/mail/answer/29436)).
3. En haut de la page qui s'ouvre, lisez les lignes **SPF**, **DKIM** et **DMARC** : chacune affiche un résultat, PASS (réussi) ou FAIL (échoué). Plus bas, la ligne \`Authentication-Results\` reprend les mêmes résultats sous la forme \`spf=pass\`, \`dkim=pass\`, \`dmarc=pass\`.
4. Recommencez depuis chaque outil qui envoie en votre nom : logiciel de devis et de facturation, module de réservation, boutique en ligne. Chacun est un expéditeur distinct, avec son propre résultat.
5. Pas de Gmail sous la main ? Copiez l'en-tête complet du mail et collez-le dans l'[outil Messageheader de Google](https://toolbox.googleapps.com/apps/messageheader/), qui le lit pour vous.

Pour contrôler au passage le reste de votre site (certificat, en-têtes, fuites), voir [notre guide pour tester la sécurité d'un site gratuitement](/fr/blog/tester-securite-site-web-gratuit).

| Ce que vous lisez | Ce que ça veut dire | Quoi faire |
|---|---|---|
| SPF : FAIL ou SOFTFAIL | Le serveur qui a envoyé n'est pas dans votre liste SPF | Ajouter cet outil à votre unique enregistrement SPF |
| DKIM absent ou FAIL | Le message n'est pas signé avec votre domaine | Activer DKIM dans la messagerie ou l'outil concerné |
| DMARC : FAIL | Ni SPF ni DKIM ne réussissent avec le domaine affiché dans « De » | Régler l'outil pour qu'il signe avec votre domaine |
| Aucune ligne DMARC | Votre domaine n'a pas d'enregistrement DMARC | En publier un, en commençant par \`p=none\` |
| PASS partout | L'authentification est en ordre | Chercher la cause ailleurs (voir plus bas) |

## Ce qu'exigent Gmail, Yahoo et Outlook.com

| Messagerie | Tous les expéditeurs | Gros expéditeurs | Depuis |
|---|---|---|---|
| Gmail | SPF ou DKIM, DNS direct et inverse valides, connexion TLS, taux de spam sous 0,3 % ([consignes de Google](https://support.google.com/a/answer/81126)) | Plus de 5 000 messages par jour vers des comptes Gmail : SPF et DKIM, DMARC (\`p=none\` suffit), domaine « De » aligné, désabonnement en un clic | 1er février 2024 |
| Yahoo | SPF ou DKIM, taux de spam sous 0,3 % ([règles de Yahoo](https://senders.yahooinc.com/best-practices/)) | SPF et DKIM, DMARC valide d'au moins \`p=none\` qui doit réussir, désabonnement en un clic | Février 2024 |
| Outlook.com (outlook.com, hotmail.com, live.com) | Rien de nouveau dans l'annonce | Plus de 5 000 messages par jour : SPF et DKIM réussis, DMARC d'au moins \`p=none\` aligné sur SPF ou DKIM ([annonce de Microsoft du 2 avril 2025](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730)) | 5 mai 2025 : courrier indésirable, puis rejet possible |

Un artisan n'envoie pas 5 000 mails par jour, mais la colonne « Tous les expéditeurs » le concerne déjà. Google précise qu'un message non authentifié peut être classé en spam ou refusé avec l'erreur \`5.7.26\` ([consignes de Google](https://support.google.com/a/answer/81126)). Si un client vous transfère un avis d'erreur qui contient ce code, vous savez où chercher.

## La limite des 10 recherches DNS de SPF

Chaque \`include:\`, \`a\`, \`mx\`, \`ptr\`, \`exists\` et \`redirect\` de votre SPF oblige la messagerie du client à faire une recherche DNS. La norme fixe un plafond de 10 : au-delà, le résultat est une erreur permanente (\`permerror\`) et votre SPF ne sert plus à rien ([RFC 7208, section 4.6.4](https://www.rfc-editor.org/rfc/rfc7208.html)).

Le piège est sournois : un seul \`include:\` peut en contenir d'autres, qui comptent aussi. Ajoutez une messagerie, un logiciel de facturation, un outil de newsletter et une boutique, et le compteur grimpe vite. Pour rester sous le plafond :

- Retirez les outils que vous n'utilisez plus : un \`include:\` oublié compte toujours.
- N'utilisez pas \`ptr\`, que la norme elle-même déconseille de publier.
- Envoyez les newsletters depuis un sous-domaine (par exemple \`news.exemple.fr\`), qui a son propre SPF.

## Le piège classique : deux enregistrements SPF

Vous ajoutez un nouvel outil, son aide vous dit de créer un enregistrement TXT qui commence par \`v=spf1\`, et vous le créez à côté de celui qui existait. Résultat : deux enregistrements SPF sur le même domaine. La norme est claire, c'est une erreur permanente, et aucun des deux ne compte plus ([RFC 7208, section 3.2](https://www.rfc-editor.org/rfc/rfc7208.html)).

Avant, avec deux enregistrements :

- \`v=spf1 include:_spf.google.com ~all\`
- \`v=spf1 include:spf.votre-logiciel.example ~all\`

Après, fusionnés en un seul :

- \`v=spf1 include:_spf.google.com include:spf.votre-logiciel.example ~all\`

Retenez la règle : un seul enregistrement, un seul \`v=spf1\` au début, un seul \`all\` à la fin.

## DMARC par étapes : none, puis quarantine, puis reject

1. **\`p=none\`** : vous observez. Rien ne change pour vos mails, mais les messageries vous envoient des rapports à l'adresse indiquée dans \`rua=\`. C'est le minimum demandé aux gros expéditeurs par Google, Yahoo et Microsoft.
2. **\`p=quarantine\`** : quand les rapports montrent que tous vos outils légitimes passent, les mails qui échouent sont traités comme suspects, en pratique rangés en spam.
3. **\`p=reject\`** : les mails qui échouent sont refusés. C'est le niveau qui protège vraiment votre adresse contre l'usurpation.

Les trois niveaux sont définis par [la norme DMARC, RFC 7489, section 6.3](https://www.rfc-editor.org/rfc/rfc7489.html). Passer directement à \`reject\` sans avoir observé, c'est risquer de bloquer vos propres factures si un outil oublié n'est pas authentifié. Les rapports arrivent en fichiers XML peu lisibles : un outil de lecture DMARC, ou quelqu'un qui sait les lire, fait gagner du temps.

## Usurpation : ce que DMARC empêche, et ce qu'il n'empêche pas

Si des inconnus reçoivent des mails « de votre part », ou si vous recevez des avis de non-distribution pour des messages que vous n'avez jamais envoyés, votre adresse est probablement usurpée. Voici ce qu'un DMARC en \`quarantine\` ou \`reject\` change :

- **Il bloque** les mails qui affichent exactement votre domaine dans « De » sans passer SPF ou DKIM alignés, chez les messageries qui appliquent DMARC.
- **Il ne bloque pas** un domaine qui ressemble au vôtre (\`exernple.fr\` au lieu de \`exemple.fr\`, un tiret en plus, une autre extension) : c'est un autre domaine, avec ses propres règles.
- **Il ne bloque pas** un faux nom affiché : « Boulangerie Martin » avec une adresse Gmail quelconque derrière.
- **Il ne bloque pas** les mails envoyés depuis votre vrai compte piraté : ils passent SPF et DKIM, puisqu'ils partent de chez vous. Là, la réponse est le mot de passe et la double authentification (voir [notre guide des mots de passe pour comptes professionnels](/fr/blog/securite-mots-de-passe-comptes-pros)).

Premier réflexe : ouvrez votre dossier des messages envoyés. Si les mails suspects y figurent, c'est votre compte qui est compromis, pas seulement votre adresse qui est imitée.

## Domaine propre, mais toujours en spam : les autres causes

Quand les trois lignes affichent PASS, cherchez ici :

- **Le contenu** : objet tout en majuscules, points d'exclamation en série, « GRATUIT » ou « URGENT » dans un devis. Écrivez comme à un client, pas comme une affiche.
- **Les liens raccourcis** : un lien passé par un raccourcisseur public masque la vraie destination, et les filtres s'en méfient. Mettez le lien complet vers votre site.
- **La pièce jointe** : préférez un PDF à une archive \`.zip\` ou à un document avec macros, et évitez les fichiers très lourds ; un lien vers votre espace client peut les remplacer.
- **La réputation** : un envoi groupé d'un coup à une vieille liste, des adresses qui n'existent plus, des destinataires qui cliquent sur Spam font baisser la note de votre domaine. Google suit ce taux de plaintes dans son outil Postmaster Tools.
- **Une liste noire** : l'adresse IP de votre serveur ou votre domaine peut figurer sur une liste de blocage. Vérifiez-le gratuitement avec le [contrôle de listes noires de MXToolbox](https://mxtoolbox.com/blacklists.aspx).
- **Le destinataire lui-même** : demandez-lui de marquer votre mail comme non spam et de vous ajouter à ses contacts ; c'est aussi un signal pour sa messagerie.

Si plusieurs personnes répondent depuis la même adresse de contact, une [boîte mail partagée](https://inbox.aevia.services/fr/solutions/boite-mail-partagee) évite les doublons et les oublis. Elle ne remplace pas l'authentification du domaine, qui se règle dans le DNS.

## Activer DKIM chez Google Workspace et Microsoft 365

- **Google Workspace** : dans la console d'administration, ouvrez Gmail puis **Authentifier les e-mails**, générez l'enregistrement (2 048 bits si votre hébergeur DNS l'accepte), publiez-le en TXT sur \`google._domainkey\`, puis cliquez sur **Lancer l'authentification**. Google prévient qu'il faut parfois jusqu'à 48 heures ([guide officiel de Google](https://knowledge.workspace.google.com/admin/security/set-up-dkim)).
- **Microsoft 365** : tant que vous ne l'activez pas, les mails de votre propre domaine ne sont pas signés DKIM avec ce domaine. Créez les deux enregistrements CNAME \`selector1._domainkey\` et \`selector2._domainkey\` avec les valeurs que donne le portail Microsoft Defender, puis activez la signature DKIM du domaine ([guide officiel de Microsoft](https://learn.microsoft.com/defender-office-365/email-authentication-dkim-configure)).
- **Les autres outils** (logiciel de facturation, boutique, outil de newsletter) : cherchez « DKIM » ou « domaine d'envoi » dans leur aide. Chacun doit signer avec votre domaine, sinon DMARC échouera pour ses mails.

## Faire vérifier et corriger par Aevia Security

- **Audit gratuit**, sans inscription, résultat en 60 secondes environ : il contrôle le certificat, les en-têtes et le DNS de votre domaine, dont vos enregistrements SPF et DMARC, et vérifie si votre domaine apparaît dans des fuites de données connues.
- **Forfait SPF / DKIM / DMARC à 349 €**, sans abonnement, pour la mise en place des trois enregistrements. Le prix vaut pour un accès standard (DNS ou registrar, hébergement ou administration du site) ; sinon, sur devis.
- **Guides gratuits** pour le faire vous-même : [SPF](https://security.aevia.services/guides/spf), [DKIM](https://security.aevia.services/guides/dkim) et [DMARC](https://security.aevia.services/guides/dmarc).

Lancez l'[audit gratuit d'Aevia Security](https://security.aevia.services/) sur votre domaine : en une minute, vous saurez si vos mails partent avec un SPF et un DMARC en ordre. Si la correction vous prend plus de temps que vous n'en avez, le [forfait SPF / DKIM / DMARC](https://security.aevia.services/pricing) s'en charge.`,
  faq: [
    {
      q: "Pourquoi mes mails arrivent-ils dans les spams alors que je n'envoie pas de publicité ?",
      a: "Parce que le filtre regarde qui envoie avant de lire ce qui est écrit. Depuis février 2024, Gmail et Yahoo demandent à tous les expéditeurs au moins SPF ou DKIM : un devis parti d'un domaine non authentifié peut finir en spam.",
    },
    {
      q: "Un artisan qui envoie peu de mails est-il concerné ?",
      a: "Oui. Les règles de Gmail et Yahoo pour tous les expéditeurs s'appliquent dès le premier mail ; le seuil de 5 000 messages par jour ne déclenche que les exigences supplémentaires.",
    },
    {
      q: "Combien de temps faut-il pour que la correction fonctionne ?",
      a: "Une modification DNS met un peu de temps à se propager, selon la durée de vie de l'ancien enregistrement. Pour DKIM, Google prévient qu'il faut parfois jusqu'à 48 heures avant que l'authentification fonctionne.",
    },
    {
      q: "Faut-il mettre DMARC en reject tout de suite ?",
      a: "Non. Commencez par p=none pour recevoir les rapports, vérifiez que tous vos outils d'envoi passent, puis montez à quarantine et enfin à reject.",
    },
    {
      q: "Mon adresse mail est utilisée pour envoyer des spams : que faire ?",
      a: "Regardez d'abord vos messages envoyés : s'ils y sont, changez le mot de passe et activez la double authentification. Sinon, votre adresse est imitée : publiez un DMARC, puis passez-le en quarantine ou en reject.",
    },
    {
      q: "Peut-on avoir deux enregistrements SPF sur le même domaine ?",
      a: "Non. Deux enregistrements SPF donnent une erreur permanente selon la RFC 7208 : fusionnez-les en un seul, qui liste tous vos outils d'envoi.",
    },
    {
      q: "Combien coûte la correction ?",
      a: "Rien si vous la faites vous-même avec les guides gratuits. Chez Aevia Security, le forfait SPF / DKIM / DMARC coûte 349 € sans abonnement, et l'audit qui vérifie votre domaine est gratuit.",
    },
  ],
  i18n: {
    en: {
      title: "My emails are going to spam: how to check and fix your domain (SPF, DKIM, DMARC)",
      metaTitle: "Emails going to spam? Check and fix SPF, DKIM and DMARC",
      metaDescription:
        "Quotes and invoices landing in spam? Check SPF, DKIM and DMARC in 5 minutes, fix your domain and protect your address from spoofing.",
      excerpt:
        "Quotes, booking confirmations and invoices landing in spam, or a spoofed address: how to check SPF, DKIM and DMARC in 5 minutes with Gmail, what Gmail, Yahoo and Outlook.com require, the two SPF traps and the other causes once your domain is clean.",
      category: "Cybersecurity",
      content: `If your business emails land in spam, start by checking that your domain name is authenticated with SPF, DKIM and DMARC: without them, Gmail, Yahoo and Outlook.com distrust your messages. Here is how to check it yourself in a few minutes, then fix it with your provider.

## Key points in 30 seconds

- **When emails from a business address go to spam, the first thing to check is domain authentication**: the three records SPF, DKIM and DMARC.
- **The test takes 5 minutes**: send yourself an email at a Gmail address, open “Show original” and read PASS or FAIL next to each line.
- **Gmail, Yahoo and Outlook.com now require it**: SPF or DKIM for everyone, all three for bulk senders.
- **Once the domain is clean**, what is left is content, links, attachments and reputation: look at those afterwards, not before.

---

## Why your quotes and invoices end up in spam

You send a quote from your business address, a booking confirmation, an invoice. The customer never sees it, or finds it three days later in their junk folder. Before blaming your wording, look elsewhere: the customer's mailbox first has to be able to prove that the message really comes from you.

The email sending protocol, on its own, does not check the sender: anyone can type your address into the “From” field. So mailbox providers rely on three checks published in your domain's DNS, the technical record that tells the world where your website and your email live. Without them, your quote looks like any fake email sent in your name, and it is treated as one.

## SPF, DKIM and DMARC without the jargon

Think of an important letter: SPF is the list of couriers allowed to carry it, DKIM is the wax seal on the envelope, DMARC is the instruction left with the doorman when one of the two is missing.

| Check | What it does | Where you set it | Example value |
|---|---|---|---|
| SPF | Lists the servers allowed to send with your domain | A TXT record on the domain, at your registrar or DNS host | \`v=spf1 include:_spf.google.com ~all\` |
| DKIM | Signs every message: the customer's mailbox checks that it comes from your domain and was not altered | A key created in your email service (Google Workspace, Microsoft 365…), published in DNS | \`v=DKIM1; k=rsa; p=MIIBIjAN…\` |
| DMARC | Says what to do with an email that fails the other two checks, and where to send you reports | A TXT record on \`_dmarc.example.com\` | \`v=DMARC1; p=none; rua=mailto:dmarc@example.com\` |

One detail makes all the difference: for DMARC to pass, SPF or DKIM must pass **with the same domain as the address shown in “From”**. An invoicing tool that sends on behalf of contact@example.com but signs with its own domain passes its own checks and fails yours. [Google's sender guidelines](https://support.google.com/a/answer/81126) indeed require the “From” domain to match the SPF or DKIM domain.

## The 5-minute test

1. From your business address, send an email to a personal Gmail address (create one if needed, it is free).
2. Open it in Gmail on a computer, click the **More** icon (the three dots) next to the Reply button, then **Show original** ([Gmail Help](https://support.google.com/mail/answer/29436)).
3. At the top of the page that opens, read the **SPF**, **DKIM** and **DMARC** lines: each one shows a result, PASS or FAIL. Further down, the \`Authentication-Results\` line repeats the same results as \`spf=pass\`, \`dkim=pass\`, \`dmarc=pass\`.
4. Repeat from every tool that sends in your name: quoting and invoicing software, booking module, online shop. Each one is a separate sender, with its own result.
5. No Gmail at hand? Copy the full email header and paste it into [Google's Messageheader tool](https://toolbox.googleapps.com/apps/messageheader/), which reads it for you.

To check the rest of your website at the same time (certificate, headers, leaks), see [our guide to testing a website's security for free](/en/blog/tester-securite-site-web-gratuit).

| What you read | What it means | What to do |
|---|---|---|
| SPF: FAIL or SOFTFAIL | The server that sent it is not in your SPF list | Add that tool to your single SPF record |
| DKIM missing or FAIL | The message is not signed with your domain | Turn on DKIM in the email service or tool concerned |
| DMARC: FAIL | Neither SPF nor DKIM passes with the domain shown in “From” | Set the tool up to sign with your domain |
| No DMARC line | Your domain has no DMARC record | Publish one, starting with \`p=none\` |
| PASS everywhere | Authentication is in order | Look for the cause elsewhere (see below) |

## What Gmail, Yahoo and Outlook.com require

| Mailbox provider | All senders | Bulk senders | Since |
|---|---|---|---|
| Gmail | SPF or DKIM, valid forward and reverse DNS, TLS connection, spam rate below 0.3% ([Google's guidelines](https://support.google.com/a/answer/81126)) | More than 5,000 messages per day to Gmail accounts: SPF and DKIM, DMARC (\`p=none\` is enough), aligned “From” domain, one-click unsubscribe | February 1, 2024 |
| Yahoo | SPF or DKIM, spam rate below 0.3% ([Yahoo's rules](https://senders.yahooinc.com/best-practices/)) | SPF and DKIM, a valid DMARC of at least \`p=none\` that must pass, one-click unsubscribe | February 2024 |
| Outlook.com (outlook.com, hotmail.com, live.com) | Nothing new in the announcement | More than 5,000 messages per day: SPF and DKIM passing, DMARC of at least \`p=none\` aligned with SPF or DKIM ([Microsoft's announcement of April 2, 2025](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730)) | May 5, 2025: junk folder, then possible rejection |

A tradesperson does not send 5,000 emails a day, but the “All senders” column already applies to them. Google states that an unauthenticated message may be marked as spam or rejected with error \`5.7.26\` ([Google's guidelines](https://support.google.com/a/answer/81126)). If a customer forwards you a bounce notice containing that code, you know where to look.

## SPF's limit of 10 DNS lookups

Every \`include:\`, \`a\`, \`mx\`, \`ptr\`, \`exists\` and \`redirect\` in your SPF forces the customer's mailbox to perform a DNS lookup. The standard sets a cap of 10: beyond it, the result is a permanent error (\`permerror\`) and your SPF becomes useless ([RFC 7208, section 4.6.4](https://www.rfc-editor.org/rfc/rfc7208.html)).

The trap is sneaky: a single \`include:\` can contain others, and they count too. Add an email service, invoicing software, a newsletter tool and an online shop, and the counter climbs fast. To stay under the cap:

- Remove the tools you no longer use: a forgotten \`include:\` still counts.
- Do not use \`ptr\`, which the standard itself advises against publishing.
- Send newsletters from a subdomain (for example \`news.example.com\`), which has its own SPF.

## The classic trap: two SPF records

You add a new tool, its help page tells you to create a TXT record starting with \`v=spf1\`, and you create it next to the one that already existed. Result: two SPF records on the same domain. The standard is clear: it is a permanent error, and neither of them counts anymore ([RFC 7208, section 3.2](https://www.rfc-editor.org/rfc/rfc7208.html)).

Before, with two records:

- \`v=spf1 include:_spf.google.com ~all\`
- \`v=spf1 include:spf.your-software.example ~all\`

After, merged into one:

- \`v=spf1 include:_spf.google.com include:spf.your-software.example ~all\`

Remember the rule: one record, one \`v=spf1\` at the start, one \`all\` at the end.

## DMARC step by step: none, then quarantine, then reject

1. **\`p=none\`**: you observe. Nothing changes for your emails, but mailbox providers send you reports at the address given in \`rua=\`. This is the minimum Google, Yahoo and Microsoft ask of bulk senders.
2. **\`p=quarantine\`**: once the reports show that all your legitimate tools pass, emails that fail are treated as suspicious, in practice filed as spam.
3. **\`p=reject\`**: emails that fail are refused. This is the level that really protects your address from spoofing.

The three levels are defined by [the DMARC standard, RFC 7489, section 6.3](https://www.rfc-editor.org/rfc/rfc7489.html). Jumping straight to \`reject\` without observing first means risking blocking your own invoices if a forgotten tool is not authenticated. Reports arrive as hard-to-read XML files: a DMARC report reader, or someone who knows how to read them, saves time.

## Spoofing: what DMARC prevents, and what it does not

If strangers receive emails “from you”, or you receive bounce notices for messages you never sent, your address is probably being spoofed. Here is what a DMARC policy at \`quarantine\` or \`reject\` changes:

- **It blocks** emails that show exactly your domain in “From” without passing aligned SPF or DKIM, at mailbox providers that enforce DMARC.
- **It does not block** a domain that looks like yours (\`exarnple.com\` instead of \`example.com\`, an extra hyphen, another extension): that is a different domain, with its own rules.
- **It does not block** a fake display name: “Martin's Bakery” with some random Gmail address behind it.
- **It does not block** emails sent from your real, hacked account: they pass SPF and DKIM, since they leave from your side. There, the answer is your password and two-factor authentication (see [our password guide for business accounts](/en/blog/securite-mots-de-passe-comptes-pros)).

First reflex: open your sent folder. If the suspicious emails are there, it is your account that is compromised, not just your address being imitated.

## Clean domain, still in spam: the other causes

When all three lines show PASS, look here:

- **Content**: a subject line in all caps, strings of exclamation marks, “FREE” or “URGENT” in a quote. Write as you would to a customer, not like a billboard.
- **Shortened links**: a link run through a public URL shortener hides the real destination, and filters distrust it. Use the full link to your website.
- **Attachments**: prefer a PDF to a \`.zip\` archive or a document with macros, and avoid very large files; a link to your customer area can replace them.
- **Reputation**: a one-off mass send to an old list, addresses that no longer exist, recipients clicking Spam all lower your domain's score. Google tracks that complaint rate in its Postmaster Tools.
- **A blocklist**: your server's IP address or your domain may be on a blocklist. Check it for free with [MXToolbox's blacklist check](https://mxtoolbox.com/blacklists.aspx).
- **The recipient themselves**: ask them to mark your email as not spam and add you to their contacts; that is also a signal for their mailbox.

If several people reply from the same contact address, a [shared inbox](https://inbox.aevia.services/en/solutions/boite-mail-partagee) avoids duplicates and forgotten emails. It does not replace domain authentication, which is set in DNS.

## Turning on DKIM in Google Workspace and Microsoft 365

- **Google Workspace**: in the Admin console, open Gmail, then **Authenticate email**, generate the record (2,048 bits if your DNS host accepts it), publish it as a TXT record on \`google._domainkey\`, then click **Start authentication**. Google warns that it can take up to 48 hours ([Google's official guide](https://knowledge.workspace.google.com/admin/security/set-up-dkim)).
- **Microsoft 365**: until you turn it on, emails from your own domain are not DKIM-signed with that domain. Create the two CNAME records \`selector1._domainkey\` and \`selector2._domainkey\` with the values shown in the Microsoft Defender portal, then turn on DKIM signing for the domain ([Microsoft's official guide](https://learn.microsoft.com/defender-office-365/email-authentication-dkim-configure)).
- **Other tools** (invoicing software, online shop, newsletter tool): search their help for “DKIM” or “sending domain”. Each one must sign with your domain, otherwise DMARC will fail for its emails.

## Have Aevia Security check and fix it

- **Free audit**, no sign-up, results in about 60 seconds: it checks the certificate, the headers and your domain's DNS, including your SPF and DMARC records, and whether your domain appears in known data breaches.
- **SPF / DKIM / DMARC package at €349**, no subscription, to set up all three records. The price applies to standard access (DNS or registrar, hosting or website admin); otherwise, on quote.
- **Free guides** to do it yourself: [SPF](https://security.aevia.services/guides/spf), [DKIM](https://security.aevia.services/guides/dkim) and [DMARC](https://security.aevia.services/guides/dmarc).

Run the [free Aevia Security audit](https://security.aevia.services/) on your domain: in one minute, you will know whether your emails leave with SPF and DMARC in order. If fixing it takes more time than you have, the [SPF / DKIM / DMARC package](https://security.aevia.services/pricing) takes care of it.`,
      faq: [
        {
          q: "Why do my emails go to spam when I don't send advertising?",
          a: "Because the filter looks at who is sending before reading what is written. Since February 2024, Gmail and Yahoo have required at least SPF or DKIM from all senders: a quote sent from an unauthenticated domain can end up in spam.",
        },
        {
          q: "Does this apply to a small business that sends few emails?",
          a: "Yes. Gmail's and Yahoo's rules for all senders apply from the very first email; the threshold of 5,000 messages per day only triggers the extra requirements.",
        },
        {
          q: "How long does it take for the fix to work?",
          a: "A DNS change takes a little time to propagate, depending on how long the old record was set to live. For DKIM, Google warns that it can take up to 48 hours before authentication works.",
        },
        {
          q: "Should I set DMARC to reject right away?",
          a: "No. Start with p=none to receive reports, check that all your sending tools pass, then move up to quarantine and finally to reject.",
        },
        {
          q: "My email address is being used to send spam: what should I do?",
          a: "First check your sent folder: if the emails are there, change your password and turn on two-factor authentication. If not, your address is being imitated: publish a DMARC record, then move it to quarantine or reject.",
        },
        {
          q: "Can a domain have two SPF records?",
          a: "No. Two SPF records produce a permanent error under RFC 7208: merge them into a single one that lists all your sending tools.",
        },
        {
          q: "How much does the fix cost?",
          a: "Nothing if you do it yourself with the free guides. At Aevia Security, the SPF / DKIM / DMARC package costs €349 with no subscription, and the audit that checks your domain is free.",
        },
      ],
    },
    es: {
      title: "Mis correos llegan a spam: cómo revisar y corregir tu dominio (SPF, DKIM, DMARC)",
      metaTitle: "Mis correos llegan a spam: causas y cómo corregirlo",
      metaDescription:
        "¿Presupuestos y facturas en spam? Revisa SPF, DKIM y DMARC en 5 minutos, corrige tu dominio y protege tu dirección contra la suplantación.",
      excerpt:
        "Presupuestos, confirmaciones de reserva y facturas que acaban en spam, o una dirección suplantada: cómo revisar SPF, DKIM y DMARC en 5 minutos con Gmail, qué exigen Gmail, Yahoo y Outlook.com, las dos trampas del SPF y las demás causas cuando el dominio ya está en orden.",
      category: "Ciberseguridad",
      content: `Si tus correos profesionales llegan a spam, empieza por comprobar que tu dominio está autenticado con SPF, DKIM y DMARC: sin ellos, Gmail, Yahoo y Outlook.com desconfían de tus mensajes. Así lo compruebas tú mismo en pocos minutos y luego lo corriges con tu proveedor.

## Lo esencial en 30 segundos

- **Cuando los correos de una dirección profesional llegan a spam, lo primero que hay que revisar es la autenticación del dominio**: los tres registros SPF, DKIM y DMARC.
- **La prueba toma 5 minutos**: envíate un correo a una dirección de Gmail, abre «Mostrar versión original» y lee PASS o FAIL junto a cada línea.
- **Gmail, Yahoo y Outlook.com ya lo exigen**: SPF o DKIM para todos, los tres para los remitentes masivos.
- **Con el dominio en orden**, quedan el contenido, los enlaces, los adjuntos y la reputación: se revisan después, no antes.

---

## Por qué tus presupuestos y facturas acaban en spam

Envías un presupuesto desde la dirección de tu negocio, una confirmación de reserva, una factura. El cliente nunca la ve, o la encuentra tres días después en su carpeta de correo no deseado. Antes de culpar a tu texto, mira en otra parte: el servicio de correo del cliente primero tiene que poder comprobar que el mensaje viene de verdad de ti.

El protocolo de envío del correo, por sí solo, no verifica al remitente: cualquiera puede escribir tu dirección en el campo «De». Por eso los servicios de correo se apoyan en tres controles publicados en el DNS de tu dominio, la ficha técnica que le dice al mundo dónde están tu web y tu correo. Sin ellos, tu presupuesto se parece a cualquier correo falso enviado en tu nombre, y se trata como tal.

## SPF, DKIM y DMARC sin tecnicismos

Piensa en una carta importante: SPF es la lista de carteros autorizados a llevarla, DKIM el sello de lacre en el sobre, DMARC la instrucción que se deja al portero cuando falta uno de los dos.

| Control | Qué hace | Dónde se configura | Ejemplo de valor |
|---|---|---|---|
| SPF | Enumera los servidores que pueden enviar con tu dominio | Un registro TXT en el dominio, en tu registrador o tu proveedor de DNS | \`v=spf1 include:_spf.google.com ~all\` |
| DKIM | Firma cada mensaje: el correo del cliente comprueba que viene de tu dominio y que no se modificó | Una clave creada en tu servicio de correo (Google Workspace, Microsoft 365…), publicada en el DNS | \`v=DKIM1; k=rsa; p=MIIBIjAN…\` |
| DMARC | Indica qué hacer con un correo que no supera los otros dos controles, y adónde enviarte informes | Un registro TXT en \`_dmarc.ejemplo.com\` | \`v=DMARC1; p=none; rua=mailto:dmarc@ejemplo.com\` |

Un detalle lo cambia todo: para que DMARC se supere, SPF o DKIM deben superarse **con el mismo dominio que el de la dirección que aparece en «De»**. Un programa de facturación que envía en nombre de contacto@ejemplo.com pero firma con su propio dominio supera sus controles y falla los tuyos. Las [directrices de Google para remitentes](https://support.google.com/a/answer/81126) exigen, de hecho, que el dominio «De» coincida con el dominio SPF o DKIM.

## La prueba en 5 minutos

1. Desde tu dirección profesional, envía un correo a una dirección personal de Gmail (crea una si hace falta, es gratis).
2. Ábrelo en Gmail en una computadora, haz clic en el icono **Más** (los tres puntos) junto al botón Responder y luego en **Mostrar versión original** ([ayuda de Gmail](https://support.google.com/mail/answer/29436)).
3. Arriba de la página que se abre, lee las líneas **SPF**, **DKIM** y **DMARC**: cada una muestra un resultado, PASS (superado) o FAIL (fallido). Más abajo, la línea \`Authentication-Results\` repite los mismos resultados en la forma \`spf=pass\`, \`dkim=pass\`, \`dmarc=pass\`.
4. Repite desde cada herramienta que envía en tu nombre: programa de presupuestos y facturación, módulo de reservas, tienda en línea. Cada una es un remitente distinto, con su propio resultado.
5. ¿No tienes Gmail a mano? Copia el encabezado completo del correo y pégalo en la [herramienta Messageheader de Google](https://toolbox.googleapps.com/apps/messageheader/), que lo lee por ti.

Para revisar de paso el resto de tu web (certificado, encabezados, filtraciones), consulta [nuestra guía para probar la seguridad de una web gratis](/es/blog/tester-securite-site-web-gratuit).

| Lo que lees | Lo que significa | Qué hacer |
|---|---|---|
| SPF: FAIL o SOFTFAIL | El servidor que envió no está en tu lista SPF | Añadir esa herramienta a tu único registro SPF |
| DKIM ausente o FAIL | El mensaje no está firmado con tu dominio | Activar DKIM en el servicio de correo o la herramienta en cuestión |
| DMARC: FAIL | Ni SPF ni DKIM se superan con el dominio que aparece en «De» | Configurar la herramienta para que firme con tu dominio |
| Ninguna línea DMARC | Tu dominio no tiene registro DMARC | Publicar uno, empezando por \`p=none\` |
| PASS en todo | La autenticación está en orden | Buscar la causa en otra parte (ver más abajo) |

## Qué exigen Gmail, Yahoo y Outlook.com

| Servicio de correo | Todos los remitentes | Remitentes masivos | Desde |
|---|---|---|---|
| Gmail | SPF o DKIM, DNS directo e inverso válidos, conexión TLS, tasa de spam por debajo del 0,3 % ([directrices de Google](https://support.google.com/a/answer/81126)) | Más de 5.000 mensajes al día a cuentas de Gmail: SPF y DKIM, DMARC (basta con \`p=none\`), dominio «De» alineado, baja con un clic | 1 de febrero de 2024 |
| Yahoo | SPF o DKIM, tasa de spam por debajo del 0,3 % ([reglas de Yahoo](https://senders.yahooinc.com/best-practices/)) | SPF y DKIM, un DMARC válido de al menos \`p=none\` que debe superarse, baja con un clic | Febrero de 2024 |
| Outlook.com (outlook.com, hotmail.com, live.com) | Nada nuevo en el anuncio | Más de 5.000 mensajes al día: SPF y DKIM superados, DMARC de al menos \`p=none\` alineado con SPF o DKIM ([anuncio de Microsoft del 2 de abril de 2025](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730)) | 5 de mayo de 2025: correo no deseado, y luego posible rechazo |

Un pequeño negocio no envía 5.000 correos al día, pero la columna «Todos los remitentes» ya le aplica. Google precisa que un mensaje no autenticado puede marcarse como spam o rechazarse con el error \`5.7.26\` ([directrices de Google](https://support.google.com/a/answer/81126)). Si un cliente te reenvía un aviso de error con ese código, ya sabes dónde buscar.

## El límite de 10 consultas DNS de SPF

Cada \`include:\`, \`a\`, \`mx\`, \`ptr\`, \`exists\` y \`redirect\` de tu SPF obliga al correo del cliente a hacer una consulta DNS. La norma fija un tope de 10: por encima, el resultado es un error permanente (\`permerror\`) y tu SPF ya no sirve de nada ([RFC 7208, sección 4.6.4](https://www.rfc-editor.org/rfc/rfc7208.html)).

La trampa es engañosa: un solo \`include:\` puede contener otros, que también cuentan. Suma un servicio de correo, un programa de facturación, una herramienta de boletines y una tienda, y el contador sube rápido. Para quedarte por debajo del tope:

- Quita las herramientas que ya no usas: un \`include:\` olvidado sigue contando.
- No uses \`ptr\`, que la propia norma desaconseja publicar.
- Envía los boletines desde un subdominio (por ejemplo \`news.ejemplo.com\`), que tiene su propio SPF.

## La trampa clásica: dos registros SPF

Añades una herramienta nueva, su ayuda te dice que crees un registro TXT que empieza por \`v=spf1\`, y lo creas al lado del que ya existía. Resultado: dos registros SPF en el mismo dominio. La norma es clara: es un error permanente, y ninguno de los dos cuenta ya ([RFC 7208, sección 3.2](https://www.rfc-editor.org/rfc/rfc7208.html)).

Antes, con dos registros:

- \`v=spf1 include:_spf.google.com ~all\`
- \`v=spf1 include:spf.tu-programa.example ~all\`

Después, fusionados en uno solo:

- \`v=spf1 include:_spf.google.com include:spf.tu-programa.example ~all\`

Quédate con la regla: un solo registro, un solo \`v=spf1\` al principio, un solo \`all\` al final.

## DMARC por etapas: none, luego quarantine, luego reject

1. **\`p=none\`**: observas. Nada cambia para tus correos, pero los servicios de correo te envían informes a la dirección indicada en \`rua=\`. Es el mínimo que Google, Yahoo y Microsoft piden a los remitentes masivos.
2. **\`p=quarantine\`**: cuando los informes muestran que todas tus herramientas legítimas pasan, los correos que fallan se tratan como sospechosos, en la práctica van a spam.
3. **\`p=reject\`**: los correos que fallan se rechazan. Es el nivel que de verdad protege tu dirección contra la suplantación.

Los tres niveles los define [la norma DMARC, RFC 7489, sección 6.3](https://www.rfc-editor.org/rfc/rfc7489.html). Pasar directamente a \`reject\` sin haber observado es arriesgarte a bloquear tus propias facturas si una herramienta olvidada no está autenticada. Los informes llegan en archivos XML poco legibles: un lector de informes DMARC, o alguien que sepa leerlos, ahorra tiempo.

## Suplantación: lo que DMARC impide y lo que no

Si desconocidos reciben correos «de tu parte», o si recibes avisos de no entrega de mensajes que nunca enviaste, probablemente tu dirección está suplantada. Esto es lo que cambia un DMARC en \`quarantine\` o \`reject\`:

- **Bloquea** los correos que muestran exactamente tu dominio en «De» sin superar SPF o DKIM alineados, en los servicios de correo que aplican DMARC.
- **No bloquea** un dominio parecido al tuyo (\`ejernplo.com\` en lugar de \`ejemplo.com\`, un guion de más, otra extensión): es otro dominio, con sus propias reglas.
- **No bloquea** un nombre visible falso: «Panadería Martín» con cualquier dirección de Gmail detrás.
- **No bloquea** los correos enviados desde tu cuenta real hackeada: superan SPF y DKIM, porque salen de tu lado. Ahí la respuesta es la contraseña y la verificación en dos pasos (consulta [nuestra guía de contraseñas para cuentas profesionales](/es/blog/securite-mots-de-passe-comptes-pros)).

Primer reflejo: abre tu carpeta de enviados. Si los correos sospechosos están ahí, es tu cuenta la que está comprometida, no solo tu dirección la que se imita.

## Dominio en orden, pero sigues en spam: las demás causas

Cuando las tres líneas muestran PASS, busca aquí:

- **El contenido**: asunto todo en mayúsculas, signos de exclamación en serie, «GRATIS» o «URGENTE» en un presupuesto. Escribe como a un cliente, no como un cartel.
- **Los enlaces acortados**: un enlace que pasa por un acortador público oculta el destino real, y los filtros desconfían. Pon el enlace completo a tu web.
- **El adjunto**: prefiere un PDF a un archivo \`.zip\` o a un documento con macros, y evita archivos muy pesados; un enlace a tu área de clientes puede sustituirlos.
- **La reputación**: un envío masivo de golpe a una lista antigua, direcciones que ya no existen, destinatarios que hacen clic en Spam bajan la nota de tu dominio. Google sigue esa tasa de quejas en su herramienta Postmaster Tools.
- **Una lista negra**: la dirección IP de tu servidor o tu dominio pueden figurar en una lista de bloqueo. Compruébalo gratis con la [verificación de listas negras de MXToolbox](https://mxtoolbox.com/blacklists.aspx).
- **El propio destinatario**: pídele que marque tu correo como no spam y que te añada a sus contactos; también es una señal para su servicio de correo.

Si varias personas responden desde la misma dirección de contacto, un [buzón compartido](https://inbox.aevia.services/es/solutions/boite-mail-partagee) evita duplicados y olvidos. No sustituye la autenticación del dominio, que se configura en el DNS.

## Activar DKIM en Google Workspace y Microsoft 365

- **Google Workspace**: en la consola de administración, abre Gmail y luego la sección de autenticación del correo, genera el registro (2.048 bits si tu proveedor de DNS lo acepta), publícalo como TXT en \`google._domainkey\` y luego inicia la autenticación. Google advierte que a veces hacen falta hasta 48 horas ([guía oficial de Google](https://knowledge.workspace.google.com/admin/security/set-up-dkim)).
- **Microsoft 365**: mientras no lo actives, los correos de tu propio dominio no se firman con DKIM con ese dominio. Crea los dos registros CNAME \`selector1._domainkey\` y \`selector2._domainkey\` con los valores que muestra el portal de Microsoft Defender y luego activa la firma DKIM del dominio ([guía oficial de Microsoft](https://learn.microsoft.com/defender-office-365/email-authentication-dkim-configure)).
- **Las demás herramientas** (programa de facturación, tienda, herramienta de boletines): busca «DKIM» o «dominio de envío» en su ayuda. Cada una debe firmar con tu dominio; si no, DMARC fallará para sus correos.

## Que Aevia Security lo revise y lo corrija

- **Auditoría gratuita**, sin registro, resultado en unos 60 segundos: revisa el certificado, los encabezados y el DNS de tu dominio, incluidos tus registros SPF y DMARC, y comprueba si tu dominio aparece en filtraciones de datos conocidas.
- **Paquete SPF / DKIM / DMARC por 349 €**, sin suscripción, para configurar los tres registros. El precio vale para un acceso estándar (DNS o registrador, hosting o administración de la web); si no, bajo presupuesto.
- **Guías gratuitas** para hacerlo tú mismo: [SPF](https://security.aevia.services/guides/spf), [DKIM](https://security.aevia.services/guides/dkim) y [DMARC](https://security.aevia.services/guides/dmarc).

Lanza la [auditoría gratuita de Aevia Security](https://security.aevia.services/) sobre tu dominio: en un minuto sabrás si tus correos salen con un SPF y un DMARC en orden. Si la corrección te lleva más tiempo del que tienes, el [paquete SPF / DKIM / DMARC](https://security.aevia.services/pricing) se encarga.`,
      faq: [
        {
          q: "¿Por qué mis correos llegan a spam si no envío publicidad?",
          a: "Porque el filtro mira quién envía antes de leer lo que está escrito. Desde febrero de 2024, Gmail y Yahoo exigen a todos los remitentes al menos SPF o DKIM: un presupuesto enviado desde un dominio no autenticado puede acabar en spam.",
        },
        {
          q: "¿Le afecta a un pequeño negocio que envía pocos correos?",
          a: "Sí. Las reglas de Gmail y Yahoo para todos los remitentes se aplican desde el primer correo; el umbral de 5.000 mensajes al día solo activa los requisitos adicionales.",
        },
        {
          q: "¿Cuánto tarda la corrección en funcionar?",
          a: "Un cambio de DNS tarda un poco en propagarse, según la vida útil del registro anterior. Para DKIM, Google advierte que a veces hacen falta hasta 48 horas antes de que la autenticación funcione.",
        },
        {
          q: "¿Hay que poner DMARC en reject de inmediato?",
          a: "No. Empieza con p=none para recibir los informes, comprueba que todas tus herramientas de envío pasan, luego sube a quarantine y por último a reject.",
        },
        {
          q: "Mi dirección de correo se usa para enviar spam: ¿qué hago?",
          a: "Mira primero tus mensajes enviados: si están ahí, cambia la contraseña y activa la verificación en dos pasos. Si no, tu dirección está siendo imitada: publica un DMARC y luego pásalo a quarantine o a reject.",
        },
        {
          q: "¿Se pueden tener dos registros SPF en el mismo dominio?",
          a: "No. Dos registros SPF dan un error permanente según la RFC 7208: fusiónalos en uno solo que incluya todas tus herramientas de envío.",
        },
        {
          q: "¿Cuánto cuesta la corrección?",
          a: "Nada si la haces tú mismo con las guías gratuitas. En Aevia Security, el paquete SPF / DKIM / DMARC cuesta 349 € sin suscripción, y la auditoría que revisa tu dominio es gratuita.",
        },
      ],
    },
    de: {
      title: "Meine E-Mails landen im Spam: Domain prüfen und korrigieren (SPF, DKIM, DMARC)",
      metaTitle: "E-Mails landen im Spam? SPF, DKIM und DMARC prüfen",
      metaDescription:
        "Angebote und Rechnungen im Spam? Prüfen Sie SPF, DKIM und DMARC in 5 Minuten, korrigieren Sie Ihre Domain und schützen Sie Ihre Adresse.",
      excerpt:
        "Angebote, Reservierungsbestätigungen und Rechnungen im Spam oder eine gefälschte Absenderadresse: wie Sie SPF, DKIM und DMARC in 5 Minuten mit Gmail prüfen, was Gmail, Yahoo und Outlook.com verlangen, die zwei SPF-Fallen und die übrigen Ursachen, wenn die Domain sauber ist.",
      category: "Cybersicherheit",
      content: `Wenn Ihre geschäftlichen E-Mails im Spam landen, prüfen Sie zuerst, ob Ihre Domain mit SPF, DKIM und DMARC authentifiziert ist: Ohne diese Einträge misstrauen Gmail, Yahoo und Outlook.com Ihren Nachrichten. So prüfen Sie das selbst in wenigen Minuten und beheben es anschließend bei Ihrem Anbieter.

## Das Wichtigste in 30 Sekunden

- **Wenn E-Mails einer geschäftlichen Adresse im Spam landen, prüfen Sie zuerst die Authentifizierung der Domain**: die drei Einträge SPF, DKIM und DMARC.
- **Der Test dauert 5 Minuten**: Schicken Sie sich eine E-Mail an eine Gmail-Adresse, öffnen Sie „Original anzeigen“ und lesen Sie PASS oder FAIL neben jeder Zeile.
- **Gmail, Yahoo und Outlook.com verlangen das inzwischen**: SPF oder DKIM für alle, alle drei für Massenversender.
- **Ist die Domain sauber**, bleiben Inhalt, Links, Anhänge und Reputation: Die prüfen Sie danach, nicht vorher.

---

## Warum Ihre Angebote und Rechnungen im Spam landen

Sie schicken ein Angebot von der Adresse Ihres Betriebs, eine Reservierungsbestätigung, eine Rechnung. Der Kunde sieht sie nie oder findet sie drei Tage später im Spam-Ordner. Bevor Sie Ihren Text verdächtigen, schauen Sie woanders hin: Das Postfach des Kunden muss zuerst nachweisen können, dass die Nachricht wirklich von Ihnen kommt.

Das Versandprotokoll für E-Mails prüft den Absender für sich allein nicht: Jeder kann Ihre Adresse in das Feld „Von“ schreiben. Deshalb stützen sich die Postfachanbieter auf drei Prüfungen, die im DNS Ihrer Domain veröffentlicht sind, dem technischen Eintrag, der der Welt sagt, wo Ihre Website und Ihre E-Mails liegen. Ohne sie sieht Ihr Angebot aus wie jede gefälschte E-Mail in Ihrem Namen und wird auch so behandelt.

## SPF, DKIM und DMARC ohne Fachchinesisch

Denken Sie an einen wichtigen Brief: SPF ist die Liste der Boten, die ihn zustellen dürfen, DKIM das Wachssiegel auf dem Umschlag, DMARC die Anweisung an den Pförtner, wenn eines von beiden fehlt.

| Prüfung | Was sie tut | Wo man sie einstellt | Beispielwert |
|---|---|---|---|
| SPF | Listet die Server auf, die mit Ihrer Domain senden dürfen | Ein TXT-Eintrag auf der Domain, bei Ihrem Registrar oder DNS-Anbieter | \`v=spf1 include:_spf.google.com ~all\` |
| DKIM | Signiert jede Nachricht: Das Postfach des Kunden prüft, dass sie von Ihrer Domain kommt und nicht verändert wurde | Ein Schlüssel, erzeugt in Ihrem E-Mail-Dienst (Google Workspace, Microsoft 365…), veröffentlicht im DNS | \`v=DKIM1; k=rsa; p=MIIBIjAN…\` |
| DMARC | Legt fest, was mit einer E-Mail geschieht, die die beiden anderen Prüfungen nicht besteht, und wohin Berichte gehen | Ein TXT-Eintrag auf \`_dmarc.beispiel.de\` | \`v=DMARC1; p=none; rua=mailto:dmarc@beispiel.de\` |

Ein Detail macht den ganzen Unterschied: Damit DMARC besteht, muss SPF oder DKIM **mit derselben Domain bestehen wie die Adresse im Feld „Von“**. Eine Rechnungssoftware, die im Namen von kontakt@beispiel.de sendet, aber mit ihrer eigenen Domain signiert, besteht ihre eigenen Prüfungen und fällt bei Ihren durch. Die [Richtlinien von Google für Absender](https://support.google.com/a/answer/81126) verlangen übrigens, dass die „Von“-Domain mit der SPF- oder DKIM-Domain übereinstimmt.

## Der Test in 5 Minuten

1. Schicken Sie von Ihrer geschäftlichen Adresse eine E-Mail an eine private Gmail-Adresse (legen Sie bei Bedarf eine an, das ist kostenlos).
2. Öffnen Sie sie in Gmail am Computer, klicken Sie auf das Symbol **Mehr** (die drei Punkte) neben der Schaltfläche Antworten und dann auf **Original anzeigen** ([Gmail-Hilfe](https://support.google.com/mail/answer/29436)).
3. Lesen Sie oben auf der neuen Seite die Zeilen **SPF**, **DKIM** und **DMARC**: Jede zeigt ein Ergebnis, PASS (bestanden) oder FAIL (nicht bestanden). Weiter unten wiederholt die Zeile \`Authentication-Results\` dieselben Ergebnisse in der Form \`spf=pass\`, \`dkim=pass\`, \`dmarc=pass\`.
4. Wiederholen Sie den Test von jedem Werkzeug aus, das in Ihrem Namen sendet: Angebots- und Rechnungssoftware, Reservierungsmodul, Onlineshop. Jedes ist ein eigener Absender mit eigenem Ergebnis.
5. Kein Gmail zur Hand? Kopieren Sie den vollständigen Header der E-Mail und fügen Sie ihn in das [Messageheader-Werkzeug von Google](https://toolbox.googleapps.com/apps/messageheader/) ein, das ihn für Sie auswertet.

Um nebenbei auch den Rest Ihrer Website zu prüfen (Zertifikat, Header, Datenlecks), lesen Sie [unseren Leitfaden zum kostenlosen Sicherheitstest einer Website](/de/blog/tester-securite-site-web-gratuit).

| Was Sie lesen | Was es bedeutet | Was zu tun ist |
|---|---|---|
| SPF: FAIL oder SOFTFAIL | Der sendende Server steht nicht in Ihrer SPF-Liste | Dieses Werkzeug in Ihren einzigen SPF-Eintrag aufnehmen |
| DKIM fehlt oder FAIL | Die Nachricht ist nicht mit Ihrer Domain signiert | DKIM im betreffenden E-Mail-Dienst oder Werkzeug aktivieren |
| DMARC: FAIL | Weder SPF noch DKIM bestehen mit der Domain im Feld „Von“ | Das Werkzeug so einstellen, dass es mit Ihrer Domain signiert |
| Keine DMARC-Zeile | Ihre Domain hat keinen DMARC-Eintrag | Einen veröffentlichen, beginnend mit \`p=none\` |
| Überall PASS | Die Authentifizierung ist in Ordnung | Die Ursache woanders suchen (siehe unten) |

## Was Gmail, Yahoo und Outlook.com verlangen

| Postfachanbieter | Alle Absender | Massenversender | Seit |
|---|---|---|---|
| Gmail | SPF oder DKIM, gültiges Forward- und Reverse-DNS, TLS-Verbindung, Spamrate unter 0,3 % ([Richtlinien von Google](https://support.google.com/a/answer/81126)) | Mehr als 5.000 Nachrichten pro Tag an Gmail-Konten: SPF und DKIM, DMARC (\`p=none\` genügt), abgestimmte „Von“-Domain, Abmeldung mit einem Klick | 1. Februar 2024 |
| Yahoo | SPF oder DKIM, Spamrate unter 0,3 % ([Regeln von Yahoo](https://senders.yahooinc.com/best-practices/)) | SPF und DKIM, ein gültiges DMARC mit mindestens \`p=none\`, das bestehen muss, Abmeldung mit einem Klick | Februar 2024 |
| Outlook.com (outlook.com, hotmail.com, live.com) | Nichts Neues in der Ankündigung | Mehr als 5.000 Nachrichten pro Tag: SPF und DKIM bestanden, DMARC mit mindestens \`p=none\`, abgestimmt auf SPF oder DKIM ([Ankündigung von Microsoft vom 2. April 2025](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730)) | 5. Mai 2025: Junk-Ordner, danach mögliche Ablehnung |

Ein Handwerksbetrieb verschickt keine 5.000 E-Mails am Tag, aber die Spalte „Alle Absender“ gilt bereits für ihn. Google schreibt, dass eine nicht authentifizierte Nachricht als Spam markiert oder mit dem Fehler \`5.7.26\` abgelehnt werden kann ([Richtlinien von Google](https://support.google.com/a/answer/81126)). Leitet Ihnen ein Kunde eine Fehlermeldung mit diesem Code weiter, wissen Sie, wo Sie suchen müssen.

## Die Grenze von 10 DNS-Abfragen bei SPF

Jedes \`include:\`, \`a\`, \`mx\`, \`ptr\`, \`exists\` und \`redirect\` in Ihrem SPF zwingt das Postfach des Kunden zu einer DNS-Abfrage. Der Standard setzt eine Obergrenze von 10: Darüber ist das Ergebnis ein permanenter Fehler (\`permerror\`), und Ihr SPF nützt nichts mehr ([RFC 7208, Abschnitt 4.6.4](https://www.rfc-editor.org/rfc/rfc7208.html)).

Die Falle ist tückisch: Ein einziges \`include:\` kann weitere enthalten, und die zählen mit. Nehmen Sie einen E-Mail-Dienst, eine Rechnungssoftware, ein Newsletter-Werkzeug und einen Onlineshop zusammen, und der Zähler steigt schnell. So bleiben Sie unter der Grenze:

- Entfernen Sie Werkzeuge, die Sie nicht mehr nutzen: Ein vergessenes \`include:\` zählt weiter.
- Verwenden Sie kein \`ptr\`, von dessen Veröffentlichung der Standard selbst abrät.
- Versenden Sie Newsletter von einer Subdomain (zum Beispiel \`news.beispiel.de\`), die ihr eigenes SPF hat.

## Die klassische Falle: zwei SPF-Einträge

Sie fügen ein neues Werkzeug hinzu, dessen Hilfe sagt Ihnen, Sie sollen einen TXT-Eintrag anlegen, der mit \`v=spf1\` beginnt, und Sie legen ihn neben dem bestehenden an. Ergebnis: zwei SPF-Einträge auf derselben Domain. Der Standard ist eindeutig: Das ist ein permanenter Fehler, und keiner der beiden zählt mehr ([RFC 7208, Abschnitt 3.2](https://www.rfc-editor.org/rfc/rfc7208.html)).

Vorher, mit zwei Einträgen:

- \`v=spf1 include:_spf.google.com ~all\`
- \`v=spf1 include:spf.ihre-software.example ~all\`

Nachher, zu einem zusammengeführt:

- \`v=spf1 include:_spf.google.com include:spf.ihre-software.example ~all\`

Merken Sie sich die Regel: ein einziger Eintrag, ein einziges \`v=spf1\` am Anfang, ein einziges \`all\` am Ende.

## DMARC in Stufen: none, dann quarantine, dann reject

1. **\`p=none\`**: Sie beobachten. Für Ihre E-Mails ändert sich nichts, aber die Postfachanbieter schicken Ihnen Berichte an die Adresse in \`rua=\`. Das ist das Minimum, das Google, Yahoo und Microsoft von Massenversendern verlangen.
2. **\`p=quarantine\`**: Sobald die Berichte zeigen, dass alle Ihre legitimen Werkzeuge bestehen, werden E-Mails, die durchfallen, als verdächtig behandelt, in der Praxis im Spam abgelegt.
3. **\`p=reject\`**: E-Mails, die durchfallen, werden abgelehnt. Diese Stufe schützt Ihre Adresse wirklich vor Missbrauch.

Die drei Stufen definiert [der DMARC-Standard, RFC 7489, Abschnitt 6.3](https://www.rfc-editor.org/rfc/rfc7489.html). Wer ohne Beobachtung direkt auf \`reject\` geht, riskiert, die eigenen Rechnungen zu blockieren, wenn ein vergessenes Werkzeug nicht authentifiziert ist. Die Berichte kommen als schwer lesbare XML-Dateien: Ein DMARC-Auswertungswerkzeug oder jemand, der sie lesen kann, spart Zeit.

## Missbrauch Ihrer Adresse: was DMARC verhindert und was nicht

Wenn Fremde E-Mails „von Ihnen“ erhalten oder Sie Unzustellbarkeitsmeldungen für Nachrichten bekommen, die Sie nie verschickt haben, wird Ihre Adresse wahrscheinlich gefälscht. Das ändert ein DMARC mit \`quarantine\` oder \`reject\`:

- **Es blockiert** E-Mails, die genau Ihre Domain im Feld „Von“ zeigen, ohne abgestimmtes SPF oder DKIM zu bestehen, bei Postfachanbietern, die DMARC anwenden.
- **Es blockiert nicht** eine Domain, die Ihrer ähnelt (\`belspiel.de\` statt \`beispiel.de\`, ein Bindestrich mehr, eine andere Endung): Das ist eine andere Domain mit eigenen Regeln.
- **Es blockiert nicht** einen falschen Anzeigenamen: „Bäckerei Martin“ mit irgendeiner Gmail-Adresse dahinter.
- **Es blockiert nicht** E-Mails aus Ihrem echten, gehackten Konto: Sie bestehen SPF und DKIM, weil sie bei Ihnen abgehen. Hier helfen das Passwort und die Zwei-Faktor-Authentifizierung (siehe [unseren Passwort-Leitfaden für geschäftliche Konten](/de/blog/securite-mots-de-passe-comptes-pros)).

Erster Reflex: Öffnen Sie Ihren Ordner mit gesendeten Nachrichten. Liegen die verdächtigen E-Mails dort, ist Ihr Konto kompromittiert, nicht nur Ihre Adresse nachgeahmt.

## Saubere Domain, trotzdem im Spam: die übrigen Ursachen

Wenn alle drei Zeilen PASS zeigen, suchen Sie hier:

- **Der Inhalt**: Betreff komplett in Großbuchstaben, Ausrufezeichen in Serie, „GRATIS“ oder „DRINGEND“ in einem Angebot. Schreiben Sie wie an einen Kunden, nicht wie ein Plakat.
- **Gekürzte Links**: Ein Link über einen öffentlichen Kurzlink-Dienst verbirgt das echte Ziel, und Filter misstrauen ihm. Setzen Sie den vollständigen Link zu Ihrer Website.
- **Der Anhang**: Bevorzugen Sie ein PDF statt eines \`.zip\`-Archivs oder eines Dokuments mit Makros, und vermeiden Sie sehr große Dateien; ein Link zu Ihrem Kundenbereich kann sie ersetzen.
- **Die Reputation**: ein einmaliger Massenversand an eine alte Liste, Adressen, die es nicht mehr gibt, Empfänger, die auf Spam klicken, senken die Bewertung Ihrer Domain. Google verfolgt diese Beschwerderate in seinem Werkzeug Postmaster Tools.
- **Eine Sperrliste**: Die IP-Adresse Ihres Servers oder Ihre Domain kann auf einer Sperrliste stehen. Prüfen Sie das kostenlos mit dem [Blacklist-Check von MXToolbox](https://mxtoolbox.com/blacklists.aspx).
- **Der Empfänger selbst**: Bitten Sie ihn, Ihre E-Mail als kein Spam zu markieren und Sie zu seinen Kontakten hinzuzufügen; auch das ist ein Signal für sein Postfach.

Antworten mehrere Personen von derselben Kontaktadresse, vermeidet ein [gemeinsames Postfach](https://inbox.aevia.services/en/solutions/boite-mail-partagee) doppelte Antworten und Vergessenes. Es ersetzt nicht die Authentifizierung der Domain, die im DNS eingestellt wird.

## DKIM in Google Workspace und Microsoft 365 aktivieren

- **Google Workspace**: Öffnen Sie in der Admin-Konsole Gmail und dann den Bereich zur E-Mail-Authentifizierung, erzeugen Sie den Eintrag (2.048 Bit, wenn Ihr DNS-Anbieter das zulässt), veröffentlichen Sie ihn als TXT auf \`google._domainkey\` und starten Sie dann die Authentifizierung. Google weist darauf hin, dass es bis zu 48 Stunden dauern kann ([offizielle Anleitung von Google](https://knowledge.workspace.google.com/admin/security/set-up-dkim)).
- **Microsoft 365**: Solange Sie es nicht aktivieren, werden E-Mails Ihrer eigenen Domain nicht mit dieser Domain per DKIM signiert. Legen Sie die zwei CNAME-Einträge \`selector1._domainkey\` und \`selector2._domainkey\` mit den Werten an, die das Microsoft-Defender-Portal anzeigt, und aktivieren Sie dann die DKIM-Signatur der Domain ([offizielle Anleitung von Microsoft](https://learn.microsoft.com/defender-office-365/email-authentication-dkim-configure)).
- **Die übrigen Werkzeuge** (Rechnungssoftware, Onlineshop, Newsletter-Werkzeug): Suchen Sie in deren Hilfe nach „DKIM“ oder „Absenderdomain“. Jedes muss mit Ihrer Domain signieren, sonst scheitert DMARC bei seinen E-Mails.

## Von Aevia Security prüfen und korrigieren lassen

- **Kostenloses Audit**, ohne Anmeldung, Ergebnis in etwa 60 Sekunden: Es prüft Zertifikat, Header und das DNS Ihrer Domain, einschließlich Ihrer SPF- und DMARC-Einträge, und ob Ihre Domain in bekannten Datenlecks auftaucht.
- **Paket SPF / DKIM / DMARC für 349 €**, ohne Abonnement, für die Einrichtung aller drei Einträge. Der Preis gilt für einen Standardzugang (DNS oder Registrar, Hosting oder Website-Verwaltung); sonst nach Angebot.
- **Kostenlose Anleitungen**, um es selbst zu erledigen: [SPF](https://security.aevia.services/guides/spf), [DKIM](https://security.aevia.services/guides/dkim) und [DMARC](https://security.aevia.services/guides/dmarc).

Starten Sie das [kostenlose Audit von Aevia Security](https://security.aevia.services/) für Ihre Domain: In einer Minute wissen Sie, ob Ihre E-Mails mit sauberem SPF und DMARC rausgehen. Kostet Sie die Korrektur mehr Zeit, als Sie haben, übernimmt das [Paket SPF / DKIM / DMARC](https://security.aevia.services/pricing) die Arbeit.`,
      faq: [
        {
          q: "Warum landen meine E-Mails im Spam, obwohl ich keine Werbung verschicke?",
          a: "Weil der Filter prüft, wer sendet, bevor er liest, was geschrieben steht. Seit Februar 2024 verlangen Gmail und Yahoo von allen Absendern mindestens SPF oder DKIM: Ein Angebot von einer nicht authentifizierten Domain kann im Spam landen.",
        },
        {
          q: "Betrifft das auch einen kleinen Betrieb, der wenige E-Mails verschickt?",
          a: "Ja. Die Regeln von Gmail und Yahoo für alle Absender gelten ab der ersten E-Mail; die Schwelle von 5.000 Nachrichten pro Tag löst nur die zusätzlichen Anforderungen aus.",
        },
        {
          q: "Wie lange dauert es, bis die Korrektur wirkt?",
          a: "Eine DNS-Änderung braucht etwas Zeit, bis sie sich verbreitet, je nach Lebensdauer des alten Eintrags. Für DKIM weist Google darauf hin, dass es bis zu 48 Stunden dauern kann, bis die Authentifizierung funktioniert.",
        },
        {
          q: "Sollte ich DMARC sofort auf reject stellen?",
          a: "Nein. Beginnen Sie mit p=none, um Berichte zu erhalten, prüfen Sie, dass alle Ihre Versandwerkzeuge bestehen, und gehen Sie dann auf quarantine und schließlich auf reject.",
        },
        {
          q: "Meine E-Mail-Adresse wird zum Versand von Spam genutzt: Was tun?",
          a: "Sehen Sie zuerst in Ihre gesendeten Nachrichten: Liegen die E-Mails dort, ändern Sie das Passwort und aktivieren Sie die Zwei-Faktor-Authentifizierung. Wenn nicht, wird Ihre Adresse nachgeahmt: Veröffentlichen Sie ein DMARC und stellen Sie es dann auf quarantine oder reject.",
        },
        {
          q: "Darf eine Domain zwei SPF-Einträge haben?",
          a: "Nein. Zwei SPF-Einträge führen laut RFC 7208 zu einem permanenten Fehler: Führen Sie sie zu einem einzigen zusammen, der alle Ihre Versandwerkzeuge auflistet.",
        },
        {
          q: "Was kostet die Korrektur?",
          a: "Nichts, wenn Sie sie mit den kostenlosen Anleitungen selbst erledigen. Bei Aevia Security kostet das Paket SPF / DKIM / DMARC 349 € ohne Abonnement, und das Audit, das Ihre Domain prüft, ist kostenlos.",
        },
      ],
    },
    pt: {
      title: "Meus e-mails estão caindo no spam: como verificar e corrigir seu domínio (SPF, DKIM, DMARC)",
      metaTitle: "E-mails caindo no spam? Verifique SPF, DKIM e DMARC",
      metaDescription:
        "Orçamentos e notas caindo no spam? Verifique SPF, DKIM e DMARC em 5 minutos, corrija seu domínio e proteja seu endereço contra falsificação.",
      excerpt:
        "Orçamentos, confirmações de reserva e cobranças que caem no spam, ou um endereço falsificado: como verificar SPF, DKIM e DMARC em 5 minutos com o Gmail, o que Gmail, Yahoo e Outlook.com exigem, as duas armadilhas do SPF e as outras causas quando o domínio já está em ordem.",
      category: "Cibersegurança",
      content: `Se os seus e-mails profissionais caem no spam, comece verificando se o seu domínio está autenticado com SPF, DKIM e DMARC: sem eles, Gmail, Yahoo e Outlook.com desconfiam das suas mensagens. Veja como verificar isso sozinho em poucos minutos e depois corrigir no seu provedor.

## O essencial em 30 segundos

- **Quando os e-mails de um endereço profissional caem no spam, a primeira coisa a verificar é a autenticação do domínio**: os três registros SPF, DKIM e DMARC.
- **O teste leva 5 minutos**: envie um e-mail para um endereço do Gmail, abra “Mostrar original” e leia PASS ou FAIL ao lado de cada linha.
- **Gmail, Yahoo e Outlook.com agora exigem isso**: SPF ou DKIM para todos, os três para quem envia em massa.
- **Com o domínio em ordem**, sobram o conteúdo, os links, os anexos e a reputação: eles são verificados depois, não antes.

---

## Por que seus orçamentos e cobranças caem no spam

Você envia um orçamento pelo endereço da sua empresa, uma confirmação de reserva, uma cobrança. O cliente nunca vê, ou encontra três dias depois na pasta de spam. Antes de culpar o seu texto, olhe para outro lugar: o serviço de e-mail do cliente precisa primeiro conseguir provar que a mensagem vem mesmo de você.

O protocolo de envio de e-mails, sozinho, não verifica o remetente: qualquer pessoa pode escrever o seu endereço no campo “De”. Por isso os serviços de e-mail se apoiam em três verificações publicadas no DNS do seu domínio, a ficha técnica que diz ao mundo onde ficam o seu site e os seus e-mails. Sem elas, o seu orçamento parece qualquer e-mail falso enviado em seu nome, e é tratado como tal.

## SPF, DKIM e DMARC sem jargão

Pense em uma carta importante: o SPF é a lista de carteiros autorizados a entregá-la, o DKIM é o lacre no envelope, o DMARC é a instrução deixada com o porteiro quando um dos dois está faltando.

| Verificação | O que faz | Onde se configura | Exemplo de valor |
|---|---|---|---|
| SPF | Lista os servidores que podem enviar com o seu domínio | Um registro TXT no domínio, no seu registrador ou provedor de DNS | \`v=spf1 include:_spf.google.com ~all\` |
| DKIM | Assina cada mensagem: o e-mail do cliente confere que ela vem do seu domínio e não foi alterada | Uma chave criada no seu serviço de e-mail (Google Workspace, Microsoft 365…), publicada no DNS | \`v=DKIM1; k=rsa; p=MIIBIjAN…\` |
| DMARC | Diz o que fazer com um e-mail que falha nas outras duas verificações, e para onde enviar relatórios | Um registro TXT em \`_dmarc.exemplo.com.br\` | \`v=DMARC1; p=none; rua=mailto:dmarc@exemplo.com.br\` |

Um detalhe faz toda a diferença: para o DMARC passar, o SPF ou o DKIM precisa passar **com o mesmo domínio do endereço que aparece em “De”**. Um sistema de cobrança que envia em nome de contato@exemplo.com.br, mas assina com o próprio domínio, passa nas verificações dele e falha nas suas. As [diretrizes do Google para remetentes](https://support.google.com/a/answer/81126) exigem, aliás, que o domínio “De” corresponda ao domínio SPF ou DKIM.

## O teste em 5 minutos

1. Do seu endereço profissional, envie um e-mail para um endereço pessoal do Gmail (crie um se precisar, é grátis).
2. Abra a mensagem no Gmail em um computador, clique no ícone **Mais** (os três pontos) ao lado do botão Responder e depois em **Mostrar original** ([ajuda do Gmail](https://support.google.com/mail/answer/29436)).
3. No topo da página que abrir, leia as linhas **SPF**, **DKIM** e **DMARC**: cada uma mostra um resultado, PASS (aprovado) ou FAIL (reprovado). Mais abaixo, a linha \`Authentication-Results\` repete os mesmos resultados no formato \`spf=pass\`, \`dkim=pass\`, \`dmarc=pass\`.
4. Repita a partir de cada ferramenta que envia em seu nome: sistema de orçamentos e cobranças, módulo de reservas, loja virtual. Cada uma é um remetente diferente, com seu próprio resultado.
5. Sem Gmail à mão? Copie o cabeçalho completo do e-mail e cole na [ferramenta Messageheader do Google](https://toolbox.googleapps.com/apps/messageheader/), que faz a leitura para você.

Para conferir também o resto do seu site (certificado, cabeçalhos, vazamentos), veja [nosso guia para testar a segurança de um site de graça](/pt/blog/tester-securite-site-web-gratuit).

| O que você lê | O que significa | O que fazer |
|---|---|---|
| SPF: FAIL ou SOFTFAIL | O servidor que enviou não está na sua lista SPF | Incluir essa ferramenta no seu único registro SPF |
| DKIM ausente ou FAIL | A mensagem não está assinada com o seu domínio | Ativar o DKIM no serviço de e-mail ou na ferramenta em questão |
| DMARC: FAIL | Nem o SPF nem o DKIM passam com o domínio que aparece em “De” | Configurar a ferramenta para assinar com o seu domínio |
| Nenhuma linha DMARC | O seu domínio não tem registro DMARC | Publicar um, começando por \`p=none\` |
| PASS em tudo | A autenticação está em ordem | Procurar a causa em outro lugar (veja abaixo) |

## O que Gmail, Yahoo e Outlook.com exigem

| Serviço de e-mail | Todos os remetentes | Quem envia em massa | Desde |
|---|---|---|---|
| Gmail | SPF ou DKIM, DNS direto e reverso válidos, conexão TLS, taxa de spam abaixo de 0,3% ([diretrizes do Google](https://support.google.com/a/answer/81126)) | Mais de 5.000 mensagens por dia para contas do Gmail: SPF e DKIM, DMARC (\`p=none\` basta), domínio “De” alinhado, descadastro com um clique | 1º de fevereiro de 2024 |
| Yahoo | SPF ou DKIM, taxa de spam abaixo de 0,3% ([regras do Yahoo](https://senders.yahooinc.com/best-practices/)) | SPF e DKIM, um DMARC válido de pelo menos \`p=none\` que precisa passar, descadastro com um clique | Fevereiro de 2024 |
| Outlook.com (outlook.com, hotmail.com, live.com) | Nada de novo no anúncio | Mais de 5.000 mensagens por dia: SPF e DKIM aprovados, DMARC de pelo menos \`p=none\` alinhado com SPF ou DKIM ([anúncio da Microsoft de 2 de abril de 2025](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730)) | 5 de maio de 2025: lixo eletrônico, depois possível rejeição |

Um pequeno negócio não envia 5.000 e-mails por dia, mas a coluna “Todos os remetentes” já vale para ele. O Google informa que uma mensagem não autenticada pode ser marcada como spam ou rejeitada com o erro \`5.7.26\` ([diretrizes do Google](https://support.google.com/a/answer/81126)). Se um cliente encaminhar para você um aviso de erro com esse código, você sabe onde procurar.

## O limite de 10 consultas DNS do SPF

Cada \`include:\`, \`a\`, \`mx\`, \`ptr\`, \`exists\` e \`redirect\` do seu SPF obriga o e-mail do cliente a fazer uma consulta DNS. A norma fixa um teto de 10: acima disso, o resultado é um erro permanente (\`permerror\`) e o seu SPF deixa de valer ([RFC 7208, seção 4.6.4](https://www.rfc-editor.org/rfc/rfc7208.html)).

A armadilha é traiçoeira: um único \`include:\` pode conter outros, que também contam. Some um serviço de e-mail, um sistema de cobrança, uma ferramenta de newsletter e uma loja virtual, e o contador sobe rápido. Para ficar abaixo do teto:

- Remova as ferramentas que você não usa mais: um \`include:\` esquecido continua contando.
- Não use \`ptr\`, que a própria norma desaconselha publicar.
- Envie as newsletters a partir de um subdomínio (por exemplo \`news.exemplo.com.br\`), que tem o próprio SPF.

## A armadilha clássica: dois registros SPF

Você adiciona uma ferramenta nova, a ajuda dela diz para criar um registro TXT que começa com \`v=spf1\`, e você cria ao lado do que já existia. Resultado: dois registros SPF no mesmo domínio. A norma é clara: é um erro permanente, e nenhum dos dois vale mais ([RFC 7208, seção 3.2](https://www.rfc-editor.org/rfc/rfc7208.html)).

Antes, com dois registros:

- \`v=spf1 include:_spf.google.com ~all\`
- \`v=spf1 include:spf.seu-sistema.example ~all\`

Depois, juntos em um só:

- \`v=spf1 include:_spf.google.com include:spf.seu-sistema.example ~all\`

Guarde a regra: um único registro, um único \`v=spf1\` no começo, um único \`all\` no final.

## DMARC em etapas: none, depois quarantine, depois reject

1. **\`p=none\`**: você observa. Nada muda para os seus e-mails, mas os serviços de e-mail enviam relatórios para o endereço indicado em \`rua=\`. É o mínimo que Google, Yahoo e Microsoft pedem a quem envia em massa.
2. **\`p=quarantine\`**: quando os relatórios mostram que todas as suas ferramentas legítimas passam, os e-mails que falham são tratados como suspeitos, na prática vão para o spam.
3. **\`p=reject\`**: os e-mails que falham são recusados. É o nível que realmente protege o seu endereço contra falsificação.

Os três níveis são definidos pela [norma DMARC, RFC 7489, seção 6.3](https://www.rfc-editor.org/rfc/rfc7489.html). Ir direto para \`reject\` sem ter observado é correr o risco de bloquear as suas próprias cobranças se uma ferramenta esquecida não estiver autenticada. Os relatórios chegam em arquivos XML difíceis de ler: um leitor de relatórios DMARC, ou alguém que saiba lê-los, economiza tempo.

## Falsificação: o que o DMARC impede e o que não impede

Se desconhecidos recebem e-mails “seus”, ou se você recebe avisos de não entrega de mensagens que nunca enviou, o seu endereço provavelmente está sendo falsificado. Veja o que um DMARC em \`quarantine\` ou \`reject\` muda:

- **Ele bloqueia** os e-mails que mostram exatamente o seu domínio em “De” sem passar em SPF ou DKIM alinhados, nos serviços de e-mail que aplicam o DMARC.
- **Ele não bloqueia** um domínio parecido com o seu (\`exernplo.com.br\` em vez de \`exemplo.com.br\`, um hífen a mais, outra extensão): é outro domínio, com as próprias regras.
- **Ele não bloqueia** um nome de exibição falso: “Padaria Martins” com um endereço qualquer do Gmail por trás.
- **Ele não bloqueia** os e-mails enviados da sua conta verdadeira invadida: eles passam em SPF e DKIM, porque saem do seu lado. Aí a resposta é a senha e a verificação em duas etapas (veja [nosso guia de senhas para contas profissionais](/pt/blog/securite-mots-de-passe-comptes-pros)).

Primeiro reflexo: abra a sua pasta de enviados. Se os e-mails suspeitos estiverem lá, é a sua conta que está comprometida, e não só o seu endereço que está sendo imitado.

## Domínio em ordem, mas ainda no spam: as outras causas

Quando as três linhas mostram PASS, procure aqui:

- **O conteúdo**: assunto todo em maiúsculas, pontos de exclamação em série, “GRÁTIS” ou “URGENTE” em um orçamento. Escreva como para um cliente, não como um cartaz.
- **Os links encurtados**: um link que passa por um encurtador público esconde o destino real, e os filtros desconfiam. Coloque o link completo para o seu site.
- **O anexo**: prefira um PDF a um arquivo \`.zip\` ou a um documento com macros, e evite arquivos muito pesados; um link para a sua área do cliente pode substituí-los.
- **A reputação**: um envio em massa de uma vez para uma lista antiga, endereços que não existem mais, destinatários que clicam em Spam derrubam a nota do seu domínio. O Google acompanha essa taxa de reclamações na ferramenta Postmaster Tools.
- **Uma lista de bloqueio**: o endereço IP do seu servidor ou o seu domínio pode estar em uma lista de bloqueio. Confira de graça com a [verificação de listas negras do MXToolbox](https://mxtoolbox.com/blacklists.aspx).
- **O próprio destinatário**: peça que ele marque o seu e-mail como não spam e adicione você aos contatos; isso também é um sinal para o serviço de e-mail dele.

Se várias pessoas respondem pelo mesmo endereço de atendimento, uma [caixa de e-mail compartilhada](https://inbox.aevia.services/pt-br/solutions/boite-mail-partagee) evita respostas duplicadas e esquecimentos. Ela não substitui a autenticação do domínio, que se configura no DNS.

## Ativar o DKIM no Google Workspace e no Microsoft 365

- **Google Workspace**: no Admin Console, abra o Gmail e depois a seção de autenticação de e-mail, gere o registro (2.048 bits se o seu provedor de DNS aceitar), publique como TXT em \`google._domainkey\` e depois inicie a autenticação. O Google avisa que às vezes leva até 48 horas ([guia oficial do Google](https://knowledge.workspace.google.com/admin/security/set-up-dkim)).
- **Microsoft 365**: enquanto você não ativar, os e-mails do seu próprio domínio não são assinados com DKIM por esse domínio. Crie os dois registros CNAME \`selector1._domainkey\` e \`selector2._domainkey\` com os valores que o portal do Microsoft Defender mostra e depois ative a assinatura DKIM do domínio ([guia oficial da Microsoft](https://learn.microsoft.com/defender-office-365/email-authentication-dkim-configure)).
- **As outras ferramentas** (sistema de cobrança, loja virtual, ferramenta de newsletter): procure “DKIM” ou “domínio de envio” na ajuda delas. Cada uma precisa assinar com o seu domínio; senão, o DMARC vai falhar para os e-mails dela.

## Deixar a Aevia Security verificar e corrigir

- **Auditoria gratuita**, sem cadastro, resultado em cerca de 60 segundos: ela confere o certificado, os cabeçalhos e o DNS do seu domínio, incluindo os seus registros SPF e DMARC, e verifica se o seu domínio aparece em vazamentos de dados conhecidos.
- **Pacote SPF / DKIM / DMARC por 349 €**, sem assinatura, para configurar os três registros. O preço vale para um acesso padrão (DNS ou registrador, hospedagem ou administração do site); caso contrário, sob orçamento.
- **Guias gratuitos** para fazer você mesmo: [SPF](https://security.aevia.services/guides/spf), [DKIM](https://security.aevia.services/guides/dkim) e [DMARC](https://security.aevia.services/guides/dmarc).

Rode a [auditoria gratuita da Aevia Security](https://security.aevia.services/) no seu domínio: em um minuto, você vai saber se os seus e-mails saem com SPF e DMARC em ordem. Se a correção tomar mais tempo do que você tem, o [pacote SPF / DKIM / DMARC](https://security.aevia.services/pricing) cuida disso.`,
      faq: [
        {
          q: "Por que meus e-mails caem no spam se eu não envio publicidade?",
          a: "Porque o filtro olha quem envia antes de ler o que está escrito. Desde fevereiro de 2024, Gmail e Yahoo exigem de todos os remetentes pelo menos SPF ou DKIM: um orçamento enviado de um domínio não autenticado pode cair no spam.",
        },
        {
          q: "Isso vale para um pequeno negócio que envia poucos e-mails?",
          a: "Sim. As regras do Gmail e do Yahoo para todos os remetentes valem desde o primeiro e-mail; o limite de 5.000 mensagens por dia só aciona as exigências adicionais.",
        },
        {
          q: "Quanto tempo leva para a correção funcionar?",
          a: "Uma alteração de DNS leva um pouco de tempo para se propagar, conforme a validade do registro antigo. Para o DKIM, o Google avisa que às vezes leva até 48 horas até a autenticação funcionar.",
        },
        {
          q: "Devo colocar o DMARC em reject logo de cara?",
          a: "Não. Comece com p=none para receber os relatórios, confira se todas as suas ferramentas de envio passam, depois suba para quarantine e por fim para reject.",
        },
        {
          q: "Meu endereço de e-mail está sendo usado para enviar spam: o que fazer?",
          a: "Olhe primeiro os seus e-mails enviados: se estiverem lá, troque a senha e ative a verificação em duas etapas. Se não, o seu endereço está sendo imitado: publique um DMARC e depois passe para quarantine ou reject.",
        },
        {
          q: "Um domínio pode ter dois registros SPF?",
          a: "Não. Dois registros SPF geram um erro permanente segundo a RFC 7208: junte os dois em um único registro que liste todas as suas ferramentas de envio.",
        },
        {
          q: "Quanto custa a correção?",
          a: "Nada, se você fizer sozinho com os guias gratuitos. Na Aevia Security, o pacote SPF / DKIM / DMARC custa 349 € sem assinatura, e a auditoria que verifica o seu domínio é gratuita.",
        },
      ],
    },
  },
};
