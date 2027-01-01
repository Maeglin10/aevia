import type { BlogPost } from "../blog-posts";

/*
  Guide du 31/12/2026 — requête visée : « meta business agent » (whatsapp,
  prix, gratuit, activer, désactiver), relevée le 31/12 dans la saisie
  semi-automatique de Google en fr, es, en, pt et de. Aucun article du blog ne
  la traitait.

  Sources officielles, lues le 31/12/2026 :
  - tarif de la plateforme (2,00 $ par million de tokens, 4 à 5 cents par
    message, facturé depuis le 1er août 2026) : page « Upcoming pricing
    updates for Meta Business Agent, service and utility messages » ;
  - 1 000 messages de service gratuits par mois et par numéro : page
    « Pricing on the WhatsApp Business Platform » ;
  - secteurs exclus, éligibilité : page « Meta Business Agent », Overview ;
  - ce que l'agent lit, transfert à une personne : page « Capabilities » ;
  - limite gratuite de l'application, Meta One : faq.whatsapp.com/2112106596314330 ;
  - activation : /1153795669452207 ; pause et suppression (Android) :
    /1326310392254030 ; effets de bord, données, message au client :
    /291930066973116 ; calendrier : page d'aide « Connecter et gérer votre
    compte de calendrier avec Meta Business Agent » (adresse non relevée).

  Non établi, donc non écrit : la liste des pays ouverts, le prix d'un forfait
  Meta One, le nombre exact de messages gratuits dans l'application.

  Faits Aevia : INBOX_TARIFS (lib/vs-content.ts) = inbox.aevia.services/fr/pricing.
*/
export const META_BUSINESS_AGENT: BlogPost = {
  slug: "meta-business-agent-whatsapp",
  title: "Meta Business Agent sur WhatsApp : prix, activation, désactivation, et quand il ne suffit pas",
  metaTitle: "Meta Business Agent WhatsApp : prix, activer, désactiver",
  metaDescription:
    "L'agent IA de Meta pour WhatsApp Business : est-il gratuit, combien il coûte, comment l'activer ou le couper, et ses limites. Sources officielles.",
  excerpt:
    "Meta propose son propre agent IA dans WhatsApp Business. Ce qu'il coûte, comment l'activer, le mettre en pause ou le supprimer, ce qu'il change dans votre application, et dans quels cas un autre outil est plus adapté.",
  date: "2026-12-31",
  readingTime: "7 min",
  category: "CRM & Support",
  content: `Meta Business Agent est l'agent IA de Meta qui répond à vos clients sur WhatsApp, Instagram et Messenger. Dans l'application WhatsApp Business, il est gratuit jusqu'à une limite d'utilisation ; sur la plateforme WhatsApp Business (l'API), Meta le facture environ 4 à 5 cents de dollar par message. Il n'est pas encore ouvert à toutes les entreprises ni dans tous les pays.

## À retenir en 30 secondes

- **Deux versions portent le même nom** : l'une se règle dans l'application du téléphone, l'autre sur la plateforme technique utilisée par les logiciels.
- **Pour l'activer dans l'application** : onglet **Outils**, puis **Agent IA**. Si l'option n'apparaît pas, votre entreprise n'y a pas encore accès.
- **Pour l'arrêter** : **Outils**, **Meta Business Agent**, **Paramètres de réponse**, **Déconnecter l'IA**, puis la pause ou la suppression.
- **C'est souvent le choix le moins cher** si vos clients n'écrivent que sur WhatsApp. Il ne couvre ni votre téléphone fixe, ni vos e-mails, ni le chat de votre site.

---

## Combien coûte Meta Business Agent

| Version | Ce que Meta facture | Source |
|---|---|---|
| Application WhatsApp Business | Gratuit jusqu'à une limite ; ensuite, attendre qu'elle se réinitialise ou prendre un forfait Meta One là où il existe | [Aide WhatsApp](https://faq.whatsapp.com/2112106596314330) |
| Plateforme WhatsApp Business (API) | 2,00 $ par million de tokens, soit environ 4 à 5 cents par message, livraison comprise | [Tarifs Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/) |

Trois précisions utiles :

- **La limite gratuite de l'application n'est pas chiffrée** sur la page d'aide de WhatsApp. Pour savoir ce qui vous est proposé, ouvrez **Paramètres**, puis **Abonnements** dans l'application.
- **Sur la plateforme, tout est facturé dès le premier message** depuis le 1er août 2026. Meta donne deux exemples : 16 à 20 cents pour une question simple en 4 messages, 40 à 50 cents pour un échange de 10 messages.
- **Un agent d'un autre éditeur est facturé autrement** : vous payez l'éditeur, et Meta compte ses réponses comme des messages de service. Les 1 000 premiers de chaque mois sont gratuits par numéro ([source : Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)).

## Qui peut l'utiliser

L'aide de WhatsApp parle d'un service disponible « dans certains pays et uniquement pour certaines entreprises », avec une liste d'attente qui ne garantit pas l'accès. La langue de l'agent dépend du numéro de téléphone de l'entreprise, et toutes les langues ne sont pas prises en charge.

Sur la plateforme, Meta exclut plusieurs secteurs : finance, administrations, **santé**, alcool, jeux d'argent, médicaments sans ordonnance et services matrimoniaux ([source : Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)). Un cabinet dentaire ou un kinésithérapeute n'y a donc pas droit.

## Activer l'agent dans l'application

1. Ouvrez l'onglet **Outils**, puis **Agent IA** ([source : WhatsApp](https://faq.whatsapp.com/1153795669452207)).
2. Touchez **Continuer**, puis **Accepter**, et suivez les étapes.
3. Donnez-lui vos informations : site, catalogue, horaires, adresse, règles de la maison.
4. Dans **Votre agent IA**, puis **Réponses de l'IA**, choisissez à qui il répond : toutes les nouvelles discussions, seulement les numéros absents de vos contacts, ou seulement les clients venus d'une publicité.
5. Testez-le avec de vraies questions de clients avant de le laisser répondre seul.

### Ce que l'activation change

La page d'aide de WhatsApp signale plusieurs effets que l'on découvre souvent trop tard ([source](https://faq.whatsapp.com/291930066973116)) :

- **Vos appareils connectés sont déconnectés.** La plupart peuvent être reliés de nouveau, sauf WhatsApp pour Windows et les tablettes Android.
- **Les messages d'accueil et d'absence, les listes de diffusion et les messages éphémères** peuvent ne plus fonctionner tant que l'agent est connecté.
- **Meta reçoit les messages** des discussions où l'agent est présent, y compris quand il est en pause. Le partage s'arrête quand vous le supprimez.
- **Le client est prévenu** qu'une IA de Meta reçoit les messages et rédige les réponses.

## Mettre en pause ou désactiver l'agent

Cela se fait sur le téléphone, pas depuis WhatsApp Web ([source : WhatsApp](https://faq.whatsapp.com/1326310392254030)). Sur Android :

1. Touchez **Outils**, puis **Meta Business Agent**.
2. Touchez **Paramètres de réponse**, puis **Déconnecter l'IA**.
3. Choisissez **Mettre en pause les réponses de l'IA** pour un arrêt temporaire, ou **Déconnecter et supprimer mon IA** pour l'arrêter complètement.

Dans une seule discussion, il suffit de répondre vous-même : l'agent s'y met en pause jusqu'à ce que vous le réactiviez. Après une suppression, il faudra tout reconfigurer.

## Meta Business Agent ou Aevia Inbox ?

Nous éditons Aevia Inbox : lisez ce tableau en le sachant.

| Critère | Meta Business Agent | Aevia Inbox |
|---|---|---|
| Canaux | WhatsApp, Instagram, Messenger | Les mêmes, plus téléphone, e-mail et chat du site |
| Prix d'entrée | Gratuit dans l'application jusqu'à une limite | 79 € par mois, plus 100 € de mise en service |
| Rendez-vous | Oui, avec un compte de calendrier connecté | Oui, avec un agenda Google connecté |
| Appels téléphoniques | Non traités par l'agent | Un agent vocal décroche |
| Mise en place | Quelques minutes, seul | Avec nous, connexion officielle à Meta |
| Accès | Selon le pays, le secteur et l'entreprise | À l'inscription, essai de 14 jours |

**Prenez l'agent de Meta si** vos clients écrivent presque uniquement sur WhatsApp, si vous y avez accès et si vos questions sont simples. Pour 1 000 réponses par mois sur la plateforme, comptez 40 à 50 $ : c'est moins que notre première formule.

**Regardez Aevia Inbox si** vous perdez aussi des clients au téléphone ou par e-mail, si votre secteur est exclu, ou si vous voulez une seule boîte pour toute l'équipe. Notre limite, à dire aussi : nous sommes un petit éditeur, sans avis de clients à montrer pour l'instant. Les prix sont sur la [page Tarifs](https://inbox.aevia.services/fr/pricing), et le fonctionnement sur la [page WhatsApp Business](https://inbox.aevia.services/fr/solutions/whatsapp-business).

Pour les solutions intermédiaires, voir [comment automatiser WhatsApp Business](/fr/blog/automatiser-whatsapp-business) et [notre comparatif des alternatives à Trengo et respond.io](/fr/blog/alternatives-trengo-respond-io).`,
  faq: [
    {
      q: "Meta Business Agent est-il gratuit ?",
      a: "Dans l'application WhatsApp Business, oui, jusqu'à une limite que Meta ne chiffre pas sur sa page d'aide. Sur la plateforme WhatsApp Business (API), chaque message est facturé, environ 4 à 5 cents de dollar.",
    },
    {
      q: "Pourquoi je ne vois pas l'option Agent IA dans WhatsApp Business ?",
      a: "Parce que votre entreprise n'y a pas encore accès. Meta l'ouvre selon le pays et l'entreprise, et propose une liste d'attente sans date ni garantie.",
    },
    {
      q: "Comment désactiver Meta Business Agent ?",
      a: "Sur le téléphone : Outils, Meta Business Agent, Paramètres de réponse, Déconnecter l'IA, puis la pause ou la suppression. Ce n'est pas possible depuis WhatsApp Web.",
    },
    {
      q: "Meta Business Agent peut-il prendre des rendez-vous ?",
      a: "Oui, si vous connectez un compte de calendrier dans l'application WhatsApp Business. Un seul compte peut être connecté à la fois.",
    },
    {
      q: "Mes clients savent-ils qu'ils parlent à une IA ?",
      a: "Oui. WhatsApp affiche un message indiquant que l'IA de Meta reçoit les messages et génère les réponses de l'entreprise.",
    },
  ],
  i18n: {
    en: {
      title: "Meta Business Agent on WhatsApp: pricing, how to turn it on or off, and when it is not enough",
      metaTitle: "Meta Business Agent on WhatsApp: pricing, on and off",
      metaDescription:
        "Meta's AI agent for WhatsApp Business: is it free, what it costs, how to turn it on or off, and where it stops. Based on official sources.",
      excerpt:
        "Meta has its own AI agent inside WhatsApp Business. What it costs, how to turn it on, pause it or delete it, what it changes in your app, and when another tool fits better.",
      category: "CRM & Support",
      content: `Meta Business Agent is Meta's AI agent that replies to your customers on WhatsApp, Instagram and Messenger. In the WhatsApp Business app it is free up to a usage limit; on the WhatsApp Business Platform (the API), Meta charges roughly 4 to 5 US cents per message. It is not yet open to every business or every country.

## Key points in 30 seconds

- **Two versions share the same name**: one is set up in the phone app, the other on the technical platform that software connects to.
- **To turn it on in the app**: **Tools** tab, then **AI agent**. If the option is missing, your business does not have access yet.
- **To stop it**: **Tools**, **Meta Business Agent**, **Response settings**, **Disconnect AI**, then pause or delete.
- **It is often the cheapest choice** if your customers only write on WhatsApp. It does not cover your phone line, your email or your website chat.

---

## What Meta Business Agent costs

| Version | What Meta charges | Source |
|---|---|---|
| WhatsApp Business app | Free up to a limit; then wait for it to reset, or take a Meta One plan where available | [WhatsApp Help](https://faq.whatsapp.com/2112106596314330) |
| WhatsApp Business Platform (API) | $2.00 per million tokens, or roughly 4 to 5 cents per message, delivery included | [Meta pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/) |

Three useful details:

- **The app's free limit is not given as a number** on WhatsApp's help page. To see what you are offered, open **Settings**, then **Subscriptions** in the app.
- **On the platform, every message is charged from the first one** since August 1, 2026. Meta gives two examples: 16 to 20 cents for a simple question in 4 messages, 40 to 50 cents for a 10-message exchange.
- **An agent from another vendor is billed differently**: you pay the vendor, and Meta counts its replies as service messages. The first 1,000 each month are free per number ([source: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)).

## Who can use it

WhatsApp's help pages describe a feature available in some countries and only to some businesses, with a waitlist that does not guarantee access. The agent's language depends on the business phone number, and not every language is supported.

On the platform, Meta excludes several sectors: finance, government, **health**, alcohol, gambling, over-the-counter drugs and matrimony services ([source: Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)). A dental practice or a physiotherapist is therefore not eligible.

## Turning the agent on in the app

1. Open the **Tools** tab, then **AI agent** ([source: WhatsApp](https://faq.whatsapp.com/1153795669452207)).
2. Tap **Continue**, then **Accept**, and follow the steps.
3. Give it your information: website, catalog, opening hours, address, house rules.
4. Under **Your AI agent**, then **AI replies**, choose who it answers: all new chats, only numbers that are not in your contacts, or only customers who came from an ad.
5. Test it with real customer questions before letting it answer on its own.

### What changes when you turn it on

WhatsApp's help page lists several side effects that people often discover too late ([source](https://faq.whatsapp.com/291930066973116)):

- **Your linked devices are disconnected.** Most can be linked again, except WhatsApp for Windows and Android tablets.
- **Greeting and away messages, broadcast lists and disappearing messages** may stop working while the agent is connected.
- **Meta receives the messages** in chats where the agent is present, even while it is paused. Sharing stops when you delete it.
- **The customer is told** that an AI from Meta receives the messages and writes the replies.

## Pausing or turning off the agent

You do this on the phone, not from WhatsApp Web ([source: WhatsApp](https://faq.whatsapp.com/1326310392254030)). On Android:

1. Tap **Tools**, then **Meta Business Agent**.
2. Tap **Response settings**, then **Disconnect AI**.
3. Choose **Pause AI replies** for a temporary stop, or **Disconnect and delete my AI** to stop it completely.

In a single chat, simply reply yourself: the agent pauses there until you turn it back on. After deleting it, you will have to set everything up again.

## Meta Business Agent or Aevia Inbox?

We make Aevia Inbox, so read this table with that in mind.

| Criterion | Meta Business Agent | Aevia Inbox |
|---|---|---|
| Channels | WhatsApp, Instagram, Messenger | The same, plus phone, email and website chat |
| Entry price | Free in the app up to a limit | €79 per month, plus a €100 setup fee |
| Appointments | Yes, with a connected calendar account | Yes, with a connected Google Calendar |
| Phone calls | Not handled by the agent | A voice agent picks up |
| Setup | A few minutes, on your own | With us, official connection to Meta |
| Access | Depends on country, sector and business | On sign-up, 14-day trial |

**Take Meta's agent if** your customers write almost only on WhatsApp, you have access to it and your questions are simple. For 1,000 replies a month on the platform, expect $40 to $50: that is less than our first plan.

**Look at Aevia Inbox if** you also lose customers on the phone or by email, if your sector is excluded, or if you want one inbox for the whole team. Our own limit, to be fair: we are a small vendor with no customer reviews to show yet. Prices are on the [Pricing page](https://inbox.aevia.services/en/pricing), and how it works is on the [WhatsApp Business page](https://inbox.aevia.services/en/solutions/whatsapp-business).

For the options in between, see [how to automate WhatsApp Business](/en/blog/automatiser-whatsapp-business) and [our comparison of Trengo and respond.io alternatives](/en/blog/alternatives-trengo-respond-io).`,
      faq: [
        {
          q: "Is Meta Business Agent free?",
          a: "In the WhatsApp Business app, yes, up to a limit that Meta does not put a number on in its help page. On the WhatsApp Business Platform (API), every message is charged, roughly 4 to 5 US cents.",
        },
        {
          q: "Why can't I see the AI agent option in WhatsApp Business?",
          a: "Because your business does not have access yet. Meta opens it by country and by business, and offers a waitlist with no date and no guarantee.",
        },
        {
          q: "How do I turn off Meta Business Agent?",
          a: "On the phone: Tools, Meta Business Agent, Response settings, Disconnect AI, then pause or delete. It cannot be done from WhatsApp Web.",
        },
        {
          q: "Can Meta Business Agent book appointments?",
          a: "Yes, if you connect a calendar account in the WhatsApp Business app. Only one account can be connected at a time.",
        },
        {
          q: "Do my customers know they are talking to an AI?",
          a: "Yes. WhatsApp shows a message saying that Meta's AI receives the messages and generates the business's replies.",
        },
      ],
    },
    es: {
      title: "Meta Business Agent en WhatsApp: precio, cómo activarlo o desactivarlo y cuándo se queda corto",
      metaTitle: "Meta Business Agent en WhatsApp: precio y activación",
      metaDescription:
        "El agente de IA de Meta para WhatsApp Business: si es gratis, cuánto cuesta, cómo activarlo o desactivarlo y sus límites. Con fuentes oficiales.",
      excerpt:
        "Meta tiene su propio agente de IA dentro de WhatsApp Business. Cuánto cuesta, cómo activarlo, pausarlo o eliminarlo, qué cambia en tu aplicación y en qué casos conviene otra herramienta.",
      category: "CRM y Atención",
      content: `Meta Business Agent es el agente de IA de Meta que responde a tus clientes en WhatsApp, Instagram y Messenger. En la aplicación WhatsApp Business es gratis hasta un límite de uso; en la plataforma de WhatsApp Business (la API), Meta cobra unos 4 a 5 centavos de dólar por mensaje. Todavía no está abierto a todas las empresas ni en todos los países.

## Lo esencial en 30 segundos

- **Dos versiones llevan el mismo nombre**: una se configura en la aplicación del teléfono y la otra en la plataforma técnica que usan los programas.
- **Para activarlo en la aplicación**: pestaña **Herramientas** y luego **Agente de IA**. Si la opción no aparece, tu empresa aún no tiene acceso.
- **Para detenerlo**: **Herramientas**, **Meta Business Agent**, **Ajustes de respuesta**, **Desconectar IA** y luego pausar o eliminar.
- **Suele ser la opción más barata** si tus clientes solo escriben por WhatsApp. No cubre tu línea telefónica, ni tus correos, ni el chat de tu sitio.

---

## Cuánto cuesta Meta Business Agent

| Versión | Lo que cobra Meta | Fuente |
|---|---|---|
| Aplicación WhatsApp Business | Gratis hasta un límite; después, esperar a que se reinicie o contratar un plan Meta One donde exista | [Ayuda de WhatsApp](https://faq.whatsapp.com/2112106596314330) |
| Plataforma de WhatsApp Business (API) | 2,00 $ por millón de tokens, unos 4 a 5 centavos por mensaje, entrega incluida | [Precios de Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/) |

Tres detalles útiles:

- **El límite gratuito de la aplicación no tiene una cifra** en la página de ayuda de WhatsApp. Para ver qué te ofrecen, abre **Ajustes** y luego **Suscripciones** en la aplicación.
- **En la plataforma se cobra desde el primer mensaje** desde el 1 de agosto de 2026. Meta da dos ejemplos: de 16 a 20 centavos por una pregunta sencilla en 4 mensajes, de 40 a 50 centavos por una conversación de 10 mensajes.
- **El agente de otro proveedor se cobra de otra manera**: pagas al proveedor, y Meta cuenta sus respuestas como mensajes de servicio. Los primeros 1.000 de cada mes son gratis por número ([fuente: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)).

## Quién puede usarlo

La ayuda de WhatsApp habla de una función disponible en algunos países y solo para algunas empresas, con una lista de espera que no garantiza el acceso. El idioma del agente depende del número de teléfono de la empresa, y no todos los idiomas están disponibles.

En la plataforma, Meta excluye varios sectores: finanzas, administraciones públicas, **salud**, alcohol, apuestas, medicamentos sin receta y servicios matrimoniales ([fuente: Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)). Una clínica dental o un fisioterapeuta, por lo tanto, no puede usarlo.

## Activar el agente en la aplicación

1. Abre la pestaña **Herramientas** y luego **Agente de IA** ([fuente: WhatsApp](https://faq.whatsapp.com/1153795669452207)).
2. Toca **Continuar**, luego **Aceptar**, y sigue los pasos.
3. Dale tu información: sitio web, catálogo, horarios, dirección, reglas de la casa.
4. En **Tu agente de IA** y luego **Respuestas de la IA**, elige a quién responde: todos los chats nuevos, solo los números que no están en tus contactos, o solo los clientes que llegaron desde un anuncio.
5. Pruébalo con preguntas reales de clientes antes de dejar que responda solo.

### Qué cambia al activarlo

La página de ayuda de WhatsApp avisa de varios efectos que muchos descubren demasiado tarde ([fuente](https://faq.whatsapp.com/291930066973116)):

- **Tus dispositivos vinculados se desconectan.** La mayoría se puede volver a vincular, salvo WhatsApp para Windows y las tabletas Android.
- **Los mensajes de bienvenida y de ausencia, las listas de difusión y los mensajes temporales** pueden dejar de funcionar mientras el agente está conectado.
- **Meta recibe los mensajes** de los chats donde está el agente, incluso cuando está en pausa. Dejas de compartirlos cuando lo eliminas.
- **El cliente recibe un aviso** de que una IA de Meta recibe los mensajes y redacta las respuestas.

## Pausar o desactivar el agente

Se hace en el teléfono, no desde WhatsApp Web ([fuente: WhatsApp](https://faq.whatsapp.com/1326310392254030)). En Android:

1. Toca **Herramientas** y luego **Meta Business Agent**.
2. Toca **Ajustes de respuesta** y luego **Desconectar IA**.
3. Elige **Pausar respuestas de la IA** para una parada temporal, o **Desconectar y eliminar mi IA** para detenerla por completo.

En un solo chat basta con responder tú mismo: el agente se pausa ahí hasta que lo reactives. Si lo eliminas, tendrás que configurarlo todo de nuevo.

## ¿Meta Business Agent o Aevia Inbox?

Nosotros hacemos Aevia Inbox: lee esta tabla sabiéndolo.

| Criterio | Meta Business Agent | Aevia Inbox |
|---|---|---|
| Canales | WhatsApp, Instagram, Messenger | Los mismos, más teléfono, correo y chat del sitio |
| Precio de entrada | Gratis en la aplicación hasta un límite | 79 € al mes, más 100 € de puesta en marcha |
| Citas | Sí, con una cuenta de calendario conectada | Sí, con un Google Calendar conectado |
| Llamadas telefónicas | El agente no las atiende | Un agente de voz contesta |
| Puesta en marcha | Unos minutos, por tu cuenta | Con nosotros, conexión oficial a Meta |
| Acceso | Según el país, el sector y la empresa | Al registrarte, prueba de 14 días |

**Quédate con el agente de Meta si** tus clientes escriben casi solo por WhatsApp, tienes acceso y tus preguntas son sencillas. Para 1.000 respuestas al mes en la plataforma, calcula de 40 a 50 $: es menos que nuestro primer plan.

**Mira Aevia Inbox si** también pierdes clientes por teléfono o por correo, si tu sector está excluido, o si quieres una sola bandeja para todo el equipo. Nuestro límite, para ser justos: somos un proveedor pequeño y aún no tenemos opiniones de clientes que mostrar. Los precios están en la [página de Precios](https://inbox.aevia.services/es/pricing), y el funcionamiento en la [página de WhatsApp Business](https://inbox.aevia.services/es/solutions/whatsapp-business).

Para las opciones intermedias, mira [cómo automatizar WhatsApp Business](/es/blog/automatiser-whatsapp-business) y [nuestra comparación de alternativas a Trengo y respond.io](/es/blog/alternatives-trengo-respond-io).`,
      faq: [
        {
          q: "¿Meta Business Agent es gratis?",
          a: "En la aplicación WhatsApp Business, sí, hasta un límite que Meta no indica con una cifra en su página de ayuda. En la plataforma de WhatsApp Business (API) se cobra cada mensaje, unos 4 a 5 centavos de dólar.",
        },
        {
          q: "¿Por qué no veo la opción Agente de IA en WhatsApp Business?",
          a: "Porque tu empresa aún no tiene acceso. Meta lo abre según el país y la empresa, y ofrece una lista de espera sin fecha ni garantía.",
        },
        {
          q: "¿Cómo desactivar Meta Business Agent?",
          a: "En el teléfono: Herramientas, Meta Business Agent, Ajustes de respuesta, Desconectar IA, y luego pausar o eliminar. No se puede hacer desde WhatsApp Web.",
        },
        {
          q: "¿Meta Business Agent puede agendar citas?",
          a: "Sí, si conectas una cuenta de calendario en la aplicación WhatsApp Business. Solo se puede conectar una cuenta a la vez.",
        },
        {
          q: "¿Mis clientes saben que hablan con una IA?",
          a: "Sí. WhatsApp muestra un mensaje que indica que la IA de Meta recibe los mensajes y genera las respuestas de la empresa.",
        },
      ],
    },
    de: {
      title: "Meta Business Agent in WhatsApp: Kosten, Aktivieren, Deaktivieren und wann er nicht reicht",
      metaTitle: "Meta Business Agent: Kosten, aktivieren, deaktivieren",
      metaDescription:
        "Metas KI-Agent für WhatsApp Business: Ist er kostenlos, was kostet er, wie schalten Sie ihn ein oder aus, wo sind die Grenzen? Offizielle Quellen.",
      excerpt:
        "Meta bietet einen eigenen KI-Agenten in WhatsApp Business. Was er kostet, wie Sie ihn aktivieren, pausieren oder löschen, was sich in Ihrer App ändert und wann ein anderes Werkzeug besser passt.",
      category: "CRM & Support",
      content: `Meta Business Agent ist der KI-Agent von Meta, der Ihren Kunden auf WhatsApp, Instagram und Messenger antwortet. In der WhatsApp Business App ist er bis zu einem Nutzungslimit kostenlos; auf der WhatsApp Business Plattform (der API) berechnet Meta etwa 4 bis 5 US-Cent pro Nachricht. Er ist noch nicht für alle Unternehmen und nicht in allen Ländern verfügbar.

## Das Wichtigste in 30 Sekunden

- **Zwei Versionen tragen denselben Namen**: Die eine richten Sie in der App auf dem Telefon ein, die andere auf der technischen Plattform, an die Software angebunden wird.
- **Aktivieren in der App**: Tab **Tools**, dann **KI-Agent**. Fehlt die Option, hat Ihr Unternehmen noch keinen Zugang.
- **Stoppen**: **Tools**, **Meta Business Agent**, **Antwort-Einstellungen**, **Verbindung zu KI aufheben** oder **KI trennen**, dann pausieren oder löschen.
- **Oft ist er die günstigste Wahl**, wenn Ihre Kunden nur über WhatsApp schreiben. Ihr Telefon, Ihre E-Mails und den Chat Ihrer Website deckt er nicht ab.

---

## Was Meta Business Agent kostet

| Version | Was Meta berechnet | Quelle |
|---|---|---|
| WhatsApp Business App | Kostenlos bis zu einem Limit; danach warten, bis es zurückgesetzt wird, oder ein Meta-One-Abo, wo es verfügbar ist | [WhatsApp-Hilfe](https://faq.whatsapp.com/2112106596314330) |
| WhatsApp Business Plattform (API) | 2,00 $ pro Million Tokens, also etwa 4 bis 5 Cent pro Nachricht, Zustellung inbegriffen | [Meta-Preise](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/) |

Drei nützliche Hinweise:

- **Für das kostenlose Limit der App nennt** die WhatsApp-Hilfe keine Zahl. Was Ihnen angeboten wird, sehen Sie in der App unter **Einstellungen** und dann **Abonnements**.
- **Auf der Plattform kostet jede Nachricht ab der ersten**, seit dem 1. August 2026. Meta nennt zwei Beispiele: 16 bis 20 Cent für eine einfache Frage in 4 Nachrichten, 40 bis 50 Cent für einen Austausch mit 10 Nachrichten.
- **Der Agent eines anderen Anbieters wird anders abgerechnet**: Sie bezahlen den Anbieter, und Meta zählt dessen Antworten als Servicenachrichten. Die ersten 1.000 pro Monat sind je Nummer kostenlos ([Quelle: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)).

## Wer ihn nutzen kann

Die WhatsApp-Hilfe beschreibt eine Funktion, die in einigen Ländern und nur für bestimmte Unternehmen verfügbar ist, mit einer Warteliste ohne Zugangsgarantie. Die Sprache des Agenten richtet sich nach der Telefonnummer des Unternehmens, und nicht jede Sprache wird unterstützt.

Auf der Plattform schließt Meta mehrere Branchen aus: Finanzen, Behörden, **Gesundheit**, Alkohol, Glücksspiel, rezeptfreie Medikamente und Partnervermittlung ([Quelle: Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)). Eine Zahnarztpraxis oder eine Physiotherapie kann ihn dort also nicht nutzen.

## Den Agenten in der App aktivieren

1. Öffnen Sie den Tab **Tools**, dann **KI-Agent** ([Quelle: WhatsApp](https://faq.whatsapp.com/1153795669452207)).
2. Tippen Sie auf **Weiter**, dann auf **Zustimmen**, und folgen Sie den Schritten.
3. Geben Sie ihm Ihre Informationen: Website, Katalog, Öffnungszeiten, Adresse, Hausregeln.
4. Öffnen Sie im Tab **Tools** Ihren KI-Agenten und legen Sie unter **KI-Antworten** fest, wem er antwortet: allen neuen Chats, nur Nummern außerhalb Ihrer Kontakte oder nur Kunden, die über eine Anzeige kommen.
5. Testen Sie ihn mit echten Kundenfragen, bevor er allein antwortet.

### Was sich mit der Aktivierung ändert

Die WhatsApp-Hilfe nennt mehrere Nebenwirkungen, die viele zu spät bemerken ([Quelle](https://faq.whatsapp.com/291930066973116)):

- **Ihre verknüpften Geräte werden getrennt.** Die meisten lassen sich wieder verbinden, außer WhatsApp für Windows und Android-Tablets.
- **Begrüßungs- und Abwesenheitsnachrichten, Broadcast-Listen und selbstlöschende Nachrichten** funktionieren möglicherweise nicht mehr, solange der Agent verbunden ist.
- **Meta erhält die Nachrichten** aus Chats mit dem Agenten, auch wenn er pausiert ist. Das endet, wenn Sie ihn löschen.
- **Der Kunde wird informiert**, dass eine KI von Meta die Nachrichten erhält und die Antworten schreibt.

## Den Agenten pausieren oder deaktivieren

Das geht auf dem Telefon, nicht über WhatsApp Web ([Quelle: WhatsApp](https://faq.whatsapp.com/1326310392254030)). Auf Android:

1. Tippen Sie auf **Tools**, dann auf **Meta Business Agent**.
2. Tippen Sie auf **Antwort-Einstellungen**, dann auf **Verbindung zu KI aufheben**. Im Abschnitt zum Löschen nennt die Hilfe denselben Schritt **KI trennen**.
3. Wählen Sie **KI-Antworten anhalten** für eine Pause oder **Meine KI trennen und löschen**, um den Agenten ganz zu stoppen.

In einem einzelnen Chat genügt es, selbst zu antworten: Der Agent pausiert dort, bis Sie ihn wieder einschalten. Nach dem Löschen müssen Sie alles neu einrichten.

## Meta Business Agent oder Aevia Inbox?

Aevia Inbox ist unser eigenes Produkt: Lesen Sie die Tabelle in diesem Wissen.

| Kriterium | Meta Business Agent | Aevia Inbox |
|---|---|---|
| Kanäle | WhatsApp, Instagram, Messenger | Dieselben, dazu Telefon, E-Mail und Website-Chat |
| Einstiegspreis | In der App kostenlos bis zu einem Limit | 79 € pro Monat, plus 100 € Einrichtung |
| Termine | Ja, mit verbundenem Kalenderkonto | Ja, mit verbundenem Google Kalender |
| Telefonanrufe | Bearbeitet der Agent nicht | Ein Sprachagent nimmt ab |
| Einrichtung | Wenige Minuten, allein | Mit uns, offizielle Anbindung an Meta |
| Zugang | Je nach Land, Branche und Unternehmen | Mit der Anmeldung, 14 Tage Test |

**Nehmen Sie den Agenten von Meta, wenn** Ihre Kunden fast nur über WhatsApp schreiben, Sie Zugang haben und die Fragen einfach sind. Für 1.000 Antworten pro Monat auf der Plattform rechnen Sie mit 40 bis 50 $: Das ist weniger als unser erster Tarif.

**Schauen Sie sich Aevia Inbox an, wenn** Sie auch am Telefon oder per E-Mail Kunden verlieren, wenn Ihre Branche ausgeschlossen ist oder wenn Sie einen Posteingang für das ganze Team möchten. Unsere Grenze gehört auch dazu: Wir sind ein kleiner Anbieter und können noch keine Kundenbewertungen zeigen. Die Preise stehen auf der [Preisseite](https://inbox.aevia.services/en/pricing) (auf Englisch), die Funktionsweise auf der [Seite zu WhatsApp Business](https://inbox.aevia.services/en/solutions/whatsapp-business).

Zu den Lösungen dazwischen lesen Sie [WhatsApp Business automatisieren](/de/blog/automatiser-whatsapp-business) und [unseren Vergleich der Alternativen zu Trengo und respond.io](/de/blog/alternatives-trengo-respond-io).`,
      faq: [
        {
          q: "Ist Meta Business Agent kostenlos?",
          a: "In der WhatsApp Business App ja, bis zu einem Limit, für das Meta in der Hilfe keine Zahl nennt. Auf der WhatsApp Business Plattform (API) kostet jede Nachricht etwa 4 bis 5 US-Cent.",
        },
        {
          q: "Warum sehe ich die Option KI-Agent in WhatsApp Business nicht?",
          a: "Weil Ihr Unternehmen noch keinen Zugang hat. Meta schaltet die Funktion nach Land und Unternehmen frei und bietet eine Warteliste ohne Datum und ohne Garantie.",
        },
        {
          q: "Wie deaktiviere ich Meta Business Agent?",
          a: "Auf dem Telefon: Tools, Meta Business Agent, Antwort-Einstellungen, Verbindung zu KI aufheben, dann pausieren oder löschen. Über WhatsApp Web geht es nicht.",
        },
        {
          q: "Kann Meta Business Agent Termine buchen?",
          a: "Ja, wenn Sie in der WhatsApp Business App ein Kalenderkonto verbinden. Es kann immer nur ein Konto verbunden sein.",
        },
        {
          q: "Wissen meine Kunden, dass sie mit einer KI sprechen?",
          a: "Ja. WhatsApp zeigt einen Hinweis an, dass die KI von Meta die Nachrichten erhält und die Antworten des Unternehmens erzeugt.",
        },
      ],
    },
    pt: {
      title: "Meta Business Agent no WhatsApp: preço, como ativar ou desativar e quando ele não basta",
      metaTitle: "Meta Business Agent no WhatsApp: preço e como ativar",
      metaDescription:
        "O agente de IA da Meta para o WhatsApp Business: se é gratuito, quanto custa, como ativar ou desativar e seus limites. Com fontes oficiais.",
      excerpt:
        "A Meta tem seu próprio agente de IA dentro do WhatsApp Business. Quanto custa, como ativar, pausar ou excluir, o que muda no seu aplicativo e em quais casos outra ferramenta funciona melhor.",
      category: "CRM e Atendimento",
      content: `O Meta Business Agent é o agente de IA da Meta que responde aos seus clientes no WhatsApp, no Instagram e no Messenger. No aplicativo WhatsApp Business, ele é gratuito até um limite de uso; na plataforma do WhatsApp Business (a API), a Meta cobra cerca de 4 a 5 centavos de dólar por mensagem. Ele ainda não está aberto a todas as empresas nem em todos os países.

## O essencial em 30 segundos

- **Duas versões têm o mesmo nome**: uma é configurada no aplicativo do celular, a outra na plataforma técnica usada pelos sistemas.
- **Para ativar no aplicativo**: aba **Ferramentas** e depois **Agente de IA**. Se a opção não aparece, sua empresa ainda não tem acesso.
- **Para parar**: **Ferramentas**, **Meta Business Agent**, **Configurações de resposta**, **Desconectar IA** e depois pausar ou excluir.
- **Costuma ser a opção mais barata** se os seus clientes só escrevem pelo WhatsApp. Ele não cobre o seu telefone, os seus e-mails nem o chat do seu site.

---

## Quanto custa o Meta Business Agent

| Versão | O que a Meta cobra | Fonte |
|---|---|---|
| Aplicativo WhatsApp Business | Gratuito até um limite; depois, esperar a renovação ou assinar um plano Meta One onde ele existe | [Ajuda do WhatsApp](https://faq.whatsapp.com/2112106596314330) |
| Plataforma do WhatsApp Business (API) | US$ 2,00 por milhão de tokens, cerca de 4 a 5 centavos por mensagem, com a entrega incluída | [Preços da Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/) |

Três detalhes úteis:

- **O limite gratuito do aplicativo não aparece em números** na página de ajuda do WhatsApp. Para ver o que é oferecido a você, abra **Configurações** e depois **Assinaturas** no aplicativo.
- **Na plataforma, a cobrança começa na primeira mensagem** desde 1º de agosto de 2026. A Meta dá dois exemplos: de 16 a 20 centavos para uma pergunta simples em 4 mensagens, de 40 a 50 centavos para uma conversa de 10 mensagens.
- **O agente de outro fornecedor é cobrado de outro jeito**: você paga o fornecedor, e a Meta conta as respostas dele como mensagens de serviço. As primeiras 1.000 de cada mês são gratuitas por número ([fonte: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)).

## Quem pode usar

A ajuda do WhatsApp fala de um recurso disponível em alguns países e só para algumas empresas, com uma lista de espera que não garante o acesso. O idioma do agente depende do número de telefone da empresa, e nem todos os idiomas estão disponíveis.

Na plataforma, a Meta exclui vários setores: finanças, governo, **saúde**, álcool, apostas, medicamentos sem receita e serviços matrimoniais ([fonte: Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)). Um consultório odontológico ou um fisioterapeuta, portanto, não pode usar.

## Ativar o agente no aplicativo

1. Abra a aba **Ferramentas** e depois **Agente de IA** ([fonte: WhatsApp](https://faq.whatsapp.com/1153795669452207)).
2. Toque em **Continuar**, depois em **Aceitar**, e siga as etapas.
3. Passe as suas informações: site, catálogo, horários, endereço, regras da casa.
4. Em **Seu agente de IA** e depois **Respostas da IA**, escolha para quem ele responde: todas as conversas novas, só os números fora dos seus contatos, ou só os clientes que vieram de um anúncio.
5. Teste com perguntas reais de clientes antes de deixar que ele responda sozinho.

### O que muda com a ativação

A página de ajuda do WhatsApp avisa sobre vários efeitos que muita gente descobre tarde demais ([fonte](https://faq.whatsapp.com/291930066973116)):

- **Seus aparelhos conectados são desconectados.** A maioria pode ser conectada de novo, menos o WhatsApp para Windows e os tablets Android.
- **As mensagens de saudação e de ausência, as listas de transmissão e as mensagens temporárias** podem parar de funcionar enquanto o agente está conectado.
- **A Meta recebe as mensagens** das conversas em que o agente está presente, mesmo quando ele está pausado. O compartilhamento termina quando você o exclui.
- **O cliente é avisado** de que uma IA da Meta recebe as mensagens e escreve as respostas.

## Pausar ou desativar o agente

Isso é feito no celular, não pelo WhatsApp Web ([fonte: WhatsApp](https://faq.whatsapp.com/1326310392254030)). No Android:

1. Toque em **Ferramentas** e depois em **Meta Business Agent**.
2. Toque em **Configurações de resposta** e depois em **Desconectar IA**.
3. Escolha **Pausar respostas da IA** para uma parada temporária, ou **Desconectar e apagar a IA** para parar de vez.

Em uma única conversa, basta você mesmo responder: o agente pausa ali até você reativá-lo. Depois de excluir, será preciso configurar tudo de novo.

## Meta Business Agent ou Aevia Inbox?

Nós fazemos o Aevia Inbox: leia esta tabela sabendo disso.

| Critério | Meta Business Agent | Aevia Inbox |
|---|---|---|
| Canais | WhatsApp, Instagram, Messenger | Os mesmos, mais telefone, e-mail e chat do site |
| Preço de entrada | Gratuito no aplicativo até um limite | 79 € por mês, mais 100 € de implantação |
| Agendamentos | Sim, com uma conta de calendário conectada | Sim, com um Google Agenda conectado |
| Ligações telefônicas | O agente não atende | Um agente de voz atende |
| Implantação | Alguns minutos, por conta própria | Com a gente, conexão oficial com a Meta |
| Acesso | Conforme o país, o setor e a empresa | No cadastro, teste de 14 dias |

**Fique com o agente da Meta se** os seus clientes escrevem quase só pelo WhatsApp, se você tem acesso e se as perguntas são simples. Para 1.000 respostas por mês na plataforma, conte de 40 a 50 dólares: é menos do que o nosso primeiro plano.

**Veja o Aevia Inbox se** você também perde clientes por telefone ou por e-mail, se o seu setor está excluído ou se quer uma única caixa de entrada para toda a sua equipe. O nosso limite, para sermos justos: somos um fornecedor pequeno e ainda não temos avaliações de clientes para mostrar. Os preços estão na [página de Preços](https://inbox.aevia.services/pt-br/pricing), e o funcionamento na [página do WhatsApp Business](https://inbox.aevia.services/pt-br/solutions/whatsapp-business).

Para as opções intermediárias, veja [como automatizar o WhatsApp Business](/pt/blog/automatiser-whatsapp-business) e [nosso comparativo de alternativas ao Trengo e ao respond.io](/pt/blog/alternatives-trengo-respond-io).`,
      faq: [
        {
          q: "O Meta Business Agent é gratuito?",
          a: "No aplicativo WhatsApp Business, sim, até um limite que a Meta não informa em números na página de ajuda. Na plataforma do WhatsApp Business (API), cada mensagem é cobrada, cerca de 4 a 5 centavos de dólar.",
        },
        {
          q: "Por que não vejo a opção Agente de IA no WhatsApp Business?",
          a: "Porque a sua empresa ainda não tem acesso. A Meta libera conforme o país e a empresa, e oferece uma lista de espera sem data nem garantia.",
        },
        {
          q: "Como desativar o Meta Business Agent?",
          a: "No celular: Ferramentas, Meta Business Agent, Configurações de resposta, Desconectar IA, e depois pausar ou excluir. Não é possível fazer isso pelo WhatsApp Web.",
        },
        {
          q: "O Meta Business Agent pode marcar horários?",
          a: "Sim, se você conectar uma conta de calendário no aplicativo WhatsApp Business. Só uma conta pode ser conectada por vez.",
        },
        {
          q: "Meus clientes sabem que estão falando com uma IA?",
          a: "Sim. O WhatsApp mostra uma mensagem dizendo que a IA da Meta recebe as mensagens e gera as respostas da empresa.",
        },
      ],
    },
  },
};
