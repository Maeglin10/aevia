import type { BlogPost } from "../blog-posts";

/*
  Article du 22/12/2026 — requête visée : « message d'absence WhatsApp
  Business » (demande mesurée par la saisie semi-automatique de Google le
  22/12 ; aucun volume connu). Secondaires : « message automatique WhatsApp
  Business », « exemple message d'absence », « mettre / modifier / désactiver
  message automatique », « réponse automatique », « réponses rapides ».
  es : « mensaje de ausencia WhatsApp Business ejemplos », « respuestas
  automáticas WhatsApp Business ». Angle : les pages de résultats (respond.io,
  Trengo, Kanal, Drag) donnent des modèles génériques ; aucune ne classe les
  modèles par métier.

  Il ne répète PAS les articles voisins, il y renvoie :
  - guide général de l'application → whatsapp-business-guide-pme ;
  - application ou API → whatsapp-business-api-ou-application-difference ;
  - ce que fait un assistant IA → assistant-ia-whatsapp-restaurant ;
  - fenêtre de 24 heures et frais de Meta → commande-whatsapp-restaurant-cout-meta
    (sources Meta relues le 25/11/2026 dans cet article).

  Sources tierces relues le 22/12/2026 (pages d'aide officielles de WhatsApp,
  téléchargées et lues en fr_FR, en_US, es_ES/es_LA, de_DE, pt_BR, versions
  Android ET iPhone) :
  - https://faq.whatsapp.com/2565868990219715 (« Comment utiliser des messages
    d'absence ») : onglet Outils > Message d'absence > activer « Envoyer un
    message d'absence » > toucher le message, OK > « Planifier » : « Toujours
    envoyer », « Personnalisé » (uniquement pendant la période définie),
    « En dehors des horaires d'ouverture » (seulement si des horaires
    d'ouverture sont définis dans le profil professionnel) > « Destinataires » :
    Tout le monde / Personnes ne figurant pas dans le carnet d'adresses / Tout
    le monde sauf… / Envoyer uniquement à… > Enregistrer. L'appareil doit être
    connecté à Internet. Texte identique sur Android et iPhone.
    Libellés relus : es « Herramientas, Mensaje de ausencia, Programar, Enviar
    siempre, Horario personalizado, Fuera del horario comercial,
    Destinatarios… » ; de « Tools, Abwesenheitsnachricht, Zeitplan, Immer
    senden, Eigener Zeitplan, Außerhalb der Geschäftszeiten, Empfänger*innen,
    Meine Kontakte ausschließen… » ; pt-BR « Ferramentas, Mensagem de
    ausência, Horário, Enviar sempre, Horário programado, Fora do horário de
    atendimento, Todos, exceto meus contatos, Somente… ».
  - https://faq.whatsapp.com/501866148528310 (« Comment utiliser les messages
    d'accueil ») : Outils > Message d'accueil > « Envoyer un message
    d'accueil » ; envoyé au premier message d'un client, ou après 14 jours
    d'inactivité dans la conversation ; désactivé automatiquement quand Meta
    Business Agent est connecté ; Internet requis.
  - https://faq.whatsapp.com/1791149784551042 (« Comment utiliser les
    réponses rapides ») : 50 réponses rapides au maximum ; Outils > Réponses
    rapides > ajouter > Message > Raccourci > Enregistrer ; taper « / » dans
    une discussion affiche toutes les réponses rapides, y compris les
    réponses par défaut créées depuis le profil (horaires, adresse) ; médias
    non pris en charge sur Web ou Desktop ; une réponse supprimée ne se
    récupère pas.
  - https://faq.whatsapp.com/647349420360876 (« À propos des appareils
    connectés sur WhatsApp Business ») : jusqu'à quatre appareils connectés et
    un téléphone à la fois ; les appareils se déconnectent si le téléphone
    n'est pas utilisé pendant plus de 14 jours.

  Ce qui n'est PAS affirmé, faute de source lue :
  - aucune limite de longueur du message d'absence ou d'accueil (aucune page
    officielle relue n'en donne) ; la limite de 140 caractères vue en
    recherche concerne le message par défaut du code QR, pas ce sujet ;
  - aucune règle sur la répétition quotidienne d'un planning « Personnalisé » :
    le conseil « en plein service » dit d'activer « Toujours envoyer » à la
    main ;
  - l'effet de Meta Business Agent sur le message d'ABSENCE (la page fr lue
    ne le mentionne pas ; seul l'effet sur le message d'accueil est écrit) ;
  - le relèvement du plafond d'appareils par un abonnement Meta Verified
    (vu seulement dans un résumé de recherche).

  Faits Aevia : grilles du brief commun du 22/12/2026 (= INBOX_TARIFS,
  inbox.aevia.services/fr/pricing, CGV Inbox art. 6 pour l'offre « Commerce
  fondateur »). Aucun client, aucun résultat chiffré : il n'y en a pas à citer.
*/
export const MESSAGE_ABSENCE_WHATSAPP: BlogPost = {
  slug: "message-absence-whatsapp-business-exemples",
  title: "Message d'absence WhatsApp Business : comment l'activer, et 18 exemples prêts à copier par métier",
  metaTitle: "Message d'absence WhatsApp Business : 18 exemples à copier",
  metaDescription:
    "Activez le message d'absence WhatsApp Business pas à pas (Android, iPhone) et copiez 18 modèles par métier : restaurant, boutique, salon, artisan.",
  excerpt:
    "Comment mettre, modifier ou désactiver le message d'absence, le message d'accueil et les réponses rapides de WhatsApp Business, 18 modèles prêts à copier classés par métier (restaurant, boutique, salon, artisan), les limites de l'application et ce qu'un assistant IA fait de plus.",
  date: "2026-12-22",
  readingTime: "9 min",
  category: "CRM & Support",
  content: `Le message d'absence de WhatsApp Business s'active dans l'application, onglet Outils, puis Message d'absence : il part tout seul quand un client écrit pendant que vous êtes fermé ou occupé. Vous trouverez ci-dessous la marche à suivre sur Android et sur iPhone, puis des modèles prêts à copier pour un restaurant, une boutique, un salon ou un artisan.

## À retenir en 30 secondes

- **Pour mettre un message d'absence sur WhatsApp Business**, ouvrez l'onglet **Outils**, touchez **Message d'absence**, activez **Envoyer un message d'absence**, puis choisissez quand il part : toujours, sur une période que vous fixez, ou en dehors des horaires d'ouverture. Le chemin est le même sur Android et sur iPhone.
- **Le message d'accueil** part au premier message d'un client, ou quand il revient après 14 jours sans échange ; **les réponses rapides** (50 au maximum) s'insèrent en tapant « / » dans une conversation.
- **Vous trouverez plus bas 18 modèles prêts à copier**, classés par métier : restaurant, boutique, salon de coiffure ou institut, artisan.
- **La limite de l'application** : le même texte part à tout le monde, et personne ne lit la question. Pour répondre vraiment, il faut un assistant branché sur l'API officielle de WhatsApp.

---

## Activer le message d'absence, pas à pas

Les pages d'aide de WhatsApp décrivent le même chemin sur Android et sur iPhone ([source : WhatsApp, « Comment utiliser des messages d'absence »](https://faq.whatsapp.com/2565868990219715)). Dans l'application WhatsApp Business :

1. Ouvrez l'onglet **Outils**, puis touchez **Message d'absence**.
2. Activez **Envoyer un message d'absence**.
3. Sous **Message d'absence**, touchez le texte proposé pour le remplacer par le vôtre, puis **OK**.
4. Touchez **Planifier** et choisissez le moment d'envoi (voir le tableau ci-dessous).
5. Touchez **Destinataires** : **Tout le monde**, **Personnes ne figurant pas dans le carnet d'adresses**, **Tout le monde sauf…** ou **Envoyer uniquement à…**.
6. Touchez **Enregistrer**.

| Option de planification | Quand le message part | Pour quel usage |
|---|---|---|
| Toujours envoyer | À n'importe quel moment, tant qu'il est activé | Congés, fermeture imprévue, coup de feu |
| Personnalisé | Uniquement pendant la période que vous définissez | Une semaine de vacances, un salon professionnel |
| En dehors des horaires d'ouverture | Uniquement hors des horaires de votre profil | Chaque soir et chaque jour de fermeture |

Deux conditions à connaître. L'option **En dehors des horaires d'ouverture** n'apparaît que si vous avez renseigné vos horaires dans votre profil professionnel : si elle manque, commencez par là. Et le téléphone doit être connecté à Internet pour que le message parte : un appareil éteint ou sans réseau ne répond à personne.

### Modifier ou désactiver le message automatique

- **Pour modifier le texte** : **Outils**, **Message d'absence**, touchez le message, corrigez, **OK**, puis **Enregistrer**.
- **Pour le désactiver** : même chemin, et coupez **Envoyer un message d'absence**. Avec l'option **Personnalisé**, inutile d'y penser : en dehors de la période choisie, il ne part pas.
- **Pour épargner vos habitués** : l'option **Personnes ne figurant pas dans le carnet d'adresses** n'envoie le message qu'aux numéros que vous n'avez pas enregistrés. Pratique pour les fournisseurs, moins pour un client fidèle qui ne saura pas que vous êtes fermé.

## Message d'accueil et réponses rapides : les deux autres outils

### Le message d'accueil

Il se règle dans **Outils**, puis **Message d'accueil**, en activant **Envoyer un message d'accueil**. WhatsApp l'envoie quand un client vous écrit pour la première fois, ou quand il vous écrit après 14 jours d'inactivité dans la conversation : un client qui vous a écrit la semaine dernière ne le reçoit donc pas ([source : WhatsApp, « Comment utiliser les messages d'accueil »](https://faq.whatsapp.com/501866148528310)). La même page précise que les messages d'accueil sont désactivés automatiquement quand Meta Business Agent est connecté.

### Les réponses rapides

Ce sont des raccourcis pour les textes que vous envoyez souvent : horaires, adresse, lien de réservation, carte. Vous pouvez en enregistrer 50 au maximum ([source : WhatsApp, « Comment utiliser les réponses rapides »](https://faq.whatsapp.com/1791149784551042)).

1. Dans **Outils**, touchez **Réponses rapides**, puis le bouton d'ajout.
2. Écrivez le message, puis choisissez un **Raccourci** (par exemple \`/horaires\`).
3. Touchez **Enregistrer**.

Dans une conversation, tapez « / » : toutes vos réponses rapides s'affichent, y compris celles que l'application crée à partir de votre profil professionnel (horaires, adresse). Une réponse rapide supprimée ne se récupère pas : gardez une copie de vos textes ailleurs. Et sur WhatsApp Web ou Desktop, les réponses rapides ne prennent pas en charge les photos et les vidéos.

| Outil | Ce qui le déclenche | Ce qu'il ne fait pas |
|---|---|---|
| Message d'absence | Votre planning : toujours, une période, ou hors horaires | Il ne répond pas à la question posée |
| Message d'accueil | Un premier message, ou un retour après 14 jours | Il ne repart pas avant 14 jours |
| Réponses rapides | Vous, en tapant « / » | Il faut quelqu'un devant le téléphone |

## 18 modèles de messages d'absence prêts à copier

Remplacez ce qui est entre crochets. Un bon message d'absence dit trois choses : que vous avez bien reçu le message, quand vous répondrez, et ce que le client peut faire en attendant.

### Restaurant

- **Restaurant fermé (soir ou jour de fermeture)** : « Bonsoir et merci pour votre message ! Le restaurant est fermé pour le moment. Nous vous répondons dès la réouverture, [jour] à partir de [heure]. Pour réserver sans attendre : [lien de réservation]. »
- **En plein service** : « Bonjour ! Toute l'équipe est en cuisine et en salle, nous lisons les messages après le service. Pour une table ce soir, le plus rapide est de nous appeler au [numéro]. »
- **Congés annuels** : « Le restaurant est en congés jusqu'au [date]. Nous rouvrons le [date] à [heure] et répondrons à votre message à notre retour. Bonnes vacances à vous aussi ! »
- **Demande de réservation** : « Merci pour votre demande ! Pour aller plus vite, envoyez-nous en un seul message la date, l'heure, le nombre de personnes et votre prénom. La table n'est réservée qu'après notre confirmation. »
- **Commande à emporter** : « Merci ! Les commandes à emporter sont prises de [heure] à [heure]. Envoyez votre commande et l'heure de retrait souhaitée : nous vous confirmons le total et l'heure avant de lancer la cuisine. »
- **Fermeture exceptionnelle** : « Le restaurant est exceptionnellement fermé aujourd'hui ([raison]). Nous rouvrons [jour] à [heure]. Merci de votre compréhension ! »

### Boutique et commerce

- **Boutique fermée** : « Bonjour et merci ! La boutique est fermée pour le moment. Nous vous répondons dès l'ouverture, [jour] à [heure]. Notre catalogue est en ligne : [lien du site]. »
- **Disponibilité d'un article** : « Pour vérifier un article, envoyez-nous une photo ou la référence, avec la taille ou la couleur. Nous regardons en rayon et vous répondons dès l'ouverture. »
- **Retrait en magasin** : « Merci pour votre commande ! Elle est prête quand vous recevez notre message de confirmation. Pensez à votre numéro de commande au moment du retrait. »
- **Retour ou échange** : « Pour un retour ou un échange, envoyez votre numéro de commande et une photo de l'article. Nous traitons les demandes dans l'ordre d'arrivée, dès [jour]. »

### Salon de coiffure, institut de beauté

- **En rendez-vous** : « Bonjour ! Je suis avec une cliente et ne peux pas répondre tout de suite. Pour prendre rendez-vous sans attendre : [lien de réservation]. Sinon, je vous réponds entre deux rendez-vous. »
- **Salon fermé** : « Le salon est fermé aujourd'hui. Nous rouvrons [jour] à [heure]. Pour réserver un créneau dès maintenant : [lien de réservation]. »
- **Demande de rendez-vous** : « Merci ! Indiquez-nous la prestation souhaitée, deux ou trois créneaux qui vous arrangent et votre prénom : nous vous confirmons l'horaire à notre retour. »
- **Annulation ou report** : « Pour annuler ou déplacer un rendez-vous, répondez avec votre prénom et la date prévue. Nous vous proposons un autre créneau dès que possible. »

### Artisan et dépannage

- **Sur un chantier** : « Bonjour, je suis sur un chantier et ne peux pas répondre pour l'instant. Envoyez-moi votre adresse, quelques photos et une description du problème : je vous rappelle en fin de journée. »
- **Urgence** : « Pour une urgence (fuite, panne, porte claquée), appelez directement le [numéro]. Pour tout le reste, je vous réponds dès mon retour. »
- **Demande de devis** : « Merci pour votre demande de devis ! Pour le préparer, j'ai besoin de l'adresse du chantier, de photos et des dimensions si vous les avez. Je reviens vers vous sous [délai]. »

### Pour tous les métiers

- **Congés** : « Nous sommes en congés du [date] au [date]. Votre message est bien reçu, nous y répondrons dès notre retour, le [date]. »

Pour le message « En plein service », le plus simple est de l'activer avec **Toujours envoyer** au début du service et de le couper à la fin : deux gestes, et personne n'attend sans nouvelles.

### Cinq règles pour un bon message

- **Dites quand vous répondrez** : un jour et une heure valent mieux que « au plus vite ».
- **Donnez une porte de sortie** : un lien de réservation, un numéro, le site.
- **Restez court** : le client doit tout lire sans faire défiler.
- **Ne promettez rien que vous ne tiendrez pas** : si vous écrivez « demain matin », répondez demain matin.
- **Relisez-le à chaque changement d'horaires** : un message d'absence qui annonce les horaires du mois dernier fait plus de tort que pas de message du tout.

## Les limites de l'application

- **Le même texte pour tout le monde** : que le client demande s'il reste une table ou s'il peut venir avec son chien, il reçoit le même message.
- **Aucune compréhension de la question** : le message d'absence n'ouvre pas votre planning et ne prend ni réservation ni commande.
- **Un téléphone et quelques appareils** : WhatsApp Business s'utilise sur un téléphone et jusqu'à quatre appareils connectés à la fois ; ces appareils se déconnectent si le téléphone n'est pas utilisé pendant plus de 14 jours ([source : WhatsApp, « À propos des appareils connectés sur WhatsApp Business »](https://faq.whatsapp.com/647349420360876)).
- **Quelqu'un doit répondre ensuite** : les réponses rapides font gagner du temps, mais il faut une personne pour taper « / » et envoyer.

## Quand l'application ne suffit plus

Si vous recevez plus de messages que vous ne pouvez en lire pendant le service, le message d'absence ne fait que reporter le travail. À part [l'agent de Meta](/fr/blog/meta-business-agent-whatsapp), une IA ne se branche pas sur l'application du téléphone : elle passe par l'API officielle de WhatsApp. La différence est détaillée dans [notre guide application ou API](/fr/blog/whatsapp-business-api-ou-application-difference).

Un assistant IA lit la question, répond avec vos informations (horaires, carte, règles de la maison), prend une réservation ou une commande, et passe à l'équipe ce qu'il ne sait pas. Ce qu'il doit faire et ne jamais faire est détaillé dans [notre article sur l'assistant IA WhatsApp pour restaurant](/fr/blog/assistant-ia-whatsapp-restaurant).

Une règle change avec l'API : la fenêtre de 24 heures. Vous répondez librement pendant les 24 heures qui suivent le dernier message du client ; au-delà, il faut un modèle de message validé par Meta, et Meta facture certains messages selon sa propre grille. Nous détaillons ces frais dans [notre article sur la commande par WhatsApp](/fr/blog/commande-whatsapp-restaurant-cout-meta). Pour la configuration de base de l'application (profil, étiquettes), voir [notre guide WhatsApp Business pour les PME](/fr/blog/whatsapp-business-guide-pme).

| Critère | Application WhatsApp Business | Assistant IA via l'API |
|---|---|---|
| Réponse | Le même texte pour tout le monde | Une réponse à la question posée |
| Réservation, commande | Non, il faut une personne | Oui, avec votre planning et votre carte |
| Hors horaires | Message d'absence | Une réponse complète, à toute heure |
| Qui reprend la main | Vous, sur le téléphone | Vous, à tout moment, canal par canal |

## Aevia Inbox : la réponse automatique qui comprend la question

- **WhatsApp par l'API officielle de Meta**, connecté en quelques heures par l'inscription intégrée ; si vous n'avez pas de compte, un numéro vous est fourni.
- **Une seule boîte** pour WhatsApp, Instagram, Facebook Messenger, l'e-mail, le chat de votre site et le téléphone.
- **L'agent répond dans la langue du client**, avec vos horaires, votre carte et vos règles, et prend les réservations ([voir la page réservation restaurant](https://inbox.aevia.services/fr/solutions/reservation-restaurant)).
- **Les réponses automatiques se coupent canal par canal**, à tout moment, et chaque réponse reste visible dans l'historique.
- **À savoir** : l'historique WhatsApp antérieur à la connexion reste dans l'application ; l'API ne le rapatrie pas.

### Combien ça coûte

Les formules sont mensuelles, sans engagement. En messages seuls :

| Formule | Prix mensuel | Utilisateurs | Messages seuls |
|---|---|---|---|
| Starter | 79 € | 1 | 2 000 |
| Growth | 99 € | 3 | 4 000 |
| Pro | 199 € | 5 | 8 000 |
| Business | 399 € | 15 | 16 000 |
| Scale | 999 € | illimités | 40 000 |

S'y ajoutent 100 € de mise en service unique. Chaque formule existe aussi en voix seule ou en combo messages et voix, au même prix. Hors zone euro, le même montant est facturé en dollars, et une garantie satisfait ou remboursé couvre les 14 jours qui suivent le premier paiement. Tout le détail est sur [la page Tarifs](https://inbox.aevia.services/fr/pricing).

Pour les premiers commerces, l'offre « Commerce fondateur » porte la garantie à 30 jours et ajoute un avantage au choix : la mise en service offerte (100 €) ou un site Aevia Launch Essentiel offert (sans réservation en ligne), livré une fois la garantie écoulée. 10 places par ville et par secteur, ni cumulable ni convertible : [conditions de l'offre](/fr/founder-offer).

**Votre message d'absence fait patienter le client ; Aevia Inbox lui répond.** [Découvrir Aevia Inbox pour WhatsApp Business](https://inbox.aevia.services/fr/solutions/whatsapp-business).`,
  faq: [
    {
      q: "Comment mettre un message d'absence sur WhatsApp Business ?",
      a: "Dans l'onglet Outils, touchez Message d'absence, activez Envoyer un message d'absence, rédigez votre texte, choisissez la planification et les destinataires, puis touchez Enregistrer. Le chemin est le même sur Android et sur iPhone.",
    },
    {
      q: "Comment désactiver le message automatique de WhatsApp Business ?",
      a: "Retournez dans Outils, puis Message d'absence ou Message d'accueil, et coupez l'interrupteur d'envoi. Avec une planification Personnalisé, le message d'absence ne part de toute façon que pendant la période choisie.",
    },
    {
      q: "Pourquoi l'option « En dehors des horaires d'ouverture » n'apparaît-elle pas ?",
      a: "Elle n'est proposée que si vous avez renseigné vos horaires d'ouverture dans votre profil professionnel. Ajoutez-les, puis revenez dans la planification du message d'absence.",
    },
    {
      q: "Pourquoi mon message d'accueil n'est-il pas envoyé ?",
      a: "Il ne part qu'au premier message d'un client ou après 14 jours d'inactivité dans la conversation. Vérifiez aussi les destinataires choisis, la connexion Internet du téléphone, et que Meta Business Agent n'est pas connecté.",
    },
    {
      q: "Combien de réponses rapides peut-on enregistrer ?",
      a: "50 au maximum. Dans une conversation, tapez « / » pour les afficher toutes, y compris celles que l'application crée à partir de votre profil.",
    },
    {
      q: "Un message d'absence peut-il répondre à la question du client ?",
      a: "Non : il envoie le même texte à tout le monde. Pour une vraie réponse, il faut un assistant IA branché sur l'API officielle de WhatsApp.",
    },
    {
      q: "Combien coûte une réponse automatique par IA sur WhatsApp chez Aevia ?",
      a: "De 79 € à 999 € par mois selon le volume, plus 100 € de mise en service unique, sans engagement.",
    },
  ],
  i18n: {
    en: {
      title: "WhatsApp Business away message: how to set it up, plus 18 ready-to-copy examples by trade",
      metaTitle: "WhatsApp Business away message: 18 examples to copy",
      metaDescription:
        "Set up the WhatsApp Business away message step by step (Android, iPhone) and copy 18 templates by trade: restaurant, shop, salon, tradesperson.",
      excerpt:
        "How to set, edit or turn off the away message, greeting message and quick replies in WhatsApp Business, 18 ready-to-copy templates sorted by trade (restaurant, shop, salon, tradesperson), the app's limits and what an AI assistant adds.",
      category: "CRM & Support",
      content: `The WhatsApp Business away message is turned on in the app, under the Tools tab, then Away message: it goes out on its own when a customer writes while you are closed or busy. Below you will find the steps on Android and iPhone, then ready-to-copy templates for a restaurant, a shop, a salon or a tradesperson.

## Key points in 30 seconds

- **To set an away message on WhatsApp Business**, open the **Tools** tab, tap **Away message**, turn on **Send away message**, then choose when it goes out: always, during a period you set, or outside of business hours. The path is the same on Android and iPhone.
- **The greeting message** goes out when a customer first writes to you, or when they come back after 14 days without a conversation; **quick replies** (50 at most) are inserted by typing "/" in a chat.
- **Below you will find 18 ready-to-copy templates**, sorted by trade: restaurant, shop, hair or beauty salon, tradesperson.
- **The app's limit**: everyone gets the same text, and nobody reads the question. To really answer, you need an assistant connected to the official WhatsApp API.

---

## Set up the away message, step by step

WhatsApp's help pages describe the same path on Android and iPhone ([source: WhatsApp, “How to use away messages”](https://faq.whatsapp.com/2565868990219715)). In the WhatsApp Business app:

1. Open the **Tools** tab, then tap **Away message**.
2. Turn on **Send away message**.
3. Under **Away message**, tap the suggested text to replace it with yours, then tap **OK**.
4. Tap **Schedule** and choose when it is sent (see the table below).
5. Tap **Recipients**: **Everyone**, **Everyone not in address book**, **Everyone except…** or **Only send to…**.
6. Tap **Save**.

| Schedule option | When the message goes out | What to use it for |
|---|---|---|
| Always send | At any time, as long as it is on | Holidays, unexpected closure, rush hour |
| Custom schedule | Only during the period you set | A week of holidays, a trade fair |
| Outside of business hours | Only outside the hours in your profile | Every evening and every closing day |

Two conditions to know. The **Outside of business hours** option only appears if you have entered your hours in your business profile: if it is missing, start there. And the phone must be connected to the internet for the message to go out: a device that is switched off or has no signal answers nobody.

### Edit or turn off the automatic message

- **To edit the text**: **Tools**, **Away message**, tap the message, fix it, **OK**, then **Save**.
- **To turn it off**: same path, and switch off **Send away message**. With **Custom schedule**, there is nothing to remember: outside the chosen period, it is not sent.
- **To spare your regulars**: **Everyone not in address book** only sends the message to numbers you have not saved. Handy for suppliers, less so for a loyal customer who will not know you are closed.

## Greeting message and quick replies: the two other tools

### The greeting message

You set it in **Tools**, then **Greeting message**, by turning on **Send greeting message**. WhatsApp sends it when a customer writes to you for the first time, or when they write after 14 days of inactivity in the chat: a customer who wrote to you last week does not get it ([source: WhatsApp, “How to use greeting messages”](https://faq.whatsapp.com/501866148528310)). The same page states that greeting messages are automatically turned off when Meta Business Agent is connected.

### Quick replies

These are shortcuts for the texts you send often: opening hours, address, booking link, menu. You can save 50 at most ([source: WhatsApp, “How to use quick replies”](https://faq.whatsapp.com/1791149784551042)).

1. In **Tools**, tap **Quick replies**, then the add button.
2. Write the message, then set a **Shortcut** (for example \`/hours\`).
3. Tap **Save**.

In a chat, type "/": all your quick replies appear, including the ones the app creates from your business profile (hours, address). A deleted quick reply cannot be recovered: keep a copy of your texts somewhere else. And on WhatsApp Web or Desktop, quick replies do not support photos and videos.

| Tool | What triggers it | What it does not do |
|---|---|---|
| Away message | Your schedule: always, a period, or outside business hours | It does not answer the question asked |
| Greeting message | A first message, or a return after 14 days | It does not go out again before 14 days |
| Quick replies | You, by typing "/" | Someone has to be at the phone |

## 18 ready-to-copy away message templates

Replace what is in square brackets. A good away message says three things: that you got the message, when you will answer, and what the customer can do in the meantime.

### Restaurant

- **Restaurant closed (evening or closing day)**: “Good evening and thanks for your message! The restaurant is closed right now. We will reply as soon as we reopen, [day] from [time]. To book right away: [booking link].”
- **In the middle of service**: “Hi! The whole team is in the kitchen and on the floor; we read messages after service. For a table tonight, the quickest way is to call us on [number].”
- **Annual holidays**: “The restaurant is closed for the holidays until [date]. We reopen on [date] at [time] and will reply to your message when we are back. Enjoy your holidays too!”
- **Booking request**: “Thanks for your request! To speed things up, send us the date, time, number of guests and your first name in one message. The table is only booked once we confirm it.”
- **Takeaway order**: “Thanks! Takeaway orders are taken from [time] to [time]. Send your order and the pickup time you want: we confirm the total and the time before the kitchen starts.”
- **Unexpected closure**: “The restaurant is exceptionally closed today ([reason]). We reopen [day] at [time]. Thanks for understanding!”

### Shop and retail

- **Shop closed**: “Hi and thanks! The shop is closed right now. We will reply as soon as we open, [day] at [time]. Our catalogue is online: [website link].”
- **Item availability**: “To check an item, send us a photo or the reference, with the size or colour. We check the shelves and reply as soon as we open.”
- **In-store pickup**: “Thanks for your order! It is ready when you receive our confirmation message. Bring your order number when you pick it up.”
- **Return or exchange**: “For a return or an exchange, send your order number and a photo of the item. We handle requests in the order they arrive, from [day].”

### Hair salon, beauty salon

- **With a client**: “Hi! I am with a client and cannot reply right now. To book straight away: [booking link]. Otherwise, I will reply between two appointments.”
- **Salon closed**: “The salon is closed today. We reopen [day] at [time]. To book a slot now: [booking link].”
- **Appointment request**: “Thanks! Tell us the service you want, two or three slots that suit you and your first name: we confirm the time when we are back.”
- **Cancellation or change**: “To cancel or move an appointment, reply with your first name and the planned date. We will offer you another slot as soon as possible.”

### Tradespeople and repairs

- **On a job**: “Hello, I am on a job and cannot reply right now. Send me your address, a few photos and a description of the problem: I will call you back at the end of the day.”
- **Emergency**: “For an emergency (leak, breakdown, locked out), call [number] directly. For everything else, I will reply as soon as I am back.”
- **Quote request**: “Thanks for your quote request! To prepare it, I need the job address, photos and the measurements if you have them. I will get back to you within [time frame].”

### For every trade

- **Holidays**: “We are on holiday from [date] to [date]. Your message has been received, and we will reply as soon as we are back, on [date].”

For the “In the middle of service” message, the simplest option is to turn it on with **Always send** at the start of service and switch it off at the end: two taps, and nobody waits without news.

### Five rules for a good message

- **Say when you will answer**: a day and a time beat “as soon as possible”.
- **Offer a way out**: a booking link, a number, the website.
- **Keep it short**: the customer should read it all without scrolling.
- **Promise nothing you will not keep**: if you write “tomorrow morning”, answer tomorrow morning.
- **Reread it whenever your hours change**: an away message announcing last month's hours does more harm than no message at all.

## The app's limits

- **The same text for everyone**: whether the customer asks if there is a table left or if they can bring their dog, they get the same message.
- **No understanding of the question**: the away message does not open your schedule and takes neither bookings nor orders.
- **One phone and a few devices**: WhatsApp Business runs on one phone and up to four linked devices at a time; those devices log out if the phone is not used for more than 14 days ([source: WhatsApp, “About linked devices on WhatsApp Business”](https://faq.whatsapp.com/647349420360876)).
- **Someone still has to reply**: quick replies save time, but a person has to type "/" and press send.

## When the app is no longer enough

If you get more messages than you can read during service, the away message only postpones the work. Apart from [Meta's own agent](/en/blog/meta-business-agent-whatsapp), an AI does not plug into the app on the phone: it goes through the official WhatsApp API. The difference is explained in [our app or API guide](/en/blog/whatsapp-business-api-ou-application-difference).

An AI assistant reads the question, answers with your information (hours, menu, house rules), takes a booking or an order, and passes to the team whatever it does not know. What it must do and must never do is detailed in [our article on the AI WhatsApp assistant for restaurants](/en/blog/assistant-ia-whatsapp-restaurant).

One rule changes with the API: the 24-hour window. You can reply freely during the 24 hours after the customer's last message; beyond that, you need a message template approved by Meta, and Meta charges some messages according to its own rate card. We detail those fees in [our article on WhatsApp ordering](/en/blog/commande-whatsapp-restaurant-cout-meta). For the app's basic setup (profile, labels), see [our WhatsApp Business guide for small businesses](/en/blog/whatsapp-business-guide-pme).

| Criterion | WhatsApp Business app | AI assistant via the API |
|---|---|---|
| Reply | The same text for everyone | An answer to the question asked |
| Booking, order | No, a person is needed | Yes, with your schedule and your menu |
| Outside opening hours | Away message | A full answer, at any time |
| Who takes back control | You, on the phone | You, at any time, channel by channel |

## Aevia Inbox: the automatic reply that understands the question

- **WhatsApp through Meta's official API**, connected within a few hours through embedded signup; if you do not have an account, a number is provided.
- **A single inbox** for WhatsApp, Instagram, Facebook Messenger, email, your website chat and the phone.
- **The agent replies in the customer's language**, with your hours, your menu and your rules, and takes bookings ([see the restaurant booking page](https://inbox.aevia.services/en/solutions/reservation-restaurant)).
- **Automatic replies can be switched off channel by channel**, at any time, and every reply stays visible in the history.
- **Good to know**: WhatsApp history from before the connection stays in the app; the API does not bring it over.

### What it costs

Plans are monthly, with no commitment. Messages only:

| Plan | Monthly price | Users | Messages only |
|---|---|---|---|
| Starter | €79 | 1 | 2,000 |
| Growth | €99 | 3 | 4,000 |
| Pro | €199 | 5 | 8,000 |
| Business | €399 | 15 | 16,000 |
| Scale | €999 | unlimited | 40,000 |

On top of that comes a one-time €100 setup fee. Each plan also exists as voice only or as a messages-and-voice combo, at the same price. Outside the euro zone, the same amount is billed in US dollars, and a money-back guarantee covers the 14 days after the first payment. Full details are on [the Pricing page](https://inbox.aevia.services/en/pricing).

For the first businesses, the “Commerce fondateur” (founding business) offer extends the guarantee to 30 days and adds one benefit of your choice: free setup (€100) or a free Aevia Launch Essentiel website (without online booking), delivered once the guarantee period is over. 10 places per city and per sector; the benefits cannot be combined or exchanged for cash: [offer terms](/en/founder-offer).

**Your away message asks the customer to wait; Aevia Inbox answers them.** [Discover Aevia Inbox for WhatsApp Business](https://inbox.aevia.services/en/solutions/whatsapp-business).`,
      faq: [
        {
          q: "How do I set an away message on WhatsApp Business?",
          a: "In the Tools tab, tap Away message, turn on Send away message, write your text, choose the schedule and the recipients, then tap Save. The path is the same on Android and iPhone.",
        },
        {
          q: "How do I turn off the automatic message on WhatsApp Business?",
          a: "Go back to Tools, then Away message or Greeting message, and switch off the send toggle. With a Custom schedule, the away message only goes out during the chosen period anyway.",
        },
        {
          q: "Why doesn't the “Outside of business hours” option appear?",
          a: "It is only offered if you have entered your business hours in your business profile. Add them, then go back to the away message schedule.",
        },
        {
          q: "Why isn't my greeting message being sent?",
          a: "It only goes out on a customer's first message or after 14 days of inactivity in the chat. Also check the selected recipients, the phone's internet connection, and that Meta Business Agent is not connected.",
        },
        {
          q: "How many quick replies can I save?",
          a: "50 at most. In a chat, type \"/\" to show them all, including the ones the app creates from your profile.",
        },
        {
          q: "Can an away message answer the customer's question?",
          a: "No: it sends the same text to everyone. For a real answer, you need an AI assistant connected to the official WhatsApp API.",
        },
        {
          q: "How much does an AI automatic reply on WhatsApp cost at Aevia?",
          a: "From €79 to €999 per month depending on volume, plus a one-time €100 setup fee, with no commitment.",
        },
      ],
    },
    es: {
      title: "Mensaje de ausencia en WhatsApp Business: cómo activarlo y 18 ejemplos listos para copiar por rubro",
      metaTitle: "Mensaje de ausencia WhatsApp Business: 18 ejemplos",
      metaDescription:
        "Activa el mensaje de ausencia y las respuestas automáticas de WhatsApp Business paso a paso, con 18 ejemplos por rubro: restaurante, tienda, salón.",
      excerpt:
        "Cómo poner, editar o desactivar el mensaje de ausencia, el mensaje de bienvenida y las respuestas rápidas de WhatsApp Business, 18 ejemplos listos para copiar ordenados por rubro (restaurante, tienda, salón, oficios), límites de la aplicación y lo que aporta un asistente IA.",
      category: "CRM y Soporte",
      content: `El mensaje de ausencia de WhatsApp Business se activa en la aplicación, en la pestaña Herramientas y luego Mensaje de ausencia: sale solo cuando un cliente escribe mientras estás cerrado u ocupado. Abajo encontrarás los pasos en Android y en iPhone, y después plantillas listas para copiar para un restaurante, una tienda, un salón o un profesional de oficios.

## Lo esencial en 30 segundos

- **Para poner un mensaje de ausencia en WhatsApp Business**, abre la pestaña **Herramientas**, toca **Mensaje de ausencia**, activa **Enviar mensaje de ausencia** y elige cuándo se envía: siempre, durante un periodo que tú defines o fuera del horario comercial. El camino es el mismo en Android y en iPhone.
- **El mensaje de bienvenida** se envía cuando un cliente te escribe por primera vez, o cuando vuelve a escribirte después de 14 días sin conversación; **las respuestas rápidas** (50 como máximo) se insertan escribiendo «/» en un chat.
- **Más abajo encontrarás 18 ejemplos listos para copiar**, ordenados por rubro: restaurante, tienda, peluquería o centro de estética, oficios y reparaciones.
- **El límite de la aplicación**: todos reciben el mismo texto y nadie lee la pregunta. Para responder de verdad, necesitas un asistente conectado a la API oficial de WhatsApp.

---

## Cómo activar el mensaje de ausencia, paso a paso

Las páginas de ayuda de WhatsApp describen el mismo camino en Android y en iPhone ([fuente: WhatsApp, «Cómo usar los mensajes de ausencia»](https://faq.whatsapp.com/2565868990219715)). En la aplicación WhatsApp Business:

1. Abre la pestaña **Herramientas** y toca **Mensaje de ausencia**.
2. Activa **Enviar mensaje de ausencia**.
3. En **Mensaje de ausencia**, toca el texto sugerido para reemplazarlo por el tuyo y luego toca **OK**.
4. Toca **Programar** y elige cuándo se envía (consulta la tabla de abajo).
5. Toca **Destinatarios**: **Todos**, **Los que no están en la libreta de contactos**, **Todos, excepto a…** o **Enviar solo a…**.
6. Toca **Guardar**.

| Opción de programación | Cuándo se envía el mensaje | Para qué usarla |
|---|---|---|
| Enviar siempre | En cualquier momento, mientras esté activado | Vacaciones, cierre imprevisto, hora pico |
| Horario personalizado | Solo durante el periodo que definas | Una semana de vacaciones, una feria comercial |
| Fuera del horario comercial | Solo fuera del horario de tu perfil | Todas las noches y todos los días de cierre |

Dos condiciones que debes conocer. La opción **Fuera del horario comercial** solo aparece si registraste tu horario en tu perfil de empresa: si no la ves, empieza por ahí. Y el teléfono debe estar conectado a internet para que el mensaje salga: un equipo apagado o sin señal no le responde a nadie.

### Editar o desactivar la respuesta automática

- **Para editar el texto**: **Herramientas**, **Mensaje de ausencia**, toca el mensaje, corrígelo, **OK** y luego **Guardar**.
- **Para desactivarla**: el mismo camino, y apaga **Enviar mensaje de ausencia**. Con **Horario personalizado** no tienes que acordarte de nada: fuera del periodo elegido, no se envía.
- **Para no molestar a tus clientes de siempre**: **Los que no están en la libreta de contactos** solo envía el mensaje a los números que no tienes guardados. Práctico para los proveedores, menos para un cliente fiel que no sabrá que estás cerrado.

## Mensaje de bienvenida y respuestas rápidas: las otras dos herramientas

### El mensaje de bienvenida

Se configura en **Herramientas** y luego **Mensaje de bienvenida**, activando **Enviar mensaje de bienvenida**. WhatsApp lo envía cuando un cliente te escribe por primera vez, o cuando te escribe después de 14 días de inactividad en el chat: un cliente que te escribió la semana pasada no lo recibe ([fuente: WhatsApp, «Cómo usar los mensajes de bienvenida»](https://faq.whatsapp.com/501866148528310)). La misma página indica que los mensajes de bienvenida se desactivan automáticamente cuando Meta Business Agent está conectado.

### Las respuestas rápidas

Son atajos para los textos que envías seguido: horario, dirección, enlace de reservas, carta. Puedes guardar 50 como máximo ([fuente: WhatsApp, «Cómo usar las respuestas rápidas»](https://faq.whatsapp.com/1791149784551042)).

1. En **Herramientas**, toca **Respuestas rápidas** y luego el botón para agregar.
2. Escribe el mensaje y define un **Acceso directo** (por ejemplo \`/horario\`).
3. Toca **Guardar**.

En un chat, escribe «/»: aparecen todas tus respuestas rápidas, incluidas las que la aplicación crea a partir de tu perfil de empresa (horario, dirección). Una respuesta rápida eliminada no se puede recuperar: guarda una copia de tus textos en otro lugar. Y en WhatsApp Web o Escritorio, las respuestas rápidas no admiten fotos ni videos.

| Herramienta | Qué la activa | Lo que no hace |
|---|---|---|
| Mensaje de ausencia | Tu programación: siempre, un periodo o fuera del horario | No responde a la pregunta del cliente |
| Mensaje de bienvenida | Un primer mensaje, o un regreso después de 14 días | No se vuelve a enviar antes de 14 días |
| Respuestas rápidas | Tú, escribiendo «/» | Alguien tiene que estar frente al teléfono |

## 18 ejemplos de mensajes de ausencia listos para copiar

Reemplaza lo que está entre corchetes. Un buen mensaje de ausencia dice tres cosas: que recibiste el mensaje, cuándo vas a responder y qué puede hacer el cliente mientras tanto.

### Restaurante

- **Restaurante cerrado (noche o día de cierre)**: «¡Buenas noches y gracias por tu mensaje! En este momento el restaurante está cerrado. Te respondemos en cuanto abramos, el [día] a partir de las [hora]. Para reservar ya mismo: [enlace de reservas].»
- **En pleno servicio**: «¡Hola! Todo el equipo está en la cocina y en el salón; leemos los mensajes después del servicio. Para una mesa esta noche, lo más rápido es llamarnos al [número].»
- **Vacaciones**: «El restaurante está de vacaciones hasta el [fecha]. Volvemos a abrir el [fecha] a las [hora] y responderemos tu mensaje a nuestro regreso. ¡Felices vacaciones para ti también!»
- **Solicitud de reserva**: «¡Gracias por tu solicitud! Para ir más rápido, envíanos en un solo mensaje la fecha, la hora, el número de personas y tu nombre. La mesa queda reservada solo cuando te la confirmemos.»
- **Pedido para llevar**: «¡Gracias! Los pedidos para llevar se reciben de [hora] a [hora]. Envíanos tu pedido y la hora a la que quieres recogerlo: te confirmamos el total y la hora antes de empezar a cocinar.»
- **Cierre imprevisto**: «Hoy el restaurante está cerrado de forma excepcional ([motivo]). Volvemos a abrir el [día] a las [hora]. ¡Gracias por tu comprensión!»

### Tienda y comercio

- **Tienda cerrada**: «¡Hola y gracias! En este momento la tienda está cerrada. Te respondemos en cuanto abramos, el [día] a las [hora]. Nuestro catálogo está en línea: [enlace del sitio].»
- **Disponibilidad de un producto**: «Para consultar un producto, envíanos una foto o la referencia, con la talla o el color. Lo revisamos en tienda y te respondemos en cuanto abramos.»
- **Retiro en tienda**: «¡Gracias por tu compra! Tu pedido está listo cuando recibas nuestro mensaje de confirmación. Ten a mano tu número de pedido al momento de retirarlo.»
- **Cambio o devolución**: «Para un cambio o una devolución, envíanos tu número de pedido y una foto del producto. Atendemos las solicitudes por orden de llegada, a partir del [día].»

### Peluquería, centro de estética

- **Atendiendo a una clienta**: «¡Hola! Estoy atendiendo a una clienta y no puedo responder ahora. Para agendar tu cita ya mismo: [enlace de reservas]. Si no, te respondo entre una cita y otra.»
- **Salón cerrado**: «Hoy el salón está cerrado. Volvemos a abrir el [día] a las [hora]. Para reservar un horario desde ahora: [enlace de reservas].»
- **Solicitud de cita**: «¡Gracias! Dinos el servicio que buscas, dos o tres horarios que te queden bien y tu nombre: te confirmamos la hora a nuestro regreso.»
- **Cancelación o cambio**: «Para cancelar o cambiar una cita, responde con tu nombre y la fecha prevista. Te proponemos otro horario lo antes posible.»

### Oficios y reparaciones

- **En una obra**: «Hola, estoy en una obra y no puedo responder por ahora. Envíame tu dirección, algunas fotos y una descripción del problema: te llamo al final del día.»
- **Urgencia**: «Para una urgencia (fuga, avería, puerta trabada), llama directamente al [número]. Para todo lo demás, te respondo en cuanto vuelva.»
- **Solicitud de presupuesto**: «¡Gracias por pedir un presupuesto! Para prepararlo necesito la dirección de la obra, fotos y las medidas si las tienes. Te respondo en un plazo de [plazo].»

### Para todos los rubros

- **Vacaciones**: «Estamos de vacaciones del [fecha] al [fecha]. Recibimos tu mensaje y lo responderemos en cuanto volvamos, el [fecha].»

Para el mensaje «En pleno servicio», lo más sencillo es activarlo con **Enviar siempre** al empezar el servicio y apagarlo al terminar: dos toques y nadie se queda esperando sin noticias.

### Cinco reglas para un buen mensaje

- **Di cuándo vas a responder**: un día y una hora valen más que «lo antes posible».
- **Ofrece una salida**: un enlace de reservas, un número, tu sitio web.
- **Sé breve**: el cliente debe poder leerlo todo sin desplazarse.
- **No prometas lo que no vas a cumplir**: si escribes «mañana en la mañana», responde mañana en la mañana.
- **Revísalo cada vez que cambie tu horario**: un mensaje de ausencia que anuncia el horario del mes pasado hace más daño que no tener mensaje.

## Los límites de la aplicación

- **El mismo texto para todos**: ya sea que el cliente pregunte si queda una mesa o si puede ir con su perro, recibe el mismo mensaje.
- **Ninguna comprensión de la pregunta**: el mensaje de ausencia no consulta tu agenda y no toma reservas ni pedidos.
- **Un teléfono y algunos dispositivos**: WhatsApp Business funciona en un teléfono y hasta cuatro dispositivos vinculados a la vez; esos dispositivos se desconectan si el teléfono no se usa durante más de 14 días ([fuente: WhatsApp, «Información sobre los dispositivos vinculados en WhatsApp Business»](https://faq.whatsapp.com/647349420360876)).
- **Alguien tiene que responder después**: las respuestas rápidas ahorran tiempo, pero una persona tiene que escribir «/» y enviar.

## Cuando la aplicación ya no alcanza

Si recibes más mensajes de los que puedes leer durante el servicio, el mensaje de ausencia solo pospone el trabajo. Aparte del [agente de Meta](/es/blog/meta-business-agent-whatsapp), una IA no se conecta a la aplicación del teléfono: pasa por la API oficial de WhatsApp. La diferencia se explica en [nuestra guía aplicación o API](/es/blog/whatsapp-business-api-ou-application-difference).

Un asistente IA lee la pregunta, responde con tu información (horario, carta, reglas de la casa), toma una reserva o un pedido y pasa al equipo lo que no sabe. Lo que debe hacer y lo que nunca debe hacer se detalla en [nuestro artículo sobre el asistente IA de WhatsApp para restaurantes](/es/blog/assistant-ia-whatsapp-restaurant).

Con la API cambia una regla: la ventana de 24 horas. Puedes responder libremente durante las 24 horas siguientes al último mensaje del cliente; después, necesitas una plantilla de mensaje aprobada por Meta, y Meta cobra algunos mensajes según su propia tarifa. Detallamos esos costos en [nuestro artículo sobre los pedidos por WhatsApp](/es/blog/commande-whatsapp-restaurant-cout-meta). Para la configuración básica de la aplicación (perfil, etiquetas), consulta [nuestra guía de WhatsApp Business para pymes](/es/blog/whatsapp-business-guide-pme).

| Criterio | Aplicación WhatsApp Business | Asistente IA por la API |
|---|---|---|
| Respuesta | El mismo texto para todos | Una respuesta a la pregunta del cliente |
| Reserva, pedido | No, hace falta una persona | Sí, con tu agenda y tu carta |
| Fuera del horario | Mensaje de ausencia | Una respuesta completa, a cualquier hora |
| Quién retoma el control | Tú, desde el teléfono | Tú, en cualquier momento, canal por canal |

## Aevia Inbox: la respuesta automática que entiende la pregunta

- **WhatsApp por la API oficial de Meta**, conectado en pocas horas mediante el registro integrado; si no tienes cuenta, te proporcionamos un número.
- **Una sola bandeja** para WhatsApp, Instagram, Facebook Messenger, el correo, el chat de tu sitio web y el teléfono.
- **El agente responde en el idioma del cliente**, con tu horario, tu carta y tus reglas, y toma reservas ([ver la página de reservas para restaurantes](https://inbox.aevia.services/es/solutions/reservation-restaurant)).
- **Las respuestas automáticas se desactivan canal por canal**, en cualquier momento, y cada respuesta queda visible en el historial.
- **Para tener en cuenta**: el historial de WhatsApp anterior a la conexión se queda en la aplicación; la API no lo trae.

### Cuánto cuesta

Los planes son mensuales, sin permanencia. Solo mensajes:

| Plan | Precio mensual | Usuarios | Solo mensajes |
|---|---|---|---|
| Starter | 79 € | 1 | 2.000 |
| Growth | 99 € | 3 | 4.000 |
| Pro | 199 € | 5 | 8.000 |
| Business | 399 € | 15 | 16.000 |
| Scale | 999 € | ilimitados | 40.000 |

A esto se suma una cuota única de puesta en marcha de 100 €. Cada plan existe también en solo voz o en combo de mensajes y voz, al mismo precio. Fuera de la zona euro, se factura el mismo importe en dólares, y una garantía de reembolso cubre los 14 días siguientes al primer pago. Todos los detalles están en [la página de precios](https://inbox.aevia.services/es/pricing).

Para los primeros comercios, la oferta «Commerce fondateur» (comercio fundador) amplía la garantía a 30 días y suma una ventaja a elegir: la puesta en marcha gratuita (100 €) o una web Aevia Launch Essentiel gratuita (sin reservas en línea), entregada una vez terminado el periodo de garantía. 10 plazas por ciudad y por sector, no acumulable ni canjeable por dinero: [condiciones de la oferta](/es/founder-offer).

**Tu mensaje de ausencia le pide al cliente que espere; Aevia Inbox le responde.** [Descubre Aevia Inbox para WhatsApp Business](https://inbox.aevia.services/es/solutions/whatsapp-business).`,
      faq: [
        {
          q: "¿Cómo poner un mensaje de ausencia en WhatsApp Business?",
          a: "En la pestaña Herramientas, toca Mensaje de ausencia, activa Enviar mensaje de ausencia, escribe tu texto, elige la programación y los destinatarios, y toca Guardar. El camino es el mismo en Android y en iPhone.",
        },
        {
          q: "¿Cómo desactivar la respuesta automática de WhatsApp Business?",
          a: "Vuelve a Herramientas, luego Mensaje de ausencia o Mensaje de bienvenida, y apaga el interruptor de envío. Con un Horario personalizado, el mensaje de ausencia solo se envía durante el periodo elegido.",
        },
        {
          q: "¿Por qué no aparece la opción «Fuera del horario comercial»?",
          a: "Solo se ofrece si registraste tu horario comercial en tu perfil de empresa. Agrégalo y vuelve a la programación del mensaje de ausencia.",
        },
        {
          q: "¿Por qué no se envía mi mensaje de bienvenida?",
          a: "Solo se envía con el primer mensaje de un cliente o después de 14 días de inactividad en el chat. Revisa también los destinatarios elegidos, la conexión a internet del teléfono y que Meta Business Agent no esté conectado.",
        },
        {
          q: "¿Cuántas respuestas rápidas se pueden guardar?",
          a: "50 como máximo. En un chat, escribe «/» para verlas todas, incluidas las que la aplicación crea a partir de tu perfil.",
        },
        {
          q: "¿Un mensaje de ausencia puede responder a la pregunta del cliente?",
          a: "No: envía el mismo texto a todos. Para una respuesta real, necesitas un asistente IA conectado a la API oficial de WhatsApp.",
        },
        {
          q: "¿Cuánto cuesta una respuesta automática con IA en WhatsApp con Aevia?",
          a: "De 79 € a 999 € al mes según el volumen, más una cuota única de puesta en marcha de 100 €, sin permanencia.",
        },
      ],
    },
    de: {
      title: "Abwesenheitsnachricht in WhatsApp Business: so richten Sie sie ein, plus 18 Vorlagen zum Kopieren nach Branche",
      metaTitle: "WhatsApp-Business-Abwesenheitsnachricht: 18 Vorlagen",
      metaDescription:
        "Abwesenheitsnachricht in WhatsApp Business einrichten, Schritt für Schritt (Android, iPhone), mit 18 Vorlagen nach Branche: Restaurant, Laden, Salon.",
      excerpt:
        "Wie Sie Abwesenheitsnachricht, Begrüßungsnachricht und Schnellantworten in WhatsApp Business einrichten, ändern oder abschalten, 18 Vorlagen zum Kopieren nach Branche (Restaurant, Laden, Salon, Handwerk), die Grenzen der App und was ein KI-Assistent zusätzlich leistet.",
      category: "CRM & Support",
      content: `Die Abwesenheitsnachricht von WhatsApp Business aktivieren Sie in der App über den Tab Tools und dann Abwesenheitsnachricht: Sie geht automatisch raus, wenn ein Kunde schreibt, während Sie geschlossen oder beschäftigt sind. Unten finden Sie die Schritte für Android und iPhone und danach kopierfertige Vorlagen für Restaurant, Geschäft, Salon oder Handwerksbetrieb.

## Das Wichtigste in 30 Sekunden

- **So richten Sie eine Abwesenheitsnachricht in WhatsApp Business ein**: Öffnen Sie den Tab **Tools**, tippen Sie auf **Abwesenheitsnachricht**, aktivieren Sie **Abwesenheitsnachricht senden** und wählen Sie, wann sie verschickt wird: immer, in einem selbst festgelegten Zeitraum oder außerhalb der Geschäftszeiten. Der Weg ist auf Android und iPhone derselbe.
- **Die Begrüßungsnachricht** geht raus, wenn ein Kunde Ihnen zum ersten Mal schreibt oder sich nach 14 Tagen ohne Unterhaltung wieder meldet; **Schnellantworten** (höchstens 50) fügen Sie ein, indem Sie im Chat „/“ tippen.
- **Weiter unten finden Sie 18 Vorlagen zum Kopieren**, nach Branche sortiert: Restaurant, Laden, Friseur- oder Kosmetiksalon, Handwerk.
- **Die Grenze der App**: Alle erhalten denselben Text, und niemand liest die Frage. Für echte Antworten brauchen Sie einen Assistenten, der an die offizielle WhatsApp-API angebunden ist.

---

## Abwesenheitsnachricht einrichten, Schritt für Schritt

Die Hilfeseiten von WhatsApp beschreiben auf Android und iPhone denselben Weg ([Quelle: WhatsApp, „Abwesenheitsnachrichten verwenden“](https://faq.whatsapp.com/2565868990219715)). In der App WhatsApp Business:

1. Öffnen Sie den Tab **Tools** und tippen Sie auf **Abwesenheitsnachricht**.
2. Aktivieren Sie **Abwesenheitsnachricht senden**.
3. Tippen Sie unter **Abwesenheitsnachricht** auf den vorgeschlagenen Text, ersetzen Sie ihn durch Ihren eigenen und tippen Sie auf **OK**.
4. Tippen Sie auf **Zeitplan** und wählen Sie den Versandzeitpunkt (siehe Tabelle unten).
5. Tippen Sie auf **Empfänger*innen**: **Alle**, **Meine Kontakte ausschließen**, **Alle außer …** oder **Nur senden an …**.
6. Tippen Sie auf **Speichern**.

| Option im Zeitplan | Wann die Nachricht verschickt wird | Wofür sie sich eignet |
|---|---|---|
| Immer senden | Jederzeit, solange sie aktiviert ist | Urlaub, unerwartete Schließung, Stoßzeit |
| Eigener Zeitplan | Nur im festgelegten Zeitraum | Eine Woche Urlaub, eine Fachmesse |
| Außerhalb der Geschäftszeiten | Nur außerhalb der Zeiten in Ihrem Profil | Jeden Abend und jeden Ruhetag |

Zwei Bedingungen sollten Sie kennen. Die Option **Außerhalb der Geschäftszeiten** erscheint nur, wenn Sie Ihre Geschäftszeiten im Unternehmensprofil eingetragen haben: Fehlt sie, fangen Sie dort an. Und das Telefon muss mit dem Internet verbunden sein, damit die Nachricht rausgeht: Ein ausgeschaltetes Gerät oder eines ohne Empfang antwortet niemandem.

### Automatische Nachricht ändern oder abschalten

- **Text ändern**: **Tools**, **Abwesenheitsnachricht**, auf die Nachricht tippen, korrigieren, **OK**, dann **Speichern**.
- **Abschalten**: derselbe Weg, und **Abwesenheitsnachricht senden** deaktivieren. Mit **Eigener Zeitplan** müssen Sie an nichts denken: Außerhalb des gewählten Zeitraums wird sie nicht verschickt.
- **Stammkunden verschonen**: **Meine Kontakte ausschließen** schickt die Nachricht nur an Nummern, die Sie nicht gespeichert haben. Praktisch für Lieferanten, weniger für einen treuen Gast, der dann nicht erfährt, dass Sie geschlossen haben.

## Begrüßungsnachricht und Schnellantworten: die beiden anderen Werkzeuge

### Die Begrüßungsnachricht

Sie richten sie unter **Tools** und dann **Begrüßungsnachricht** ein, indem Sie **Begrüßungsnachricht senden** aktivieren. WhatsApp verschickt sie, wenn ein Kunde Ihnen zum ersten Mal schreibt oder nach 14 Tagen Inaktivität im Chat: Wer Ihnen letzte Woche geschrieben hat, bekommt sie also nicht ([Quelle: WhatsApp, „Begrüßungsnachrichten verwenden“](https://faq.whatsapp.com/501866148528310)). Laut derselben Seite sind Begrüßungsnachrichten automatisch deaktiviert, wenn Meta Business Agent verknüpft ist.

### Schnellantworten

Das sind Kürzel für Texte, die Sie oft verschicken: Öffnungszeiten, Adresse, Reservierungslink, Speisekarte. Sie können höchstens 50 speichern ([Quelle: WhatsApp, „Schnellantworten benutzen“](https://faq.whatsapp.com/1791149784551042)).

1. Tippen Sie unter **Tools** auf **Schnellantworten** und dann auf die Schaltfläche zum Hinzufügen.
2. Schreiben Sie die Nachricht und legen Sie einen **Shortcut** fest (zum Beispiel \`/zeiten\`).
3. Tippen Sie auf **Speichern**.

Tippen Sie im Chat „/“: Alle Ihre Schnellantworten erscheinen, auch jene, die die App aus Ihrem Unternehmensprofil erstellt (Öffnungszeiten, Adresse). Eine gelöschte Schnellantwort lässt sich nicht wiederherstellen: Bewahren Sie eine Kopie Ihrer Texte woanders auf. Und in WhatsApp Web oder Desktop unterstützen Schnellantworten keine Fotos und Videos.

| Werkzeug | Was es auslöst | Was es nicht tut |
|---|---|---|
| Abwesenheitsnachricht | Ihr Zeitplan: immer, ein Zeitraum oder außerhalb der Geschäftszeiten | Sie beantwortet nicht die gestellte Frage |
| Begrüßungsnachricht | Eine erste Nachricht oder eine Rückkehr nach 14 Tagen | Sie wird vor Ablauf von 14 Tagen nicht erneut verschickt |
| Schnellantworten | Sie selbst, indem Sie „/“ tippen | Jemand muss am Telefon sein |

## 18 Vorlagen für Abwesenheitsnachrichten zum Kopieren

Ersetzen Sie, was in eckigen Klammern steht. Eine gute Abwesenheitsnachricht sagt drei Dinge: dass die Nachricht angekommen ist, wann Sie antworten und was der Kunde bis dahin tun kann.

### Restaurant

- **Restaurant geschlossen (abends oder Ruhetag)**: „Guten Abend und danke für Ihre Nachricht! Das Restaurant ist gerade geschlossen. Wir antworten, sobald wir wieder öffnen, am [Tag] ab [Uhrzeit]. Direkt reservieren: [Reservierungslink].“
- **Mitten im Service**: „Hallo! Das ganze Team ist in der Küche und im Gastraum, wir lesen Nachrichten nach dem Service. Für einen Tisch heute Abend rufen Sie uns am besten unter [Nummer] an.“
- **Betriebsferien**: „Das Restaurant ist bis zum [Datum] in den Betriebsferien. Wir öffnen wieder am [Datum] um [Uhrzeit] und beantworten Ihre Nachricht nach unserer Rückkehr. Schöne Ferien auch Ihnen!“
- **Reservierungsanfrage**: „Danke für Ihre Anfrage! Damit es schneller geht, schicken Sie uns in einer einzigen Nachricht Datum, Uhrzeit, Personenzahl und Ihren Vornamen. Der Tisch ist erst nach unserer Bestätigung reserviert.“
- **Bestellung zum Mitnehmen**: „Danke! Bestellungen zum Mitnehmen nehmen wir von [Uhrzeit] bis [Uhrzeit] an. Schicken Sie Ihre Bestellung und die gewünschte Abholzeit: Wir bestätigen Betrag und Uhrzeit, bevor die Küche loslegt.“
- **Außerplanmäßige Schließung**: „Das Restaurant ist heute ausnahmsweise geschlossen ([Grund]). Wir öffnen wieder am [Tag] um [Uhrzeit]. Danke für Ihr Verständnis!“

### Laden und Einzelhandel

- **Laden geschlossen**: „Hallo und danke! Der Laden ist gerade geschlossen. Wir antworten, sobald wir öffnen, am [Tag] um [Uhrzeit]. Unser Sortiment finden Sie online: [Link zur Website].“
- **Verfügbarkeit eines Artikels**: „Um einen Artikel zu prüfen, schicken Sie uns ein Foto oder die Artikelnummer, mit Größe oder Farbe. Wir schauen im Regal nach und antworten, sobald wir öffnen.“
- **Abholung im Laden**: „Danke für Ihre Bestellung! Sie ist abholbereit, sobald Sie unsere Bestätigung erhalten. Bitte halten Sie bei der Abholung Ihre Bestellnummer bereit.“
- **Umtausch oder Rückgabe**: „Für einen Umtausch oder eine Rückgabe schicken Sie uns Ihre Bestellnummer und ein Foto des Artikels. Wir bearbeiten die Anfragen in der Reihenfolge ihres Eingangs, ab [Tag].“

### Friseursalon, Kosmetikstudio

- **Bei einer Kundin**: „Hallo! Ich bin gerade bei einer Kundin und kann nicht sofort antworten. Direkt einen Termin buchen: [Buchungslink]. Sonst antworte ich zwischen zwei Terminen.“
- **Salon geschlossen**: „Der Salon ist heute geschlossen. Wir öffnen wieder am [Tag] um [Uhrzeit]. Einen Termin können Sie schon jetzt buchen: [Buchungslink].“
- **Terminanfrage**: „Danke! Nennen Sie uns die gewünschte Behandlung, zwei oder drei passende Zeitfenster und Ihren Vornamen: Wir bestätigen die Uhrzeit nach unserer Rückkehr.“
- **Absage oder Verschiebung**: „Um einen Termin abzusagen oder zu verschieben, antworten Sie mit Ihrem Vornamen und dem geplanten Datum. Wir schlagen Ihnen so bald wie möglich einen neuen Termin vor.“

### Handwerk und Reparaturen

- **Auf der Baustelle**: „Guten Tag, ich bin auf einer Baustelle und kann gerade nicht antworten. Schicken Sie mir Ihre Adresse, ein paar Fotos und eine kurze Beschreibung des Problems: Ich rufe Sie am Ende des Tages zurück.“
- **Notfall**: „Bei einem Notfall (Wasserschaden, Ausfall, zugefallene Tür) rufen Sie direkt unter [Nummer] an. Für alles andere antworte ich, sobald ich zurück bin.“
- **Angebotsanfrage**: „Danke für Ihre Anfrage! Für das Angebot brauche ich die Adresse der Baustelle, Fotos und, falls vorhanden, die Maße. Ich melde mich innerhalb von [Frist].“

### Für alle Branchen

- **Urlaub**: „Wir sind vom [Datum] bis zum [Datum] im Urlaub. Ihre Nachricht ist angekommen, wir antworten nach unserer Rückkehr am [Datum].“

Für die Nachricht „Mitten im Service“ ist es am einfachsten, sie zu Beginn des Service mit **Immer senden** zu aktivieren und am Ende wieder abzuschalten: zwei Handgriffe, und niemand wartet ohne Nachricht.

### Fünf Regeln für eine gute Nachricht

- **Sagen Sie, wann Sie antworten**: Ein Tag und eine Uhrzeit sind besser als „so bald wie möglich“.
- **Bieten Sie einen Ausweg**: einen Reservierungslink, eine Nummer, die Website.
- **Fassen Sie sich kurz**: Der Kunde sollte alles lesen können, ohne zu scrollen.
- **Versprechen Sie nichts, was Sie nicht halten**: Wenn Sie „morgen früh“ schreiben, antworten Sie morgen früh.
- **Lesen Sie sie bei jeder Änderung der Öffnungszeiten neu**: Eine Abwesenheitsnachricht, die die Zeiten vom letzten Monat ankündigt, schadet mehr als gar keine.

## Die Grenzen der App

- **Derselbe Text für alle**: Ob der Gast fragt, ob noch ein Tisch frei ist oder ob er seinen Hund mitbringen darf, er bekommt dieselbe Nachricht.
- **Kein Verständnis der Frage**: Die Abwesenheitsnachricht öffnet weder Ihren Plan, noch nimmt sie Reservierungen oder Bestellungen an.
- **Ein Telefon und wenige Geräte**: WhatsApp Business läuft auf einem Telefon und bis zu vier verknüpften Geräten gleichzeitig; diese Geräte werden abgemeldet, wenn das Telefon länger als 14 Tage nicht genutzt wird ([Quelle: WhatsApp-Hilfebereich zu verknüpften Geräten in WhatsApp Business](https://faq.whatsapp.com/647349420360876)).
- **Danach muss jemand antworten**: Schnellantworten sparen Zeit, aber ein Mensch muss „/“ tippen und senden.

## Wenn die App nicht mehr reicht

Wenn Sie mehr Nachrichten bekommen, als Sie während des Service lesen können, verschiebt die Abwesenheitsnachricht die Arbeit nur. Abgesehen vom [Agenten von Meta](/de/blog/meta-business-agent-whatsapp) wird eine KI nicht an die App auf dem Telefon angeschlossen: Sie läuft über die offizielle WhatsApp-API. Den Unterschied erklärt [unser Leitfaden App oder API](/de/blog/whatsapp-business-api-ou-application-difference).

Ein KI-Assistent liest die Frage, antwortet mit Ihren Informationen (Öffnungszeiten, Karte, Hausregeln), nimmt eine Reservierung oder Bestellung an und gibt an das Team weiter, was er nicht weiß. Was er tun muss und nie tun darf, steht in [unserem Artikel über den KI-Assistenten für WhatsApp im Restaurant](/de/blog/assistant-ia-whatsapp-restaurant).

Mit der API ändert sich eine Regel: das 24-Stunden-Fenster. Sie können während der 24 Stunden nach der letzten Nachricht des Kunden frei antworten; danach brauchen Sie eine von Meta genehmigte Nachrichtenvorlage, und Meta berechnet manche Nachrichten nach eigener Preisliste. Diese Gebühren beschreiben wir in [unserem Artikel über Bestellungen per WhatsApp](/de/blog/commande-whatsapp-restaurant-cout-meta). Für die Grundeinrichtung der App (Profil, Labels) lesen Sie [unseren WhatsApp-Business-Leitfaden für kleine Unternehmen](/de/blog/whatsapp-business-guide-pme).

| Kriterium | App WhatsApp Business | KI-Assistent über die API |
|---|---|---|
| Antwort | Derselbe Text für alle | Eine Antwort auf die gestellte Frage |
| Reservierung, Bestellung | Nein, es braucht einen Menschen | Ja, mit Ihrem Plan und Ihrer Karte |
| Außerhalb der Öffnungszeiten | Abwesenheitsnachricht | Eine vollständige Antwort, zu jeder Zeit |
| Wer wieder übernimmt | Sie, am Telefon | Sie, jederzeit, Kanal für Kanal |

## Aevia Inbox: die automatische Antwort, die die Frage versteht

- **WhatsApp über die offizielle API von Meta**, in wenigen Stunden über die eingebettete Registrierung verbunden; ohne Konto wird eine Nummer bereitgestellt.
- **Ein einziger Posteingang** für WhatsApp, Instagram, Facebook Messenger, E-Mail, den Chat Ihrer Website und das Telefon.
- **Der Agent antwortet in der Sprache des Kunden**, mit Ihren Öffnungszeiten, Ihrer Karte und Ihren Regeln, und nimmt Reservierungen an ([zur Seite Restaurant-Reservierungen, auf Englisch](https://inbox.aevia.services/en/solutions/reservation-restaurant)).
- **Automatische Antworten lassen sich Kanal für Kanal abschalten**, jederzeit, und jede Antwort bleibt im Verlauf sichtbar.
- **Gut zu wissen**: Der WhatsApp-Verlauf aus der Zeit vor der Verbindung bleibt in der App; die API überträgt ihn nicht.

### Was es kostet

Die Tarife sind monatlich, ohne Mindestlaufzeit. Nur Nachrichten:

| Tarif | Monatspreis | Nutzer | Nur Nachrichten |
|---|---|---|---|
| Starter | 79 € | 1 | 2.000 |
| Growth | 99 € | 3 | 4.000 |
| Pro | 199 € | 5 | 8.000 |
| Business | 399 € | 15 | 16.000 |
| Scale | 999 € | unbegrenzt | 40.000 |

Dazu kommt eine einmalige Einrichtungsgebühr von 100 €. Jeder Tarif existiert auch nur mit Sprache oder als Kombination aus Nachrichten und Sprache, zum selben Preis. Außerhalb der Eurozone wird derselbe Betrag in US-Dollar berechnet, und eine Geld-zurück-Garantie gilt für die 14 Tage nach der ersten Zahlung. Alle Details stehen auf [der Preisseite](https://inbox.aevia.services/en/pricing).

Für die ersten Betriebe verlängert das Angebot „Commerce fondateur“ (Gründungsbetrieb) die Garantie auf 30 Tage und fügt einen Vorteil nach Wahl hinzu: die kostenlose Einrichtung (100 €) oder eine kostenlose Aevia-Launch-Website im Tarif Essentiel (ohne Online-Reservierung), geliefert nach Ablauf der Garantiezeit. 10 Plätze pro Stadt und Branche, nicht kombinierbar und nicht in Geld umtauschbar: [Bedingungen des Angebots](/de/founder-offer).

**Ihre Abwesenheitsnachricht vertröstet den Kunden; Aevia Inbox antwortet ihm.** [Aevia Inbox für WhatsApp Business entdecken (auf Englisch)](https://inbox.aevia.services/en/solutions/whatsapp-business).`,
      faq: [
        {
          q: "Wie richte ich eine Abwesenheitsnachricht in WhatsApp Business ein?",
          a: "Tippen Sie im Tab Tools auf Abwesenheitsnachricht, aktivieren Sie Abwesenheitsnachricht senden, schreiben Sie Ihren Text, wählen Sie Zeitplan und Empfänger und tippen Sie auf Speichern. Der Weg ist auf Android und iPhone derselbe.",
        },
        {
          q: "Wie schalte ich die automatische Nachricht in WhatsApp Business ab?",
          a: "Gehen Sie zurück zu Tools, dann Abwesenheitsnachricht oder Begrüßungsnachricht, und deaktivieren Sie den Schalter zum Senden. Mit Eigener Zeitplan wird die Abwesenheitsnachricht ohnehin nur im gewählten Zeitraum verschickt.",
        },
        {
          q: "Warum erscheint die Option „Außerhalb der Geschäftszeiten“ nicht?",
          a: "Sie wird nur angeboten, wenn Sie Ihre Geschäftszeiten im Unternehmensprofil eingetragen haben. Tragen Sie sie ein und kehren Sie dann zum Zeitplan der Abwesenheitsnachricht zurück.",
        },
        {
          q: "Warum wird meine Begrüßungsnachricht nicht verschickt?",
          a: "Sie geht nur bei der ersten Nachricht eines Kunden oder nach 14 Tagen Inaktivität im Chat raus. Prüfen Sie auch die gewählten Empfänger, die Internetverbindung des Telefons und ob Meta Business Agent verknüpft ist.",
        },
        {
          q: "Wie viele Schnellantworten kann man speichern?",
          a: "Höchstens 50. Tippen Sie im Chat „/“, um alle anzuzeigen, auch jene, die die App aus Ihrem Profil erstellt.",
        },
        {
          q: "Kann eine Abwesenheitsnachricht die Frage des Kunden beantworten?",
          a: "Nein: Sie schickt allen denselben Text. Für eine echte Antwort brauchen Sie einen KI-Assistenten, der an die offizielle WhatsApp-API angebunden ist.",
        },
        {
          q: "Was kostet eine automatische KI-Antwort auf WhatsApp bei Aevia?",
          a: "Von 79 € bis 999 € pro Monat je nach Volumen, zuzüglich einer einmaligen Einrichtungsgebühr von 100 €, ohne Mindestlaufzeit.",
        },
      ],
    },
    pt: {
      title: "Mensagem de ausência no WhatsApp Business: como ativar e 18 exemplos prontos para copiar por ramo",
      metaTitle: "Mensagem de ausência no WhatsApp Business: 18 exemplos",
      metaDescription:
        "Ative a mensagem de ausência e as respostas automáticas do WhatsApp Business passo a passo, com 18 modelos por ramo: restaurante, loja, salão.",
      excerpt:
        "Como colocar, editar ou desativar a mensagem de ausência, a mensagem de saudação e as respostas rápidas do WhatsApp Business, 18 modelos prontos para copiar organizados por ramo (restaurante, loja, salão, prestadores de serviço), limites do aplicativo e o que um assistente de IA acrescenta.",
      category: "CRM e Suporte",
      content: `A mensagem de ausência do WhatsApp Business é ativada no aplicativo, na aba Ferramentas e depois Mensagem de ausência: ela sai sozinha quando um cliente escreve enquanto você está fechado ou ocupado. Abaixo estão os passos no Android e no iPhone e, depois, modelos prontos para copiar para restaurante, loja, salão ou prestador de serviços.

## O essencial em 30 segundos

- **Para colocar uma mensagem de ausência no WhatsApp Business**, abra a aba **Ferramentas**, toque em **Mensagem de ausência**, ative **Enviar mensagem de ausência** e escolha quando ela será enviada: sempre, durante um período definido por você ou fora do horário de atendimento. O caminho é o mesmo no Android e no iPhone.
- **A mensagem de saudação** é enviada quando um cliente escreve para você pela primeira vez, ou quando volta a escrever depois de 14 dias sem conversa; **as respostas rápidas** (no máximo 50) são inseridas digitando "/" em uma conversa.
- **Mais abaixo você encontra 18 modelos prontos para copiar**, organizados por ramo: restaurante, loja, salão de beleza ou estética, prestadores de serviço.
- **O limite do aplicativo**: todo mundo recebe o mesmo texto, e ninguém lê a pergunta. Para responder de verdade, é preciso um assistente conectado à API oficial do WhatsApp.

---

## Como ativar a mensagem de ausência, passo a passo

As páginas de ajuda do WhatsApp descrevem o mesmo caminho no Android e no iPhone ([fonte: WhatsApp, “Como usar as mensagens de ausência”](https://faq.whatsapp.com/2565868990219715)). No aplicativo WhatsApp Business:

1. Abra a aba **Ferramentas** e toque em **Mensagem de ausência**.
2. Ative **Enviar mensagem de ausência**.
3. Em **Mensagem de ausência**, toque no texto sugerido para trocá-lo pelo seu e depois toque em **OK**.
4. Toque em **Horário** e escolha quando a mensagem será enviada (veja a tabela abaixo).
5. Toque em **Destinatários**: **Todos**, **Todos, exceto meus contatos**, **Todos, exceto...** ou **Somente…**.
6. Toque em **Salvar**.

| Opção de programação | Quando a mensagem é enviada | Para que usar |
|---|---|---|
| Enviar sempre | A qualquer momento, enquanto estiver ativada | Férias, fechamento inesperado, horário de pico |
| Horário programado | Somente durante o período que você definir | Uma semana de férias, uma feira do setor |
| Fora do horário de atendimento | Somente fora do horário do seu perfil | Todas as noites e todos os dias de folga |

Duas condições importantes. A opção **Fora do horário de atendimento** só aparece se você tiver definido o horário de atendimento no seu perfil comercial: se ela não aparecer, comece por aí. E o celular precisa estar conectado à internet para a mensagem sair: um aparelho desligado ou sem sinal não responde ninguém.

### Editar ou desativar a resposta automática

- **Para editar o texto**: **Ferramentas**, **Mensagem de ausência**, toque na mensagem, corrija, **OK** e depois **Salvar**.
- **Para desativar**: o mesmo caminho, e desligue **Enviar mensagem de ausência**. Com **Horário programado**, não precisa lembrar de nada: fora do período escolhido, ela não é enviada.
- **Para poupar seus clientes de sempre**: **Todos, exceto meus contatos** envia a mensagem só para os números que você não salvou. Prático para fornecedores, menos para um cliente fiel que não vai saber que você está fechado.

## Mensagem de saudação e respostas rápidas: as outras duas ferramentas

### A mensagem de saudação

Ela é configurada em **Ferramentas** e depois **Mensagem de saudação**, ativando **Enviar mensagem de saudação**. O WhatsApp a envia quando um cliente escreve para você pela primeira vez, ou depois de 14 dias de inatividade na conversa: um cliente que escreveu na semana passada não a recebe ([fonte: WhatsApp, “Como usar as mensagens de saudação”](https://faq.whatsapp.com/501866148528310)). A mesma página informa que as mensagens de saudação ficam desativadas automaticamente quando o Meta Business Agent está conectado.

### As respostas rápidas

São atalhos para os textos que você envia com frequência: horário, endereço, link de reservas, cardápio. Você pode salvar no máximo 50 ([fonte: WhatsApp, “Como usar as respostas rápidas”](https://faq.whatsapp.com/1791149784551042)).

1. Em **Ferramentas**, toque em **Respostas rápidas** e depois no botão de adicionar.
2. Escreva a mensagem e defina um **Atalho** (por exemplo \`/horario\`).
3. Toque em **Salvar**.

Em uma conversa, digite "/": todas as suas respostas rápidas aparecem, incluindo as que o aplicativo cria a partir do seu perfil comercial (horário, endereço). Uma resposta rápida apagada não pode ser recuperada: guarde uma cópia dos seus textos em outro lugar. E no WhatsApp Web ou no WhatsApp para computador, as respostas rápidas não aceitam fotos e vídeos.

| Ferramenta | O que a aciona | O que ela não faz |
|---|---|---|
| Mensagem de ausência | Sua programação: sempre, um período ou fora do horário | Não responde à pergunta feita |
| Mensagem de saudação | Uma primeira mensagem, ou uma volta depois de 14 dias | Não é enviada de novo antes de 14 dias |
| Respostas rápidas | Você, digitando "/" | Alguém precisa estar no celular |

## 18 modelos de mensagem de ausência prontos para copiar

Substitua o que está entre colchetes. Uma boa mensagem de ausência diz três coisas: que você recebeu a mensagem, quando vai responder e o que o cliente pode fazer enquanto isso.

### Restaurante

- **Restaurante fechado (noite ou dia de folga)**: “Boa noite e obrigado pela mensagem! O restaurante está fechado agora. Respondemos assim que abrirmos, [dia] a partir das [hora]. Para reservar agora mesmo: [link de reservas].”
- **No meio do serviço**: “Olá! A equipe toda está na cozinha e no salão; lemos as mensagens depois do serviço. Para uma mesa hoje à noite, o mais rápido é ligar para [número].”
- **Férias**: “O restaurante está de férias até [data]. Reabrimos em [data] às [hora] e respondemos sua mensagem na volta. Boas férias para você também!”
- **Pedido de reserva**: “Obrigado pelo pedido! Para agilizar, envie em uma única mensagem a data, o horário, o número de pessoas e seu nome. A mesa só fica reservada depois da nossa confirmação.”
- **Pedido para viagem**: “Obrigado! Os pedidos para viagem são recebidos das [hora] às [hora]. Envie seu pedido e o horário de retirada desejado: confirmamos o total e o horário antes de começar a preparar.”
- **Fechamento excepcional**: “Hoje o restaurante está fechado excepcionalmente ([motivo]). Reabrimos [dia] às [hora]. Obrigado pela compreensão!”

### Loja e comércio

- **Loja fechada**: “Olá, obrigado! A loja está fechada agora. Respondemos assim que abrirmos, [dia] às [hora]. Nosso catálogo está on-line: [link do site].”
- **Disponibilidade de um produto**: “Para consultar um produto, envie uma foto ou a referência, com o tamanho ou a cor. Conferimos no estoque e respondemos assim que abrirmos.”
- **Retirada na loja**: “Obrigado pela compra! Seu pedido está pronto quando você receber nossa mensagem de confirmação. Tenha o número do pedido em mãos na hora de retirar.”
- **Troca ou devolução**: “Para uma troca ou devolução, envie o número do pedido e uma foto do produto. Atendemos as solicitações por ordem de chegada, a partir de [dia].”

### Salão de beleza, estética

- **Atendendo uma cliente**: “Olá! Estou atendendo uma cliente e não consigo responder agora. Para agendar direto: [link de reservas]. Se preferir, respondo entre um atendimento e outro.”
- **Salão fechado**: “O salão está fechado hoje. Reabrimos [dia] às [hora]. Para reservar um horário desde já: [link de reservas].”
- **Pedido de horário**: “Obrigado! Diga o serviço que você quer, dois ou três horários que funcionam para você e seu nome: confirmamos o horário na volta.”
- **Cancelamento ou remarcação**: “Para cancelar ou remarcar um horário, responda com seu nome e a data marcada. Propomos outro horário assim que possível.”

### Prestadores de serviço e reparos

- **Em uma obra**: “Olá, estou em uma obra e não consigo responder agora. Envie seu endereço, algumas fotos e uma descrição do problema: ligo para você no fim do dia.”
- **Emergência**: “Para uma emergência (vazamento, pane, porta travada), ligue direto para [número]. Para todo o resto, respondo assim que voltar.”
- **Pedido de orçamento**: “Obrigado pelo pedido de orçamento! Para prepará-lo, preciso do endereço da obra, de fotos e das medidas, se você tiver. Retorno em até [prazo].”

### Para todos os ramos

- **Férias**: “Estamos de férias de [data] a [data]. Recebemos sua mensagem e vamos responder assim que voltarmos, em [data].”

Para a mensagem “No meio do serviço”, o mais simples é ativá-la com **Enviar sempre** no começo do serviço e desligá-la no fim: dois toques, e ninguém fica esperando sem notícia.

### Cinco regras para uma boa mensagem

- **Diga quando vai responder**: um dia e um horário valem mais que “o quanto antes”.
- **Ofereça uma saída**: um link de reservas, um número, o site.
- **Seja breve**: o cliente precisa ler tudo sem rolar a tela.
- **Não prometa o que não vai cumprir**: se escrever “amanhã de manhã”, responda amanhã de manhã.
- **Releia a cada mudança de horário**: uma mensagem de ausência que anuncia o horário do mês passado atrapalha mais do que nenhuma mensagem.

## Os limites do aplicativo

- **O mesmo texto para todo mundo**: se o cliente pergunta se ainda tem mesa ou se pode levar o cachorro, recebe a mesma mensagem.
- **Nenhuma compreensão da pergunta**: a mensagem de ausência não consulta sua agenda e não recebe reservas nem pedidos.
- **Um celular e poucos aparelhos**: o WhatsApp Business funciona em um celular e em até quatro aparelhos conectados ao mesmo tempo; esses aparelhos são desconectados se o celular ficar sem uso por mais de 14 dias ([fonte: Central de Ajuda do WhatsApp, aparelhos conectados no WhatsApp Business](https://faq.whatsapp.com/647349420360876)).
- **Alguém precisa responder depois**: as respostas rápidas economizam tempo, mas uma pessoa precisa digitar "/" e enviar.

## Quando o aplicativo não dá mais conta

Se você recebe mais mensagens do que consegue ler durante o serviço, a mensagem de ausência só adia o trabalho. Fora o [agente da Meta](/pt/blog/meta-business-agent-whatsapp), uma IA não se conecta ao aplicativo do celular: ela passa pela API oficial do WhatsApp. A diferença está explicada no [nosso guia aplicativo ou API](/pt/blog/whatsapp-business-api-ou-application-difference).

Um assistente de IA lê a pergunta, responde com as suas informações (horário, cardápio, regras da casa), recebe uma reserva ou um pedido e passa para a equipe o que ele não sabe. O que ele deve fazer e o que nunca deve fazer está no [nosso artigo sobre o assistente de IA no WhatsApp para restaurantes](/pt/blog/assistant-ia-whatsapp-restaurant).

Com a API, uma regra muda: a janela de 24 horas. Você pode responder livremente durante as 24 horas seguintes à última mensagem do cliente; depois disso, é preciso um modelo de mensagem aprovado pela Meta, e a Meta cobra algumas mensagens de acordo com a própria tabela. Detalhamos essas tarifas no [nosso artigo sobre pedidos pelo WhatsApp](/pt/blog/commande-whatsapp-restaurant-cout-meta). Para a configuração básica do aplicativo (perfil, etiquetas), veja o [nosso guia de WhatsApp Business para pequenas empresas](/pt/blog/whatsapp-business-guide-pme).

| Critério | Aplicativo WhatsApp Business | Assistente de IA pela API |
|---|---|---|
| Resposta | O mesmo texto para todos | Uma resposta à pergunta feita |
| Reserva, pedido | Não, é preciso uma pessoa | Sim, com sua agenda e seu cardápio |
| Fora do horário | Mensagem de ausência | Uma resposta completa, a qualquer hora |
| Quem retoma o controle | Você, no celular | Você, a qualquer momento, canal por canal |

## Aevia Inbox: a resposta automática que entende a pergunta

- **WhatsApp pela API oficial da Meta**, conectado em poucas horas pelo cadastro integrado; se você não tiver conta, um número é fornecido.
- **Uma única caixa de entrada** para WhatsApp, Instagram, Facebook Messenger, e-mail, o chat do seu site e o telefone.
- **O agente responde no idioma do cliente**, com seu horário, seu cardápio e suas regras, e recebe reservas ([veja a página de reservas para restaurantes](https://inbox.aevia.services/pt-br/solutions/reservation-restaurant)).
- **As respostas automáticas podem ser desligadas canal por canal**, a qualquer momento, e cada resposta fica visível no histórico.
- **Bom saber**: o histórico do WhatsApp anterior à conexão fica no aplicativo; a API não o traz.

### Quanto custa

Os planos são mensais, sem fidelidade. Só mensagens:

| Plano | Preço mensal | Usuários | Só mensagens |
|---|---|---|---|
| Starter | 79 € | 1 | 2.000 |
| Growth | 99 € | 3 | 4.000 |
| Pro | 199 € | 5 | 8.000 |
| Business | 399 € | 15 | 16.000 |
| Scale | 999 € | ilimitados | 40.000 |

Soma-se uma taxa única de implantação de 100 €. Cada plano existe também só com voz ou em combo de mensagens e voz, pelo mesmo preço. Fora da zona do euro, o mesmo valor é cobrado em dólares, e uma garantia de satisfação ou reembolso cobre os 14 dias seguintes ao primeiro pagamento. Todos os detalhes estão na [página de preços](https://inbox.aevia.services/pt-br/pricing).

Para os primeiros comércios, a oferta “Commerce fondateur” (comércio fundador) amplia a garantia para 30 dias e acrescenta uma vantagem à sua escolha: a implantação gratuita (100 €) ou um site Aevia Launch Essentiel gratuito (sem reserva on-line), entregue depois do período de garantia. 10 vagas por cidade e por setor, não cumulativa e não conversível em dinheiro: [condições da oferta](/pt/founder-offer).

**Sua mensagem de ausência pede ao cliente que espere; o Aevia Inbox responde a ele.** [Conheça o Aevia Inbox para WhatsApp Business](https://inbox.aevia.services/pt-br/solutions/whatsapp-business).`,
      faq: [
        {
          q: "Como colocar mensagem de ausência no WhatsApp Business?",
          a: "Na aba Ferramentas, toque em Mensagem de ausência, ative Enviar mensagem de ausência, escreva seu texto, escolha a programação e os destinatários e toque em Salvar. O caminho é o mesmo no Android e no iPhone.",
        },
        {
          q: "Como desativar a resposta automática do WhatsApp Business?",
          a: "Volte em Ferramentas, depois Mensagem de ausência ou Mensagem de saudação, e desligue a opção de envio. Com um Horário programado, a mensagem de ausência só é enviada durante o período escolhido.",
        },
        {
          q: "Por que a opção “Fora do horário de atendimento” não aparece?",
          a: "Ela só é oferecida se você tiver definido o horário de atendimento no seu perfil comercial. Adicione o horário e volte à programação da mensagem de ausência.",
        },
        {
          q: "Por que minha mensagem de saudação não é enviada?",
          a: "Ela só é enviada na primeira mensagem de um cliente ou depois de 14 dias de inatividade na conversa. Confira também os destinatários escolhidos, a conexão do celular com a internet e se o Meta Business Agent não está conectado.",
        },
        {
          q: "Quantas respostas rápidas dá para salvar?",
          a: "No máximo 50. Em uma conversa, digite \"/\" para ver todas, incluindo as que o aplicativo cria a partir do seu perfil.",
        },
        {
          q: "Uma mensagem de ausência pode responder à pergunta do cliente?",
          a: "Não: ela envia o mesmo texto para todo mundo. Para uma resposta de verdade, é preciso um assistente de IA conectado à API oficial do WhatsApp.",
        },
        {
          q: "Quanto custa uma resposta automática com IA no WhatsApp na Aevia?",
          a: "De 79 € a 999 € por mês, conforme o volume, mais uma taxa única de implantação de 100 €, sem fidelidade.",
        },
      ],
    },
  },
};
