import type { BlogPost } from "../blog-posts";

/*
  Article du 22/12/2026 — requête visée : « répondeur téléphonique IA
  gratuit » (secondaires relevées dans la saisie semi-automatique de Google le
  22/12 : « créer un répondeur téléphonique IA », « répondeur intelligent »,
  « répondeur téléphonique intelligent », « accueil téléphonique IA »,
  « permanence téléphonique IA », « standard téléphonique IA artisan ») ;
  es : « contestador automático con IA gratis », « recepcionista virtual IA ».
  Aucun volume de recherche n'est connu : aucun n'est écrit.

  Il ne répète PAS les articles voisins, il y renvoie :
  - ordres de grandeur du marché → combien-coute-agent-telephonique-ia ;
  - IA ou secrétariat humain → standard-telephonique-ia-vs-secretariat-telephonique ;
  - coût d'un appel manqué → ne-plus-manquer-appels-clients-commerce ;
  - commande à emporter par téléphone → prise-commande-telephone-ia-restaurant.

  Sources lues le 22/12/2026 :
  - https://support.apple.com/fr-fr/guide/iphone/iphe4b3f7823/ios
    (« Filtrer et bloquer des appels sur l'iPhone ») : Réglages > Apps >
    Téléphone ; trois choix pour les numéros inconnus : « Jamais »,
    « Demander le motif de l'appel » (l'appelant donne son nom et la raison
    de son appel, puis « votre iPhone sonne et affiche sa réponse »),
    « Silence » (son coupé, messagerie, liste Récents) ; « Siri répond aux
    appels en parlant dans la langue par défaut de votre iPhone ». Version
    anglaise relue pour les libellés : Never / Ask Reason for Calling /
    Silence. Aucune mention de transcription ni de modèle requis.
  - https://www.apple.com/ios/feature-availability/ : « Phone: Call
    Screening » liste « French (France) » (et French (Canada)).
  - https://www.apple.com/newsroom/2025/06/apple-elevates-the-iphone-experience-with-ios-26/
    (9 juin 2025) : Call Screening arrive avec iOS 26 ; iOS 26 est une mise à
    jour gratuite « for iPhone 11 and later ». Le communiqué ne dit pas si le
    filtrage exige un modèle compatible Apple Intelligence : NON écrit.
  - https://support.google.com/phoneapp/answer/9118387 (« Filtrer vos
    appels avant d'y répondre ») : filtrage automatique en Australie, au
    Canada, en Irlande, au Royaume-Uni et aux États-Unis ; filtrage manuel
    (bouton « Filtrer l'appel ») dans une liste qui inclut la France ; carte
    SIM d'un pays couvert exigée pour le manuel ; transcription en temps réel
    dans les deux modes. La page ne liste pas les langues ni les modèles du
    filtrage manuel : NON écrit.
  - https://assistance.free.fr/articles/552 (« Téléphone fixe : transférer
    un appel sur non-réponse », Freebox) : `*61*<numéro>*<tempo>#`, délai de
    5 à 20 secondes, 0,05 € par minute pour chaque appel renvoyé vers les
    destinations incluses.
  - Codes GSM de renvoi d'un MOBILE (**21*, **61*, **67*, **62*) : aucune
    page officielle d'opérateur français trouvée (seulement forums et
    comparateurs ; Bouygues Telecom renvoie 401) → codes NON écrits, l'article
    renvoie aux réglages d'appel du téléphone ou à l'espace client.
  - Prix des concurrents (JustCall, CloudTalk, Fonio…) : aucun relu avec
    source datée → aucun écrit.
  - Transcription de la messagerie vocale visuelle en français : non
    vérifiée → non écrite.

  Faits Aevia, relus le 22/12/2026 :
  - https://inbox.aevia.services/fr/solutions/standard-telephonique-ia :
    numéro dédié ou numéro renvoyé (en permanence, hors horaires ou sur
    non-réponse) ; l'agent se présente au nom de l'établissement, donne
    horaires, adresse, tarifs et délais, prend une réservation avec
    vérification de disponibilité si l'agenda est connecté, note une demande
    de rappel, transfère vers un humain sur des mots-clés choisis ; s'il ne
    comprend pas, il ne devine pas ; la conversation arrive dans la boîte
    avec transcription, numéro et actions ; français, anglais, espagnol,
    allemand, portugais détectés à l'oral ; mise en service en quelques
    heures.
  - prix voix seule, 100 € de mise en service, dollars hors zone euro, sans
    engagement, 14 jours satisfait ou remboursé : grille du brief commun =
    inbox.aevia.services/fr/pricing ; offre « Commerce fondateur » : CGV Inbox
    art. 6.
  - L'exemple de calcul des minutes repose sur des hypothèses, présentées
    comme telles. Aucun client, aucun résultat chiffré.
*/
export const REPONDEUR_IA: BlogPost = {
  slug: "repondeur-telephonique-ia-gratuit",
  title: "Répondeur téléphonique IA gratuit : ce qui existe vraiment, ce que ça fait, et quand payer",
  metaTitle: "Répondeur téléphonique IA gratuit : options, limites, prix",
  metaDescription:
    "Messagerie, filtrage d'appels iPhone et Pixel, agent vocal IA : ce qui est gratuit, ce que fait chaque option, comment garder son numéro.",
  excerpt:
    "Messagerie de l'opérateur, filtrage des appels de l'iPhone et des Pixel, agent vocal IA : ce qui est vraiment gratuit, ce que chaque option fait ou ne fait pas, comment brancher un répondeur IA sans changer de numéro et comment estimer ses minutes.",
  date: "2026-12-22",
  readingTime: "8 min",
  category: "IA Vocale & Téléphonie",
  content: `Un répondeur téléphonique IA gratuit, au sens d'un agent qui décroche au nom de votre commerce, répond aux questions et prend un rendez-vous, n'existe pas : ce qui est gratuit, c'est la messagerie vocale de votre opérateur et le filtrage des appels intégré aux iPhone et aux Pixel. Ces outils filtrent ou enregistrent sans renseigner le client ; dès que l'appel doit aboutir à une réponse ou à une réservation, il faut un agent vocal payant, facturé à la minute ou au forfait.

## À retenir en 30 secondes

- **Gratuit** : la messagerie vocale de l'opérateur, votre annonce d'accueil enregistrée, et le filtrage des appels de l'iPhone ou des Pixel. Ils protègent du démarchage, ils ne servent pas le client.
- **Payant** : un agent vocal IA qui se présente au nom du commerce, répond sur les horaires, l'adresse et les tarifs, prend un rendez-vous si l'agenda est connecté et transfère les cas délicats.
- **Pas besoin de changer de numéro** : un renvoi d'appel permanent, sur non-réponse ou sur occupation suffit.
- **Chez Aevia Inbox, la voix seule va de 79 € par mois pour 200 minutes à 999 € pour 4 000 minutes**, plus 100 € de mise en service.

---

## Les options, de la gratuite à la payante

| Option | Ce qu'elle fait | Prix | Prend un rendez-vous ? | Répond aux questions ? | Transcrit ? |
|---|---|---|---|---|---|
| Messagerie vocale de l'opérateur | Enregistre un message après votre annonce | Fournie avec la ligne | Non | Non | Pas d'elle-même |
| Annonce d'accueil enregistrée | Dit toujours la même chose : horaires, adresse, « laissez un message » | Gratuite sur la messagerie | Non | Seulement ce que dit l'annonce | Non |
| Filtrage des appels de l'iPhone | Demande leur nom et leur motif aux numéros inconnus, puis l'iPhone sonne et affiche la réponse | Inclus dans iOS depuis iOS 26 | Non | Non | Affiche la réponse de l'appelant |
| Filtrage d'appels des Pixel | En France, vous touchez un bouton et l'assistant du téléphone décroche pour demander qui appelle | Inclus dans le téléphone | Non | Non | Oui, en temps réel |
| Agent vocal IA | Décroche au nom du commerce, dialogue, réserve, transfère | À la minute ou au forfait ; chez Aevia, 79 € par mois pour 200 minutes | Oui, si l'agenda est connecté | Oui, avec vos informations | Oui, dans la boîte de réception |

## Ce que font vraiment les filtres gratuits des smartphones

### iPhone : « Demander le motif de l'appel »

Dans **Réglages > Apps > Téléphone**, l'iPhone propose trois choix pour les numéros inconnus : **Jamais**, **Demander le motif de l'appel** et **Silence**. Avec le deuxième, l'appelant donne son nom et la raison de son appel avant que le téléphone sonne, puis l'iPhone sonne et affiche sa réponse ; Siri parle dans la langue par défaut de l'iPhone ([guide d'utilisation de l'iPhone, Apple](https://support.apple.com/fr-fr/guide/iphone/iphe4b3f7823/ios)). La [page de disponibilité des fonctions d'iOS](https://www.apple.com/ios/feature-availability/) liste le français de France pour ce filtrage. La fonction est arrivée avec iOS 26, proposé à partir de l'iPhone 11 ([communiqué d'Apple du 9 juin 2025](https://www.apple.com/newsroom/2025/06/apple-elevates-the-iphone-experience-with-ios-26/)).

### Pixel : « Filtrer l'appel »

Sur les Pixel, la fonction s'appelle Filtrage d'appels. D'après la [page d'aide de Google](https://support.google.com/phoneapp/answer/9118387), la France n'a que le filtrage manuel : quand le téléphone sonne, vous touchez **Filtrer l'appel**, l'assistant décroche, demande qui appelle et pourquoi, et vous lisez la transcription en temps réel. Le filtrage automatique, qui décroche sans vous, est réservé à l'Australie, au Canada, à l'Irlande, au Royaume-Uni et aux États-Unis. Le filtrage manuel demande une carte SIM d'un pays où il est proposé.

### Leur vraie limite pour un commerce

Ces filtres ont été pensés pour vous protéger du démarchage, pas pour accueillir un client. Le client qui appelle pour réserver une table ou un rendez-vous chez le coiffeur se fait demander son nom et son motif… puis votre téléphone sonne quand même. Si vous êtes en plein service, sur un chantier ou les mains dans un shampoing, personne ne décroche, et l'appel finit sur la messagerie. Pour un artisan lassé des appels commerciaux, c'est un vrai progrès, et il est gratuit. Pour remplacer un accueil téléphonique, il ne suffit pas.

## Ce qu'un vrai répondeur IA fait pendant l'appel

Un répondeur intelligent, ou standard téléphonique IA, ne filtre pas : il traite la demande. Voici ce que fait l'agent vocal d'Aevia Inbox, tel que le décrit sa page produit :

- **Il se présente au nom de votre établissement**, pas au nom d'un robot anonyme.
- **Il répond aux questions courantes** : horaires, adresse, tarifs, délais, à partir des informations que vous avez saisies.
- **Il prend une réservation ou un rendez-vous**, en vérifiant la disponibilité si votre agenda est connecté.
- **Il note une demande de rappel** avec le numéro de l'appelant quand la demande sort de son périmètre.
- **Il transfère vers une personne** sur des mots-clés que vous choisissez.
- **Il ne devine pas** : s'il ne comprend pas, il note la demande pour un rappel plutôt que d'inventer une réponse.
- **Tout arrive dans la boîte de réception** : la transcription de l'appel, le numéro et les actions effectuées.

Il comprend le français, l'anglais, l'espagnol, l'allemand et le portugais, détectés à l'oral, sans réglage. Pour un restaurant, la prise de réservation est détaillée sur [la page Réservation restaurant](https://inbox.aevia.services/fr/solutions/reservation-restaurant).

## Le brancher sans changer de numéro

Vous gardez votre numéro et vous le renvoyez vers l'agent ; une ligne IA dédiée est aussi possible. Trois modes de renvoi existent :

- **Renvoi permanent** : tous les appels vont à l'agent, votre téléphone ne sonne plus. Utile le soir, le week-end ou pendant les congés.
- **Renvoi sur non-réponse** : votre téléphone sonne d'abord ; si personne ne décroche après quelques secondes, l'agent prend l'appel.
- **Renvoi sur occupation** : quand vous êtes déjà en ligne, le deuxième appelant tombe sur l'agent au lieu de la tonalité occupée ou de la messagerie.

Pour l'installer :

1. Choisissez le mode : la non-réponse et l'occupation sont un bon point de départ, puisque vous continuez à décrocher quand vous le pouvez.
2. Notez le numéro de l'agent, fourni à la mise en service.
3. Activez le renvoi depuis les réglages d'appel de votre téléphone ou depuis l'espace client de votre opérateur.
4. Testez depuis un autre téléphone, aux heures où le renvoi doit jouer.
5. Vérifiez dans votre forfait si les appels renvoyés sont facturés.

Les codes de renvoi à composer varient selon l'opérateur et le type de ligne : nous n'avons pas trouvé de page officielle d'opérateur mobile qui les liste, alors nous ne les recopions pas ici. Un exemple vérifié, pour une ligne fixe : sur Freebox, le renvoi sur non-réponse s'active avec \`*61*numéro*délai#\`, le délai va de 5 à 20 secondes, et chaque appel renvoyé coûte 0,05 € la minute vers les destinations incluses ([assistance Free, consultée le 22 décembre 2026](https://assistance.free.fr/articles/552)). Le point 5 n'est donc pas une formalité.

## Comment le prix se calcule

Deux façons de facturer un répondeur IA coexistent :

- **À la minute** : vous payez le temps que l'agent a réellement passé en ligne. La facture suit l'activité, donc elle varie d'un mois à l'autre.
- **Au forfait** : un volume de minutes est inclus chaque mois pour un prix fixe. La facture est prévisible ; il faut seulement choisir le bon palier.

Avant de comparer deux offres, posez quatre questions : à partir de quand la minute est-elle comptée, les transferts vers une personne consomment-ils des minutes, y a-t-il des frais de mise en service, et que se passe-t-il au-delà du volume inclus ? Les ordres de grandeur du marché sont dans [notre article sur le coût d'un agent téléphonique IA](/fr/blog/combien-coute-agent-telephonique-ia).

Chez Aevia Inbox, les formules sont mensuelles et sans engagement. En voix seule :

- **Starter** : 79 € par mois, 200 minutes, 1 utilisateur.
- **Growth** : 99 € par mois, 400 minutes, 3 utilisateurs.
- **Pro** : 199 € par mois, 800 minutes, 5 utilisateurs.
- **Business** : 399 € par mois, 1 600 minutes, 15 utilisateurs.
- **Scale** : 999 € par mois, 4 000 minutes, utilisateurs illimités.

S'y ajoutent 100 € de mise en service unique. Les mêmes formules existent en messages seuls ou en combo messages et voix, au même prix. Hors zone euro, le même montant est facturé en dollars. Une garantie satisfait ou remboursé couvre les 14 jours qui suivent le premier paiement. Le détail est sur la [page Tarifs](https://inbox.aevia.services/fr/pricing).

Les premiers commerces peuvent aussi prendre l'offre « Commerce fondateur » : garantie portée à 30 jours et, au choix, la mise en service offerte (100 €) ou un site Aevia Launch Essentiel offert, livré une fois la garantie écoulée, avec 10 places par ville et par secteur ([conditions de l'offre](/fr/founder-offer)).

## Estimer ses minutes en quatre étapes

1. **Comptez vos appels** sur une semaine normale, manqués compris, dans le journal d'appels du téléphone.
2. **Gardez ceux que l'agent prendra** : tous en renvoi permanent, seulement les non-répondus et les occupés sinon.
3. **Estimez la durée d'un appel type** : une question d'horaires est courte, une réservation un peu plus longue.
4. **Multipliez** : appels par jour × durée × jours ouvrés du mois.

Exemple, avec des hypothèses à remplacer par vos chiffres : un salon de coiffure reçoit 15 appels par jour, de 2 minutes chacun, sur 22 jours ouvrés. En renvoi permanent, cela fait 15 × 2 × 22 = 660 minutes par mois : la formule Pro (800 minutes) laisse de la marge, Growth (400 minutes) ne suffit pas.

Si le même salon ne renvoie que les appels sans réponse et qu'il en manque 6 par jour, le calcul devient 6 × 2 × 22 = 264 minutes : Growth suffit, Starter (200 minutes) est trop juste. Le mode de renvoi pèse autant que le volume d'appels.

## Ce qu'il ne faut pas laisser à une IA

- **Une urgence** : une fuite chez le client d'un plombier, un animal blessé chez un vétérinaire. Programmez des mots-clés de transfert vers une personne ; une urgence vitale relève des secours, pas de votre standard.
- **Une réclamation** : un client mécontent veut parler à quelqu'un qui peut décider. L'agent prend le numéro et le motif, une personne rappelle.
- **Un paiement ou un remboursement** : ne laissez pas un agent recueillir un numéro de carte ni promettre un geste commercial.
- **Un devis qui demande de voir le chantier ou le dossier** : l'agent prend le rendez-vous, pas la décision.

Quand une personne doit rester au bout du fil, notre comparatif [standard téléphonique IA ou secrétariat téléphonique](/fr/blog/standard-telephonique-ia-vs-secretariat-telephonique) aide à trancher. Pour la commande à emporter par téléphone, voir [notre article sur la prise de commande avec une IA](/fr/blog/prise-commande-telephone-ia-restaurant).

## Gratuit ou payant : comment trancher

Le gratuit suffit si vous recevez peu d'appels, surtout du démarchage, et si vos clients laissent volontiers un message que vous rappelez dans la journée. Un répondeur IA payant se justifie quand les appels tombent pendant que vous ne pouvez pas décrocher, quand ils posent toujours les mêmes questions, ou quand ils servent à réserver : un appel manqué peut alors être un rendez-vous qui part ailleurs. Nous avons détaillé ce raisonnement dans [notre article sur les appels manqués](/fr/blog/ne-plus-manquer-appels-clients-commerce).

Pour voir ce que l'agent dirait au nom de votre commerce, et comment il se branche sur votre numéro actuel, rendez-vous sur [la page Standard téléphonique IA d'Aevia Inbox](https://inbox.aevia.services/fr/solutions/standard-telephonique-ia).`,
  faq: [
    {
      q: "Existe-t-il un répondeur téléphonique IA vraiment gratuit ?",
      a: "Pas au sens d'un agent qui répond aux questions et prend des rendez-vous. Ce qui est gratuit, c'est la messagerie vocale de l'opérateur et le filtrage des appels de l'iPhone ou des Pixel, qui filtrent sans renseigner le client.",
    },
    {
      q: "Faut-il changer de numéro pour utiliser un répondeur IA ?",
      a: "Non. Vous renvoyez votre numéro vers l'agent, en permanence, sur non-réponse ou sur occupation, depuis les réglages d'appel du téléphone ou l'espace client de l'opérateur. Une ligne IA dédiée est aussi possible.",
    },
    {
      q: "Le filtrage des appels de l'iPhone fonctionne-t-il en français ?",
      a: "Oui : Apple liste le français de France pour cette fonction, et Siri parle dans la langue par défaut de l'iPhone. Il demande leur nom et leur motif aux numéros inconnus, mais ne répond pas aux questions de vos clients.",
    },
    {
      q: "Combien de minutes faut-il prévoir ?",
      a: "Multipliez les appels par jour que l'agent prendra par la durée d'un appel type et par le nombre de jours ouvrés. Par exemple, 15 appels de 2 minutes sur 22 jours font 660 minutes par mois.",
    },
    {
      q: "Combien coûte le répondeur IA d'Aevia Inbox ?",
      a: "En voix seule, de 79 € par mois pour 200 minutes à 999 € par mois pour 4 000 minutes, plus 100 € de mise en service unique, sans engagement. Une garantie satisfait ou remboursé couvre les 14 jours qui suivent le premier paiement.",
    },
    {
      q: "Un répondeur IA peut-il gérer une urgence ou un paiement ?",
      a: "Non. Il transfère vers une personne sur les mots-clés que vous choisissez, et les réclamations, paiements et remboursements restent traités par une personne.",
    },
  ],
  i18n: {
    en: {
      title: "Free AI phone answering service: what really exists, what it does, and when to pay",
      metaTitle: "Free AI phone answering service: options, limits, cost",
      metaDescription:
        "Carrier voicemail, iPhone and Pixel call screening, AI voice agent: what is really free, what each one does, and how to forward calls without a new number.",
      excerpt:
        "Carrier voicemail, iPhone and Pixel call screening, AI voice agent: what is really free, what each option does or does not do, how to connect an AI answering service without changing your number, and how to estimate your minutes.",
      category: "AI Voice & Telephony",
      content: `A free AI phone answering service, in the sense of an agent that picks up in your business's name, answers questions and books an appointment, does not exist: what is free is your carrier's voicemail and the call screening built into iPhones and Pixels. These tools screen or record without helping the customer; as soon as a call has to end in an answer or a booking, you need a paid AI voice agent, billed per minute or as a monthly plan.

## Key points in 30 seconds

- **Free**: your carrier's voicemail, your recorded greeting, and call screening on the iPhone or Pixel. They protect you from cold calls; they do not serve the customer.
- **Paid**: an AI voice agent that introduces itself in your business's name, answers about opening hours, address and prices, books an appointment if your calendar is connected and transfers the tricky cases.
- **No need to change your number**: unconditional forwarding, forwarding on no answer or forwarding when busy is enough.
- **At Aevia Inbox, voice-only plans range from €79 per month for 200 minutes to €999 for 4,000 minutes**, plus a €100 setup fee.

---

## The options, from free to paid

| Option | What it does | Price | Books an appointment? | Answers questions? | Transcribes? |
|---|---|---|---|---|---|
| Carrier voicemail | Records a message after your greeting | Comes with the line | No | No | Not on its own |
| Recorded greeting | Always says the same thing: hours, address, “leave a message” | Free on your voicemail | No | Only what the greeting says | No |
| iPhone call screening | Asks unknown numbers for their name and reason, then the iPhone rings and shows the answer | Built into iOS since iOS 26 | No | No | Shows the caller's answer |
| Pixel Call Screen | In France, you tap a button and the phone's assistant picks up to ask who is calling | Built into the phone | No | No | Yes, in real time |
| AI voice agent | Picks up in your business's name, talks, books, transfers | Per minute or monthly plan; at Aevia, €79 per month for 200 minutes | Yes, if the calendar is connected | Yes, with your information | Yes, in the inbox |

## What the free smartphone screening tools really do

### iPhone: “Ask Reason for Calling”

In **Settings > Apps > Phone**, the iPhone offers three choices for unknown numbers: **Never**, **Ask Reason for Calling** and **Silence**. With the second one, the caller gives their name and reason for calling before the phone rings, then the iPhone rings and shows the answer; Siri speaks in the iPhone's default language ([iPhone User Guide, Apple](https://support.apple.com/fr-fr/guide/iphone/iphe4b3f7823/ios)). Apple's [iOS feature availability page](https://www.apple.com/ios/feature-availability/) lists French (France) for this screening. The feature arrived with iOS 26, offered from the iPhone 11 onwards ([Apple press release of June 9, 2025](https://www.apple.com/newsroom/2025/06/apple-elevates-the-iphone-experience-with-ios-26/)).

### Pixel: “Screen call”

On Pixel phones, the feature is called Call Screen. According to [Google's help page](https://support.google.com/phoneapp/answer/9118387), France only has manual screening: when the phone rings, you tap **Screen call**, the assistant picks up, asks who is calling and why, and you read the transcript in real time. Automatic screening, which picks up without you, is limited to Australia, Canada, Ireland, the United Kingdom and the United States. Manual screening requires a SIM card from a country where it is offered.

### Their real limit for a small business

These filters were designed to protect you from cold calls, not to welcome a customer. The customer calling to book a table or a haircut is asked for their name and reason… and then your phone rings anyway. If you are in the middle of service, on a job site or with your hands in someone's shampoo, nobody picks up and the call ends in voicemail. For a tradesperson tired of sales calls, it is real progress, and it is free. As a replacement for a phone reception, it falls short.

## What a real AI answering service does during the call

A smart answering service, or AI phone receptionist, does not screen: it handles the request. Here is what the Aevia Inbox voice agent does, as its product page describes it:

- **It introduces itself in your business's name**, not as an anonymous robot.
- **It answers common questions**: opening hours, address, prices, lead times, from the information you entered.
- **It takes a booking or an appointment**, checking availability if your calendar is connected.
- **It notes a callback request** with the caller's number when the request is outside its scope.
- **It transfers to a person** on keywords you choose.
- **It does not guess**: if it does not understand, it notes the request for a callback rather than making up an answer.
- **Everything lands in the inbox**: the call transcript, the number and the actions taken.

It understands French, English, Spanish, German and Portuguese, detected from speech, with no setting to change. For a restaurant, booking by phone is detailed on [the Restaurant booking page](https://inbox.aevia.services/en/solutions/reservation-restaurant).

## Connecting it without changing your number

You keep your number and forward it to the agent; a dedicated AI line is also possible. There are three forwarding modes:

- **Unconditional forwarding**: every call goes to the agent and your phone no longer rings. Useful in the evening, at weekends or during holidays.
- **Forwarding on no answer**: your phone rings first; if nobody picks up after a few seconds, the agent takes the call.
- **Forwarding when busy**: when you are already on the phone, the second caller reaches the agent instead of a busy tone or voicemail.

To set it up:

1. Choose the mode: no answer plus busy is a good starting point, since you keep picking up when you can.
2. Note the agent's number, provided during setup.
3. Turn on forwarding in your phone's call settings or in your carrier's customer account.
4. Test from another phone, at the times when forwarding should kick in.
5. Check in your plan whether forwarded calls are billed.

The forwarding codes to dial vary by carrier and line type: we did not find an official mobile carrier page listing them, so we do not copy them here. One verified example, for a landline in France: on a Freebox, forwarding on no answer is turned on with \`*61*number*delay#\`, the delay ranges from 5 to 20 seconds, and each forwarded call costs €0.05 per minute to included destinations ([Free support, checked on December 22, 2026](https://assistance.free.fr/articles/552)). So step 5 is not a formality.

## How the price is calculated

Two ways of billing an AI answering service exist side by side:

- **Per minute**: you pay for the time the agent actually spent on the line. The bill follows activity, so it varies from month to month.
- **Monthly plan**: a volume of minutes is included each month for a fixed price. The bill is predictable; you just have to pick the right tier.

Before comparing two offers, ask four questions: when does the minute start counting, do transfers to a person use up minutes, is there a setup fee, and what happens beyond the included volume? Market ballpark figures are in [our article on what an AI phone agent costs](/en/blog/combien-coute-agent-telephonique-ia).

At Aevia Inbox, plans are monthly with no commitment. Voice only:

- **Starter**: €79 per month, 200 minutes, 1 user.
- **Growth**: €99 per month, 400 minutes, 3 users.
- **Pro**: €199 per month, 800 minutes, 5 users.
- **Business**: €399 per month, 1,600 minutes, 15 users.
- **Scale**: €999 per month, 4,000 minutes, unlimited users.

On top of that comes a one-time €100 setup fee. The same plans exist as messages only or as a messages and voice combo, at the same price. Outside the euro zone, the same amount is billed in US dollars. A money-back guarantee covers the 14 days after the first payment. Full details are on the [Pricing page](https://inbox.aevia.services/en/pricing).

The first businesses can also take the “Commerce fondateur” (founding business) offer: a guarantee extended to 30 days and, your choice, free setup (€100) or a free Aevia Launch Essentiel website, delivered once the guarantee period is over, with 10 places per city and per sector ([offer terms](/en/founder-offer)).

## Estimating your minutes in four steps

1. **Count your calls** over a normal week, missed ones included, in your phone's call log.
2. **Keep the ones the agent will take**: all of them with unconditional forwarding, otherwise only the unanswered and busy ones.
3. **Estimate the length of a typical call**: an opening-hours question is short, a booking a little longer.
4. **Multiply**: calls per day × length × working days in the month.

Example, with assumptions to replace with your own figures: a hair salon gets 15 calls a day, 2 minutes each, over 22 working days. With unconditional forwarding, that makes 15 × 2 × 22 = 660 minutes a month: the Pro plan (800 minutes) leaves headroom, Growth (400 minutes) is not enough.

If the same salon only forwards unanswered calls and misses 6 a day, the calculation becomes 6 × 2 × 22 = 264 minutes: Growth is enough, Starter (200 minutes) is too tight. The forwarding mode matters as much as the call volume.

## What not to leave to an AI

- **An emergency**: a leak at a plumber's customer's home, an injured animal at a vet's. Set transfer keywords to a person; a life-threatening emergency is a matter for the emergency services, not your switchboard.
- **A complaint**: an unhappy customer wants to talk to someone who can decide. The agent takes the number and the reason, and a person calls back.
- **A payment or a refund**: do not let an agent collect a card number or promise a goodwill gesture.
- **A quote that requires seeing the site or the file**: the agent books the appointment, not the decision.

When a person needs to stay on the line, our comparison [AI phone system or phone answering service](/en/blog/standard-telephonique-ia-vs-secretariat-telephonique) helps you decide. For takeaway orders by phone, see [our article on taking orders with an AI](/en/blog/prise-commande-telephone-ia-restaurant).

## Free or paid: how to decide

Free is enough if you get few calls, mostly cold calls, and if your customers happily leave a message that you return the same day. A paid AI answering service makes sense when calls come in while you cannot pick up, when they keep asking the same questions, or when they are used to book: a missed call can then be an appointment that goes elsewhere. We went through this reasoning in [our article on missed calls](/en/blog/ne-plus-manquer-appels-clients-commerce).

To see what the agent would say in your business's name, and how it connects to your current number, go to [the Aevia Inbox AI phone system page](https://inbox.aevia.services/en/solutions/standard-telephonique-ia).`,
      faq: [
        {
          q: "Is there a truly free AI phone answering service?",
          a: "Not in the sense of an agent that answers questions and books appointments. What is free is your carrier's voicemail and call screening on the iPhone or Pixel, which screen calls without helping the customer.",
        },
        {
          q: "Do I need to change my number to use an AI answering service?",
          a: "No. You forward your number to the agent, unconditionally, on no answer or when busy, from your phone's call settings or your carrier's customer account. A dedicated AI line is also possible.",
        },
        {
          q: "Does iPhone call screening work in French?",
          a: "Yes: Apple lists French (France) for this feature, and Siri speaks in the iPhone's default language. It asks unknown numbers for their name and reason, but it does not answer your customers' questions.",
        },
        {
          q: "How many minutes should I plan for?",
          a: "Multiply the calls per day the agent will take by the length of a typical call and by the number of working days. For example, 15 calls of 2 minutes over 22 days make 660 minutes a month.",
        },
        {
          q: "How much does the Aevia Inbox AI answering service cost?",
          a: "Voice only, from €79 per month for 200 minutes to €999 per month for 4,000 minutes, plus a one-time €100 setup fee, with no commitment. A money-back guarantee covers the 14 days after the first payment.",
        },
        {
          q: "Can an AI answering service handle an emergency or a payment?",
          a: "No. It transfers to a person on the keywords you choose, and complaints, payments and refunds are still handled by a person.",
        },
      ],
    },
    es: {
      title: "Contestador automático con IA gratis: lo que existe de verdad, lo que hace y cuándo pagar",
      metaTitle: "Contestador automático con IA gratis: opciones y precio",
      metaDescription:
        "Buzón de voz, filtrado de llamadas de iPhone y Pixel, recepcionista virtual IA: qué es gratis, qué hace cada opción y cómo conservar tu número.",
      excerpt:
        "Buzón de voz del operador, filtrado de llamadas de iPhone y Pixel, agente de voz con IA: lo que es gratis de verdad, lo que cada opción hace o no hace, cómo conectar un contestador con IA sin cambiar de número y cómo calcular tus minutos.",
      category: "Voz IA y Telefonía",
      content: `Un contestador automático con IA gratis, en el sentido de un agente que contesta en nombre de tu negocio, responde preguntas y agenda una cita, no existe: lo gratis es el buzón de voz de tu operador y el filtrado de llamadas integrado en los iPhone y los Pixel. Estas herramientas filtran o graban sin atender al cliente; en cuanto la llamada tiene que terminar en una respuesta o una reserva, necesitas un agente de voz de pago, facturado por minuto o con un plan mensual.

## Lo esencial en 30 segundos

- **Gratis**: el buzón de voz del operador, tu mensaje de bienvenida grabado y el filtrado de llamadas del iPhone o del Pixel. Te protegen de las llamadas comerciales, no atienden al cliente.
- **De pago**: un agente de voz con IA que se presenta en nombre del negocio, responde sobre horarios, dirección y precios, agenda una cita si tu calendario está conectado y transfiere los casos delicados.
- **No hace falta cambiar de número**: basta con un desvío de llamadas permanente, si no contestas o si comunica.
- **En Aevia Inbox, los planes de solo voz van de 79 € al mes por 200 minutos a 999 € por 4.000 minutos**, más 100 € de puesta en marcha.

---

## Las opciones, de la gratuita a la de pago

| Opción | Lo que hace | Precio | ¿Agenda una cita? | ¿Responde preguntas? | ¿Transcribe? |
|---|---|---|---|---|---|
| Buzón de voz del operador | Graba un mensaje después de tu saludo | Incluido con la línea | No | No | No por sí mismo |
| Mensaje de bienvenida grabado | Dice siempre lo mismo: horarios, dirección, «deja tu mensaje» | Gratis en el buzón | No | Solo lo que dice el mensaje | No |
| Filtrado de llamadas del iPhone | Pide nombre y motivo a los números desconocidos, luego el iPhone suena y muestra la respuesta | Incluido en iOS desde iOS 26 | No | No | Muestra la respuesta de quien llama |
| Filtrado de llamadas de los Pixel | En Francia, tocas un botón y el asistente del teléfono contesta para preguntar quién llama | Incluido en el teléfono | No | No | Sí, en tiempo real |
| Agente de voz con IA | Contesta en nombre del negocio, conversa, reserva, transfiere | Por minuto o con plan mensual; en Aevia, 79 € al mes por 200 minutos | Sí, si el calendario está conectado | Sí, con tu información | Sí, en la bandeja de entrada |

## Lo que hacen de verdad los filtros gratuitos de los smartphones

### iPhone: preguntar el motivo de la llamada

En los ajustes del iPhone, dentro de Apps y luego Teléfono, hay tres opciones para los números desconocidos: no filtrar nunca, **preguntar el motivo de la llamada** o silenciar. Con la segunda, quien llama da su nombre y el motivo antes de que suene el teléfono, luego el iPhone suena y muestra la respuesta; Siri habla en el idioma principal del iPhone ([manual de uso del iPhone, Apple](https://support.apple.com/fr-fr/guide/iphone/iphe4b3f7823/ios)). La [página de disponibilidad de funciones de iOS](https://www.apple.com/ios/feature-availability/) incluye el francés de Francia para este filtrado. La función llegó con iOS 26, disponible a partir del iPhone 11 ([comunicado de Apple del 9 de junio de 2025](https://www.apple.com/newsroom/2025/06/apple-elevates-the-iphone-experience-with-ios-26/)).

### Pixel: filtrar la llamada

En los Pixel, la función se llama filtrado de llamadas. Según la [página de ayuda de Google](https://support.google.com/phoneapp/answer/9118387), en Francia solo existe el filtrado manual: cuando suena el teléfono, tocas el botón para **filtrar la llamada**, el asistente contesta, pregunta quién llama y por qué, y lees la transcripción en tiempo real. El filtrado automático, que contesta sin ti, se limita a Australia, Canadá, Irlanda, el Reino Unido y Estados Unidos. El filtrado manual exige una tarjeta SIM de un país donde esté disponible.

### Su verdadero límite para un negocio

Estos filtros se pensaron para protegerte de las llamadas comerciales, no para atender a un cliente. El cliente que llama para reservar una mesa o una cita en la peluquería tiene que dar su nombre y su motivo… y luego tu teléfono suena igual. Si estás en pleno servicio, en una obra o con las manos en un lavado de cabello, nadie contesta y la llamada termina en el buzón. Para un profesional harto de las llamadas comerciales, es un avance real, y es gratis. Para reemplazar una recepción telefónica, se queda corto.

## Lo que hace un verdadero contestador con IA durante la llamada

Un contestador inteligente, o recepcionista virtual IA, no filtra: resuelve la petición. Esto es lo que hace el agente de voz de Aevia Inbox, tal como lo describe su página de producto:

- **Se presenta en nombre de tu negocio**, no como un robot anónimo.
- **Responde las preguntas frecuentes**: horarios, dirección, precios, plazos, a partir de la información que cargaste.
- **Toma una reserva o una cita**, comprobando la disponibilidad si tu calendario está conectado.
- **Anota una solicitud de devolución de llamada** con el número de quien llama cuando la petición se sale de su alcance.
- **Transfiere a una persona** con las palabras clave que elijas.
- **No adivina**: si no entiende, anota la petición para devolver la llamada en lugar de inventar una respuesta.
- **Todo llega a la bandeja de entrada**: la transcripción de la llamada, el número y las acciones realizadas.

Entiende francés, inglés, español, alemán y portugués, detectados al hablar, sin ningún ajuste. Para un restaurante, la toma de reservas se explica en [la página de reservas para restaurantes](https://inbox.aevia.services/es/solutions/reservation-restaurant).

## Conectarlo sin cambiar de número

Conservas tu número y lo desvías hacia el agente; también es posible una línea IA dedicada. Hay tres modos de desvío:

- **Desvío permanente**: todas las llamadas van al agente y tu teléfono deja de sonar. Útil por la noche, el fin de semana o en vacaciones.
- **Desvío si no contestas**: tu teléfono suena primero; si nadie contesta después de unos segundos, el agente toma la llamada.
- **Desvío si comunica**: cuando ya estás en una llamada, la segunda persona llega al agente en lugar del tono de ocupado o del buzón.

Para configurarlo:

1. Elige el modo: si no contestas más si comunica es un buen punto de partida, porque sigues contestando cuando puedes.
2. Anota el número del agente, que se entrega durante la puesta en marcha.
3. Activa el desvío desde los ajustes de llamadas de tu teléfono o desde el área de cliente de tu operador.
4. Prueba desde otro teléfono, en las horas en que debe funcionar el desvío.
5. Revisa en tu plan si las llamadas desviadas se cobran.

Los códigos de desvío varían según el operador y el tipo de línea: no encontramos una página oficial de un operador móvil que los liste, así que no los copiamos aquí. Un ejemplo verificado, para una línea fija en Francia: en una Freebox, el desvío si no contestas se activa con \`*61*número*retardo#\`, el retardo va de 5 a 20 segundos, y cada llamada desviada cuesta 0,05 € por minuto hacia los destinos incluidos ([asistencia de Free, consultada el 22 de diciembre de 2026](https://assistance.free.fr/articles/552)). El paso 5 no es una formalidad.

## Cómo se calcula el precio

Conviven dos formas de cobrar un contestador con IA:

- **Por minuto**: pagas el tiempo que el agente estuvo realmente en línea. La factura sigue la actividad, así que cambia de un mes a otro.
- **Con plan mensual**: cada mes se incluye un volumen de minutos por un precio fijo. La factura es previsible; solo hay que elegir el nivel correcto.

Antes de comparar dos ofertas, haz cuatro preguntas: desde cuándo se cuenta el minuto, si las transferencias a una persona consumen minutos, si hay una cuota de puesta en marcha y qué pasa al superar el volumen incluido. Los órdenes de magnitud del mercado están en [nuestro artículo sobre el costo de un agente telefónico con IA](/es/blog/combien-coute-agent-telephonique-ia).

En Aevia Inbox, los planes son mensuales y sin permanencia. Solo voz:

- **Starter**: 79 € al mes, 200 minutos, 1 usuario.
- **Growth**: 99 € al mes, 400 minutos, 3 usuarios.
- **Pro**: 199 € al mes, 800 minutos, 5 usuarios.
- **Business**: 399 € al mes, 1.600 minutos, 15 usuarios.
- **Scale**: 999 € al mes, 4.000 minutos, usuarios ilimitados.

A esto se suma una cuota única de puesta en marcha de 100 €. Los mismos planes existen en solo mensajes o en combinación de mensajes y voz, al mismo precio. Fuera de la zona euro, se factura el mismo importe en dólares. Una garantía de reembolso cubre los 14 días siguientes al primer pago. Todos los detalles están en la [página de precios](https://inbox.aevia.services/es/pricing).

Los primeros negocios también pueden acceder a la oferta «Commerce fondateur» (comercio fundador): garantía ampliada a 30 días y, a elegir, la puesta en marcha gratuita (100 €) o una web Aevia Launch Essentiel gratuita, entregada una vez terminado el periodo de garantía, con 10 plazas por ciudad y por sector ([condiciones de la oferta](/es/founder-offer)).

## Calcular tus minutos en cuatro pasos

1. **Cuenta tus llamadas** durante una semana normal, perdidas incluidas, en el registro de llamadas del teléfono.
2. **Quédate con las que tomará el agente**: todas con desvío permanente; si no, solo las no contestadas y las que encuentran la línea ocupada.
3. **Estima la duración de una llamada típica**: una pregunta sobre horarios es corta, una reserva un poco más larga.
4. **Multiplica**: llamadas por día × duración × días laborables del mes.

Ejemplo, con supuestos que debes reemplazar por tus cifras: una peluquería recibe 15 llamadas al día, de 2 minutos cada una, durante 22 días laborables. Con desvío permanente, son 15 × 2 × 22 = 660 minutos al mes: el plan Pro (800 minutos) deja margen, Growth (400 minutos) no alcanza.

Si la misma peluquería solo desvía las llamadas sin respuesta y pierde 6 al día, el cálculo pasa a 6 × 2 × 22 = 264 minutos: Growth alcanza, Starter (200 minutos) se queda justo. El modo de desvío pesa tanto como el volumen de llamadas.

## Lo que no hay que dejar en manos de una IA

- **Una urgencia**: una fuga en casa del cliente de un plomero, un animal herido en una veterinaria. Configura palabras clave de transferencia a una persona; una emergencia vital corresponde a los servicios de emergencia, no a tu conmutador.
- **Un reclamo**: un cliente molesto quiere hablar con alguien que pueda decidir. El agente toma el número y el motivo, y una persona devuelve la llamada.
- **Un pago o un reembolso**: no dejes que un agente recoja un número de tarjeta ni prometa un gesto comercial.
- **Un presupuesto que exige ver la obra o el expediente**: el agente agenda la cita, no toma la decisión.

Cuando una persona debe seguir al otro lado de la línea, nuestra comparativa [centralita con IA o secretaría telefónica](/es/blog/standard-telephonique-ia-vs-secretariat-telephonique) te ayuda a decidir. Para los pedidos para llevar por teléfono, consulta [nuestro artículo sobre la toma de pedidos con IA](/es/blog/prise-commande-telephone-ia-restaurant).

## Gratis o de pago: cómo decidir

Lo gratis basta si recibes pocas llamadas, sobre todo comerciales, y si tus clientes dejan con gusto un mensaje que devuelves en el día. Un contestador con IA de pago se justifica cuando las llamadas llegan mientras no puedes contestar, cuando siempre hacen las mismas preguntas o cuando sirven para reservar: una llamada perdida puede ser entonces una cita que se va a otro lado. Desarrollamos este razonamiento en [nuestro artículo sobre las llamadas perdidas](/es/blog/ne-plus-manquer-appels-clients-commerce).

Para ver lo que diría el agente en nombre de tu negocio, y cómo se conecta a tu número actual, visita [la página de centralita telefónica con IA de Aevia Inbox](https://inbox.aevia.services/es/solutions/standard-telephonique-ia).`,
      faq: [
        {
          q: "¿Existe un contestador automático con IA realmente gratis?",
          a: "No en el sentido de un agente que responde preguntas y agenda citas. Lo gratis es el buzón de voz del operador y el filtrado de llamadas del iPhone o del Pixel, que filtran sin atender al cliente.",
        },
        {
          q: "¿Hay que cambiar de número para usar un contestador con IA?",
          a: "No. Desvías tu número hacia el agente, de forma permanente, si no contestas o si comunica, desde los ajustes de llamadas del teléfono o el área de cliente del operador. También es posible una línea IA dedicada.",
        },
        {
          q: "¿El filtrado de llamadas del iPhone funciona en francés?",
          a: "Sí: Apple incluye el francés de Francia para esta función, y Siri habla en el idioma principal del iPhone. Pide nombre y motivo a los números desconocidos, pero no responde las preguntas de tus clientes.",
        },
        {
          q: "¿Cuántos minutos hay que prever?",
          a: "Multiplica las llamadas por día que tomará el agente por la duración de una llamada típica y por el número de días laborables. Por ejemplo, 15 llamadas de 2 minutos durante 22 días suman 660 minutos al mes.",
        },
        {
          q: "¿Cuánto cuesta el contestador con IA de Aevia Inbox?",
          a: "En solo voz, de 79 € al mes por 200 minutos a 999 € al mes por 4.000 minutos, más una cuota única de puesta en marcha de 100 €, sin permanencia. Una garantía de reembolso cubre los 14 días siguientes al primer pago.",
        },
        {
          q: "¿Un contestador con IA puede gestionar una urgencia o un pago?",
          a: "No. Transfiere a una persona con las palabras clave que elijas, y los reclamos, pagos y reembolsos los sigue gestionando una persona.",
        },
      ],
    },
    de: {
      title: "Kostenloser KI-Anrufbeantworter: was es wirklich gibt, was er kann und wann sich Bezahlen lohnt",
      metaTitle: "Kostenloser KI-Anrufbeantworter: Optionen, Grenzen, Preis",
      metaDescription:
        "Mailbox, Anruffilter von iPhone und Pixel, KI-Sprachagent: was wirklich kostenlos ist, was jede Lösung kann und wie Sie ohne neue Nummer umleiten.",
      excerpt:
        "Mailbox des Netzbetreibers, Anruffilter von iPhone und Pixel, KI-Sprachagent: was wirklich kostenlos ist, was jede Lösung kann oder nicht kann, wie Sie einen KI-Anrufbeantworter ohne neue Nummer anschließen und wie Sie Ihre Minuten schätzen.",
      category: "KI-Sprachagent & Telefonie",
      content: `Einen kostenlosen KI-Anrufbeantworter im Sinne eines Agenten, der im Namen Ihres Betriebs abnimmt, Fragen beantwortet und einen Termin vereinbart, gibt es nicht: Kostenlos sind die Mailbox Ihres Netzbetreibers und die Anruffilter, die in iPhone und Pixel eingebaut sind. Diese Werkzeuge filtern oder zeichnen auf, ohne dem Kunden weiterzuhelfen; sobald ein Anruf zu einer Antwort oder einer Reservierung führen soll, brauchen Sie einen kostenpflichtigen KI-Sprachagenten, abgerechnet pro Minute oder als Monatspaket.

## Das Wichtigste in 30 Sekunden

- **Kostenlos**: die Mailbox des Netzbetreibers, Ihre aufgezeichnete Begrüßung und der Anruffilter von iPhone oder Pixel. Sie schützen vor Werbeanrufen, sie bedienen keine Kunden.
- **Kostenpflichtig**: ein KI-Sprachagent, der sich im Namen Ihres Betriebs meldet, Fragen zu Öffnungszeiten, Adresse und Preisen beantwortet, einen Termin vereinbart, wenn Ihr Kalender verbunden ist, und heikle Fälle weiterverbindet.
- **Keine neue Nummer nötig**: Eine dauerhafte Rufumleitung, eine Umleitung bei Nichtannahme oder bei Besetzt genügt.
- **Bei Aevia Inbox reichen die reinen Sprachtarife von 79 € pro Monat für 200 Minuten bis 999 € für 4.000 Minuten**, zuzüglich 100 € Einrichtung.

---

## Die Optionen, von kostenlos bis kostenpflichtig

| Option | Was sie tut | Preis | Vereinbart Termine? | Beantwortet Fragen? | Transkribiert? |
|---|---|---|---|---|---|
| Mailbox des Netzbetreibers | Zeichnet nach Ihrer Ansage eine Nachricht auf | Mit dem Anschluss enthalten | Nein | Nein | Nicht von sich aus |
| Aufgezeichnete Begrüßung | Sagt immer dasselbe: Öffnungszeiten, Adresse, „Hinterlassen Sie eine Nachricht“ | Kostenlos auf der Mailbox | Nein | Nur, was die Ansage sagt | Nein |
| Anruffilter des iPhone | Fragt unbekannte Nummern nach Name und Grund, dann klingelt das iPhone und zeigt die Antwort | In iOS enthalten seit iOS 26 | Nein | Nein | Zeigt die Antwort des Anrufers |
| Anruffilter der Pixel-Telefone | In Frankreich tippen Sie auf eine Schaltfläche und der Assistent des Telefons nimmt ab, um zu fragen, wer anruft | Im Telefon enthalten | Nein | Nein | Ja, in Echtzeit |
| KI-Sprachagent | Nimmt im Namen des Betriebs ab, spricht, reserviert, verbindet weiter | Pro Minute oder als Paket; bei Aevia 79 € pro Monat für 200 Minuten | Ja, wenn der Kalender verbunden ist | Ja, mit Ihren Informationen | Ja, im Posteingang |

## Was die kostenlosen Filter der Smartphones wirklich tun

### iPhone: nach dem Anrufgrund fragen

In den Einstellungen des iPhone, unter Apps und dann Telefon, gibt es drei Optionen für unbekannte Nummern: nie filtern, **nach dem Anrufgrund fragen** oder stummschalten. Bei der zweiten nennt der Anrufer seinen Namen und den Grund seines Anrufs, bevor das Telefon klingelt; dann klingelt das iPhone und zeigt die Antwort an. Siri spricht in der Standardsprache des iPhone ([iPhone-Benutzerhandbuch, Apple](https://support.apple.com/fr-fr/guide/iphone/iphe4b3f7823/ios)). Die [Seite zur Verfügbarkeit der iOS-Funktionen](https://www.apple.com/ios/feature-availability/) führt Französisch (Frankreich) für diesen Filter auf. Die Funktion kam mit iOS 26, das ab dem iPhone 11 angeboten wird ([Pressemitteilung von Apple vom 9. Juni 2025](https://www.apple.com/newsroom/2025/06/apple-elevates-the-iphone-experience-with-ios-26/)).

### Pixel: Anruf filtern

Auf Pixel-Telefonen heißt die Funktion Anruffilter. Laut der [Hilfeseite von Google](https://support.google.com/phoneapp/answer/9118387) gibt es in Frankreich nur den manuellen Filter: Wenn das Telefon klingelt, tippen Sie auf die Schaltfläche zum **Filtern des Anrufs**, der Assistent nimmt ab, fragt, wer anruft und warum, und Sie lesen die Transkription in Echtzeit mit. Der automatische Filter, der ohne Sie abnimmt, ist auf Australien, Kanada, Irland, das Vereinigte Königreich und die Vereinigten Staaten beschränkt. Der manuelle Filter setzt eine SIM-Karte aus einem Land voraus, in dem er angeboten wird.

### Ihre echte Grenze für einen Betrieb

Diese Filter wurden gebaut, um Sie vor Werbeanrufen zu schützen, nicht um Kunden zu empfangen. Der Kunde, der einen Tisch oder einen Friseurtermin reservieren will, wird nach Name und Grund gefragt… und dann klingelt Ihr Telefon trotzdem. Wenn Sie mitten im Service stehen, auf einer Baustelle sind oder die Hände im Shampoo haben, nimmt niemand ab, und der Anruf landet auf der Mailbox. Für einen Handwerker, der Werbeanrufe satthat, ist das ein echter Fortschritt, und er kostet nichts. Als Ersatz für einen Telefonempfang reicht er nicht.

## Was ein echter KI-Anrufbeantworter während des Anrufs tut

Ein intelligenter Anrufbeantworter, oder KI-Telefonzentrale, filtert nicht: Er erledigt das Anliegen. So arbeitet der Sprachagent von Aevia Inbox, wie ihn die Produktseite beschreibt:

- **Er meldet sich im Namen Ihres Betriebs**, nicht als anonymer Roboter.
- **Er beantwortet die üblichen Fragen**: Öffnungszeiten, Adresse, Preise, Fristen, auf Grundlage der Informationen, die Sie eingetragen haben.
- **Er nimmt eine Reservierung oder einen Termin an** und prüft die Verfügbarkeit, wenn Ihr Kalender verbunden ist.
- **Er notiert eine Rückrufbitte** mit der Nummer des Anrufers, wenn das Anliegen außerhalb seines Rahmens liegt.
- **Er verbindet an eine Person weiter**, bei Stichwörtern, die Sie festlegen.
- **Er rät nicht**: Versteht er etwas nicht, notiert er das Anliegen für einen Rückruf, statt eine Antwort zu erfinden.
- **Alles landet im Posteingang**: die Transkription des Anrufs, die Nummer und die ausgeführten Aktionen.

Er versteht Französisch, Englisch, Spanisch, Deutsch und Portugiesisch, am Gesprochenen erkannt, ohne Einstellung. Für ein Restaurant ist die Reservierungsannahme auf [der Seite zu Restaurantreservierungen](https://inbox.aevia.services/en/solutions/reservation-restaurant) beschrieben.

## Anschließen ohne Nummernwechsel

Sie behalten Ihre Nummer und leiten sie zum Agenten um; eine eigene KI-Leitung ist ebenfalls möglich. Es gibt drei Umleitungsarten:

- **Dauerhafte Umleitung**: Alle Anrufe gehen an den Agenten, Ihr Telefon klingelt nicht mehr. Praktisch abends, am Wochenende oder im Urlaub.
- **Umleitung bei Nichtannahme**: Ihr Telefon klingelt zuerst; nimmt nach einigen Sekunden niemand ab, übernimmt der Agent.
- **Umleitung bei Besetzt**: Wenn Sie bereits telefonieren, erreicht der zweite Anrufer den Agenten statt des Besetztzeichens oder der Mailbox.

So richten Sie es ein:

1. Wählen Sie die Art: Nichtannahme plus Besetzt ist ein guter Anfang, denn Sie nehmen weiterhin ab, wenn Sie können.
2. Notieren Sie die Nummer des Agenten, die Sie bei der Einrichtung erhalten.
3. Aktivieren Sie die Umleitung in den Anrufeinstellungen Ihres Telefons oder im Kundenkonto Ihres Netzbetreibers.
4. Testen Sie von einem anderen Telefon aus, zu den Zeiten, in denen die Umleitung greifen soll.
5. Prüfen Sie in Ihrem Tarif, ob umgeleitete Anrufe berechnet werden.

Die Umleitungscodes hängen vom Netzbetreiber und von der Art des Anschlusses ab: Wir haben keine offizielle Seite eines Mobilfunkanbieters gefunden, die sie auflistet, deshalb geben wir sie hier nicht wieder. Ein geprüftes Beispiel für einen Festnetzanschluss in Frankreich: Bei einer Freebox wird die Umleitung bei Nichtannahme mit \`*61*Nummer*Verzögerung#\` aktiviert, die Verzögerung liegt zwischen 5 und 20 Sekunden, und jeder umgeleitete Anruf kostet 0,05 € pro Minute zu den enthaltenen Zielen ([Free-Hilfe, abgerufen am 22. Dezember 2026](https://assistance.free.fr/articles/552)). Schritt 5 ist also keine Formalität.

## Wie sich der Preis berechnet

Zwei Abrechnungsarten für einen KI-Anrufbeantworter gibt es nebeneinander:

- **Pro Minute**: Sie zahlen die Zeit, die der Agent tatsächlich in der Leitung war. Die Rechnung folgt der Auslastung und schwankt daher von Monat zu Monat.
- **Als Paket**: Jeden Monat ist ein Minutenvolumen zum Festpreis enthalten. Die Rechnung ist planbar; Sie müssen nur die richtige Stufe wählen.

Bevor Sie zwei Angebote vergleichen, stellen Sie vier Fragen: Ab wann zählt die Minute, verbrauchen Weiterleitungen an eine Person Minuten, gibt es eine Einrichtungsgebühr, und was passiert über das enthaltene Volumen hinaus? Marktübliche Größenordnungen finden Sie in [unserem Artikel über die Kosten eines KI-Telefonagenten](/de/blog/combien-coute-agent-telephonique-ia).

Bei Aevia Inbox sind die Tarife monatlich und ohne Mindestlaufzeit. Nur Sprache:

- **Starter**: 79 € pro Monat, 200 Minuten, 1 Nutzer.
- **Growth**: 99 € pro Monat, 400 Minuten, 3 Nutzer.
- **Pro**: 199 € pro Monat, 800 Minuten, 5 Nutzer.
- **Business**: 399 € pro Monat, 1.600 Minuten, 15 Nutzer.
- **Scale**: 999 € pro Monat, 4.000 Minuten, unbegrenzt viele Nutzer.

Dazu kommt eine einmalige Einrichtungsgebühr von 100 €. Dieselben Tarife gibt es nur für Nachrichten oder als Kombination aus Nachrichten und Sprache, zum selben Preis. Außerhalb der Eurozone wird derselbe Betrag in US-Dollar berechnet. Eine Geld-zurück-Garantie gilt für die 14 Tage nach der ersten Zahlung. Alle Details stehen auf der [Preisseite](https://inbox.aevia.services/en/pricing).

Die ersten Betriebe können außerdem das Angebot „Commerce fondateur“ (Gründungsbetrieb) wählen: Garantie verlängert auf 30 Tage und nach Wahl die kostenlose Einrichtung (100 €) oder eine kostenlose Aevia-Launch-Website im Tarif Essentiel, geliefert nach Ablauf der Garantiezeit, mit 10 Plätzen pro Stadt und Branche ([Bedingungen des Angebots](/de/founder-offer)).

## Ihre Minuten in vier Schritten schätzen

1. **Zählen Sie Ihre Anrufe** in einer normalen Woche, verpasste eingeschlossen, in der Anrufliste des Telefons.
2. **Behalten Sie die, die der Agent übernimmt**: alle bei dauerhafter Umleitung, sonst nur die nicht angenommenen und die besetzten.
3. **Schätzen Sie die Dauer eines typischen Anrufs**: Eine Frage zu den Öffnungszeiten ist kurz, eine Reservierung etwas länger.
4. **Multiplizieren Sie**: Anrufe pro Tag × Dauer × Arbeitstage im Monat.

Beispiel mit Annahmen, die Sie durch Ihre eigenen Zahlen ersetzen: Ein Friseursalon erhält 15 Anrufe pro Tag, je 2 Minuten, an 22 Arbeitstagen. Bei dauerhafter Umleitung ergibt das 15 × 2 × 22 = 660 Minuten pro Monat: Der Tarif Pro (800 Minuten) lässt Spielraum, Growth (400 Minuten) reicht nicht.

Leitet derselbe Salon nur die nicht angenommenen Anrufe um und verpasst er 6 pro Tag, wird daraus 6 × 2 × 22 = 264 Minuten: Growth reicht, Starter (200 Minuten) ist zu knapp. Die Umleitungsart wiegt so schwer wie das Anrufvolumen.

## Was Sie keiner KI überlassen sollten

- **Ein Notfall**: ein Wasserschaden beim Kunden eines Installateurs, ein verletztes Tier beim Tierarzt. Legen Sie Stichwörter für die Weiterleitung an eine Person fest; ein lebensbedrohlicher Notfall gehört zum Rettungsdienst, nicht in Ihre Telefonzentrale.
- **Eine Reklamation**: Ein verärgerter Kunde will mit jemandem sprechen, der entscheiden kann. Der Agent nimmt Nummer und Anliegen auf, eine Person ruft zurück.
- **Eine Zahlung oder Erstattung**: Lassen Sie keinen Agenten Kartennummern entgegennehmen oder Kulanz versprechen.
- **Ein Angebot, für das man die Baustelle oder die Unterlagen sehen muss**: Der Agent vereinbart den Termin, er trifft nicht die Entscheidung.

Wenn ein Mensch am Apparat bleiben muss, hilft unser Vergleich [KI-Telefonzentrale oder Telefonsekretariat](/de/blog/standard-telephonique-ia-vs-secretariat-telephonique) bei der Entscheidung. Zu Bestellungen zum Mitnehmen per Telefon lesen Sie [unseren Artikel über die Bestellannahme mit KI](/de/blog/prise-commande-telephone-ia-restaurant).

## Kostenlos oder kostenpflichtig: wie Sie entscheiden

Die kostenlose Lösung genügt, wenn Sie wenige Anrufe bekommen, vor allem Werbeanrufe, und wenn Ihre Kunden gern eine Nachricht hinterlassen, die Sie am selben Tag beantworten. Ein kostenpflichtiger KI-Anrufbeantworter lohnt sich, wenn Anrufe kommen, während Sie nicht abnehmen können, wenn immer dieselben Fragen gestellt werden oder wenn über das Telefon reserviert wird: Ein verpasster Anruf kann dann ein Termin sein, der woanders landet. Diese Überlegung haben wir in [unserem Artikel über verpasste Anrufe](/de/blog/ne-plus-manquer-appels-clients-commerce) ausgeführt.

Um zu sehen, was der Agent im Namen Ihres Betriebs sagen würde und wie er sich an Ihre bisherige Nummer anschließt, besuchen Sie [die Seite zur KI-Telefonzentrale von Aevia Inbox](https://inbox.aevia.services/en/solutions/standard-telephonique-ia).`,
      faq: [
        {
          q: "Gibt es einen wirklich kostenlosen KI-Anrufbeantworter?",
          a: "Nicht im Sinne eines Agenten, der Fragen beantwortet und Termine vereinbart. Kostenlos sind die Mailbox des Netzbetreibers und der Anruffilter von iPhone oder Pixel, die filtern, ohne dem Kunden weiterzuhelfen.",
        },
        {
          q: "Muss ich für einen KI-Anrufbeantworter meine Nummer wechseln?",
          a: "Nein. Sie leiten Ihre Nummer zum Agenten um, dauerhaft, bei Nichtannahme oder bei Besetzt, über die Anrufeinstellungen des Telefons oder das Kundenkonto des Netzbetreibers. Eine eigene KI-Leitung ist ebenfalls möglich.",
        },
        {
          q: "Funktioniert der Anruffilter des iPhone auf Französisch?",
          a: "Ja: Apple führt Französisch (Frankreich) für diese Funktion auf, und Siri spricht in der Standardsprache des iPhone. Er fragt unbekannte Nummern nach Name und Grund, beantwortet aber keine Fragen Ihrer Kunden.",
        },
        {
          q: "Wie viele Minuten sollte ich einplanen?",
          a: "Multiplizieren Sie die Anrufe pro Tag, die der Agent übernimmt, mit der Dauer eines typischen Anrufs und der Zahl der Arbeitstage. Zum Beispiel ergeben 15 Anrufe zu 2 Minuten an 22 Tagen 660 Minuten pro Monat.",
        },
        {
          q: "Was kostet der KI-Anrufbeantworter von Aevia Inbox?",
          a: "Nur Sprache: von 79 € pro Monat für 200 Minuten bis 999 € pro Monat für 4.000 Minuten, zuzüglich einer einmaligen Einrichtungsgebühr von 100 €, ohne Mindestlaufzeit. Eine Geld-zurück-Garantie gilt für die 14 Tage nach der ersten Zahlung.",
        },
        {
          q: "Kann ein KI-Anrufbeantworter einen Notfall oder eine Zahlung bearbeiten?",
          a: "Nein. Er verbindet bei den Stichwörtern, die Sie festlegen, an eine Person weiter, und Reklamationen, Zahlungen und Erstattungen bearbeitet weiterhin ein Mensch.",
        },
      ],
    },
    pt: {
      title: "Secretária eletrônica com IA grátis: o que existe de verdade, o que ela faz e quando vale pagar",
      metaTitle: "Secretária eletrônica com IA grátis: opções, limites, preço",
      metaDescription:
        "Caixa postal, filtro de chamadas do iPhone e do Pixel, atendente virtual com IA: o que é grátis, o que cada opção faz e como manter o seu número.",
      excerpt:
        "Caixa postal da operadora, filtro de chamadas do iPhone e do Pixel, agente de voz com IA: o que é grátis de verdade, o que cada opção faz ou não faz, como conectar uma secretária com IA sem trocar de número e como estimar seus minutos.",
      category: "Voz com IA e Telefonia",
      content: `Uma secretária eletrônica com IA grátis, no sentido de um agente que atende em nome do seu negócio, responde perguntas e marca um horário, não existe: o que é grátis é a caixa postal da sua operadora e o filtro de chamadas embutido nos iPhone e nos Pixel. Essas ferramentas filtram ou gravam sem ajudar o cliente; assim que a ligação precisa terminar em uma resposta ou uma reserva, é preciso um agente de voz pago, cobrado por minuto ou em plano mensal.

## O essencial em 30 segundos

- **Grátis**: a caixa postal da operadora, a sua saudação gravada e o filtro de chamadas do iPhone ou do Pixel. Eles protegem você do telemarketing, não atendem o cliente.
- **Pago**: um agente de voz com IA que se apresenta em nome do negócio, responde sobre horários, endereço e preços, marca um horário se a sua agenda estiver conectada e transfere os casos delicados.
- **Não é preciso trocar de número**: basta um desvio de chamadas permanente, quando você não atende ou quando a linha está ocupada.
- **No Aevia Inbox, os planos só de voz vão de 79 € por mês para 200 minutos a 999 € para 4.000 minutos**, mais 100 € de implantação.

---

## As opções, da grátis à paga

| Opção | O que ela faz | Preço | Marca horário? | Responde perguntas? | Transcreve? |
|---|---|---|---|---|---|
| Caixa postal da operadora | Grava um recado depois da sua saudação | Incluída na linha | Não | Não | Não sozinha |
| Saudação gravada | Diz sempre a mesma coisa: horários, endereço, “deixe seu recado” | Grátis na caixa postal | Não | Só o que a saudação diz | Não |
| Filtro de chamadas do iPhone | Pede nome e motivo aos números desconhecidos, depois o iPhone toca e mostra a resposta | Incluído no iOS desde o iOS 26 | Não | Não | Mostra a resposta de quem liga |
| Filtro de chamadas dos Pixel | Na França, você toca em um botão e o assistente do celular atende para perguntar quem está ligando | Incluído no celular | Não | Não | Sim, em tempo real |
| Agente de voz com IA | Atende em nome do negócio, conversa, reserva, transfere | Por minuto ou plano mensal; na Aevia, 79 € por mês para 200 minutos | Sim, se a agenda estiver conectada | Sim, com as suas informações | Sim, na caixa de entrada |

## O que os filtros gratuitos dos smartphones fazem de verdade

### iPhone: perguntar o motivo da ligação

Nos ajustes do iPhone, em Apps e depois Telefone, há três opções para números desconhecidos: nunca filtrar, **perguntar o motivo da ligação** ou silenciar. Com a segunda, quem liga informa o nome e o motivo antes de o telefone tocar; depois o iPhone toca e mostra a resposta. A Siri fala no idioma padrão do iPhone ([manual do usuário do iPhone, Apple](https://support.apple.com/fr-fr/guide/iphone/iphe4b3f7823/ios)). A [página de disponibilidade de recursos do iOS](https://www.apple.com/ios/feature-availability/) inclui o francês da França para esse filtro. O recurso chegou com o iOS 26, oferecido a partir do iPhone 11 ([comunicado da Apple de 9 de junho de 2025](https://www.apple.com/newsroom/2025/06/apple-elevates-the-iphone-experience-with-ios-26/)).

### Pixel: filtrar a chamada

Nos Pixel, o recurso se chama filtro de chamadas. Segundo a [página de ajuda do Google](https://support.google.com/phoneapp/answer/9118387), na França só existe o filtro manual: quando o celular toca, você toca no botão para **filtrar a chamada**, o assistente atende, pergunta quem está ligando e por quê, e você lê a transcrição em tempo real. O filtro automático, que atende sem você, é restrito à Austrália, ao Canadá, à Irlanda, ao Reino Unido e aos Estados Unidos. O filtro manual exige um chip de um país onde ele é oferecido.

### O limite real deles para um negócio

Esses filtros foram pensados para proteger você do telemarketing, não para receber um cliente. O cliente que liga para reservar uma mesa ou marcar um horário no salão precisa dizer o nome e o motivo… e depois o seu celular toca do mesmo jeito. Se você está no meio do serviço, em uma obra ou com as mãos num shampoo, ninguém atende e a ligação cai na caixa postal. Para um profissional cansado de ligações de vendas, é um avanço real, e é grátis. Para substituir um atendimento telefônico, não basta.

## O que uma secretária com IA de verdade faz durante a ligação

Uma secretária inteligente, ou atendente virtual com IA, não filtra: ela resolve o pedido. Veja o que faz o agente de voz do Aevia Inbox, como descreve a página do produto:

- **Ele se apresenta em nome do seu estabelecimento**, não como um robô anônimo.
- **Ele responde às perguntas comuns**: horários, endereço, preços, prazos, a partir das informações que você cadastrou.
- **Ele recebe uma reserva ou marca um horário**, verificando a disponibilidade se a sua agenda estiver conectada.
- **Ele anota um pedido de retorno** com o número de quem ligou quando o pedido foge do escopo dele.
- **Ele transfere para uma pessoa** com as palavras-chave que você escolher.
- **Ele não adivinha**: se não entende, anota o pedido para um retorno em vez de inventar uma resposta.
- **Tudo chega na caixa de entrada**: a transcrição da ligação, o número e as ações realizadas.

Ele entende francês, inglês, espanhol, alemão e português, detectados pela fala, sem nenhum ajuste. Para um restaurante, o recebimento de reservas está detalhado na [página de reservas para restaurantes](https://inbox.aevia.services/pt-br/solutions/reservation-restaurant).

## Conectar sem trocar de número

Você mantém o seu número e o desvia para o agente; uma linha de IA dedicada também é possível. Existem três modos de desvio:

- **Desvio permanente**: todas as ligações vão para o agente e o seu celular para de tocar. Útil à noite, no fim de semana ou nas férias.
- **Desvio quando você não atende**: o seu celular toca primeiro; se ninguém atender depois de alguns segundos, o agente assume a ligação.
- **Desvio quando a linha está ocupada**: quando você já está em uma ligação, a segunda pessoa cai no agente em vez do sinal de ocupado ou da caixa postal.

Para configurar:

1. Escolha o modo: não atende mais ocupado é um bom ponto de partida, porque você continua atendendo quando pode.
2. Anote o número do agente, fornecido na implantação.
3. Ative o desvio nos ajustes de chamadas do seu celular ou na área do cliente da sua operadora.
4. Teste de outro telefone, nos horários em que o desvio deve funcionar.
5. Verifique no seu plano se as ligações desviadas são cobradas.

Os códigos de desvio variam conforme a operadora e o tipo de linha: não encontramos uma página oficial de operadora móvel que os liste, então não os reproduzimos aqui. Um exemplo verificado, para uma linha fixa na França: em uma Freebox, o desvio quando você não atende é ativado com \`*61*número*tempo#\`, o tempo vai de 5 a 20 segundos, e cada ligação desviada custa 0,05 € por minuto para os destinos incluídos ([suporte da Free, consultado em 22 de dezembro de 2026](https://assistance.free.fr/articles/552)). O passo 5 não é uma formalidade.

## Como o preço é calculado

Duas formas de cobrar uma secretária com IA convivem:

- **Por minuto**: você paga o tempo que o agente realmente passou na linha. A conta acompanha o movimento, então varia de um mês para outro.
- **Plano mensal**: um volume de minutos vem incluído todo mês por um preço fixo. A conta é previsível; só é preciso escolher o nível certo.

Antes de comparar duas ofertas, faça quatro perguntas: a partir de quando o minuto é contado, as transferências para uma pessoa consomem minutos, existe taxa de implantação e o que acontece além do volume incluído? As ordens de grandeza do mercado estão no [nosso artigo sobre o custo de um agente telefônico com IA](/pt/blog/combien-coute-agent-telephonique-ia).

No Aevia Inbox, os planos são mensais e sem fidelidade. Só voz:

- **Starter**: 79 € por mês, 200 minutos, 1 usuário.
- **Growth**: 99 € por mês, 400 minutos, 3 usuários.
- **Pro**: 199 € por mês, 800 minutos, 5 usuários.
- **Business**: 399 € por mês, 1.600 minutos, 15 usuários.
- **Scale**: 999 € por mês, 4.000 minutos, usuários ilimitados.

Soma-se uma taxa única de implantação de 100 €. Os mesmos planos existem só com mensagens ou em combo de mensagens e voz, pelo mesmo preço. Fora da zona do euro, o mesmo valor é cobrado em dólares. Uma garantia de satisfação ou reembolso cobre os 14 dias seguintes ao primeiro pagamento. Todos os detalhes estão na [página de preços](https://inbox.aevia.services/pt-br/pricing).

Os primeiros negócios também podem escolher a oferta “Commerce fondateur” (comércio fundador): garantia ampliada para 30 dias e, à sua escolha, a implantação gratuita (100 €) ou um site Aevia Launch Essentiel gratuito, entregue depois do período de garantia, com 10 vagas por cidade e por setor ([condições da oferta](/pt/founder-offer)).

## Estimar seus minutos em quatro passos

1. **Conte as suas ligações** em uma semana normal, perdidas incluídas, no histórico de chamadas do celular.
2. **Fique com as que o agente vai atender**: todas no desvio permanente; caso contrário, só as não atendidas e as que encontram a linha ocupada.
3. **Estime a duração de uma ligação típica**: uma pergunta sobre horários é curta, uma reserva um pouco mais longa.
4. **Multiplique**: ligações por dia × duração × dias úteis do mês.

Exemplo, com hipóteses que você deve trocar pelos seus números: um salão de beleza recebe 15 ligações por dia, de 2 minutos cada, em 22 dias úteis. No desvio permanente, isso dá 15 × 2 × 22 = 660 minutos por mês: o plano Pro (800 minutos) deixa folga, o Growth (400 minutos) não basta.

Se o mesmo salão só desviar as ligações não atendidas e perder 6 por dia, a conta passa a 6 × 2 × 22 = 264 minutos: o Growth basta, o Starter (200 minutos) fica apertado. O modo de desvio pesa tanto quanto o volume de ligações.

## O que não deixar nas mãos de uma IA

- **Uma urgência**: um vazamento na casa do cliente de um encanador, um animal ferido em uma clínica veterinária. Configure palavras-chave de transferência para uma pessoa; uma emergência com risco de vida é assunto dos serviços de emergência, não da sua central.
- **Uma reclamação**: um cliente insatisfeito quer falar com alguém que possa decidir. O agente anota o número e o motivo, e uma pessoa retorna a ligação.
- **Um pagamento ou um reembolso**: não deixe um agente coletar número de cartão nem prometer uma cortesia.
- **Um orçamento que exige ver a obra ou o processo**: o agente marca o horário, não toma a decisão.

Quando uma pessoa precisa ficar do outro lado da linha, o nosso comparativo [central telefônica com IA ou secretariado telefônico](/pt/blog/standard-telephonique-ia-vs-secretariat-telephonique) ajuda a decidir. Para pedidos para viagem por telefone, veja [nosso artigo sobre pedidos com IA](/pt/blog/prise-commande-telephone-ia-restaurant).

## Grátis ou pago: como decidir

O grátis basta se você recebe poucas ligações, sobretudo de telemarketing, e se os seus clientes deixam recado sem problema e você retorna no mesmo dia. Uma secretária com IA paga se justifica quando as ligações chegam enquanto você não pode atender, quando fazem sempre as mesmas perguntas ou quando servem para reservar: uma ligação perdida pode então ser um horário que vai para outro lugar. Detalhamos esse raciocínio no [nosso artigo sobre ligações perdidas](/pt/blog/ne-plus-manquer-appels-clients-commerce).

Para ver o que o agente diria em nome do seu negócio, e como ele se conecta ao seu número atual, acesse [a página de central telefônica com IA do Aevia Inbox](https://inbox.aevia.services/pt-br/solutions/standard-telephonique-ia).`,
      faq: [
        {
          q: "Existe uma secretária eletrônica com IA realmente grátis?",
          a: "Não no sentido de um agente que responde perguntas e marca horários. O que é grátis é a caixa postal da operadora e o filtro de chamadas do iPhone ou do Pixel, que filtram sem ajudar o cliente.",
        },
        {
          q: "É preciso trocar de número para usar uma secretária com IA?",
          a: "Não. Você desvia o seu número para o agente, de forma permanente, quando não atende ou quando a linha está ocupada, pelos ajustes de chamadas do celular ou pela área do cliente da operadora. Uma linha de IA dedicada também é possível.",
        },
        {
          q: "O filtro de chamadas do iPhone funciona em francês?",
          a: "Sim: a Apple inclui o francês da França para esse recurso, e a Siri fala no idioma padrão do iPhone. Ele pede nome e motivo aos números desconhecidos, mas não responde às perguntas dos seus clientes.",
        },
        {
          q: "Quantos minutos é preciso prever?",
          a: "Multiplique as ligações por dia que o agente vai atender pela duração de uma ligação típica e pelo número de dias úteis. Por exemplo, 15 ligações de 2 minutos em 22 dias somam 660 minutos por mês.",
        },
        {
          q: "Quanto custa a secretária com IA do Aevia Inbox?",
          a: "Só voz, de 79 € por mês para 200 minutos a 999 € por mês para 4.000 minutos, mais uma taxa única de implantação de 100 €, sem fidelidade. Uma garantia de satisfação ou reembolso cobre os 14 dias seguintes ao primeiro pagamento.",
        },
        {
          q: "Uma secretária com IA consegue lidar com uma urgência ou um pagamento?",
          a: "Não. Ela transfere para uma pessoa com as palavras-chave que você escolher, e reclamações, pagamentos e reembolsos continuam sendo tratados por uma pessoa.",
        },
      ],
    },
  },
};
