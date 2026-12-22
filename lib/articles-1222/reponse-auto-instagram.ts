import type { BlogPost } from "../blog-posts";

/*
  Article du 22/12/2026 — requête visée : « réponse automatique Instagram »
  (es : « respuesta automática Instagram », « configurar respuesta automática
  Instagram », « respuesta automática Messenger » ; en : « Instagram auto
  reply » ; de : « automatische Antwort Instagram » ; pt : « resposta
  automática Instagram »). Secondaires (saisie semi-automatique Google du
  22/12) : message automatique Instagram DM, réponse automatique Instagram
  exemple, message automatique Instagram gratuit, réponse automatique
  Messenger (exemple), réponse automatique Facebook.

  Angle : le « comment faire + modèles ». Il ne répète PAS les voisins, il y
  renvoie :
  - règles de Meta en détail, angle boutique → repondre-automatiquement-instagram-boutique ;
  - salon, du DM au rendez-vous → repondre-messages-instagram-salon-coiffure ;
  - chatbot ou agent IA → chatbot-vs-agent-ia-conversationnel-difference.

  Sources Meta lues le 22/12/2026 (texte extrait de la page servie, libellés
  d'interface relus dans chaque langue avec ?locale=fr_FR / es_LA / de_DE /
  pt_BR) :
  - facebook.com/business/help/205614130852988 (« How Meta Business Suite
    works ») : « Meta Business Suite is free to use on desktop and in the
    Meta Business Suite mobile app. »
  - facebook.com/business/help/395965998733706 (« About Inbox automations in
    Meta Business Suite ») : automatisations pour les pages Facebook, les
    comptes Instagram business et WhatsApp Business connectés ; modèles
    Instant reply, Away message, Frequently asked questions, Location, Contact
    information, Hours, Custom keywords (ordinateur seulement), Comment to
    message (ordinateur seulement) ; mots-clés : jusqu'à 5, sensibles à la
    casse, correspondance exacte ; réponse par mot-clé envoyée après 15
    minutes sauf réponse personnelle avant ; un modèle déclenché en même temps
    qu'un mot-clé passe en priorité ; Meta Business Agent met en pause les
    automatisations existantes.
  - facebook.com/business/help/318238182723007 (« How to set up Inbox
    automations in Meta Business Suite ») : Inbox → Automations → Create
    automation → modèle → Create automation ; bouton sous Status ; quelques
    minutes pour apparaître ; « Certain messaging-related metrics, ad
    campaigns and organic messaging features for businesses and ads delivered
    to and from Europe and Japan will be unavailable. » Libellés FR relus :
    messagerie, Automatisations, Créer une automatisation, Réponse
    automatique, Message d'absence, Questions/réponses, Emplacement,
    Coordonnées, Horaires, Mots-clés personnalisés, Réponse aux commentaires,
    Statut. ES : Automatizaciones, Crear automatización, Respuesta
    automática, Mensaje de ausencia, Preguntas frecuentes, Ubicación,
    Información de contacto, Horario, Palabras clave personalizadas,
    Respuesta a comentario, Estado. DE : Postfach, Automatisierungen,
    Automatisierung erstellen, Automatisierte Antwort, Abwesenheitsnotiz,
    Häufig gestellte Fragen, Standort, Kontaktinformationen, Öffnungszeiten,
    Selbstdefinierte Keywords, Comment to Message, Status. PT-BR : Caixa de
    Entrada, Automações, Criar automação, Resposta instantânea, Mensagem de
    ausência, Perguntas frequentes, Localização, Informações de contato,
    Horário de atendimento, Palavras-chave personalizadas, Comentar para
    enviar mensagem, Status. EN : le guide dit « Auto reply », la page
    « À propos » dit « Instant reply » ; on écrit « Auto reply ».
  - help.instagram.com/4153704678000867 (« Set Up Frequently Asked Questions
    on Chats ») : Messages → trois points → Tools → Frequently asked
    questions → Show Questions → Add Question → Save ; « You can add up to
    four frequently asked questions ». Libellés FR : Outils, Questions/
    réponses, Afficher les questions, Ajouter une question, Enregistrer.
    La version es_LA décrit un ancien chemin : en espagnol, l'accès aux
    outils est décrit sans libellé ; « Preguntas frecuentes », « Agregar
    pregunta », « Guardar » sont relus.
  - help.instagram.com/1264898753662278 (« About Professional Features in
    Instagram Direct Professional Inbox ») : réservé aux comptes business et
    créateur, application mobile ; réponses enregistrées : appui long sur un
    message envoyé → More → Save → raccourci clavier ; c'est la personne qui
    envoie. Libellés : Réponses enregistrées / Plus / Enregistrer ;
    Respuestas guardadas / Más / Guardar ; Gespeicherte Antworten / Mehr /
    Speichern ; Respostas salvas / Mais / Salvar.
  - Fenêtre de réponse, relue le 22/12/2026 (faits repris de l'en-tête de
    lib/articles-1213/instagram-boutique.ts) :
    developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api
    (« For most user actions, it lasts 24 hours » ; après une publicité
    Click-to-Direct « up to 7 days » ; Human Agent = « separate 7-day »
    window) et developers.facebook.com/docs/messenger-platform/policy/policy-overview
    (même règle pour Messenger ; Human Agent = réponse manuelle dans une
    période distincte de 7 jours). Ces pages ne disent PAS en toutes lettres
    que chaque message « relance » la fenêtre : on écrit « après l'action du
    client ».

  Faits Aevia :
  - page inbox.aevia.services/fr/solutions/instagram-messenger (200 le
    22/12/2026) : compte Instagram professionnel relié à une page Facebook ;
    messages directs seulement, commentaires hors périmètre ;
  - prix, quotas, utilisateurs, 100 € de mise en service, dollars hors zone
    euro, 14 jours : grille du brief = inbox.aevia.services/fr/pricing ;
    offre « Commerce fondateur » : CGV Inbox art. 6 ;
  - Instagram : Aevia ne publie pas, ne répond pas aux commentaires, ne
    répond pas au-delà de 24 heures (pas de Human Agent).

  Non écrit faute de preuve : la limite de caractères d'une réponse native
  (chiffres tiers seulement) ; le nombre de questions de l'automatisation
  « Questions/réponses » de Meta Business Suite ; la liste exacte des modèles
  absents en Europe ; qu'une réponse automatique native améliore un
  quelconque indicateur. Aucun volume de recherche, aucun client, aucun
  pourcentage.
*/
export const REPONSE_AUTO_INSTAGRAM: BlogPost = {
  slug: "reponse-automatique-instagram-messenger-exemples",
  title: "Réponse automatique Instagram et Messenger : l'activer gratuitement, pas à pas, et 19 modèles prêts à copier",
  metaTitle: "Réponse automatique Instagram et Messenger : 19 modèles",
  metaDescription:
    "Activer gratuitement une réponse automatique sur Instagram et Messenger avec les outils de Meta, pas à pas, et 19 modèles de messages prêts à copier.",
  excerpt:
    "Comment activer gratuitement une réponse automatique sur Instagram et sur Messenger avec Meta Business Suite et l'application Instagram, 19 modèles prêts à copier (restaurant, boutique, salon, prix, horaires, collaboration), les limites fixées par Meta, et le moment où un agent IA devient utile.",
  date: "2026-12-22",
  readingTime: "8 min",
  category: "CRM & Support",
  content: `Pour une réponse automatique sur Instagram ou Messenger, sans rien payer, passez par les automatisations de Meta Business Suite, ou par les questions/réponses et les réponses enregistrées de l'application Instagram. Voici où cliquer, ce que chaque outil fait vraiment, et des modèles prêts à copier, classés par situation.

## À retenir en 30 secondes

- **Pour activer une réponse automatique sur Instagram gratuitement**, ouvrez la messagerie de Meta Business Suite, cliquez sur **Automatisations** puis sur **Créer une automatisation**. Le même réglage vaut pour votre page Facebook, donc pour Messenger.
- **Sans ordinateur**, l'application Instagram d'un compte professionnel propose des **Questions/réponses** automatiques et des **Réponses enregistrées**.
- **Une réponse fixe ne comprend pas la question** : elle part sur un premier message ou sur un mot-clé exact, jamais sur le sens.
- **Plus bas, 19 modèles prêts à copier** (restaurant, boutique, salon, prix, disponibilité, horaires, collaboration), les limites de Meta, puis ce que coûte un agent IA : de 79 € à 999 € par mois chez Aevia Inbox.

---

## Ce que Meta propose gratuitement

Meta Business Suite est gratuit, sur ordinateur comme dans son application mobile, d'après [le centre d'aide de Meta](https://www.facebook.com/business/help/205614130852988). Ses automatisations servent aux pages Facebook, aux comptes Instagram professionnels et aux comptes WhatsApp Business qui y sont connectés ([la liste de Meta](https://www.facebook.com/business/help/395965998733706)). L'application Instagram ajoute deux outils à elle. Voici l'inventaire, avec les noms affichés dans l'interface :

| Outil | Où le trouver | Ce qu'il fait |
|---|---|---|
| Réponse automatique | Meta Business Suite | Accueille la personne qui vous écrit pour la première fois |
| Message d'absence | Meta Business Suite | Répond quand vous n'êtes pas disponible |
| Questions/réponses | Meta Business Suite | Propose des questions toutes prêtes, avec leur réponse |
| Emplacement, Coordonnées, Horaires | Meta Business Suite | Répond à qui demande l'adresse, le contact ou les horaires |
| Mots-clés personnalisés | Meta Business Suite, sur ordinateur seulement | Répond aux messages qui contiennent jusqu'à 5 mots-clés exacts |
| Réponse aux commentaires | Meta Business Suite, sur ordinateur seulement | Envoie un message privé à qui commente avec certains mots-clés |
| Questions/réponses d'Instagram | Application Instagram, compte professionnel | Jusqu'à 4 questions affichées quand on vous écrit, chacune avec sa réponse automatique |
| Réponses enregistrées | Application Instagram, compte professionnel | Un raccourci insère un texte que vous envoyez vous-même |

## Activer la réponse automatique, pas à pas

### Instagram et Messenger depuis Meta Business Suite

Ces étapes suivent [le guide de Meta pour ordinateur](https://www.facebook.com/business/help/318238182723007), relu le 22 décembre 2026 :

1. **Connectez vos comptes** : la page Facebook et le compte Instagram professionnel doivent apparaître dans Meta Business Suite, sous le bon portefeuille d'entreprise (menu en haut à gauche).
2. **Ouvrez la messagerie**, puis cliquez sur **Automatisations**.
3. **Cliquez sur Créer une automatisation** en haut à droite et choisissez le modèle : **Réponse automatique** pour le premier message, **Message d'absence** pour la nuit et les jours de fermeture.
4. **Rédigez le texte** en suivant les instructions à l'écran, ou collez un des modèles plus bas.
5. **Vérifiez le bouton sous Statut** : c'est lui qui active ou coupe l'automatisation, qui peut mettre quelques minutes à apparaître.
6. **Testez depuis un autre compte** : écrivez à votre page sur Messenger, puis à votre compte sur Instagram.

Le même guide prévient que certaines fonctions de messagerie destinées aux entreprises ne sont pas disponibles en Europe et au Japon : si un modèle manque dans votre liste, la raison est peut-être là. Autre piège : activer Meta Business Agent, l'assistant de Meta, met en pause les automatisations existantes.

### Dans l'application Instagram, sans ordinateur

D'après [l'aide d'Instagram sur les questions fréquentes](https://help.instagram.com/4153704678000867) :

1. **Appuyez sur Messages** en bas de l'écran, puis sur les trois points et sur **Outils**.
2. **Appuyez sur Questions/réponses**, puis activez le bouton à côté de **Afficher les questions**.
3. **Appuyez sur Ajouter une question**, saisissez la question puis sa réponse automatique, et appuyez sur **Enregistrer**. Quatre questions au maximum.

Pour les réponses enregistrées ([l'aide d'Instagram sur la messagerie professionnelle](https://help.instagram.com/1264898753662278)) : appuyez longuement sur un message que vous avez envoyé, puis sur **Plus** et **Enregistrer**, et choisissez un raccourci clavier. Tapez ce raccourci dans une conversation, appuyez sur l'icône qui apparaît, et le texte se remplit. Attention : c'est vous qui l'envoyez, rien ne part pendant que vous dormez.

## 19 modèles prêts à copier

Remplacez ce qui est entre crochets. Restez court : ces messages se lisent sur un téléphone, souvent entre deux stories. Entre parenthèses, l'outil de Meta qui convient.

### Accueil et absence

- **Premier message** (Réponse automatique) : « Bonjour et merci pour votre message ! Nous répondons dans la journée. Pour aller plus vite, dites-nous ce que vous cherchez : réservation, prix, disponibilité ou autre chose. »
- **Hors horaires** (Message d'absence) : « Bonsoir ! Nous sommes fermés pour le moment. Nous rouvrons [jour] à [heure] et vous répondrons à ce moment-là. Nos horaires : [horaires]. »
- **Congés** (Message d'absence) : « Nous sommes en congés du [date] au [date]. Votre message sera traité à notre retour, dans l'ordre d'arrivée. Merci de votre patience ! »
- **En plein service** (Réponse enregistrée) : « Nous sommes en plein rush et lirons votre message dès que possible. Pour une table ce soir, le plus sûr est d'appeler le [numéro]. »

### Les questions qui reviennent

- **« Prix ? »** (Questions/réponses) : « Merci pour votre intérêt ! Nos tarifs sont ici : [lien]. Dites-nous quel article ou quelle prestation vous intéresse, et nous vous donnons le prix exact. »
- **« Dispo ? »** (Questions/réponses) : « Pour vérifier la disponibilité, envoyez-nous le nom de l'article ou une capture de la publication, avec la taille et la couleur. Nous vous confirmons le stock ici. »
- **« Horaires ? »** (Horaires) : « Nous sommes ouverts du [jour] au [jour], de [heure] à [heure]. Fermé le [jour]. »
- **« Vous êtes où ? »** (Emplacement) : « Nous sommes au [adresse]. Itinéraire : [lien vers la carte]. Stationnement : [précision]. »
- **« Vous livrez ? »** (Questions/réponses) : « Nous livrons [zone] sous [délai], pour [montant] de frais. Le retrait sur place est gratuit. »
- **« Comment vous joindre ? »** (Coordonnées) : « Appelez-nous au [numéro] ou écrivez à [adresse e-mail]. Ici aussi, nous répondons, du [jour] au [jour]. »

### Par métier

- **Restaurant, réservation** : « Avec plaisir ! Indiquez-nous la date, l'heure, le nombre de personnes et un prénom. Nous vous confirmons la table par message. »
- **Restaurant, carte et allergies** : « Notre carte est ici : [lien]. Pour une allergie, dites-nous laquelle : une personne de l'équipe vous répond elle-même. »
- **Boutique, suivi de commande** : « Envoyez-nous votre numéro de commande et le nom utilisé à l'achat : nous revenons vers vous avec son statut. »
- **Salon, rendez-vous** : « Dites-nous la prestation souhaitée et vos disponibilités (jour, matin ou après-midi). Vous pouvez aussi réserver directement ici : [lien]. »
- **Artisan, devis** : « Merci ! Pour un devis, envoyez-nous une photo, les dimensions approximatives et votre ville. Nous revenons vers vous sous [délai]. »

Pour un salon, la suite (du message au rendez-vous) est détaillée dans [notre article sur les messages Instagram d'un salon de coiffure](/fr/blog/repondre-messages-instagram-salon-coiffure).

### Collaborations et cas délicats

- **Collaboration** : « Merci pour votre proposition ! Les collaborations sont étudiées par [prénom]. Envoyez votre présentation, votre audience et votre idée à [adresse e-mail] : nous répondons à chaque demande complète. »
- **Réclamation** (Réponse enregistrée) : « Nous sommes désolés pour ce désagrément. Une personne de l'équipe reprend votre message elle-même. Pour aller plus vite, envoyez-nous votre numéro de commande ou la date de votre visite. »
- **Code promo par mot-clé** (Mots-clés personnalisés) : mot-clé \`PROMO\`, réponse « Voici votre code : [code], valable jusqu'au [date] sur [lien]. »
- **Merci pour la mention** (Réponse enregistrée) : « Merci beaucoup pour le partage, ça nous fait très plaisir ! À bientôt chez [nom du commerce]. »

## Les limites à connaître

- **La fenêtre de 24 heures** : un outil branché sur la messagerie de Meta peut répondre librement pendant 24 heures après l'action du client, pour la plupart des actions ([Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api), [Messenger](https://developers.facebook.com/docs/messenger-platform/policy/policy-overview)). Après une publicité qui renvoie vers les messages, elle peut aller jusqu'à 7 jours, et l'étiquette Human Agent ouvre une fenêtre distincte de 7 jours, pour une réponse donnée par une personne. Le détail est dans [notre article sur la réponse automatique d'une boutique Instagram](/fr/blog/repondre-automatiquement-instagram-boutique).
- **Les commentaires publics** : une réponse automatique en message privé ne répond pas sous vos publications. Le modèle Réponse aux commentaires envoie un message privé à qui commente avec certains mots-clés ; la réponse publique reste à écrire vous-même.
- **Le mot-clé doit être exact** : Meta précise que les mots-clés sont sensibles à la casse et qu'une automatisation ne part que s'ils correspondent exactement. « Tarif » et « tarif » ne sont pas le même mot pour elle.
- **Les priorités** : si un modèle (le message d'absence, par exemple) et un mot-clé se déclenchent ensemble, Meta envoie le modèle. Une réponse par mot-clé part 15 minutes après le message, sauf si vous avez répondu avant.
- **Une réponse fixe ne comprend pas la question** : elle répond au déclencheur, pas au sens. À « vous êtes ouverts le 31 au soir ? », elle renvoie vos horaires habituels.

## Réponse fixe ou agent IA

| Situation | Réponse fixe de Meta | Agent IA |
|---|---|---|
| « Vous êtes ouverts le 31 au soir ? » | Envoie le texte prévu, quelle que soit la date demandée | Répond avec vos horaires exceptionnels, si vous les lui avez donnés |
| « C'est combien la coupe homme ? » | Rien, sauf si un mot-clé exact s'y trouve | Donne le prix de votre grille |
| « Tarif ? » avec une majuscule | Rien si le mot-clé enregistré est « tarif » | Comprend la question |
| Une réclamation | Le même message que pour tout le monde | Passe la main à une personne |
| Coût | Gratuit | Payant, dès 79 € par mois chez Aevia |

Un agent IA lit la phrase telle qu'elle est écrite et répond à partir de ce que vous lui avez donné : horaires, carte, tarifs, règles de la maison. Il transmet à une personne ce qui engage le commerce. La différence est détaillée dans [notre comparatif chatbot ou agent IA](/fr/blog/chatbot-vs-agent-ia-conversationnel-difference). Soyons honnêtes : avec quelques messages par jour, les outils gratuits de Meta suffisent.

## Aevia Inbox : Instagram et Messenger dans la même boîte

- **Une seule boîte** pour les messages privés Instagram et Facebook Messenger, WhatsApp ([par l'API officielle de Meta](https://inbox.aevia.services/fr/solutions/whatsapp-business)), l'e-mail, le chat du site et le téléphone.
- **Un agent IA qui répond à partir de vos informations**, dans la langue du client, et qui vous passe la main sur ce qu'il ne sait pas.
- **Les réponses automatiques se coupent canal par canal**, à tout moment, et chaque réponse reste visible dans l'historique.
- **Le prérequis est celui de Meta** : un compte Instagram professionnel relié à une page Facebook.
- **Ce qu'Aevia ne fait pas sur Instagram** : publier, répondre aux commentaires, ou répondre au-delà de 24 heures (Aevia n'a pas la fonction Human Agent de Meta).

## Combien ça coûte

Les formules sont mensuelles et sans engagement. En messages seuls :

- **Starter** : 79 € par mois, 2 000 messages, 1 utilisateur.
- **Growth** : 99 € par mois, 4 000 messages, 3 utilisateurs.
- **Pro** : 199 € par mois, 8 000 messages, 5 utilisateurs.
- **Business** : 399 € par mois, 16 000 messages, 15 utilisateurs.
- **Scale** : 999 € par mois, 40 000 messages, utilisateurs illimités.

S'y ajoutent 100 € de mise en service unique. Les mêmes formules existent en voix seule ou en combo messages et voix, au même prix. Hors zone euro, le même montant est facturé en dollars. Une garantie satisfait ou remboursé couvre les 14 jours qui suivent le premier paiement. Tout le détail est sur la [page Tarifs](https://inbox.aevia.services/fr/pricing).

L'offre « Commerce fondateur » (CGV d'Aevia Inbox, article 6) porte la garantie à 30 jours et ajoute un avantage au choix : la mise en service offerte (100 €), ou un site Aevia Launch de niveau Essentiel offert (sans réservation en ligne), livré une fois la garantie écoulée. 10 places par ville et par secteur, ni cumulables ni convertibles : [voir l'offre](/fr/founder-offer).

**Pour voir Instagram et Messenger réunis avec WhatsApp et l'e-mail, [découvrez la page Instagram et Messenger d'Aevia Inbox](https://inbox.aevia.services/fr/solutions/instagram-messenger).**`,
  faq: [
    {
      q: "Comment activer une réponse automatique sur Instagram gratuitement ?",
      a: "Dans Meta Business Suite, sur ordinateur : messagerie, Automatisations, Créer une automatisation, puis le modèle voulu. Dans l'application Instagram, un compte professionnel peut aussi afficher jusqu'à quatre questions fréquentes, chacune avec sa réponse automatique.",
    },
    {
      q: "Peut-on mettre un message automatique sur Instagram avec un compte personnel ?",
      a: "Non. Les outils de messagerie professionnelle d'Instagram sont réservés aux comptes entreprise et créateur : il faut d'abord passer à un compte professionnel dans les paramètres.",
    },
    {
      q: "Comment mettre une réponse automatique sur Messenger ?",
      a: "Par le même chemin dans Meta Business Suite : connectez votre page Facebook, ouvrez Automatisations et choisissez Réponse automatique ou Message d'absence. Testez ensuite en écrivant à la page depuis un autre compte.",
    },
    {
      q: "Pourquoi ma réponse par mot-clé ne part-elle pas ?",
      a: "Le mot-clé doit correspondre exactement, majuscules comprises. Un modèle déclenché en même temps, comme le message d'absence, passe en priorité, et la réponse par mot-clé n'est envoyée qu'au bout de 15 minutes sans réponse de votre part.",
    },
    {
      q: "Une réponse automatique peut-elle répondre aux commentaires ?",
      a: "Pas publiquement. Le modèle Réponse aux commentaires de Meta Business Suite envoie un message privé à qui commente avec certains mots-clés ; Aevia Inbox, lui, ne gère pas les commentaires.",
    },
    {
      q: "Que se passe-t-il après 24 heures sans réponse ?",
      a: "Meta ne permet plus de répondre librement par un outil ; seule une réponse humaine avec l'étiquette Human Agent reste possible pendant une fenêtre distincte de 7 jours. Aevia n'a pas cette fonction : la réponse tardive se fait depuis l'application.",
    },
    {
      q: "Combien coûte Aevia Inbox pour Instagram et Messenger ?",
      a: "De 79 € à 999 € par mois selon le volume, plus 100 € de mise en service unique, sans engagement. Le même prix couvre tous les canaux.",
    },
  ],
  i18n: {
    en: {
      title: "Instagram and Messenger auto reply: how to set it up for free, step by step, and 19 ready-to-copy templates",
      metaTitle: "Instagram and Messenger auto reply: setup + 19 templates",
      metaDescription:
        "Set up a free auto reply on Instagram and Messenger with Meta's own tools, step by step, plus 19 message templates ready to copy and paste.",
      excerpt:
        "How to set up a free auto reply on Instagram and Messenger with Meta Business Suite and the Instagram app, 19 ready-to-copy templates (restaurant, shop, salon, prices, opening hours, collaborations), the limits set by Meta, and when an AI agent becomes worth it.",
      category: "CRM & Support",
      content: `To set up an automatic reply on Instagram or Messenger without paying anything, use the automations in Meta Business Suite, or the FAQ and saved replies in the Instagram app. Here is where to click, what each tool really does, and ready-to-copy templates sorted by situation.

## Key points in 30 seconds

- **To set up an Instagram auto reply for free**, open the inbox in Meta Business Suite, click **Automations**, then **Create automation**. The same setting covers your Facebook Page, and therefore Messenger.
- **Without a computer**, the Instagram app on a professional account offers automatic **Frequently asked questions** and **Saved replies**.
- **A fixed reply does not understand the question**: it fires on a first message or an exact keyword, never on meaning.
- **Further down: 19 ready-to-copy templates** (restaurant, shop, salon, prices, availability, opening hours, collaborations), Meta's limits, then what an AI agent costs: from €79 to €999 per month at Aevia Inbox.

---

## What Meta offers for free

Meta Business Suite is free, on desktop and in its mobile app, according to [Meta's Help Center](https://www.facebook.com/business/help/205614130852988). Its automations work for Facebook Pages, Instagram professional accounts and WhatsApp Business accounts connected to it ([Meta's list](https://www.facebook.com/business/help/395965998733706)). The Instagram app adds two tools of its own. Here is the inventory, with the names shown in the interface:

| Tool | Where to find it | What it does |
|---|---|---|
| Auto reply | Meta Business Suite | Greets someone who messages you for the first time |
| Away message | Meta Business Suite | Replies when you are not available |
| Frequently asked questions | Meta Business Suite | Suggests ready-made questions, each with its answer |
| Location, Contact information, Hours | Meta Business Suite | Replies to people asking for your address, contact details or hours |
| Custom keywords | Meta Business Suite, desktop only | Replies to messages containing up to 5 exact keywords |
| Comment to message | Meta Business Suite, desktop only | Sends a private message to people who comment with certain keywords |
| Instagram Frequently asked questions | Instagram app, professional account | Up to 4 questions shown when someone messages you, each with its automated response |
| Saved replies | Instagram app, professional account | A shortcut fills in a text that you send yourself |

## Set up the auto reply, step by step

### Instagram and Messenger from Meta Business Suite

These steps follow [Meta's desktop guide](https://www.facebook.com/business/help/318238182723007), checked on 22 December 2026:

1. **Connect your accounts**: the Facebook Page and the Instagram professional account must appear in Meta Business Suite, under the right business portfolio (drop-down menu at the top left).
2. **Open the Inbox**, then click **Automations**.
3. **Click Create automation** at the top right and pick the template: **Auto reply** for the first message, **Away message** for nights and closing days.
4. **Write the text** following the on-screen instructions, or paste one of the templates below.
5. **Check the toggle under Status**: it turns the automation on or off, and the automation can take a few minutes to appear.
6. **Test from another account**: message your Page on Messenger, then your account on Instagram.

The same guide warns that some messaging features for businesses are unavailable in Europe and Japan: if a template is missing from your list, that may be why. Another trap: turning on Meta Business Agent, Meta's assistant, pauses your existing automations.

### In the Instagram app, without a computer

According to [Instagram's help on frequently asked questions](https://help.instagram.com/4153704678000867):

1. **Tap Messages** at the bottom of the screen, then the three dots and **Tools**.
2. **Tap Frequently asked questions**, then turn on the toggle next to **Show Questions**.
3. **Tap Add Question**, type the question and its automated response, and tap **Save**. Four questions at most.

For saved replies ([Instagram's help on the professional inbox](https://help.instagram.com/1264898753662278)): hold down a message you have sent, tap **More** and **Save**, and choose a keyboard shortcut. Type that shortcut in a chat, tap the icon that appears, and the text fills in. Careful: you are the one sending it, so nothing goes out while you sleep.

## 19 ready-to-copy templates

Replace what is in brackets. Keep it short: these messages are read on a phone, often between two stories. In parentheses, the Meta tool that fits.

### Greetings and away messages

- **First message** (Auto reply): “Hi, and thanks for your message! We reply within the day. To speed things up, tell us what you are looking for: a booking, a price, availability or something else.”
- **Outside opening hours** (Away message): “Good evening! We are closed right now. We reopen on [day] at [time] and will reply then. Our hours: [hours].”
- **Holidays** (Away message): “We are on holiday from [date] to [date]. Your message will be handled when we are back, in the order received. Thanks for your patience!”
- **Mid-service** (Saved reply): “We are in the middle of the rush and will read your message as soon as we can. For a table tonight, the safest option is to call [number].”

### The questions that keep coming back

- **“Price?”** (Frequently asked questions): “Thanks for your interest! Our prices are here: [link]. Tell us which item or service you are interested in and we will give you the exact price.”
- **“Available?”** (Frequently asked questions): “To check availability, send us the item name or a screenshot of the post, with the size and colour. We will confirm stock right here.”
- **“Opening hours?”** (Hours): “We are open from [day] to [day], from [time] to [time]. Closed on [day].”
- **“Where are you?”** (Location): “We are at [address]. Directions: [map link]. Parking: [details].”
- **“Do you deliver?”** (Frequently asked questions): “We deliver to [area] within [lead time], for a fee of [amount]. Pickup on site is free.”
- **“How can I reach you?”** (Contact information): “Call us on [number] or write to [email address]. We also reply here, from [day] to [day].”

### By trade

- **Restaurant, booking**: “With pleasure! Tell us the date, time, number of guests and a first name. We will confirm your table by message.”
- **Restaurant, menu and allergies**: “Our menu is here: [link]. For an allergy, tell us which one: a member of the team will answer you personally.”
- **Shop, order tracking**: “Send us your order number and the name used at checkout: we will come back to you with its status.”
- **Salon, appointment**: “Tell us the service you would like and when you are free (day, morning or afternoon). You can also book directly here: [link].”
- **Tradesperson, quote**: “Thank you! For a quote, send us a photo, the rough dimensions and your town. We will get back to you within [lead time].”

For a salon, the next steps (from message to appointment) are covered in [our article on a hair salon's Instagram messages](/en/blog/repondre-messages-instagram-salon-coiffure).

### Collaborations and tricky cases

- **Collaboration**: “Thanks for your proposal! Collaborations are reviewed by [first name]. Send your presentation, your audience and your idea to [email address]: we answer every complete request.”
- **Complaint** (Saved reply): “We are sorry about this. A member of the team is taking over your message personally. To speed things up, send us your order number or the date of your visit.”
- **Promo code by keyword** (Custom keywords): keyword \`PROMO\`, reply “Here is your code: [code], valid until [date] on [link].”
- **Thanks for the mention** (Saved reply): “Thanks so much for sharing, it means a lot to us! See you soon at [business name].”

## The limits to know

- **The 24-hour window**: a tool connected to Meta's messaging can reply freely for 24 hours after the customer's action, for most actions ([Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api), [Messenger](https://developers.facebook.com/docs/messenger-platform/policy/policy-overview)). After an ad that leads to messages, it can last up to 7 days, and the Human Agent tag opens a separate 7-day window, for a reply given by a person. The details are in [our article on auto replies for an Instagram shop](/en/blog/repondre-automatiquement-instagram-boutique).
- **Public comments**: an automatic reply in private messages does not answer under your posts. The Comment to message template sends a private message to people who comment with certain keywords; the public reply is still yours to write.
- **The keyword must be exact**: Meta states that keywords are case-sensitive and that an automation only fires when they match exactly. “Price” and “price” are not the same word to it.
- **Priorities**: if a template (the away message, for example) and a keyword trigger at the same time, Meta sends the template. A keyword reply goes out 15 minutes after the message, unless you replied first.
- **A fixed reply does not understand the question**: it answers the trigger, not the meaning. To “are you open on the 31st in the evening?”, it sends back your usual hours.

## Fixed reply or AI agent

| Situation | Meta's fixed reply | AI agent |
|---|---|---|
| “Are you open on the 31st in the evening?” | Sends the set text, whatever date is asked | Answers with your special hours, if you gave them |
| “How much is a men's haircut?” | Nothing, unless an exact keyword is in it | Gives the price from your rate card |
| “Price?” with a capital letter | Nothing if the saved keyword is “price” | Understands the question |
| A complaint | The same message as for everyone | Hands over to a person |
| Cost | Free | Paid, from €79 per month at Aevia |

An AI agent reads the sentence as it is written and answers from what you gave it: opening hours, menu, prices, house rules. It passes to a person anything that commits the business. The difference is detailed in [our chatbot versus AI agent comparison](/en/blog/chatbot-vs-agent-ia-conversationnel-difference). To be honest: with a handful of messages a day, Meta's free tools are enough.

## Aevia Inbox: Instagram and Messenger in one inbox

- **A single inbox** for Instagram and Facebook Messenger private messages, WhatsApp ([through Meta's official API](https://inbox.aevia.services/en/solutions/whatsapp-business)), email, your website chat and the phone.
- **An AI agent that answers from your information**, in the customer's language, and hands over to you whatever it does not know.
- **Automatic replies can be switched off channel by channel**, at any time, and every reply stays visible in the history.
- **The prerequisite is Meta's**: an Instagram professional account linked to a Facebook Page.
- **What Aevia does not do on Instagram**: publish, reply to comments, or reply beyond 24 hours (Aevia does not have Meta's Human Agent feature).

## What it costs

Plans are monthly, with no commitment. Messages only:

- **Starter**: €79 per month, 2,000 messages, 1 user.
- **Growth**: €99 per month, 4,000 messages, 3 users.
- **Pro**: €199 per month, 8,000 messages, 5 users.
- **Business**: €399 per month, 16,000 messages, 15 users.
- **Scale**: €999 per month, 40,000 messages, unlimited users.

On top of that comes a one-time €100 setup fee. The same plans exist for voice only or for a messages-and-voice combo, at the same price. Outside the euro zone, the same amount is billed in US dollars. A money-back guarantee covers the 14 days after the first payment. Full details are on the [Pricing page](https://inbox.aevia.services/en/pricing).

The “Commerce fondateur” (founding business) offer (Aevia Inbox terms of sale, article 6) extends the guarantee to 30 days and adds one benefit of your choice: free setup (€100), or a free Aevia Launch website at the Essentiel level (without online booking), delivered once the guarantee period is over. 10 places per city and per sector, not combinable and not exchangeable for cash: [see the offer](/en/founder-offer).

**To see Instagram and Messenger together with WhatsApp and email, [explore the Aevia Inbox Instagram and Messenger page](https://inbox.aevia.services/en/solutions/instagram-messenger).**`,
      faq: [
        {
          q: "How do I set up an Instagram auto reply for free?",
          a: "In Meta Business Suite on desktop: Inbox, Automations, Create automation, then the template you want. In the Instagram app, a professional account can also show up to four frequently asked questions, each with its automated response.",
        },
        {
          q: "Can I set an automatic message on Instagram with a personal account?",
          a: "No. Instagram's professional messaging tools are reserved for business and creator accounts: you first need to switch to a professional account in the settings.",
        },
        {
          q: "How do I set an auto reply on Messenger?",
          a: "Through the same path in Meta Business Suite: connect your Facebook Page, open Automations and choose Auto reply or Away message. Then test it by messaging the Page from another account.",
        },
        {
          q: "Why is my keyword reply not being sent?",
          a: "The keyword must match exactly, capital letters included. A template triggered at the same time, such as the away message, takes priority, and the keyword reply is only sent after 15 minutes without a reply from you.",
        },
        {
          q: "Can an automatic reply answer comments?",
          a: "Not publicly. The Comment to message template in Meta Business Suite sends a private message to people who comment with certain keywords; Aevia Inbox does not handle comments.",
        },
        {
          q: "What happens after 24 hours without a reply?",
          a: "Meta no longer lets a tool reply freely; only a human reply with the Human Agent tag remains possible, within a separate 7-day window. Aevia does not have this feature: a late reply is sent from the app.",
        },
        {
          q: "How much does Aevia Inbox cost for Instagram and Messenger?",
          a: "From €79 to €999 per month depending on volume, plus a one-time €100 setup fee, with no commitment. The same price covers every channel.",
        },
      ],
    },
    es: {
      title: "Respuesta automática en Instagram y Messenger: cómo configurarla gratis, paso a paso, y 19 plantillas listas para copiar",
      metaTitle: "Respuesta automática Instagram y Messenger: 19 ejemplos",
      metaDescription:
        "Cómo configurar gratis una respuesta automática en Instagram y Messenger con las herramientas de Meta, paso a paso, y 19 plantillas listas para copiar.",
      excerpt:
        "Cómo configurar gratis una respuesta automática en Instagram y en Messenger con Meta Business Suite y la app de Instagram, 19 plantillas listas para copiar (restaurante, tienda, salón, precios, horario, colaboraciones), los límites que fija Meta y el momento en que un agente de IA empieza a valer la pena.",
      category: "CRM y Soporte",
      content: `Para poner una respuesta automática en Instagram o Messenger sin pagar nada, usa las automatizaciones de Meta Business Suite, o las preguntas frecuentes y las respuestas guardadas de la aplicación de Instagram. Aquí verás dónde hacer clic, qué hace de verdad cada herramienta y plantillas listas para copiar, ordenadas por situación.

## Lo esencial en 30 segundos

- **Para configurar una respuesta automática en Instagram gratis**, abre la bandeja de entrada de Meta Business Suite, haz clic en **Automatizaciones** y luego en **Crear automatización**. El mismo ajuste sirve para tu página de Facebook, es decir, para la respuesta automática de Messenger.
- **Sin computadora**, la app de Instagram de una cuenta profesional ofrece **Preguntas frecuentes** automáticas y **Respuestas guardadas**.
- **Una respuesta fija no entiende la pregunta**: se envía ante un primer mensaje o una palabra clave exacta, nunca según el sentido.
- **Más abajo, 19 plantillas listas para copiar** (restaurante, tienda, salón, precios, disponibilidad, horario, colaboraciones), los límites de Meta y lo que cuesta un agente de IA: de 79 € a 999 € al mes en Aevia Inbox.

---

## Lo que Meta ofrece gratis

Meta Business Suite es gratuito, en la computadora y en su app para celulares, según [el servicio de ayuda de Meta](https://www.facebook.com/business/help/205614130852988). Sus automatizaciones funcionan para las páginas de Facebook, las cuentas profesionales de Instagram y las cuentas de WhatsApp Business conectadas ([la lista de Meta](https://www.facebook.com/business/help/395965998733706)). La app de Instagram suma dos herramientas propias. Este es el inventario, con los nombres que muestra la interfaz:

| Herramienta | Dónde encontrarla | Qué hace |
|---|---|---|
| Respuesta automática | Meta Business Suite | Saluda a quien te escribe por primera vez |
| Mensaje de ausencia | Meta Business Suite | Responde cuando no estás disponible |
| Preguntas frecuentes | Meta Business Suite | Sugiere preguntas listas, cada una con su respuesta |
| Ubicación, Información de contacto, Horario | Meta Business Suite | Responde a quien pregunta tu dirección, tu contacto o tu horario |
| Palabras clave personalizadas | Meta Business Suite, solo en computadora | Responde a los mensajes que contienen hasta 5 palabras clave exactas |
| Respuesta a comentario | Meta Business Suite, solo en computadora | Envía un mensaje privado a quien comenta con ciertas palabras clave |
| Preguntas frecuentes de Instagram | App de Instagram, cuenta profesional | Hasta 4 preguntas que aparecen cuando alguien te escribe, cada una con su respuesta automática |
| Respuestas guardadas | App de Instagram, cuenta profesional | Un atajo completa un texto que envías tú mismo |

## Cómo configurar la respuesta automática, paso a paso

### Instagram y Messenger desde Meta Business Suite

Estos pasos siguen [la guía de Meta para computadora](https://www.facebook.com/business/help/318238182723007), revisada el 22 de diciembre de 2026:

1. **Conecta tus cuentas**: la página de Facebook y la cuenta profesional de Instagram deben aparecer en Meta Business Suite, dentro del portafolio comercial correcto (menú desplegable arriba a la izquierda).
2. **Abre la bandeja de entrada** y haz clic en **Automatizaciones**.
3. **Haz clic en Crear automatización** arriba a la derecha y elige la plantilla: **Respuesta automática** para el primer mensaje, **Mensaje de ausencia** para la noche y los días de cierre.
4. **Escribe el texto** siguiendo las instrucciones en pantalla, o pega una de las plantillas de abajo.
5. **Revisa el botón debajo de Estado**: es el que activa o desactiva la automatización, que puede tardar unos minutos en aparecer.
6. **Prueba desde otra cuenta**: escribe a tu página por Messenger y luego a tu cuenta de Instagram.

La misma guía advierte que algunas funciones de mensajería para empresas no están disponibles en Europa ni en Japón: si falta una plantilla en tu lista, quizá sea por eso. Otra trampa: activar Meta Business Agent, el asistente de Meta, pausa las automatizaciones que ya tenías.

### En la app de Instagram, sin computadora

Según [la ayuda de Instagram sobre las preguntas frecuentes](https://help.instagram.com/4153704678000867):

1. **Abre los mensajes** desde la parte inferior de la pantalla, toca los tres puntos y entra en las herramientas.
2. **Toca Preguntas frecuentes** y activa el botón que muestra las preguntas.
3. **Toca Agregar pregunta**, escribe la pregunta y su respuesta automática, y toca **Guardar**. Cuatro preguntas como máximo.

Para las respuestas guardadas ([la ayuda de Instagram sobre la bandeja de entrada profesional](https://help.instagram.com/1264898753662278)): mantén presionado un mensaje que hayas enviado, toca **Más** y **Guardar**, y elige un atajo de teclado. Escribe ese atajo en un chat, toca el ícono que aparece y el texto se completa. Ojo: eres tú quien lo envía, así que nada sale mientras duermes.

## 19 plantillas listas para copiar

Reemplaza lo que está entre corchetes. Sé breve: estos mensajes se leen en el celular, a menudo entre dos historias. Entre paréntesis, la herramienta de Meta que conviene.

### Bienvenida y ausencia

- **Primer mensaje** (Respuesta automática): «¡Hola y gracias por tu mensaje! Respondemos en el día. Para ir más rápido, cuéntanos qué buscas: una reserva, un precio, disponibilidad u otra cosa.»
- **Fuera de horario** (Mensaje de ausencia): «¡Buenas noches! Ahora estamos cerrados. Abrimos de nuevo el [día] a las [hora] y te responderemos entonces. Nuestro horario: [horario].»
- **Vacaciones** (Mensaje de ausencia): «Estamos de vacaciones del [fecha] al [fecha]. Atenderemos tu mensaje a nuestro regreso, por orden de llegada. ¡Gracias por tu paciencia!»
- **En pleno servicio** (Respuesta guardada): «Estamos a tope de trabajo y leeremos tu mensaje lo antes posible. Para una mesa esta noche, lo más seguro es llamar al [número].»

### Las preguntas que siempre llegan

- **«¿Precio?»** (Preguntas frecuentes): «¡Gracias por tu interés! Nuestros precios están aquí: [enlace]. Dinos qué artículo o servicio te interesa y te damos el precio exacto.»
- **«¿Disponible?»** (Preguntas frecuentes): «Para revisar la disponibilidad, envíanos el nombre del artículo o una captura de la publicación, con la talla y el color. Te confirmamos el stock por aquí.»
- **«¿Horario?»** (Horario): «Abrimos de [día] a [día], de [hora] a [hora]. Cerrado el [día].»
- **«¿Dónde están?»** (Ubicación): «Estamos en [dirección]. Cómo llegar: [enlace al mapa]. Estacionamiento: [detalle].»
- **«¿Hacen envíos?»** (Preguntas frecuentes): «Enviamos a [zona] en [plazo], con un costo de [monto]. Recoger en el local es gratis.»
- **«¿Cómo los contacto?»** (Información de contacto): «Llámanos al [número] o escríbenos a [correo electrónico]. Por aquí también respondemos, de [día] a [día].»

### Por tipo de negocio

- **Restaurante, reserva**: «¡Con gusto! Indícanos la fecha, la hora, el número de personas y un nombre. Te confirmamos la mesa por mensaje.»
- **Restaurante, carta y alergias**: «Nuestra carta está aquí: [enlace]. Si tienes una alergia, dinos cuál: una persona del equipo te responde directamente.»
- **Tienda, seguimiento de pedido**: «Envíanos tu número de pedido y el nombre que usaste en la compra: te contamos en qué estado está.»
- **Salón, cita**: «Cuéntanos qué servicio quieres y cuándo puedes venir (día, mañana o tarde). También puedes reservar directamente aquí: [enlace].»
- **Oficios, presupuesto**: «¡Gracias! Para un presupuesto, envíanos una foto, las medidas aproximadas y tu ciudad. Te respondemos en [plazo].»

Para un salón, lo que sigue (del mensaje a la cita) se explica en [nuestro artículo sobre los mensajes de Instagram de una peluquería](/es/blog/repondre-messages-instagram-salon-coiffure).

### Colaboraciones y casos delicados

- **Colaboración**: «¡Gracias por tu propuesta! Las colaboraciones las revisa [nombre]. Envía tu presentación, tu audiencia y tu idea a [correo electrónico]: respondemos a cada solicitud completa.»
- **Reclamo** (Respuesta guardada): «Lamentamos mucho lo ocurrido. Una persona del equipo retoma tu mensaje directamente. Para ir más rápido, envíanos tu número de pedido o la fecha de tu visita.»
- **Código de descuento por palabra clave** (Palabras clave personalizadas): palabra clave \`PROMO\`, respuesta «Este es tu código: [código], válido hasta el [fecha] en [enlace].»
- **Gracias por la mención** (Respuesta guardada): «¡Muchas gracias por compartir, nos hace muy felices! Te esperamos pronto en [nombre del negocio].»

## Los límites que hay que conocer

- **La ventana de 24 horas**: una herramienta conectada a la mensajería de Meta puede responder libremente durante las 24 horas posteriores a la acción del cliente, para la mayoría de las acciones ([Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api), [Messenger](https://developers.facebook.com/docs/messenger-platform/policy/policy-overview)). Tras un anuncio que lleva a los mensajes, puede durar hasta 7 días, y la etiqueta Human Agent abre una ventana aparte de 7 días, para una respuesta que da una persona. El detalle está en [nuestro artículo sobre la respuesta automática de una tienda en Instagram](/es/blog/repondre-automatiquement-instagram-boutique).
- **Los comentarios públicos**: una respuesta automática por mensaje privado no responde debajo de tus publicaciones. La plantilla Respuesta a comentario envía un mensaje privado a quien comenta con ciertas palabras clave; la respuesta pública la sigues escribiendo tú.
- **La palabra clave debe ser exacta**: Meta indica que las palabras clave distinguen mayúsculas y minúsculas, y que una automatización solo se envía si coinciden exactamente. «Precio» y «precio» no son la misma palabra para ella.
- **Las prioridades**: si una plantilla (el mensaje de ausencia, por ejemplo) y una palabra clave se activan a la vez, Meta envía la plantilla. Una respuesta por palabra clave sale 15 minutos después del mensaje, salvo que hayas respondido antes.
- **Una respuesta fija no entiende la pregunta**: responde al disparador, no al sentido. A «¿abren el 31 en la noche?», devuelve tu horario habitual.

## Respuesta fija o agente de IA

| Situación | Respuesta fija de Meta | Agente de IA |
|---|---|---|
| «¿Abren el 31 en la noche?» | Envía el texto previsto, sea cual sea la fecha | Responde con tu horario especial, si se lo diste |
| «¿Cuánto cuesta el corte de hombre?» | Nada, salvo que contenga una palabra clave exacta | Da el precio de tu lista |
| «¿Precio?» con mayúscula | Nada si la palabra clave guardada es «precio» | Entiende la pregunta |
| Un reclamo | El mismo mensaje que para todos | Pasa la conversación a una persona |
| Costo | Gratis | De pago, desde 79 € al mes en Aevia |

Un agente de IA lee la frase tal como está escrita y responde con lo que le diste: horario, carta, precios, reglas de la casa. Pasa a una persona todo lo que compromete al negocio. La diferencia se explica en [nuestra comparativa entre chatbot y agente de IA](/es/blog/chatbot-vs-agent-ia-conversationnel-difference). Seamos honestos: con unos pocos mensajes al día, las herramientas gratuitas de Meta bastan.

## Aevia Inbox: Instagram y Messenger en la misma bandeja

- **Una sola bandeja** para los mensajes privados de Instagram y Facebook Messenger, WhatsApp ([con la API oficial de Meta](https://inbox.aevia.services/es/solutions/whatsapp-business)), el correo, el chat de tu web y el teléfono.
- **Un agente de IA que responde con tu información**, en el idioma del cliente, y que te pasa lo que no sabe.
- **Las respuestas automáticas se desactivan canal por canal**, en cualquier momento, y cada respuesta queda visible en el historial.
- **El requisito es el de Meta**: una cuenta profesional de Instagram vinculada a una página de Facebook.
- **Lo que Aevia no hace en Instagram**: publicar, responder comentarios o responder después de 24 horas (Aevia no tiene la función Human Agent de Meta).

## Cuánto cuesta

Los planes son mensuales y sin permanencia. Solo mensajes:

- **Starter**: 79 € al mes, 2.000 mensajes, 1 usuario.
- **Growth**: 99 € al mes, 4.000 mensajes, 3 usuarios.
- **Pro**: 199 € al mes, 8.000 mensajes, 5 usuarios.
- **Business**: 399 € al mes, 16.000 mensajes, 15 usuarios.
- **Scale**: 999 € al mes, 40.000 mensajes, usuarios ilimitados.

A esto se suma una cuota única de puesta en marcha de 100 €. Los mismos planes existen solo en voz o en combinación de mensajes y voz, al mismo precio. Fuera de la zona euro, se factura el mismo importe en dólares. Una garantía de reembolso cubre los 14 días siguientes al primer pago. Todos los detalles están en la [página de precios](https://inbox.aevia.services/es/pricing).

La oferta «Commerce fondateur» (comercio fundador), escrita en las condiciones generales de venta de Aevia Inbox (artículo 6), amplía la garantía a 30 días y suma una ventaja a elegir: la puesta en marcha gratuita (100 €), o una web Aevia Launch de nivel Essentiel gratuita (sin reservas en línea), entregada una vez terminada la garantía. 10 plazas por ciudad y por sector, no acumulables ni canjeables por dinero: [ver la oferta](/es/founder-offer).

**Para ver Instagram y Messenger junto a WhatsApp y el correo, [descubre la página de Instagram y Messenger de Aevia Inbox](https://inbox.aevia.services/es/solutions/instagram-messenger).**`,
      faq: [
        {
          q: "¿Cómo configurar una respuesta automática en Instagram gratis?",
          a: "En Meta Business Suite, en la computadora: bandeja de entrada, Automatizaciones, Crear automatización y luego la plantilla que quieras. En la app de Instagram, una cuenta profesional también puede mostrar hasta cuatro preguntas frecuentes, cada una con su respuesta automática.",
        },
        {
          q: "¿Se puede poner un mensaje automático en Instagram con una cuenta personal?",
          a: "No. Las herramientas de mensajería profesional de Instagram son solo para cuentas comerciales y de creador: primero hay que pasar a una cuenta profesional desde la configuración.",
        },
        {
          q: "¿Cómo poner una respuesta automática en Messenger?",
          a: "Por el mismo camino en Meta Business Suite: conecta tu página de Facebook, abre Automatizaciones y elige Respuesta automática o Mensaje de ausencia. Luego pruébala escribiendo a la página desde otra cuenta.",
        },
        {
          q: "¿Por qué no se envía mi respuesta por palabra clave?",
          a: "La palabra clave debe coincidir exactamente, mayúsculas incluidas. Una plantilla activada al mismo tiempo, como el mensaje de ausencia, tiene prioridad, y la respuesta por palabra clave solo se envía tras 15 minutos sin respuesta tuya.",
        },
        {
          q: "¿Una respuesta automática puede contestar comentarios?",
          a: "No en público. La plantilla Respuesta a comentario de Meta Business Suite envía un mensaje privado a quien comenta con ciertas palabras clave; Aevia Inbox no gestiona comentarios.",
        },
        {
          q: "¿Qué pasa después de 24 horas sin respuesta?",
          a: "Meta ya no deja que una herramienta responda libremente; solo queda una respuesta humana con la etiqueta Human Agent, dentro de una ventana aparte de 7 días. Aevia no tiene esa función: la respuesta tardía se envía desde la app.",
        },
        {
          q: "¿Cuánto cuesta Aevia Inbox para Instagram y Messenger?",
          a: "De 79 € a 999 € al mes según el volumen, más una cuota única de puesta en marcha de 100 €, sin permanencia. El mismo precio cubre todos los canales.",
        },
      ],
    },
    de: {
      title: "Automatische Antwort auf Instagram und im Messenger: kostenlos einrichten, Schritt für Schritt, mit 19 Vorlagen zum Kopieren",
      metaTitle: "Automatische Antwort Instagram & Messenger: 19 Vorlagen",
      metaDescription:
        "Eine automatische Antwort auf Instagram und im Messenger kostenlos mit den Tools von Meta einrichten, Schritt für Schritt, plus 19 Vorlagen zum Kopieren.",
      excerpt:
        "Wie Sie eine automatische Antwort auf Instagram und im Messenger kostenlos mit der Meta Business Suite und der Instagram-App einrichten, 19 Vorlagen zum Kopieren (Restaurant, Shop, Salon, Preise, Öffnungszeiten, Kooperationen), die Grenzen von Meta und ab wann sich ein KI-Agent lohnt.",
      category: "CRM & Support",
      content: `Für eine automatische Antwort auf Instagram oder im Messenger, ohne etwas zu bezahlen, nutzen Sie die Automatisierungen der Meta Business Suite oder die häufig gestellten Fragen und gespeicherten Antworten der Instagram-App. Hier sehen Sie, wo Sie klicken, was jedes Werkzeug wirklich tut, und kopierfertige Vorlagen nach Situation.

## Das Wichtigste in 30 Sekunden

- **Um eine automatische Antwort auf Instagram kostenlos einzurichten**, öffnen Sie das Postfach der Meta Business Suite, klicken auf **Automatisierungen** und dann auf **Automatisierung erstellen**. Dieselbe Einstellung gilt für Ihre Facebook-Seite, also auch für den Messenger.
- **Ohne Computer** bietet die Instagram-App eines professionellen Kontos automatische **Häufig gestellte Fragen** und **Gespeicherte Antworten**.
- **Eine feste Antwort versteht die Frage nicht**: Sie wird bei einer ersten Nachricht oder einem exakten Keyword ausgelöst, nie nach dem Sinn.
- **Weiter unten: 19 Vorlagen zum Kopieren** (Restaurant, Shop, Salon, Preise, Verfügbarkeit, Öffnungszeiten, Kooperationen), die Grenzen von Meta und was ein KI-Agent kostet: von 79 € bis 999 € pro Monat bei Aevia Inbox.

---

## Was Meta kostenlos anbietet

Die Meta Business Suite ist kostenlos, am Desktop wie in der mobilen App, laut [Hilfebereich von Meta](https://www.facebook.com/business/help/205614130852988). Ihre Automatisierungen funktionieren für Facebook-Seiten, professionelle Instagram-Konten und WhatsApp-Business-Konten, die damit verbunden sind ([die Liste von Meta](https://www.facebook.com/business/help/395965998733706)). Die Instagram-App bringt zwei eigene Tools mit. Hier die Übersicht, mit den Bezeichnungen aus der Oberfläche:

| Tool | Wo Sie es finden | Was es tut |
|---|---|---|
| Automatisierte Antwort | Meta Business Suite | Begrüßt Personen, die Ihnen zum ersten Mal schreiben |
| Abwesenheitsnotiz | Meta Business Suite | Antwortet, wenn Sie nicht verfügbar sind |
| Häufig gestellte Fragen | Meta Business Suite | Schlägt fertige Fragen vor, jeweils mit Antwort |
| Standort, Kontaktinformationen, Öffnungszeiten | Meta Business Suite | Antwortet, wenn jemand nach Adresse, Kontakt oder Öffnungszeiten fragt |
| Selbstdefinierte Keywords | Meta Business Suite, nur am Desktop | Antwortet auf Nachrichten mit bis zu 5 exakten Keywords |
| Comment to Message | Meta Business Suite, nur am Desktop | Schickt eine private Nachricht an Personen, die mit bestimmten Keywords kommentieren |
| Häufig gestellte Fragen auf Instagram | Instagram-App, professionelles Konto | Bis zu 4 Fragen, die beim Schreiben angezeigt werden, jeweils mit automatisierter Antwort |
| Gespeicherte Antworten | Instagram-App, professionelles Konto | Ein Kürzel fügt einen Text ein, den Sie selbst senden |

## Die automatische Antwort einrichten, Schritt für Schritt

### Instagram und Messenger über die Meta Business Suite

Diese Schritte folgen [der Desktop-Anleitung von Meta](https://www.facebook.com/business/help/318238182723007), geprüft am 22. Dezember 2026:

1. **Verbinden Sie Ihre Konten**: Die Facebook-Seite und das professionelle Instagram-Konto müssen in der Meta Business Suite erscheinen, im richtigen Business-Portfolio (Dropdown-Menü oben links).
2. **Öffnen Sie das Postfach** und klicken Sie auf **Automatisierungen**.
3. **Klicken Sie oben rechts auf Automatisierung erstellen** und wählen Sie die Vorlage: **Automatisierte Antwort** für die erste Nachricht, **Abwesenheitsnotiz** für die Nacht und Ruhetage.
4. **Schreiben Sie den Text** nach den Anweisungen auf dem Bildschirm, oder fügen Sie eine der Vorlagen unten ein.
5. **Prüfen Sie den Schalter unter Status**: Er schaltet die Automatisierung ein oder aus, und es kann ein paar Minuten dauern, bis sie erscheint.
6. **Testen Sie mit einem anderen Konto**: Schreiben Sie Ihrer Seite im Messenger und danach Ihrem Konto auf Instagram.

Dieselbe Anleitung warnt, dass manche Messaging-Funktionen für Unternehmen in Europa und Japan nicht verfügbar sind: Fehlt eine Vorlage in Ihrer Liste, kann das der Grund sein. Eine weitere Falle: Wer Meta Business Agent, den Assistenten von Meta, aktiviert, pausiert die bestehenden Automatisierungen.

### In der Instagram-App, ohne Computer

Laut [Instagram-Hilfe zu häufig gestellten Fragen](https://help.instagram.com/4153704678000867):

1. **Tippen Sie unten auf Nachrichten**, dann auf die drei Punkte und auf **Tools**.
2. **Tippen Sie auf Häufig gestellte Fragen** und aktivieren Sie den Schalter neben **Fragen anzeigen**.
3. **Tippen Sie auf Frage hinzufügen**, geben Sie die Frage und ihre automatisierte Antwort ein und tippen Sie auf **Speichern**. Höchstens vier Fragen.

Für gespeicherte Antworten ([Instagram-Hilfe zum professionellen Postfach](https://help.instagram.com/1264898753662278)): Halten Sie eine gesendete Nachricht gedrückt, tippen Sie auf **Mehr** und **Speichern** und legen Sie ein Tastenkürzel fest. Tippen Sie dieses Kürzel in einen Chat, dann auf das angezeigte Symbol, und der Text wird eingefügt. Achtung: Sie senden ihn selbst, nachts geht also nichts raus.

## 19 Vorlagen zum Kopieren

Ersetzen Sie, was in eckigen Klammern steht. Bleiben Sie kurz: Diese Nachrichten werden am Handy gelesen, oft zwischen zwei Storys. In Klammern das passende Tool von Meta.

### Begrüßung und Abwesenheit

- **Erste Nachricht** (Automatisierte Antwort): „Hallo und danke für Ihre Nachricht! Wir antworten noch am selben Tag. Damit es schneller geht, sagen Sie uns, was Sie suchen: Reservierung, Preis, Verfügbarkeit oder etwas anderes.“
- **Außerhalb der Öffnungszeiten** (Abwesenheitsnotiz): „Guten Abend! Wir haben gerade geschlossen. Wir öffnen wieder am [Tag] um [Uhrzeit] und antworten Ihnen dann. Unsere Öffnungszeiten: [Öffnungszeiten].“
- **Urlaub** (Abwesenheitsnotiz): „Wir sind vom [Datum] bis zum [Datum] im Urlaub. Ihre Nachricht wird nach unserer Rückkehr bearbeitet, in der Reihenfolge des Eingangs. Danke für Ihre Geduld!“
- **Mitten im Service** (Gespeicherte Antwort): „Bei uns ist gerade viel los, wir lesen Ihre Nachricht so bald wie möglich. Für einen Tisch heute Abend rufen Sie am besten unter [Nummer] an.“

### Die Fragen, die immer wieder kommen

- **„Preis?“** (Häufig gestellte Fragen): „Danke für Ihr Interesse! Unsere Preise finden Sie hier: [Link]. Sagen Sie uns, welcher Artikel oder welche Leistung Sie interessiert, und wir nennen Ihnen den genauen Preis.“
- **„Verfügbar?“** (Häufig gestellte Fragen): „Um die Verfügbarkeit zu prüfen, schicken Sie uns den Artikelnamen oder einen Screenshot des Beitrags, mit Größe und Farbe. Wir bestätigen Ihnen den Bestand hier.“
- **„Öffnungszeiten?“** (Öffnungszeiten): „Wir haben von [Tag] bis [Tag] geöffnet, von [Uhrzeit] bis [Uhrzeit]. Ruhetag: [Tag].“
- **„Wo sind Sie?“** (Standort): „Sie finden uns unter [Adresse]. Anfahrt: [Link zur Karte]. Parken: [Hinweis].“
- **„Liefern Sie?“** (Häufig gestellte Fragen): „Wir liefern nach [Gebiet] innerhalb von [Frist], für [Betrag] Versandkosten. Die Abholung vor Ort ist kostenlos.“
- **„Wie erreiche ich Sie?“** (Kontaktinformationen): „Rufen Sie uns unter [Nummer] an oder schreiben Sie an [E-Mail-Adresse]. Auch hier antworten wir, von [Tag] bis [Tag].“

### Nach Branche

- **Restaurant, Reservierung**: „Sehr gern! Nennen Sie uns Datum, Uhrzeit, Personenzahl und einen Vornamen. Wir bestätigen Ihnen den Tisch per Nachricht.“
- **Restaurant, Speisekarte und Allergien**: „Unsere Karte finden Sie hier: [Link]. Bei einer Allergie sagen Sie uns bitte, welche: Eine Person aus dem Team antwortet Ihnen persönlich.“
- **Shop, Sendungsverfolgung**: „Schicken Sie uns Ihre Bestellnummer und den Namen, den Sie beim Kauf angegeben haben: Wir melden uns mit dem Status.“
- **Salon, Termin**: „Sagen Sie uns die gewünschte Leistung und wann Sie Zeit haben (Tag, vormittags oder nachmittags). Sie können auch direkt hier buchen: [Link].“
- **Handwerk, Angebot**: „Danke! Für ein Angebot schicken Sie uns ein Foto, die ungefähren Maße und Ihren Ort. Wir melden uns innerhalb von [Frist].“

Für einen Salon wird der nächste Schritt (von der Nachricht zum Termin) in [unserem Artikel über die Instagram-Nachrichten eines Friseursalons](/de/blog/repondre-messages-instagram-salon-coiffure) beschrieben.

### Kooperationen und heikle Fälle

- **Kooperation**: „Danke für Ihren Vorschlag! Kooperationen prüft [Vorname]. Schicken Sie Ihre Vorstellung, Ihre Reichweite und Ihre Idee an [E-Mail-Adresse]: Wir antworten auf jede vollständige Anfrage.“
- **Reklamation** (Gespeicherte Antwort): „Das tut uns sehr leid. Eine Person aus dem Team übernimmt Ihre Nachricht persönlich. Damit es schneller geht, schicken Sie uns Ihre Bestellnummer oder das Datum Ihres Besuchs.“
- **Rabattcode per Keyword** (Selbstdefinierte Keywords): Keyword \`PROMO\`, Antwort „Hier ist Ihr Code: [Code], gültig bis [Datum] auf [Link].“
- **Danke für die Erwähnung** (Gespeicherte Antwort): „Vielen Dank fürs Teilen, darüber freuen wir uns sehr! Bis bald bei [Name des Geschäfts].“

## Die Grenzen, die Sie kennen sollten

- **Das 24-Stunden-Fenster**: Ein Tool, das am Messaging von Meta hängt, darf für die meisten Aktionen während der 24 Stunden nach der Aktion des Kunden frei antworten ([Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api), [Messenger](https://developers.facebook.com/docs/messenger-platform/policy/policy-overview)). Nach einer Anzeige, die zu den Nachrichten führt, kann es bis zu 7 Tage dauern, und das Tag Human Agent öffnet ein separates Fenster von 7 Tagen, für eine Antwort durch einen Menschen. Die Einzelheiten stehen in [unserem Artikel über automatische Antworten für einen Instagram-Shop](/de/blog/repondre-automatiquement-instagram-boutique).
- **Öffentliche Kommentare**: Eine automatische Antwort per Privatnachricht antwortet nicht unter Ihren Beiträgen. Die Vorlage Comment to Message schickt eine private Nachricht an Personen, die mit bestimmten Keywords kommentieren; die öffentliche Antwort schreiben Sie weiterhin selbst.
- **Das Keyword muss exakt sein**: Meta schreibt, dass Keywords zwischen Groß- und Kleinschreibung unterscheiden und eine Automatisierung nur bei exakter Übereinstimmung ausgelöst wird. „Preis“ und „preis“ sind für sie nicht dasselbe Wort.
- **Die Prioritäten**: Werden eine Vorlage (etwa die Abwesenheitsnotiz) und ein Keyword gleichzeitig ausgelöst, sendet Meta die Vorlage. Eine Keyword-Antwort geht 15 Minuten nach der Nachricht raus, sofern Sie nicht vorher geantwortet haben.
- **Eine feste Antwort versteht die Frage nicht**: Sie reagiert auf den Auslöser, nicht auf den Sinn. Auf „Haben Sie am 31. abends geöffnet?“ schickt sie Ihre üblichen Öffnungszeiten.

## Feste Antwort oder KI-Agent

| Situation | Feste Antwort von Meta | KI-Agent |
|---|---|---|
| „Haben Sie am 31. abends geöffnet?“ | Schickt den vorgesehenen Text, egal welches Datum gefragt ist | Antwortet mit Ihren Sonderöffnungszeiten, wenn Sie sie hinterlegt haben |
| „Was kostet ein Herrenhaarschnitt?“ | Nichts, außer ein exaktes Keyword steckt darin | Nennt den Preis aus Ihrer Preisliste |
| „Preis?“ mit großem Anfangsbuchstaben | Nichts, wenn das gespeicherte Keyword „preis“ lautet | Versteht die Frage |
| Eine Reklamation | Dieselbe Nachricht wie für alle | Übergibt an einen Menschen |
| Kosten | Kostenlos | Kostenpflichtig, ab 79 € pro Monat bei Aevia |

Ein KI-Agent liest den Satz so, wie er geschrieben ist, und antwortet mit dem, was Sie ihm gegeben haben: Öffnungszeiten, Karte, Preise, Hausregeln. Was das Geschäft verpflichtet, gibt er an einen Menschen weiter. Den Unterschied erklärt [unser Vergleich zwischen Chatbot und KI-Agent](/de/blog/chatbot-vs-agent-ia-conversationnel-difference). Ehrlich gesagt: Bei ein paar Nachrichten am Tag reichen die kostenlosen Tools von Meta.

## Aevia Inbox: Instagram und Messenger im selben Posteingang

- **Ein einziger Posteingang** für Privatnachrichten aus Instagram und Facebook Messenger, WhatsApp ([über die offizielle API von Meta](https://inbox.aevia.services/en/solutions/whatsapp-business)), E-Mail, den Chat Ihrer Website und das Telefon.
- **Ein KI-Agent, der mit Ihren Informationen antwortet**, in der Sprache des Kunden, und Ihnen übergibt, was er nicht weiß.
- **Automatische Antworten lassen sich Kanal für Kanal abschalten**, jederzeit, und jede Antwort bleibt im Verlauf sichtbar.
- **Die Voraussetzung ist die von Meta**: ein professionelles Instagram-Konto, das mit einer Facebook-Seite verknüpft ist.
- **Was Aevia auf Instagram nicht macht**: veröffentlichen, auf Kommentare antworten oder nach mehr als 24 Stunden antworten (Aevia hat die Funktion Human Agent von Meta nicht).

## Was es kostet

Die Tarife sind monatlich und ohne Mindestlaufzeit. Nur Nachrichten:

- **Starter**: 79 € pro Monat, 2.000 Nachrichten, 1 Nutzer.
- **Growth**: 99 € pro Monat, 4.000 Nachrichten, 3 Nutzer.
- **Pro**: 199 € pro Monat, 8.000 Nachrichten, 5 Nutzer.
- **Business**: 399 € pro Monat, 16.000 Nachrichten, 15 Nutzer.
- **Scale**: 999 € pro Monat, 40.000 Nachrichten, unbegrenzt viele Nutzer.

Dazu kommt eine einmalige Einrichtungsgebühr von 100 €. Dieselben Tarife gibt es nur für Sprache oder als Kombination aus Nachrichten und Sprache, zum selben Preis. Außerhalb der Eurozone wird derselbe Betrag in US-Dollar berechnet. Eine Geld-zurück-Garantie gilt für die 14 Tage nach der ersten Zahlung. Alle Details stehen auf der [Preisseite](https://inbox.aevia.services/en/pricing).

Das Angebot „Commerce fondateur“ (Gründungsbetrieb), festgehalten in den Allgemeinen Geschäftsbedingungen von Aevia Inbox (Artikel 6), verlängert die Garantie auf 30 Tage und bringt einen Vorteil nach Wahl: kostenlose Einrichtung (100 €) oder eine kostenlose Aevia-Launch-Website im Tarif Essentiel (ohne Online-Reservierung), geliefert nach Ablauf der Garantie. 10 Plätze pro Stadt und Branche, nicht kombinierbar und nicht in Geld umtauschbar: [zum Angebot](/de/founder-offer).

**Um Instagram und Messenger zusammen mit WhatsApp und E-Mail zu sehen, [entdecken Sie die Seite zu Instagram und Messenger von Aevia Inbox](https://inbox.aevia.services/en/solutions/instagram-messenger).**`,
      faq: [
        {
          q: "Wie richte ich eine automatische Antwort auf Instagram kostenlos ein?",
          a: "In der Meta Business Suite am Desktop: Postfach, Automatisierungen, Automatisierung erstellen, dann die gewünschte Vorlage. In der Instagram-App kann ein professionelles Konto außerdem bis zu vier häufig gestellte Fragen anzeigen, jeweils mit automatisierter Antwort.",
        },
        {
          q: "Geht eine automatische Nachricht auf Instagram mit einem privaten Konto?",
          a: "Nein. Die professionellen Messaging-Tools von Instagram sind Business- und Creator-Konten vorbehalten: Sie müssen zuerst in den Einstellungen zu einem professionellen Konto wechseln.",
        },
        {
          q: "Wie richte ich eine automatische Antwort im Messenger ein?",
          a: "Über denselben Weg in der Meta Business Suite: Verbinden Sie Ihre Facebook-Seite, öffnen Sie Automatisierungen und wählen Sie Automatisierte Antwort oder Abwesenheitsnotiz. Testen Sie danach, indem Sie der Seite von einem anderen Konto schreiben.",
        },
        {
          q: "Warum wird meine Keyword-Antwort nicht gesendet?",
          a: "Das Keyword muss exakt übereinstimmen, einschließlich Großbuchstaben. Eine gleichzeitig ausgelöste Vorlage wie die Abwesenheitsnotiz hat Vorrang, und die Keyword-Antwort wird erst nach 15 Minuten ohne Antwort von Ihnen gesendet.",
        },
        {
          q: "Kann eine automatische Antwort auf Kommentare reagieren?",
          a: "Nicht öffentlich. Die Vorlage Comment to Message der Meta Business Suite schickt eine private Nachricht an Personen, die mit bestimmten Keywords kommentieren; Aevia Inbox verwaltet keine Kommentare.",
        },
        {
          q: "Was passiert nach 24 Stunden ohne Antwort?",
          a: "Meta lässt kein Tool mehr frei antworten; möglich bleibt nur eine menschliche Antwort mit dem Tag Human Agent, in einem separaten Fenster von 7 Tagen. Aevia hat diese Funktion nicht: Eine späte Antwort senden Sie aus der App.",
        },
        {
          q: "Was kostet Aevia Inbox für Instagram und Messenger?",
          a: "Von 79 € bis 999 € pro Monat je nach Volumen, zuzüglich einer einmaligen Einrichtungsgebühr von 100 €, ohne Mindestlaufzeit. Derselbe Preis gilt für alle Kanäle.",
        },
      ],
    },
    pt: {
      title: "Resposta automática no Instagram e no Messenger: como ativar de graça, passo a passo, e 19 modelos prontos para copiar",
      metaTitle: "Resposta automática Instagram e Messenger: 19 modelos",
      metaDescription:
        "Como ativar de graça uma resposta automática no Instagram e no Messenger com as ferramentas da Meta, passo a passo, e 19 modelos prontos para copiar.",
      excerpt:
        "Como ativar de graça uma resposta automática no Instagram e no Messenger com o Meta Business Suite e o app do Instagram, 19 modelos prontos para copiar (restaurante, loja, salão, preços, horário, parcerias), os limites definidos pela Meta e quando um agente de IA passa a valer a pena.",
      category: "CRM e Suporte",
      content: `Para ter uma resposta automática no Instagram ou no Messenger sem pagar nada, use as automações do Meta Business Suite, ou as perguntas frequentes e as respostas salvas do aplicativo do Instagram. Veja onde clicar, o que cada ferramenta faz de verdade e modelos prontos para copiar, organizados por situação.

## O essencial em 30 segundos

- **Para ativar uma resposta automática no Instagram de graça**, abra a Caixa de Entrada do Meta Business Suite, clique em **Automações** e depois em **Criar automação**. A mesma configuração vale para a sua Página do Facebook, ou seja, para o Messenger.
- **Sem computador**, o app do Instagram de uma conta profissional oferece **Perguntas frequentes** automáticas e **Respostas salvas**.
- **Uma resposta fixa não entende a pergunta**: ela dispara com uma primeira mensagem ou uma palavra-chave exata, nunca pelo sentido.
- **Mais abaixo, 19 modelos prontos para copiar** (restaurante, loja, salão, preços, disponibilidade, horário, parcerias), os limites da Meta e quanto custa um agente de IA: de 79 € a 999 € por mês no Aevia Inbox.

---

## O que a Meta oferece de graça

O Meta Business Suite é gratuito, no computador e no app para celular, segundo [a Central de Ajuda da Meta](https://www.facebook.com/business/help/205614130852988). As automações dele funcionam para Páginas do Facebook, contas profissionais do Instagram e contas do WhatsApp Business conectadas ([a lista da Meta](https://www.facebook.com/business/help/395965998733706)). O app do Instagram traz duas ferramentas próprias. Veja o inventário, com os nomes exibidos na interface:

| Ferramenta | Onde encontrar | O que faz |
|---|---|---|
| Resposta instantânea | Meta Business Suite | Cumprimenta quem envia mensagem para você pela primeira vez |
| Mensagem de ausência | Meta Business Suite | Responde quando você não está disponível |
| Perguntas frequentes | Meta Business Suite | Sugere perguntas prontas, cada uma com a resposta |
| Localização, Informações de contato, Horário de atendimento | Meta Business Suite | Responde a quem pergunta o endereço, o contato ou o horário |
| Palavras-chave personalizadas | Meta Business Suite, só no computador | Responde às mensagens que contêm até 5 palavras-chave exatas |
| Comentar para enviar mensagem | Meta Business Suite, só no computador | Envia uma mensagem privada a quem comenta com certas palavras-chave |
| Perguntas frequentes do Instagram | App do Instagram, conta profissional | Até 4 perguntas exibidas quando alguém escreve para você, cada uma com a resposta automática |
| Respostas salvas | App do Instagram, conta profissional | Um atalho preenche um texto que você mesmo envia |

## Como ativar a resposta automática, passo a passo

### Instagram e Messenger pelo Meta Business Suite

Estas etapas seguem [o guia da Meta para computador](https://www.facebook.com/business/help/318238182723007), conferido em 22 de dezembro de 2026:

1. **Conecte suas contas**: a Página do Facebook e a conta profissional do Instagram precisam aparecer no Meta Business Suite, no portfólio empresarial correto (menu suspenso no canto superior esquerdo).
2. **Abra a Caixa de Entrada** e clique em **Automações**.
3. **Clique em Criar automação** no canto superior direito e escolha o modelo: **Resposta instantânea** para a primeira mensagem, **Mensagem de ausência** para a noite e os dias de folga.
4. **Escreva o texto** seguindo as instruções na tela, ou cole um dos modelos abaixo.
5. **Confira o botão sob Status**: é ele que ativa ou desativa a automação, que pode levar alguns minutos para aparecer.
6. **Teste com outra conta**: mande uma mensagem para a sua Página no Messenger e depois para a sua conta no Instagram.

O mesmo guia avisa que alguns recursos de mensagens para empresas não estão disponíveis na Europa e no Japão: se faltar um modelo na sua lista, o motivo pode ser esse. Outra armadilha: ativar o Meta Business Agent, o assistente da Meta, pausa as automações existentes.

### No app do Instagram, sem computador

Segundo [a ajuda do Instagram sobre perguntas frequentes](https://help.instagram.com/4153704678000867):

1. **Toque em Mensagens** na parte de baixo da tela, depois nos três pontos e em **Ferramentas**.
2. **Toque em Perguntas frequentes** e ative o botão ao lado de **Mostrar perguntas**.
3. **Toque em Adicionar pergunta**, digite a pergunta e a resposta automática dela, e toque em **Salvar**. Quatro perguntas no máximo.

Para as respostas salvas ([a ajuda do Instagram sobre a Caixa de Entrada profissional](https://help.instagram.com/1264898753662278)): mantenha pressionada uma mensagem que você enviou, toque em **Mais** e **Salvar**, e escolha um atalho de teclado. Digite esse atalho em uma conversa, toque no ícone que aparece e o texto é preenchido. Atenção: quem envia é você, então nada sai enquanto você dorme.

## 19 modelos prontos para copiar

Troque o que está entre colchetes. Seja breve: essas mensagens são lidas no celular, muitas vezes entre dois stories. Entre parênteses, a ferramenta da Meta mais adequada.

### Boas-vindas e ausência

- **Primeira mensagem** (Resposta instantânea): “Olá, e obrigado pela mensagem! Respondemos ainda hoje. Para agilizar, conte o que você procura: reserva, preço, disponibilidade ou outra coisa.”
- **Fora do horário** (Mensagem de ausência): “Boa noite! Estamos fechados agora. Reabrimos [dia] às [hora] e respondemos você nesse momento. Nosso horário: [horário].”
- **Férias** (Mensagem de ausência): “Estamos de férias de [data] a [data]. Sua mensagem será respondida na nossa volta, por ordem de chegada. Obrigado pela paciência!”
- **No meio do serviço** (Resposta salva): “Estamos com a casa cheia e vamos ler sua mensagem assim que possível. Para uma mesa hoje à noite, o mais seguro é ligar para [número].”

### As perguntas que sempre aparecem

- **“Preço?”** (Perguntas frequentes): “Obrigado pelo interesse! Nossos preços estão aqui: [link]. Diga qual produto ou serviço interessa a você e passamos o preço exato.”
- **“Tem disponível?”** (Perguntas frequentes): “Para conferir a disponibilidade, envie o nome do produto ou um print da publicação, com o tamanho e a cor. Confirmamos o estoque por aqui.”
- **“Qual o horário?”** (Horário de atendimento): “Abrimos de [dia] a [dia], das [hora] às [hora]. Fechado [dia].”
- **“Onde vocês ficam?”** (Localização): “Ficamos em [endereço]. Como chegar: [link do mapa]. Estacionamento: [detalhe].”
- **“Vocês entregam?”** (Perguntas frequentes): “Entregamos em [região] em até [prazo], com frete de [valor]. A retirada no local é grátis.”
- **“Como falo com vocês?”** (Informações de contato): “Ligue para [número] ou escreva para [e-mail]. Por aqui também respondemos, de [dia] a [dia].”

### Por tipo de negócio

- **Restaurante, reserva**: “Com prazer! Informe a data, o horário, o número de pessoas e um nome. Confirmamos a mesa por mensagem.”
- **Restaurante, cardápio e alergias**: “Nosso cardápio está aqui: [link]. Se tiver alguma alergia, diga qual: uma pessoa da equipe responde você diretamente.”
- **Loja, rastreio de pedido**: “Envie o número do pedido e o nome usado na compra: voltamos com o status dele.”
- **Salão, horário marcado**: “Diga o serviço que você quer e quando pode vir (dia, manhã ou tarde). Você também pode agendar direto aqui: [link].”
- **Prestador de serviço, orçamento**: “Obrigado! Para um orçamento, envie uma foto, as medidas aproximadas e a sua cidade. Retornamos em até [prazo].”

Para um salão, o passo seguinte (da mensagem ao horário marcado) está no [nosso artigo sobre as mensagens do Instagram de um salão de beleza](/pt/blog/repondre-messages-instagram-salon-coiffure).

### Parcerias e casos delicados

- **Parceria**: “Obrigado pela proposta! As parcerias são avaliadas por [nome]. Envie sua apresentação, seu público e sua ideia para [e-mail]: respondemos a todo pedido completo.”
- **Reclamação** (Resposta salva): “Sentimos muito pelo ocorrido. Uma pessoa da equipe vai cuidar da sua mensagem diretamente. Para agilizar, envie o número do pedido ou a data da sua visita.”
- **Cupom por palavra-chave** (Palavras-chave personalizadas): palavra-chave \`PROMO\`, resposta “Aqui está o seu cupom: [código], válido até [data] em [link].”
- **Obrigado pela menção** (Resposta salva): “Muito obrigado por compartilhar, ficamos muito felizes! Até breve no [nome do negócio].”

## Os limites que você precisa conhecer

- **A janela de 24 horas**: uma ferramenta conectada às mensagens da Meta pode responder livremente durante as 24 horas seguintes à ação do cliente, para a maioria das ações ([Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api), [Messenger](https://developers.facebook.com/docs/messenger-platform/policy/policy-overview)). Depois de um anúncio que leva às mensagens, ela pode durar até 7 dias, e a etiqueta Human Agent abre uma janela separada de 7 dias, para uma resposta dada por uma pessoa. Os detalhes estão no [nosso artigo sobre a resposta automática de uma loja no Instagram](/pt/blog/repondre-automatiquement-instagram-boutique).
- **Os comentários públicos**: uma resposta automática por mensagem privada não responde embaixo das suas publicações. O modelo Comentar para enviar mensagem envia uma mensagem privada a quem comenta com certas palavras-chave; a resposta pública continua sendo escrita por você.
- **A palavra-chave precisa ser exata**: a Meta informa que as palavras-chave diferenciam maiúsculas de minúsculas e que uma automação só dispara quando elas correspondem exatamente. “Preço” e “preço” não são a mesma palavra para ela.
- **As prioridades**: se um modelo (a mensagem de ausência, por exemplo) e uma palavra-chave dispararem juntos, a Meta envia o modelo. Uma resposta por palavra-chave sai 15 minutos depois da mensagem, a menos que você tenha respondido antes.
- **Uma resposta fixa não entende a pergunta**: ela responde ao gatilho, não ao sentido. Para “vocês abrem no dia 31 à noite?”, ela devolve o seu horário habitual.

## Resposta fixa ou agente de IA

| Situação | Resposta fixa da Meta | Agente de IA |
|---|---|---|
| “Vocês abrem no dia 31 à noite?” | Envia o texto previsto, qualquer que seja a data | Responde com o horário especial, se você o informou |
| “Quanto custa o corte masculino?” | Nada, a menos que contenha uma palavra-chave exata | Dá o preço da sua tabela |
| “Preço?” com letra maiúscula | Nada se a palavra-chave salva for “preço” | Entende a pergunta |
| Uma reclamação | A mesma mensagem para todo mundo | Passa a conversa para uma pessoa |
| Custo | Grátis | Pago, a partir de 79 € por mês na Aevia |

Um agente de IA lê a frase como ela foi escrita e responde com o que você passou para ele: horário, cardápio, preços, regras da casa. Ele passa para uma pessoa tudo o que compromete o negócio. A diferença está explicada no [nosso comparativo entre chatbot e agente de IA](/pt/blog/chatbot-vs-agent-ia-conversationnel-difference). Sendo honestos: com poucas mensagens por dia, as ferramentas gratuitas da Meta bastam.

## Aevia Inbox: Instagram e Messenger na mesma caixa de entrada

- **Uma única caixa de entrada** para as mensagens privadas do Instagram e do Facebook Messenger, o WhatsApp ([pela API oficial da Meta](https://inbox.aevia.services/pt-br/solutions/whatsapp-business)), o e-mail, o chat do site e o telefone.
- **Um agente de IA que responde com as suas informações**, no idioma do cliente, e que passa para você o que não sabe.
- **As respostas automáticas podem ser desligadas canal por canal**, a qualquer momento, e cada resposta fica visível no histórico.
- **O pré-requisito é o da Meta**: uma conta profissional do Instagram vinculada a uma Página do Facebook.
- **O que a Aevia não faz no Instagram**: publicar, responder comentários ou responder depois de 24 horas (a Aevia não tem o recurso Human Agent da Meta).

## Quanto custa

Os planos são mensais e sem fidelidade. Só mensagens:

- **Starter**: 79 € por mês, 2.000 mensagens, 1 usuário.
- **Growth**: 99 € por mês, 4.000 mensagens, 3 usuários.
- **Pro**: 199 € por mês, 8.000 mensagens, 5 usuários.
- **Business**: 399 € por mês, 16.000 mensagens, 15 usuários.
- **Scale**: 999 € por mês, 40.000 mensagens, usuários ilimitados.

Soma-se uma taxa única de implantação de 100 €. Os mesmos planos existem só para voz ou em combinação de mensagens e voz, pelo mesmo preço. Fora da zona do euro, o mesmo valor é cobrado em dólares. Uma garantia de satisfação ou reembolso cobre os 14 dias seguintes ao primeiro pagamento. Todos os detalhes estão na [página de preços](https://inbox.aevia.services/pt-br/pricing).

A oferta “Commerce fondateur” (comércio fundador), prevista nas condições gerais de venda do Aevia Inbox (artigo 6), amplia a garantia para 30 dias e acrescenta uma vantagem à sua escolha: a implantação gratuita (100 €), ou um site Aevia Launch do nível Essentiel gratuito (sem reservas on-line), entregue depois do período de garantia. 10 vagas por cidade e por setor, não cumulativas e não conversíveis em dinheiro: [ver a oferta](/pt/founder-offer).

**Para ver o Instagram e o Messenger junto com o WhatsApp e o e-mail, [conheça a página de Instagram e Messenger do Aevia Inbox](https://inbox.aevia.services/pt-br/solutions/instagram-messenger).**`,
      faq: [
        {
          q: "Como ativar uma resposta automática no Instagram de graça?",
          a: "No Meta Business Suite, no computador: Caixa de Entrada, Automações, Criar automação e depois o modelo desejado. No app do Instagram, uma conta profissional também pode exibir até quatro perguntas frequentes, cada uma com a resposta automática.",
        },
        {
          q: "Dá para colocar mensagem automática no Instagram com uma conta pessoal?",
          a: "Não. As ferramentas de mensagens profissionais do Instagram são exclusivas de contas comerciais e de criador de conteúdo: primeiro é preciso mudar para uma conta profissional nas configurações.",
        },
        {
          q: "Como colocar uma resposta automática no Messenger?",
          a: "Pelo mesmo caminho no Meta Business Suite: conecte a sua Página do Facebook, abra Automações e escolha Resposta instantânea ou Mensagem de ausência. Depois teste mandando uma mensagem para a Página com outra conta.",
        },
        {
          q: "Por que a minha resposta por palavra-chave não é enviada?",
          a: "A palavra-chave precisa corresponder exatamente, inclusive as maiúsculas. Um modelo disparado ao mesmo tempo, como a mensagem de ausência, tem prioridade, e a resposta por palavra-chave só é enviada depois de 15 minutos sem resposta sua.",
        },
        {
          q: "Uma resposta automática pode responder comentários?",
          a: "Não em público. O modelo Comentar para enviar mensagem do Meta Business Suite envia uma mensagem privada a quem comenta com certas palavras-chave; o Aevia Inbox não gerencia comentários.",
        },
        {
          q: "O que acontece depois de 24 horas sem resposta?",
          a: "A Meta não deixa mais uma ferramenta responder livremente; só resta uma resposta humana com a etiqueta Human Agent, dentro de uma janela separada de 7 dias. A Aevia não tem esse recurso: a resposta atrasada é enviada pelo app.",
        },
        {
          q: "Quanto custa o Aevia Inbox para Instagram e Messenger?",
          a: "De 79 € a 999 € por mês, conforme o volume, mais uma taxa única de implantação de 100 €, sem fidelidade. O mesmo preço cobre todos os canais.",
        },
      ],
    },
  },
};
