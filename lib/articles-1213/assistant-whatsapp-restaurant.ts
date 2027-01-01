import type { BlogPost } from "../blog-posts";

/*
  Article pilier du 13/12/2026 — requête visée : « assistant IA WhatsApp
  restaurant » (en : « AI WhatsApp assistant for restaurants », es :
  « asistente IA de WhatsApp para restaurantes »).

  Il ne répète PAS les articles voisins, il y renvoie :
  - frais de Meta par message → commande-whatsapp-restaurant-cout-meta
    (sources Meta relues le 25/11/2026) ;
  - réservations Instagram/WhatsApp → reservations-restaurant-instagram-whatsapp ;
  - allergènes → agent-ia-restaurant-allergenes ;
  - application ou API → whatsapp-business-api-ou-application-difference.

  Faits Aevia, relus le 13/12/2026 :
  - prix, quotas « messages seuls », 100 € de mise en service, dollars hors
    zone euro, sans engagement, 14 jours satisfait ou remboursé : grille
    `INBOX_TARIFS` de lib/vs-content.ts = inbox.aevia.services/fr/pricing,
    CGV Inbox art. 6 ;
  - offre « Commerce fondateur » : CGV Inbox art. 6 (garantie portée à 30
    jours suivant le premier paiement ; UN avantage au choix : mise en
    service offerte OU site Aevia Launch jusqu'à Essentiel, livré après la
    garantie ; ni cumulable ni convertible) + décision du 2026-11-20 (10
    places par ville et par segment). PAS de prix garanti 12 mois : absent
    des CGV, retiré le 13/12/2026 ;
  - canaux (téléphone, WhatsApp, Instagram, Messenger, e-mail, chat du site) :
    skybot-inbox origin/main (connecteur Meta, webhooks Messenger, OAuth
    facebook-pages, Gmail/Microsoft/IMAP, webchat, voix) ;
  - réponses automatiques coupables canal par canal, numéro fourni à défaut
    de compte : page inbox.aevia.services/fr/solutions/whatsapp-business ;
  - langues de l'application : `LOCALES` de skybot-inbox-ui (fr, en, es,
    pt, pt-br).
  Aucun client, aucun résultat chiffré : il n'y en a pas à citer.
*/
export const ASSISTANT_WHATSAPP_RESTAURANT: BlogPost = {
  slug: "assistant-ia-whatsapp-restaurant",
  title: "Assistant IA WhatsApp pour restaurant : ce qu'il doit faire, ce qu'il ne doit jamais faire, et ce que ça coûte",
  metaTitle: "Assistant IA WhatsApp pour restaurant : rôle, limites, prix",
  metaDescription:
    "Ce qu'un assistant IA WhatsApp doit faire pour un restaurant, ce qu'il ne doit jamais faire, et ce qu'il coûte vraiment.",
  excerpt:
    "Réservations, commandes à emporter, horaires, allergènes : ce qu'un assistant IA branché sur le WhatsApp d'un restaurant peut prendre seul, ce qu'il doit toujours passer à l'équipe, les règles de WhatsApp à connaître, les prix d'Aevia Inbox et l'offre « Commerce fondateur » ouverte aux premiers restaurants.",
  date: "2026-12-13",
  readingTime: "7 min",
  category: "CRM & Support",
  content: `## À retenir en 30 secondes

- **Un assistant IA WhatsApp répond pour le restaurant quand personne ne peut le faire** : horaires, adresse, réservations, commandes à emporter, questions sur la carte.
- **Il ne devine jamais** : une table qu'il n'a pas, un plat absent de la carte ou une allergie sans liste écrite passent à une personne.
- **WhatsApp impose ses règles** : réponse libre pendant les 24 heures qui suivent le dernier message du client, API officielle obligatoire pour une IA.
- **Chez Aevia Inbox, les formules vont de 79 € à 999 € par mois**, et l'offre « Commerce fondateur » ouvre 10 places par ville aux premiers restaurants.

---

## Ce que l'assistant doit savoir faire

Un restaurant reçoit sur WhatsApp presque toujours les mêmes demandes. Voici ce qu'un bon assistant traite seul, à partir de ce que vous lui avez donné :

- **Les questions pratiques** : horaires, jours de fermeture, adresse, parking, terrasse.
- **La réservation** : date, heure, nombre de couverts, prénom et téléphone. Il ne confirme qu'une table réellement libre dans votre planning.
- **La commande à emporter** : uniquement les plats de votre carte, à vos prix, avec un récapitulatif relu au client et une heure de retrait.
- **La carte** : composition d'un plat, options végétariennes, plat du jour si vous le tenez à jour.
- **La langue du client** : un touriste qui écrit en anglais ou en espagnol reçoit une réponse dans sa langue.

Pour les réservations en particulier, voir aussi [notre guide des réservations par Instagram et WhatsApp](/fr/blog/reservations-restaurant-instagram-whatsapp).

## Ce qu'il doit toujours passer à l'équipe

- **Une allergie ou une intolérance**, tant que vous n'avez pas écrit la liste des allergènes plat par plat (voir [notre article sur les allergènes](/fr/blog/agent-ia-restaurant-allergenes)).
- **Un groupe, une privatisation, un événement** : le prix et la faisabilité se décident chez vous.
- **Une réclamation** : plat froid, attente, erreur de commande.
- **Un paiement ou un remboursement** : l'assistant ne promet aucun geste commercial.

## Assistant IA, chatbot à boutons ou application ?

| Solution | Ce qu'elle fait | Sa limite |
|---|---|---|
| Application WhatsApp Business | Message d'absence et réponses rapides que vous envoyez vous-même | Quelqu'un doit répondre à chaque message |
| Chatbot à boutons | Menus à choix fixes | Bloque dès que le client écrit une phrase libre |
| Assistant IA | Comprend la phrase du client et répond avec vos informations | Doit être cadré : carte, planning, règles écrites |

La différence entre un chatbot et un agent IA est détaillée dans [notre comparatif](/fr/blog/chatbot-vs-agent-ia-conversationnel-difference).

## Les règles de WhatsApp à connaître

- **API officielle** : à part l'agent de Meta, une IA ne se branche pas sur l'application du téléphone, il faut l'API WhatsApp Business de Meta. La différence est expliquée dans [notre guide](/fr/blog/whatsapp-business-api-ou-application-difference).
- **Fenêtre de 24 heures** : quand un client vous écrit, vous pouvez lui répondre librement pendant les 24 heures qui suivent son dernier message. Au-delà, ou pour écrire en premier, il faut un modèle de message validé par Meta.
- **Frais de Meta** : Meta facture certains messages selon sa propre grille, par pays et par catégorie. Nous les détaillons, sources à l'appui, dans [notre article sur la prise de commande WhatsApp](/fr/blog/commande-whatsapp-restaurant-cout-meta).

## Ce qu'Aevia Inbox fait aujourd'hui

- **Une seule boîte** pour WhatsApp, Instagram, Facebook Messenger, l'e-mail, le chat de votre site et le téléphone, sur une ligne IA dédiée.
- **Le même agent sur chaque canal**, avec les mêmes informations : carte, horaires, règles de la maison.
- **Les réponses automatiques se coupent canal par canal**, à tout moment, pour reprendre la main pendant le service.
- **Chaque réponse reste visible** dans l'historique de la conversation, et vous répondez dans le même fil.
- **Au téléphone**, l'agent vocal prend aussi les réservations et les commandes à emporter (voir [notre article sur la prise de commande par téléphone](/fr/blog/prise-commande-telephone-ia-restaurant)).

## Combien ça coûte

Les formules d'Aevia Inbox sont mensuelles, sans engagement, et ne dépendent que du volume inclus. En messages seuls :

- **Starter** : 79 € par mois, 2 000 messages.
- **Growth** : 99 € par mois, 4 000 messages.
- **Pro** : 199 € par mois, 8 000 messages.
- **Business** : 399 € par mois, 16 000 messages.
- **Scale** : 999 € par mois, 40 000 messages.

S'y ajoutent 100 € de mise en service unique. Les mêmes formules existent en voix ou en messages et voix, au même prix. Hors zone euro, le même montant est facturé en dollars. Une garantie satisfait ou remboursé couvre les 14 jours qui suivent le premier paiement. Tout le détail est sur la [page Tarifs](https://inbox.aevia.services/fr/pricing).

## L'offre « Commerce fondateur » pour les restaurants

Aevia ouvre aux premiers commerces une offre écrite dans les conditions générales de vente d'Aevia Inbox (article 6) :

- **Garantie portée à 30 jours** suivant le premier paiement, aux mêmes conditions que la garantie de 14 jours.
- **Un avantage au choix** : la mise en service offerte (100 €), ou un site Aevia Launch offert jusqu'à la formule Essentiel, livré une fois la garantie écoulée.
- **10 places par ville et par secteur** : une fois prises, l'offre s'arrête.

Les avantages ne se cumulent pas et ne s'échangent pas contre de l'argent. Les conditions complètes sont sur [la page de l'offre](/fr/founder-offer).

## Cinq questions à poser avant de choisir

1. L'assistant passe-t-il par l'API officielle de WhatsApp ?
2. Comment sait-il qu'une table est vraiment libre ?
3. Que fait-il face à une allergie que je n'ai pas documentée ?
4. Puis-je couper les réponses automatiques pendant le service ?
5. Les frais de Meta sont-ils compris dans votre prix, ou facturés en plus ?`,
  faq: [
    {
      q: "Un assistant IA peut-il prendre des réservations sur WhatsApp ?",
      a: "Oui, s'il connaît votre planning : il demande la date, l'heure, le nombre de couverts et un prénom, et ne confirme qu'une table réellement libre. Sinon, il transmet la demande à l'équipe.",
    },
    {
      q: "Faut-il changer de numéro WhatsApp ?",
      a: "Pas forcément : la connexion passe par l'inscription intégrée de Meta, qui relie votre compte WhatsApp Business. Sans compte, un numéro est fourni pendant la mise en service.",
    },
    {
      q: "Que fait l'assistant face à une allergie ?",
      a: "Sans liste des allergènes écrite par vous, il ne répond pas sur le fond et transmet la question à une personne de l'équipe.",
    },
    {
      q: "Combien coûte un assistant IA WhatsApp chez Aevia ?",
      a: "De 79 € à 999 € par mois selon le volume, plus 100 € de mise en service unique, sans engagement. Avec l'offre « Commerce fondateur », la mise en service peut être offerte.",
    },
    {
      q: "Qu'est-ce que l'offre « Commerce fondateur » ?",
      a: "Une offre réservée aux premiers commerces, 10 places par ville et par secteur : garantie de 30 jours et, au choix, la mise en service offerte ou un site Aevia Launch jusqu'à la formule Essentiel.",
    },
    {
      q: "Aevia fonctionne-t-il hors de France ?",
      a: "Oui. L'application Aevia Inbox existe en français, anglais, espagnol et portugais, l'agent répond dans la langue du client, et hors zone euro le même montant est facturé en dollars.",
    },
  ],
  i18n: {
    en: {
      title: "AI WhatsApp assistant for restaurants: what it must do, what it must never do, and what it costs",
      metaTitle: "AI WhatsApp assistant for restaurants: role, limits, cost",
      metaDescription:
        "What an AI WhatsApp assistant must do for a restaurant, what it must never do, and what it really costs.",
      excerpt:
        "Bookings, takeaway orders, opening hours, allergens: what an AI assistant connected to a restaurant's WhatsApp can handle alone, what it must always pass to the team, the WhatsApp rules to know, Aevia Inbox pricing and the “Commerce fondateur” (founding business) offer open to the first restaurants.",
      category: "CRM & Support",
      content: `## Key points in 30 seconds

- **An AI WhatsApp assistant answers for the restaurant when nobody can**: opening hours, address, bookings, takeaway orders, questions about the menu.
- **It never guesses**: a table it does not have, a dish missing from the menu or an allergy without a written list goes to a person.
- **WhatsApp sets its own rules**: free replies during the 24 hours after the customer's last message, and the official API is mandatory for an AI.
- **At Aevia Inbox, plans range from €79 to €999 per month**, and the “Commerce fondateur” offer opens 10 places per city to the first restaurants.

---

## What the assistant must be able to do

A restaurant gets almost the same requests on WhatsApp every day. Here is what a good assistant handles alone, from what you gave it:

- **Practical questions**: opening hours, closing days, address, parking, terrace.
- **Bookings**: date, time, number of guests, first name and phone number. It only confirms a table that is really free in your schedule.
- **Takeaway orders**: only the dishes on your menu, at your prices, with a summary read back to the customer and a pickup time.
- **The menu**: what goes into a dish, vegetarian options, the dish of the day if you keep it up to date.
- **The customer's language**: a tourist who writes in English or Spanish gets an answer in their language.

For bookings in particular, see also [our guide to bookings via Instagram and WhatsApp](/en/blog/reservations-restaurant-instagram-whatsapp).

## What it must always pass to the team

- **An allergy or intolerance**, as long as you have not written the allergen list dish by dish (see [our article on allergens](/en/blog/agent-ia-restaurant-allergenes)).
- **A group, a private booking, an event**: price and feasibility are decided by you.
- **A complaint**: cold food, waiting time, wrong order.
- **A payment or a refund**: the assistant never promises a goodwill gesture.

## AI assistant, button chatbot or app?

| Option | What it does | Its limit |
|---|---|---|
| WhatsApp Business app | Away message and quick replies that you send yourself | Someone has to answer every message |
| Button chatbot | Fixed-choice menus | Gets stuck as soon as the customer types a free sentence |
| AI assistant | Understands the customer's sentence and answers with your information | Needs a frame: menu, schedule, written rules |

The difference between a chatbot and an AI agent is detailed in [our comparison](/en/blog/chatbot-vs-agent-ia-conversationnel-difference).

## The WhatsApp rules to know

- **Official API**: apart from Meta's own agent, an AI does not plug into the phone app; it needs Meta's WhatsApp Business API. The difference is explained in [our guide](/en/blog/whatsapp-business-api-ou-application-difference).
- **24-hour window**: when a customer writes to you, you can reply freely during the 24 hours after their last message. Beyond that, or to write first, you need a message template approved by Meta.
- **Meta's fees**: Meta charges some messages according to its own rate card, by country and by category. We detail them, with sources, in [our article on taking orders over WhatsApp](/en/blog/commande-whatsapp-restaurant-cout-meta).

## What Aevia Inbox does today

- **A single inbox** for WhatsApp, Instagram, Facebook Messenger, email, your website chat and the phone, on a dedicated AI line.
- **The same agent on every channel**, with the same information: menu, opening hours, house rules.
- **Automatic replies can be switched off channel by channel**, at any time, to take back control during service.
- **Every reply stays visible** in the conversation history, and you answer in the same thread.
- **On the phone**, the voice agent also takes bookings and takeaway orders (see [our article on taking orders by phone](/en/blog/prise-commande-telephone-ia-restaurant)).

## What it costs

Aevia Inbox plans are monthly, with no commitment, and depend only on the included volume. Messages only:

- **Starter**: €79 per month, 2,000 messages.
- **Growth**: €99 per month, 4,000 messages.
- **Pro**: €199 per month, 8,000 messages.
- **Business**: €399 per month, 16,000 messages.
- **Scale**: €999 per month, 40,000 messages.

On top of that comes a one-time €100 setup fee. The same plans exist for voice or for messages plus voice, at the same price. Outside the euro zone, the same amount is billed in US dollars. A money-back guarantee covers the 14 days after the first payment. Full details are on the [Pricing page](https://inbox.aevia.services/en/pricing).

## The “Commerce fondateur” offer for restaurants

Aevia opens to its first businesses an offer written into the Aevia Inbox terms of sale (article 6):

- **Guarantee extended to 30 days** after the first payment, on the same terms as the 14-day guarantee.
- **One benefit of your choice**: free setup (€100), or a free Aevia Launch website up to the Essentiel plan, delivered once the guarantee period is over.
- **10 places per city and per sector**: once they are taken, the offer ends.

The benefits cannot be combined and cannot be exchanged for cash. The full terms are on [the offer page](/en/founder-offer).

## Five questions to ask before choosing

1. Does the assistant use the official WhatsApp API?
2. How does it know that a table is really free?
3. What does it do with an allergy I have not documented?
4. Can I switch off automatic replies during service?
5. Are Meta's fees included in your price, or billed on top?`,
      faq: [
        {
          q: "Can an AI assistant take bookings on WhatsApp?",
          a: "Yes, if it knows your schedule: it asks for the date, time, number of guests and a first name, and only confirms a table that is really free. Otherwise, it passes the request to the team.",
        },
        {
          q: "Do I need to change my WhatsApp number?",
          a: "Not necessarily: the connection goes through Meta's embedded signup, which links your WhatsApp Business account. Without an account, a number is provided during setup.",
        },
        {
          q: "What does the assistant do with an allergy?",
          a: "Without an allergen list written by you, it does not answer on the substance and passes the question to a person on the team.",
        },
        {
          q: "How much does an AI WhatsApp assistant cost at Aevia?",
          a: "From €79 to €999 per month depending on volume, plus a one-time €100 setup fee, with no commitment. With the “Commerce fondateur” offer, setup can be free.",
        },
        {
          q: "What is the “Commerce fondateur” offer?",
          a: "An offer reserved for the first businesses, 10 places per city and per sector: a 30-day guarantee and either free setup or an Aevia Launch website up to the Essentiel plan.",
        },
        {
          q: "Does Aevia work outside France?",
          a: "Yes. The Aevia Inbox app is available in French, English, Spanish and Portuguese, the agent answers in the customer's language, and outside the euro zone the same amount is billed in US dollars.",
        },
      ],
    },
    es: {
      title: "Asistente IA de WhatsApp para restaurantes: qué debe hacer, qué no debe hacer nunca y cuánto cuesta",
      metaTitle: "Asistente IA de WhatsApp para restaurantes: tareas y precio",
      metaDescription:
        "Qué debe hacer un asistente IA de WhatsApp para un restaurante, qué no debe hacer nunca y cuánto cuesta de verdad.",
      excerpt:
        "Reservas, pedidos para llevar, horarios, alérgenos: lo que un asistente IA conectado al WhatsApp de un restaurante puede resolver solo, lo que siempre debe pasar al equipo, las reglas de WhatsApp que hay que conocer, los precios de Aevia Inbox y la oferta «Commerce fondateur» (comercio fundador) abierta a los primeros restaurantes.",
      category: "CRM y Soporte",
      content: `## Lo esencial en 30 segundos

- **Un asistente IA de WhatsApp responde por el restaurante cuando nadie puede hacerlo**: horarios, dirección, reservas, pedidos para llevar, preguntas sobre la carta.
- **Nunca adivina**: una mesa que no tiene, un plato que no está en la carta o una alergia sin lista escrita pasan a una persona.
- **WhatsApp impone sus reglas**: respuesta libre durante las 24 horas siguientes al último mensaje del cliente, y la API oficial es obligatoria para una IA.
- **En Aevia Inbox, los planes van de 79 € a 999 € al mes**, y la oferta «Commerce fondateur» abre 10 plazas por ciudad a los primeros restaurantes.

---

## Lo que el asistente debe saber hacer

Un restaurante recibe por WhatsApp casi siempre las mismas peticiones. Esto es lo que un buen asistente resuelve solo, a partir de lo que le has dado:

- **Las preguntas prácticas**: horarios, días de cierre, dirección, aparcamiento, terraza.
- **La reserva**: fecha, hora, número de comensales, nombre y teléfono. Solo confirma una mesa realmente libre en tu planificación.
- **El pedido para llevar**: solo los platos de tu carta, a tus precios, con un resumen leído al cliente y una hora de recogida.
- **La carta**: composición de un plato, opciones vegetarianas, plato del día si lo mantienes al día.
- **El idioma del cliente**: un turista que escribe en inglés o en español recibe una respuesta en su idioma.

Para las reservas en particular, consulta también [nuestra guía de reservas por Instagram y WhatsApp](/es/blog/reservations-restaurant-instagram-whatsapp).

## Lo que siempre debe pasar al equipo

- **Una alergia o una intolerancia**, mientras no hayas escrito la lista de alérgenos plato por plato (consulta [nuestro artículo sobre los alérgenos](/es/blog/agent-ia-restaurant-allergenes)).
- **Un grupo, un evento privado, una celebración**: el precio y la viabilidad los decides tú.
- **Una reclamación**: plato frío, espera, error en el pedido.
- **Un pago o un reembolso**: el asistente no promete ningún gesto comercial.

## ¿Asistente IA, chatbot de botones o aplicación?

| Solución | Lo que hace | Su límite |
|---|---|---|
| Aplicación WhatsApp Business | Mensaje de ausencia y respuestas rápidas que envías tú mismo | Alguien tiene que responder a cada mensaje |
| Chatbot de botones | Menús de opciones fijas | Se bloquea en cuanto el cliente escribe una frase libre |
| Asistente IA | Entiende la frase del cliente y responde con tu información | Necesita un marco: carta, planificación, reglas escritas |

La diferencia entre un chatbot y un agente IA se explica en [nuestra comparativa](/es/blog/chatbot-vs-agent-ia-conversationnel-difference).

## Las reglas de WhatsApp que hay que conocer

- **API oficial**: aparte del agente de Meta, una IA no se conecta a la aplicación del teléfono, necesita la API de WhatsApp Business de Meta. La diferencia se explica en [nuestra guía](/es/blog/whatsapp-business-api-ou-application-difference).
- **Ventana de 24 horas**: cuando un cliente te escribe, puedes responderle libremente durante las 24 horas siguientes a su último mensaje. Pasado ese plazo, o para escribir tú primero, necesitas una plantilla de mensaje aprobada por Meta.
- **Tarifas de Meta**: Meta cobra algunos mensajes según su propia tarifa, por país y por categoría. Las detallamos, con fuentes, en [nuestro artículo sobre los pedidos por WhatsApp](/es/blog/commande-whatsapp-restaurant-cout-meta).

## Lo que Aevia Inbox hace hoy

- **Una sola bandeja** para WhatsApp, Instagram, Facebook Messenger, el correo, el chat de tu web y el teléfono, en una línea IA dedicada.
- **El mismo agente en cada canal**, con la misma información: carta, horarios, normas de la casa.
- **Las respuestas automáticas se desactivan canal por canal**, en cualquier momento, para retomar el control durante el servicio.
- **Cada respuesta queda visible** en el historial de la conversación, y respondes en el mismo hilo.
- **Por teléfono**, el agente de voz también toma reservas y pedidos para llevar (consulta [nuestro artículo sobre los pedidos por teléfono](/es/blog/prise-commande-telephone-ia-restaurant)).

## Cuánto cuesta

Los planes de Aevia Inbox son mensuales, sin permanencia, y solo dependen del volumen incluido. Solo mensajes:

- **Starter**: 79 € al mes, 2.000 mensajes.
- **Growth**: 99 € al mes, 4.000 mensajes.
- **Pro**: 199 € al mes, 8.000 mensajes.
- **Business**: 399 € al mes, 16.000 mensajes.
- **Scale**: 999 € al mes, 40.000 mensajes.

A esto se suma una cuota única de puesta en marcha de 100 €. Los mismos planes existen en voz o en mensajes y voz, al mismo precio. Fuera de la zona euro, se factura el mismo importe en dólares. Una garantía de reembolso cubre los 14 días siguientes al primer pago. Todos los detalles están en la [página de precios](https://inbox.aevia.services/es/pricing).

## La oferta «Commerce fondateur» para restaurantes

Aevia abre a sus primeros comercios una oferta escrita en las condiciones generales de venta de Aevia Inbox (artículo 6):

- **Garantía ampliada a 30 días** tras el primer pago, en las mismas condiciones que la garantía de 14 días.
- **Una ventaja a elegir**: la puesta en marcha gratuita (100 €), o una web Aevia Launch gratuita hasta el plan Essentiel, entregada una vez terminado el periodo de garantía.
- **10 plazas por ciudad y por sector**: cuando se ocupan, la oferta termina.

Las ventajas no se acumulan ni se cambian por dinero. Las condiciones completas están en [la página de la oferta](/es/founder-offer).

## Cinco preguntas antes de elegir

1. ¿El asistente usa la API oficial de WhatsApp?
2. ¿Cómo sabe que una mesa está realmente libre?
3. ¿Qué hace ante una alergia que no he documentado?
4. ¿Puedo desactivar las respuestas automáticas durante el servicio?
5. ¿Las tarifas de Meta están incluidas en tu precio o se cobran aparte?`,
      faq: [
        {
          q: "¿Puede un asistente IA tomar reservas por WhatsApp?",
          a: "Sí, si conoce tu planificación: pide la fecha, la hora, el número de comensales y un nombre, y solo confirma una mesa realmente libre. Si no, pasa la petición al equipo.",
        },
        {
          q: "¿Hay que cambiar de número de WhatsApp?",
          a: "No necesariamente: la conexión pasa por el registro integrado de Meta, que vincula tu cuenta de WhatsApp Business. Sin cuenta, se proporciona un número durante la puesta en marcha.",
        },
        {
          q: "¿Qué hace el asistente ante una alergia?",
          a: "Sin una lista de alérgenos escrita por ti, no responde sobre el fondo y pasa la pregunta a una persona del equipo.",
        },
        {
          q: "¿Cuánto cuesta un asistente IA de WhatsApp en Aevia?",
          a: "De 79 € a 999 € al mes según el volumen, más una cuota única de puesta en marcha de 100 €, sin permanencia. Con la oferta «Commerce fondateur», la puesta en marcha puede ser gratuita.",
        },
        {
          q: "¿Qué es la oferta «Commerce fondateur»?",
          a: "Una oferta reservada a los primeros comercios, 10 plazas por ciudad y por sector: garantía de 30 días y, a elegir, la puesta en marcha gratuita o una web Aevia Launch hasta el plan Essentiel.",
        },
        {
          q: "¿Aevia funciona fuera de Francia?",
          a: "Sí. La aplicación Aevia Inbox está disponible en francés, inglés, español y portugués, el agente responde en el idioma del cliente y, fuera de la zona euro, se factura el mismo importe en dólares.",
        },
      ],
    },
    de: {
      title: "KI-Assistent für WhatsApp im Restaurant: was er tun muss, was er nie tun darf und was er kostet",
      metaTitle: "WhatsApp-KI-Assistent fürs Restaurant: Aufgaben und Kosten",
      metaDescription:
        "Was ein KI-Assistent auf WhatsApp für ein Restaurant tun muss, was er nie tun darf und was er wirklich kostet.",
      excerpt:
        "Reservierungen, Bestellungen zum Mitnehmen, Öffnungszeiten, Allergene: was ein KI-Assistent am WhatsApp eines Restaurants allein erledigen kann, was er immer an das Team weitergeben muss, die WhatsApp-Regeln, die Preise von Aevia Inbox und das Angebot „Commerce fondateur“ (Gründungsbetrieb) für die ersten Restaurants.",
      category: "CRM & Support",
      content: `## Das Wichtigste in 30 Sekunden

- **Ein KI-Assistent für WhatsApp antwortet für das Restaurant, wenn niemand Zeit hat**: Öffnungszeiten, Adresse, Reservierungen, Bestellungen zum Mitnehmen, Fragen zur Speisekarte.
- **Er rät nie**: ein Tisch, den er nicht hat, ein Gericht, das nicht auf der Karte steht, oder eine Allergie ohne schriftliche Liste gehen an einen Menschen.
- **WhatsApp hat eigene Regeln**: freie Antworten während der 24 Stunden nach der letzten Nachricht des Gastes, und für eine KI ist die offizielle API Pflicht.
- **Bei Aevia Inbox reichen die Tarife von 79 € bis 999 € pro Monat**, und das Angebot „Commerce fondateur“ öffnet den ersten Restaurants 10 Plätze pro Stadt.

---

## Was der Assistent können muss

Ein Restaurant bekommt über WhatsApp fast immer dieselben Anfragen. Das erledigt ein guter Assistent allein, auf Grundlage dessen, was Sie ihm gegeben haben:

- **Praktische Fragen**: Öffnungszeiten, Ruhetage, Adresse, Parkplatz, Terrasse.
- **Die Reservierung**: Datum, Uhrzeit, Anzahl der Gäste, Vorname und Telefonnummer. Er bestätigt nur einen Tisch, der in Ihrem Plan wirklich frei ist.
- **Die Bestellung zum Mitnehmen**: nur Gerichte Ihrer Karte, zu Ihren Preisen, mit einer Zusammenfassung, die dem Gast vorgelesen wird, und einer Abholzeit.
- **Die Speisekarte**: Zutaten eines Gerichts, vegetarische Optionen, das Tagesgericht, wenn Sie es aktuell halten.
- **Die Sprache des Gastes**: Ein Tourist, der auf Englisch oder Spanisch schreibt, erhält eine Antwort in seiner Sprache.

Speziell zu Reservierungen lesen Sie auch [unseren Leitfaden zu Reservierungen über Instagram und WhatsApp](/de/blog/reservations-restaurant-instagram-whatsapp).

## Was er immer an das Team weitergeben muss

- **Eine Allergie oder Unverträglichkeit**, solange Sie die Allergenliste nicht Gericht für Gericht aufgeschrieben haben (siehe [unseren Artikel zu Allergenen](/de/blog/agent-ia-restaurant-allergenes)).
- **Eine Gruppe, eine geschlossene Gesellschaft, eine Veranstaltung**: Preis und Machbarkeit entscheiden Sie.
- **Eine Reklamation**: kaltes Essen, Wartezeit, falsche Bestellung.
- **Eine Zahlung oder Erstattung**: Der Assistent verspricht keine Kulanz.

## KI-Assistent, Button-Chatbot oder App?

| Lösung | Was sie tut | Ihre Grenze |
|---|---|---|
| WhatsApp-Business-App | Abwesenheitsnachricht und Schnellantworten, die Sie selbst senden | Jemand muss jede Nachricht beantworten |
| Button-Chatbot | Menüs mit festen Auswahlmöglichkeiten | Bleibt hängen, sobald der Gast einen freien Satz schreibt |
| KI-Assistent | Versteht den Satz des Gastes und antwortet mit Ihren Informationen | Braucht einen Rahmen: Karte, Plan, schriftliche Regeln |

Den Unterschied zwischen einem Chatbot und einem KI-Agenten erklärt [unser Vergleich](/de/blog/chatbot-vs-agent-ia-conversationnel-difference).

## Die WhatsApp-Regeln, die Sie kennen sollten

- **Offizielle API**: Abgesehen vom Agenten von Meta wird eine KI nicht an die App auf dem Telefon angeschlossen, sie braucht die WhatsApp Business API von Meta. Den Unterschied erklärt [unser Leitfaden](/de/blog/whatsapp-business-api-ou-application-difference).
- **24-Stunden-Fenster**: Wenn ein Gast Ihnen schreibt, können Sie während der 24 Stunden nach seiner letzten Nachricht frei antworten. Danach, oder um zuerst zu schreiben, brauchen Sie eine von Meta genehmigte Nachrichtenvorlage.
- **Gebühren von Meta**: Meta berechnet manche Nachrichten nach eigener Preisliste, je Land und Kategorie. Wir beschreiben sie mit Quellen in [unserem Artikel über Bestellungen per WhatsApp](/de/blog/commande-whatsapp-restaurant-cout-meta).

## Was Aevia Inbox heute macht

- **Ein einziger Posteingang** für WhatsApp, Instagram, Facebook Messenger, E-Mail, den Chat Ihrer Website und das Telefon, auf einer eigenen KI-Leitung.
- **Derselbe Agent auf jedem Kanal**, mit denselben Informationen: Karte, Öffnungszeiten, Hausregeln.
- **Automatische Antworten lassen sich Kanal für Kanal abschalten**, jederzeit, um während des Service selbst zu übernehmen.
- **Jede Antwort bleibt sichtbar** im Verlauf der Unterhaltung, und Sie antworten im selben Faden.
- **Am Telefon** nimmt der Sprachagent ebenfalls Reservierungen und Bestellungen zum Mitnehmen an (siehe [unseren Artikel über Bestellungen per Telefon](/de/blog/prise-commande-telephone-ia-restaurant)).

## Was es kostet

Die Tarife von Aevia Inbox sind monatlich, ohne Mindestlaufzeit, und hängen nur vom enthaltenen Volumen ab. Nur Nachrichten:

- **Starter**: 79 € pro Monat, 2.000 Nachrichten.
- **Growth**: 99 € pro Monat, 4.000 Nachrichten.
- **Pro**: 199 € pro Monat, 8.000 Nachrichten.
- **Business**: 399 € pro Monat, 16.000 Nachrichten.
- **Scale**: 999 € pro Monat, 40.000 Nachrichten.

Dazu kommt eine einmalige Einrichtungsgebühr von 100 €. Dieselben Tarife gibt es für Sprache oder für Nachrichten und Sprache, zum selben Preis. Außerhalb der Eurozone wird derselbe Betrag in US-Dollar berechnet. Eine Geld-zurück-Garantie gilt für die 14 Tage nach der ersten Zahlung. Alle Details stehen auf der [Preisseite](https://inbox.aevia.services/en/pricing).

## Das Angebot „Commerce fondateur“ für Restaurants

Aevia öffnet seinen ersten Betrieben ein Angebot, das in den Allgemeinen Geschäftsbedingungen von Aevia Inbox steht (Artikel 6):

- **Garantie verlängert auf 30 Tage** nach der ersten Zahlung, zu denselben Bedingungen wie die 14-Tage-Garantie.
- **Ein Vorteil nach Wahl**: kostenlose Einrichtung (100 €) oder eine kostenlose Aevia-Launch-Website bis zum Tarif Essentiel, geliefert nach Ablauf der Garantiezeit.
- **10 Plätze pro Stadt und Branche**: Sind sie vergeben, endet das Angebot.

Die Vorteile sind nicht kombinierbar und nicht in Geld umtauschbar. Die vollständigen Bedingungen stehen auf [der Angebotsseite](/de/founder-offer).

## Fünf Fragen vor der Wahl

1. Nutzt der Assistent die offizielle WhatsApp-API?
2. Woher weiß er, dass ein Tisch wirklich frei ist?
3. Was tut er bei einer Allergie, die ich nicht dokumentiert habe?
4. Kann ich automatische Antworten während des Service abschalten?
5. Sind die Gebühren von Meta in Ihrem Preis enthalten oder kommen sie hinzu?`,
      faq: [
        {
          q: "Kann ein KI-Assistent Reservierungen über WhatsApp annehmen?",
          a: "Ja, wenn er Ihren Plan kennt: Er fragt nach Datum, Uhrzeit, Anzahl der Gäste und einem Vornamen und bestätigt nur einen Tisch, der wirklich frei ist. Sonst gibt er die Anfrage an das Team weiter.",
        },
        {
          q: "Muss ich meine WhatsApp-Nummer wechseln?",
          a: "Nicht unbedingt: Die Verbindung läuft über die eingebettete Registrierung von Meta, die Ihr WhatsApp-Business-Konto verknüpft. Ohne Konto wird bei der Einrichtung eine Nummer bereitgestellt.",
        },
        {
          q: "Was tut der Assistent bei einer Allergie?",
          a: "Ohne eine von Ihnen geschriebene Allergenliste antwortet er nicht inhaltlich und gibt die Frage an eine Person im Team weiter.",
        },
        {
          q: "Was kostet ein KI-Assistent für WhatsApp bei Aevia?",
          a: "Von 79 € bis 999 € pro Monat je nach Volumen, zuzüglich einer einmaligen Einrichtungsgebühr von 100 €, ohne Mindestlaufzeit. Mit dem Angebot „Commerce fondateur“ kann die Einrichtung kostenlos sein.",
        },
        {
          q: "Was ist das Angebot „Commerce fondateur“?",
          a: "Ein Angebot für die ersten Betriebe, 10 Plätze pro Stadt und Branche: 30 Tage Garantie und nach Wahl die kostenlose Einrichtung oder eine Aevia-Launch-Website bis zum Tarif Essentiel.",
        },
        {
          q: "Funktioniert Aevia auch außerhalb Frankreichs?",
          a: "Ja. Die App Aevia Inbox gibt es auf Französisch, Englisch, Spanisch und Portugiesisch, der Agent antwortet in der Sprache des Gastes, und außerhalb der Eurozone wird derselbe Betrag in US-Dollar berechnet.",
        },
      ],
    },
    pt: {
      title: "Assistente de IA no WhatsApp para restaurantes: o que ele deve fazer, o que nunca deve fazer e quanto custa",
      metaTitle: "Assistente de IA no WhatsApp para restaurante: papel e preço",
      metaDescription:
        "O que um assistente de IA no WhatsApp deve fazer por um restaurante, o que nunca deve fazer e quanto custa de verdade.",
      excerpt:
        "Reservas, pedidos para viagem, horários, alérgenos: o que um assistente de IA conectado ao WhatsApp de um restaurante resolve sozinho, o que ele sempre deve passar para a equipe, as regras do WhatsApp, os preços do Aevia Inbox e a oferta “Commerce fondateur” (comércio fundador) aberta aos primeiros restaurantes.",
      category: "CRM e Suporte",
      content: `## O essencial em 30 segundos

- **Um assistente de IA no WhatsApp responde pelo restaurante quando ninguém pode**: horários, endereço, reservas, pedidos para viagem, perguntas sobre o cardápio.
- **Ele nunca adivinha**: uma mesa que ele não tem, um prato fora do cardápio ou uma alergia sem lista escrita vão para uma pessoa.
- **O WhatsApp tem suas regras**: resposta livre durante as 24 horas seguintes à última mensagem do cliente, e a API oficial é obrigatória para uma IA.
- **No Aevia Inbox, os planos vão de 79 € a 999 € por mês**, e a oferta “Commerce fondateur” abre 10 vagas por cidade para os primeiros restaurantes.

---

## O que o assistente precisa saber fazer

Um restaurante recebe pelo WhatsApp quase sempre os mesmos pedidos. Veja o que um bom assistente resolve sozinho, a partir do que você passou para ele:

- **As perguntas práticas**: horários, dias de folga, endereço, estacionamento, área externa.
- **A reserva**: data, horário, número de pessoas, nome e telefone. Ele só confirma uma mesa realmente livre na sua agenda.
- **O pedido para viagem**: só os pratos do seu cardápio, pelos seus preços, com um resumo lido para o cliente e um horário de retirada.
- **O cardápio**: ingredientes de um prato, opções vegetarianas, prato do dia se você o mantém atualizado.
- **O idioma do cliente**: um turista que escreve em inglês ou em espanhol recebe a resposta no idioma dele.

Sobre reservas em particular, veja também [nosso guia de reservas pelo Instagram e pelo WhatsApp](/pt/blog/reservations-restaurant-instagram-whatsapp).

## O que ele sempre deve passar para a equipe

- **Uma alergia ou intolerância**, enquanto você não tiver escrito a lista de alérgenos prato por prato (veja [nosso artigo sobre alérgenos](/pt/blog/agent-ia-restaurant-allergenes)).
- **Um grupo, um evento fechado, uma comemoração**: o preço e a viabilidade são decididos por você.
- **Uma reclamação**: prato frio, demora, pedido errado.
- **Um pagamento ou reembolso**: o assistente não promete nenhuma cortesia.

## Assistente de IA, chatbot de botões ou aplicativo?

| Solução | O que ela faz | O limite dela |
|---|---|---|
| Aplicativo WhatsApp Business | Mensagem de ausência e respostas rápidas que você mesmo envia | Alguém precisa responder a cada mensagem |
| Chatbot de botões | Menus de opções fixas | Trava assim que o cliente escreve uma frase livre |
| Assistente de IA | Entende a frase do cliente e responde com as suas informações | Precisa de um enquadramento: cardápio, agenda, regras escritas |

A diferença entre um chatbot e um agente de IA está explicada no [nosso comparativo](/pt/blog/chatbot-vs-agent-ia-conversationnel-difference).

## As regras do WhatsApp que você precisa conhecer

- **API oficial**: fora o agente da Meta, uma IA não se conecta ao aplicativo do celular, ela precisa da API do WhatsApp Business da Meta. A diferença está explicada no [nosso guia](/pt/blog/whatsapp-business-api-ou-application-difference).
- **Janela de 24 horas**: quando um cliente escreve para você, é possível responder livremente durante as 24 horas seguintes à última mensagem dele. Depois disso, ou para escrever primeiro, é preciso um modelo de mensagem aprovado pela Meta.
- **Tarifas da Meta**: a Meta cobra algumas mensagens de acordo com a própria tabela, por país e por categoria. Nós as detalhamos, com fontes, no [nosso artigo sobre pedidos pelo WhatsApp](/pt/blog/commande-whatsapp-restaurant-cout-meta).

## O que o Aevia Inbox faz hoje

- **Uma única caixa de entrada** para WhatsApp, Instagram, Facebook Messenger, e-mail, o chat do seu site e o telefone, em uma linha de IA dedicada.
- **O mesmo agente em cada canal**, com as mesmas informações: cardápio, horários, regras da casa.
- **As respostas automáticas podem ser desligadas canal por canal**, a qualquer momento, para retomar o controle durante o serviço.
- **Cada resposta fica visível** no histórico da conversa, e você responde na mesma conversa.
- **Por telefone**, o agente de voz também recebe reservas e pedidos para viagem (veja [nosso artigo sobre pedidos por telefone](/pt/blog/prise-commande-telephone-ia-restaurant)).

## Quanto custa

Os planos do Aevia Inbox são mensais, sem fidelidade, e dependem apenas do volume incluído. Só mensagens:

- **Starter**: 79 € por mês, 2.000 mensagens.
- **Growth**: 99 € por mês, 4.000 mensagens.
- **Pro**: 199 € por mês, 8.000 mensagens.
- **Business**: 399 € por mês, 16.000 mensagens.
- **Scale**: 999 € por mês, 40.000 mensagens.

Soma-se uma taxa única de implantação de 100 €. Os mesmos planos existem para voz ou para mensagens e voz, pelo mesmo preço. Fora da zona do euro, o mesmo valor é cobrado em dólares. Uma garantia de satisfação ou reembolso cobre os 14 dias seguintes ao primeiro pagamento. Todos os detalhes estão na [página de preços](https://inbox.aevia.services/pt-br/pricing).

## A oferta “Commerce fondateur” para restaurantes

A Aevia abre aos seus primeiros comércios uma oferta escrita nas condições gerais de venda do Aevia Inbox (artigo 6):

- **Garantia ampliada para 30 dias** após o primeiro pagamento, nas mesmas condições da garantia de 14 dias.
- **Uma vantagem à sua escolha**: a implantação gratuita (100 €), ou um site Aevia Launch gratuito até o plano Essentiel, entregue depois do período de garantia.
- **10 vagas por cidade e por setor**: quando acabam, a oferta termina.

As vantagens não são cumulativas e não podem ser trocadas por dinheiro. As condições completas estão na [página da oferta](/pt/founder-offer).

## Cinco perguntas antes de escolher

1. O assistente usa a API oficial do WhatsApp?
2. Como ele sabe que uma mesa está realmente livre?
3. O que ele faz diante de uma alergia que eu não documentei?
4. Posso desligar as respostas automáticas durante o serviço?
5. As tarifas da Meta estão incluídas no seu preço ou são cobradas à parte?`,
      faq: [
        {
          q: "Um assistente de IA consegue receber reservas pelo WhatsApp?",
          a: "Sim, se ele conhece a sua agenda: pede a data, o horário, o número de pessoas e um nome, e só confirma uma mesa realmente livre. Caso contrário, passa o pedido para a equipe.",
        },
        {
          q: "É preciso trocar de número de WhatsApp?",
          a: "Não necessariamente: a conexão passa pelo cadastro integrado da Meta, que vincula a sua conta do WhatsApp Business. Sem conta, um número é fornecido durante a implantação.",
        },
        {
          q: "O que o assistente faz diante de uma alergia?",
          a: "Sem uma lista de alérgenos escrita por você, ele não responde sobre o conteúdo e passa a pergunta para uma pessoa da equipe.",
        },
        {
          q: "Quanto custa um assistente de IA no WhatsApp na Aevia?",
          a: "De 79 € a 999 € por mês, conforme o volume, mais uma taxa única de implantação de 100 €, sem fidelidade. Com a oferta “Commerce fondateur”, a implantação pode ser gratuita.",
        },
        {
          q: "O que é a oferta “Commerce fondateur”?",
          a: "Uma oferta reservada aos primeiros comércios, 10 vagas por cidade e por setor: garantia de 30 dias e, à sua escolha, a implantação gratuita ou um site Aevia Launch até o plano Essentiel.",
        },
        {
          q: "A Aevia funciona fora da França?",
          a: "Sim. O aplicativo Aevia Inbox está disponível em francês, inglês, espanhol e português, o agente responde no idioma do cliente e, fora da zona do euro, o mesmo valor é cobrado em dólares.",
        },
      ],
    },
  },
};
