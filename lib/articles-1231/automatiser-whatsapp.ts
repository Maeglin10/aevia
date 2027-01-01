import type { BlogPost } from "../blog-posts";

/*
  Guide du 31/12/2026 — requête visée : « comment automatiser whatsapp
  business », « automatizar whatsapp business con ia / gratis », « automatizar
  whatsapp com ia » (saisie semi-automatique de Google, 31/12/2026).

  Il ne répète pas les voisins, il y renvoie : message d'absence
  (message-absence-whatsapp-business-exemples), application ou API
  (whatsapp-business-api-ou-application-difference), agent de Meta
  (meta-business-agent-whatsapp), rendez-vous (prise-rendez-vous-whatsapp).

  Sources lues le 31/12/2026 : pages d'aide WhatsApp 501866148528310,
  2565868990219715, 1791149784551042 (déjà relues le 22/12), 291930066973116 ;
  documentation Meta « Pricing », « Pricing non-template messages »,
  « Templates overview » ; documentation n8n du nœud WhatsApp Business Cloud.
  Prix de respond.io, Trengo et Crisp : dans alternatives-trengo-respond-io.

  Faits Aevia : inbox.aevia.services/fr/pricing (31/12/2026), dont l'ordre de
  grandeur « 2 à 3 centimes par réponse » pour la France.
*/
export const AUTOMATISER_WHATSAPP: BlogPost = {
  slug: "automatiser-whatsapp-business",
  title: "Comment automatiser WhatsApp Business : les 4 niveaux, du gratuit à l'agent IA",
  metaTitle: "Automatiser WhatsApp Business : les 4 niveaux et leur prix",
  metaDescription:
    "Messages automatiques gratuits, agent IA de Meta, outil avec agent IA ou montage n8n : ce que chaque niveau fait, ce qu'il coûte et lequel choisir.",
  excerpt:
    "Automatiser WhatsApp Business peut vouloir dire quatre choses : un message d'absence, l'agent IA de Meta, un outil relié à l'API ou un montage sur mesure. Ce que chacun fait, ce qu'il coûte, et comment choisir.",
  date: "2026-12-31",
  readingTime: "6 min",
  category: "CRM & Support",
  content: `Pour automatiser WhatsApp Business, commencez par les outils gratuits de l'application : message d'accueil, message d'absence et réponses rapides. Si vos clients posent des questions auxquelles un texte fixe ne répond pas, il faut un agent IA : celui de Meta, ou celui d'un logiciel relié à l'API officielle. Un montage sur mesure ne se justifie que pour un besoin particulier.

## Les 4 niveaux en un tableau

| Niveau | Ce qu'il fait | Ce que ça coûte | Pour qui |
|---|---|---|---|
| Outils de l'application | Envoie un texte fixe | Gratuit | Quelques messages par jour |
| Agent IA de Meta | Lit la question et répond | Gratuit jusqu'à une limite dans l'application | WhatsApp seul, questions simples |
| Logiciel avec agent IA | Répond, prend une réservation, passe la main | Un abonnement, plus les frais de Meta | Plusieurs canaux ou plusieurs personnes |
| Montage sur mesure (n8n, développeur) | Ce que vous construisez | Votre temps, l'hébergement, les frais de Meta | Un besoin très particulier |

---

## Niveau 1 : les messages automatiques de l'application

Ils se règlent dans l'onglet **Outils** de WhatsApp Business :

- **Message d'accueil** : il part au premier message d'un client, ou après 14 jours sans échange ([source : WhatsApp](https://faq.whatsapp.com/501866148528310)).
- **Message d'absence** : il part quand vous êtes fermé ou occupé ([source : WhatsApp](https://faq.whatsapp.com/2565868990219715)).
- **Réponses rapides** : jusqu'à 50 textes enregistrés, que vous insérez vous-même en tapant « / » ([source : WhatsApp](https://faq.whatsapp.com/1791149784551042)).

Faites-le aujourd'hui, quel que soit votre choix ensuite. Nos [exemples de messages d'absence à copier](/fr/blog/message-absence-whatsapp-business-exemples) vous font gagner du temps. La limite est simple : tout le monde reçoit le même texte, et personne ne lit la question.

## Niveau 2 : l'agent IA de Meta

Meta Business Agent lit la question du client et répond avec vos informations. Il s'active dans l'application si votre entreprise y a accès, ce qui n'est pas encore le cas partout. En contrepartie, il peut désactiver vos messages d'accueil et d'absence, et il déconnecte vos appareils liés ([source : WhatsApp](https://faq.whatsapp.com/291930066973116)).

Prix, activation, désactivation et secteurs exclus : tout est dans [notre guide de Meta Business Agent](/fr/blog/meta-business-agent-whatsapp).

## Niveau 3 : un logiciel avec agent IA

Le logiciel se branche sur la plateforme officielle de WhatsApp. L'agent répond, et votre équipe suit tout dans une boîte commune. Ce niveau devient utile dans trois cas :

- vos clients écrivent aussi sur Instagram, par e-mail ou depuis votre site, ou ils téléphonent ;
- plusieurs personnes répondent, et il faut savoir qui s'occupe de quoi ;
- l'agent doit **faire** quelque chose : vérifier un créneau, noter une commande, retrouver un colis.

### Ce que Meta facture en plus

- **Les réponses** : les 1 000 premières de chaque mois sont gratuites pour chaque numéro, puis chacune est facturée ([source : Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)). Pour la France, comptez 2 à 3 centimes par réponse fin 2026.
- **Les messages que vous envoyez en premier**, comme un rappel : ils exigent un modèle validé par Meta dès que le client n'a pas écrit récemment ([source : Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)), et ils sont facturés à l'unité.

Exemple : pour 1 500 réponses dans le mois en France, 500 sont facturées, soit 10 à 15 €.

## Niveau 4 : un montage sur mesure

Un outil comme n8n possède un module officiel pour envoyer des messages et des modèles WhatsApp ([source : n8n](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp/)). C'est souple, et c'est à vous de tout prévoir : les messages perdus, les clients en colère, la reprise par une personne, les règles sur les données personnelles. Choisissez cette voie si quelqu'un, chez vous, saura réparer le montage un samedi soir.

## Trois erreurs à éviter

- **Utiliser un outil qui pilote WhatsApp Web en cachette.** WhatsApp interdit les messages automatisés non autorisés ([page officielle](https://faq.whatsapp.com/5957850900902049)). Exigez une connexion par la plateforme officielle.
- **Tout automatiser le premier jour.** Laissez l'agent répondre à vos cinq questions les plus fréquentes, relisez une semaine, puis élargissez.
- **Cacher la sortie de secours.** Un client doit toujours pouvoir demander une personne, surtout pour une plainte ou un remboursement.

## Et Aevia Inbox ?

Aevia Inbox, que nous éditons, se situe au niveau 3. Il réunit WhatsApp, Instagram, Messenger, e-mail, chat du site et téléphone, à partir de 79 € par mois plus 100 € de mise en service, avec 14 jours d'essai. Les réponses automatiques se règlent canal par canal, et un remboursement est toujours décidé par une personne.

Ce qu'il ne fait pas : les campagnes WhatsApp en masse, les conversations par SMS et TikTok. La formule à 79 € connecte 3 canaux de messagerie au maximum, en plus du chat du site. Si votre besoin s'arrête à WhatsApp et à des questions simples, les niveaux 1 et 2 vous coûteront moins cher. Sinon, voyez la [page Tarifs](https://inbox.aevia.services/fr/pricing) et le [détail de la connexion WhatsApp](https://inbox.aevia.services/fr/solutions/whatsapp-business).

Pour aller plus loin : [prendre des rendez-vous sur WhatsApp](/fr/blog/prise-rendez-vous-whatsapp) et [application ou API, quelle différence](/fr/blog/whatsapp-business-api-ou-application-difference).`,
  faq: [
    {
      q: "Peut-on automatiser WhatsApp Business gratuitement ?",
      a: "Oui, pour des textes fixes : message d'accueil, message d'absence et réponses rapides sont gratuits dans l'application. L'agent IA de Meta y est aussi gratuit jusqu'à une limite, si votre entreprise y a accès.",
    },
    {
      q: "Quelle est la différence entre un message automatique et un agent IA ?",
      a: "Le message automatique envoie toujours le même texte. L'agent IA lit la question, cherche la réponse dans vos informations et peut agir, par exemple proposer un créneau.",
    },
    {
      q: "Faut-il l'API WhatsApp pour automatiser ses réponses ?",
      a: "Non pour les messages automatiques et pour l'agent de Meta, qui se règlent dans l'application. Oui pour brancher l'agent IA d'un autre logiciel.",
    },
    {
      q: "Est-ce que je risque de perdre mon numéro en automatisant WhatsApp ?",
      a: "Le risque vient des outils non officiels, car WhatsApp interdit les messages automatisés non autorisés. Passez par les outils de l'application ou par la plateforme officielle.",
    },
  ],
  i18n: {
    en: {
      title: "How to automate WhatsApp Business: the 4 levels, from free to AI agent",
      metaTitle: "How to automate WhatsApp Business: 4 levels and costs",
      metaDescription:
        "Free automatic messages, Meta's AI agent, software with an AI agent or a custom n8n build: what each level does, what it costs and which to choose.",
      excerpt:
        "Automating WhatsApp Business can mean four things: an away message, Meta's AI agent, software connected to the API, or a custom build. What each one does, what it costs, and how to choose.",
      category: "CRM & Support",
      content: `To automate WhatsApp Business, start with the free tools in the app: greeting message, away message and quick replies. If customers ask questions a fixed text cannot answer, you need an AI agent: Meta's own, or one from software connected to the official API. A custom build only makes sense for an unusual need.

## The 4 levels in one table

| Level | What it does | What it costs | Who it suits |
|---|---|---|---|
| Tools in the app | Sends a fixed text | Free | A few messages a day |
| Meta's AI agent | Reads the question and replies | Free up to a limit in the app | WhatsApp only, simple questions |
| Software with an AI agent | Replies, takes a booking, hands over | A subscription, plus Meta's fees | Several channels or several people |
| Custom build (n8n, developer) | Whatever you build | Your time, hosting, Meta's fees | A very specific need |

---

## Level 1: the app's automatic messages

You set them up in the **Tools** tab of WhatsApp Business:

- **Greeting message**: sent on a customer's first message, or after 14 days without contact ([source: WhatsApp](https://faq.whatsapp.com/501866148528310)).
- **Away message**: sent when you are closed or busy ([source: WhatsApp](https://faq.whatsapp.com/2565868990219715)).
- **Quick replies**: up to 50 saved texts that you insert yourself by typing "/" ([source: WhatsApp](https://faq.whatsapp.com/1791149784551042)).

Do this today, whatever you choose next. Our [away message examples you can copy](/en/blog/message-absence-whatsapp-business-exemples) will save you time. The limit is simple: everyone gets the same text, and nobody reads the question.

## Level 2: Meta's AI agent

Meta Business Agent reads the customer's question and replies using your information. You turn it on in the app if your business has access, which is not yet the case everywhere. In return, it can disable your greeting and away messages, and it disconnects your linked devices ([source: WhatsApp](https://faq.whatsapp.com/291930066973116)).

Pricing, turning it on, turning it off and excluded sectors are all covered in [our guide to Meta Business Agent](/en/blog/meta-business-agent-whatsapp).

## Level 3: software with an AI agent

The software connects to WhatsApp's official platform. The agent replies, and your team follows everything in a shared inbox. This level becomes useful in three cases:

- customers also write on Instagram, by email or from your website, or they call;
- several people reply, and you need to know who is handling what;
- the agent has to **do** something: check a time slot, note an order, find a parcel.

### What Meta charges on top

- **Replies**: the first 1,000 each month are free for each number, then each one is charged ([source: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)). For France, expect 2 to 3 euro cents per reply at the end of 2026.
- **Messages you send first**, such as a reminder: they require a template approved by Meta when the customer has not written recently ([source: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)), and each one is charged.

Example: for 1,500 replies in the month in France, 500 are charged, or €10 to €15.

## Level 4: a custom build

A tool such as n8n has an official module to send WhatsApp messages and templates ([source: n8n](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp/)). It is flexible, and you have to plan for everything: lost messages, angry customers, handing over to a person, personal data rules. Take this route if someone on your side can repair the build on a Saturday night.

## Three mistakes to avoid

- **Using a tool that secretly drives WhatsApp Web.** WhatsApp forbids unauthorized automated messaging ([official page](https://faq.whatsapp.com/5957850900902049)). Insist on a connection through the official platform.
- **Automating everything on day one.** Let the agent answer your five most common questions, review for a week, then widen the scope.
- **Hiding the way out.** A customer must always be able to ask for a person, especially for a complaint or a refund.

## What about Aevia Inbox?

Aevia Inbox, which we make, sits at level 3. It brings together WhatsApp, Instagram, Messenger, email, website chat and phone, from €79 per month plus a €100 setup fee, with a 14-day trial. Automatic replies are set channel by channel, and a refund is always decided by a person.

What it does not do: WhatsApp bulk campaigns, SMS conversations and TikTok. The €79 plan connects up to 3 messaging channels, plus the website chat. If your need stops at WhatsApp and simple questions, levels 1 and 2 will cost you less. Otherwise, see the [Pricing page](https://inbox.aevia.services/en/pricing) and [how the WhatsApp connection works](https://inbox.aevia.services/en/solutions/whatsapp-business).

Further reading: [taking appointments on WhatsApp](/en/blog/prise-rendez-vous-whatsapp) and [app or API, what is the difference](/en/blog/whatsapp-business-api-ou-application-difference).`,
      faq: [
        {
          q: "Can I automate WhatsApp Business for free?",
          a: "Yes, for fixed texts: greeting messages, away messages and quick replies are free in the app. Meta's AI agent is also free there up to a limit, if your business has access.",
        },
        {
          q: "What is the difference between an automatic message and an AI agent?",
          a: "An automatic message always sends the same text. An AI agent reads the question, looks for the answer in your information and can act, for example by offering a time slot.",
        },
        {
          q: "Do I need the WhatsApp API to automate replies?",
          a: "Not for automatic messages or Meta's agent, which are set up in the app. Yes, to connect an AI agent from other software.",
        },
        {
          q: "Could I lose my number by automating WhatsApp?",
          a: "The risk comes from unofficial tools, because WhatsApp forbids unauthorized automated messaging. Use the app's own tools or the official platform.",
        },
      ],
    },
    es: {
      title: "Cómo automatizar WhatsApp Business: los 4 niveles, de lo gratuito al agente de IA",
      metaTitle: "Cómo automatizar WhatsApp Business: 4 niveles y precios",
      metaDescription:
        "Mensajes automáticos gratis, agente de IA de Meta, programa con agente de IA o montaje con n8n: qué hace cada nivel, cuánto cuesta y cuál elegir.",
      excerpt:
        "Automatizar WhatsApp Business puede significar cuatro cosas: un mensaje de ausencia, el agente de IA de Meta, un programa conectado a la API o un montaje a medida. Qué hace cada uno, cuánto cuesta y cómo elegir.",
      category: "CRM y Atención",
      content: `Para automatizar WhatsApp Business, empieza por las herramientas gratuitas de la aplicación: mensaje de bienvenida, mensaje de ausencia y respuestas rápidas. Si tus clientes hacen preguntas que un texto fijo no resuelve, necesitas un agente de IA: el de Meta, o el de un programa conectado a la API oficial. Un montaje a medida solo se justifica para una necesidad particular.

## Los 4 niveles en una tabla

| Nivel | Qué hace | Cuánto cuesta | Para quién |
|---|---|---|---|
| Herramientas de la aplicación | Envía un texto fijo | Gratis | Unos pocos mensajes al día |
| Agente de IA de Meta | Lee la pregunta y responde | Gratis hasta un límite en la aplicación | Solo WhatsApp, preguntas sencillas |
| Programa con agente de IA | Responde, toma una reserva, pasa la conversación | Una suscripción, más las tarifas de Meta | Varios canales o varias personas |
| Montaje a medida (n8n, programador) | Lo que tú construyas | Tu tiempo, el alojamiento, las tarifas de Meta | Una necesidad muy particular |

---

## Nivel 1: los mensajes automáticos de la aplicación

Se configuran en la pestaña **Herramientas** de WhatsApp Business:

- **Mensaje de bienvenida**: sale con el primer mensaje de un cliente, o tras 14 días sin contacto ([fuente: WhatsApp](https://faq.whatsapp.com/501866148528310)).
- **Mensaje de ausencia**: sale cuando estás cerrado u ocupado ([fuente: WhatsApp](https://faq.whatsapp.com/2565868990219715)).
- **Respuestas rápidas**: hasta 50 textos guardados que insertas tú mismo al escribir "/" ([fuente: WhatsApp](https://faq.whatsapp.com/1791149784551042)).

Hazlo hoy, elijas lo que elijas después. Nuestros [ejemplos de mensajes de ausencia para copiar](/es/blog/message-absence-whatsapp-business-exemples) te ahorran tiempo. El límite es sencillo: todos reciben el mismo texto y nadie lee la pregunta.

## Nivel 2: el agente de IA de Meta

Meta Business Agent lee la pregunta del cliente y responde con tu información. Se activa en la aplicación si tu empresa tiene acceso, algo que todavía no ocurre en todas partes. A cambio, puede desactivar tus mensajes de bienvenida y de ausencia, y desconecta tus dispositivos vinculados ([fuente: WhatsApp](https://faq.whatsapp.com/291930066973116)).

Precio, activación, desactivación y sectores excluidos: todo está en [nuestra guía de Meta Business Agent](/es/blog/meta-business-agent-whatsapp).

## Nivel 3: un programa con agente de IA

El programa se conecta a la plataforma oficial de WhatsApp. El agente responde y tu equipo sigue todo en una bandeja compartida. Este nivel resulta útil en tres casos:

- tus clientes también escriben por Instagram, por correo o desde tu sitio, o llaman por teléfono;
- varias personas responden y hay que saber quién se ocupa de qué;
- el agente tiene que **hacer** algo: comprobar un horario, anotar un pedido, encontrar un paquete.

### Lo que Meta cobra aparte

- **Las respuestas**: las primeras 1.000 de cada mes son gratis para cada número, y luego se cobra cada una ([fuente: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)). Para Francia, calcula de 2 a 3 céntimos de euro por respuesta a finales de 2026.
- **Los mensajes que envías tú primero**, como un recordatorio: exigen una plantilla aprobada por Meta cuando el cliente no ha escrito recientemente ([fuente: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)), y se cobran uno por uno.

Ejemplo: con 1.500 respuestas en el mes en Francia, se cobran 500, es decir, de 10 a 15 €.

## Nivel 4: un montaje a medida

Una herramienta como n8n tiene un módulo oficial para enviar mensajes y plantillas de WhatsApp ([fuente: n8n](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp/)). Es flexible, y te toca preverlo todo: los mensajes perdidos, los clientes enfadados, el paso a una persona, las reglas sobre datos personales. Elige esta vía si alguien de tu equipo sabrá reparar el montaje un sábado por la noche.

## Tres errores que conviene evitar

- **Usar una herramienta que maneja WhatsApp Web a escondidas.** WhatsApp prohíbe los mensajes automatizados no autorizados ([página oficial](https://faq.whatsapp.com/5957850900902049)). Exige una conexión por la plataforma oficial.
- **Automatizarlo todo el primer día.** Deja que el agente responda a tus cinco preguntas más frecuentes, revisa durante una semana y luego amplía.
- **Esconder la salida.** Un cliente siempre debe poder pedir hablar con una persona, sobre todo por una queja o un reembolso.

## ¿Y Aevia Inbox?

Aevia Inbox, nuestro producto, está en el nivel 3. Reúne WhatsApp, Instagram, Messenger, correo, chat del sitio y teléfono, desde 79 € al mes más 100 € de puesta en marcha, con 14 días de prueba. Las respuestas automáticas se ajustan canal por canal, y un reembolso siempre lo decide una persona.

Lo que no hace: campañas masivas por WhatsApp, conversaciones por SMS y TikTok. El plan de 79 € conecta 3 canales de mensajería como máximo, además del chat del sitio. Si tu necesidad se limita a WhatsApp y a preguntas sencillas, los niveles 1 y 2 te costarán menos. Si no, mira la [página de Precios](https://inbox.aevia.services/es/pricing) y [cómo funciona la conexión con WhatsApp](https://inbox.aevia.services/es/solutions/whatsapp-business).

Para seguir leyendo: [agendar citas por WhatsApp](/es/blog/prise-rendez-vous-whatsapp) y [aplicación o API, cuál es la diferencia](/es/blog/whatsapp-business-api-ou-application-difference).`,
      faq: [
        {
          q: "¿Se puede automatizar WhatsApp Business gratis?",
          a: "Sí, con textos fijos: el mensaje de bienvenida, el mensaje de ausencia y las respuestas rápidas son gratis en la aplicación. El agente de IA de Meta también es gratis ahí hasta un límite, si tu empresa tiene acceso.",
        },
        {
          q: "¿Qué diferencia hay entre un mensaje automático y un agente de IA?",
          a: "El mensaje automático envía siempre el mismo texto. El agente de IA lee la pregunta, busca la respuesta en tu información y puede actuar, por ejemplo proponer un horario.",
        },
        {
          q: "¿Necesito la API de WhatsApp para automatizar las respuestas?",
          a: "No para los mensajes automáticos ni para el agente de Meta, que se configuran en la aplicación. Sí para conectar el agente de IA de otro programa.",
        },
        {
          q: "¿Puedo perder mi número por automatizar WhatsApp?",
          a: "El riesgo viene de las herramientas no oficiales, porque WhatsApp prohíbe los mensajes automatizados no autorizados. Usa las herramientas de la aplicación o la plataforma oficial.",
        },
      ],
    },
    de: {
      title: "WhatsApp Business automatisieren: die 4 Stufen, von kostenlos bis KI-Agent",
      metaTitle: "WhatsApp Business automatisieren: 4 Stufen und Kosten",
      metaDescription:
        "Kostenlose automatische Nachrichten, Metas KI-Agent, Software mit KI-Agent oder n8n: was jede Stufe leistet, was sie kostet und welche zu Ihnen passt.",
      excerpt:
        "WhatsApp Business automatisieren kann viererlei bedeuten: eine Abwesenheitsnachricht, der KI-Agent von Meta, eine Software an der API oder eine eigene Lösung. Was jede Variante leistet, was sie kostet und wie Sie wählen.",
      category: "CRM & Support",
      content: `Um WhatsApp Business zu automatisieren, beginnen Sie mit den kostenlosen Werkzeugen der App: Begrüßungsnachricht, Abwesenheitsnachricht und Schnellantworten. Stellen Ihre Kunden Fragen, die ein fester Text nicht beantwortet, brauchen Sie einen KI-Agenten: den von Meta oder den einer Software, die an die offizielle API angebunden ist. Eine eigene Lösung lohnt sich nur bei besonderem Bedarf.

## Die 4 Stufen in einer Tabelle

| Stufe | Was sie leistet | Was sie kostet | Für wen |
|---|---|---|---|
| Werkzeuge der App | Sendet einen festen Text | Kostenlos | Wenige Nachrichten am Tag |
| KI-Agent von Meta | Liest die Frage und antwortet | In der App kostenlos bis zu einem Limit | Nur WhatsApp, einfache Fragen |
| Software mit KI-Agent | Antwortet, nimmt Reservierungen an, übergibt | Ein Abonnement, plus Gebühren von Meta | Mehrere Kanäle oder mehrere Personen |
| Eigene Lösung (n8n, Entwickler) | Was Sie selbst bauen | Ihre Zeit, Hosting, Gebühren von Meta | Ein sehr spezieller Bedarf |

---

## Stufe 1: die automatischen Nachrichten der App

Sie richten sie im Tab **Tools** von WhatsApp Business ein:

- **Begrüßungsnachricht**: geht bei der ersten Nachricht eines Kunden raus oder nach 14 Tagen ohne Kontakt ([Quelle: WhatsApp](https://faq.whatsapp.com/501866148528310)).
- **Abwesenheitsnachricht**: geht raus, wenn Sie geschlossen haben oder beschäftigt sind ([Quelle: WhatsApp](https://faq.whatsapp.com/2565868990219715)).
- **Schnellantworten**: bis zu 50 gespeicherte Texte, die Sie selbst mit „/“ einfügen ([Quelle: WhatsApp](https://faq.whatsapp.com/1791149784551042)).

Erledigen Sie das heute, egal wofür Sie sich danach entscheiden. Unsere [Vorlagen für Abwesenheitsnachrichten](/de/blog/message-absence-whatsapp-business-exemples) sparen Ihnen Zeit. Die Grenze ist einfach: Alle bekommen denselben Text, und niemand liest die Frage.

## Stufe 2: der KI-Agent von Meta

Meta Business Agent liest die Frage des Kunden und antwortet mit Ihren Informationen. Sie aktivieren ihn in der App, sofern Ihr Unternehmen Zugang hat, was noch nicht überall der Fall ist. Dafür kann er Ihre Begrüßungs- und Abwesenheitsnachrichten abschalten, und er trennt Ihre verknüpften Geräte ([Quelle: WhatsApp](https://faq.whatsapp.com/291930066973116)).

Kosten, Aktivieren, Deaktivieren und ausgeschlossene Branchen finden Sie in [unserem Leitfaden zu Meta Business Agent](/de/blog/meta-business-agent-whatsapp).

## Stufe 3: eine Software mit KI-Agent

Die Software wird an die offizielle Plattform von WhatsApp angebunden. Der Agent antwortet, und Ihr Team verfolgt alles in einem gemeinsamen Posteingang. Diese Stufe lohnt sich in drei Fällen:

- Ihre Kunden schreiben auch über Instagram, per E-Mail oder über Ihre Website, oder sie rufen an;
- mehrere Personen antworten, und es muss klar sein, wer sich worum kümmert;
- der Agent soll etwas **tun**: einen freien Termin prüfen, eine Bestellung notieren, ein Paket finden.

### Was Meta zusätzlich berechnet

- **Die Antworten**: Die ersten 1.000 pro Monat sind je Nummer kostenlos, danach wird jede berechnet ([Quelle: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)). Für Frankreich rechnen Sie Ende 2026 mit 2 bis 3 Cent pro Antwort; in Deutschland gilt ein eigener Tarif.
- **Nachrichten, die Sie zuerst senden**, etwa eine Erinnerung: Sie brauchen eine von Meta genehmigte Vorlage, wenn der Kunde nicht kürzlich geschrieben hat ([Quelle: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)), und werden einzeln berechnet.

Beispiel: Bei 1.500 Antworten im Monat in Frankreich werden 500 berechnet, also 10 bis 15 €.

## Stufe 4: eine eigene Lösung

Ein Werkzeug wie n8n hat ein offizielles Modul, um WhatsApp-Nachrichten und Vorlagen zu senden ([Quelle: n8n](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp/)). Das ist flexibel, und Sie müssen an alles denken: verlorene Nachrichten, verärgerte Kunden, die Übergabe an einen Menschen, den Datenschutz. Wählen Sie diesen Weg, wenn jemand bei Ihnen die Lösung auch am Samstagabend reparieren kann.

## Drei Fehler, die Sie vermeiden sollten

- **Ein Werkzeug nutzen, das heimlich WhatsApp Web steuert.** WhatsApp verbietet nicht autorisierte automatisierte Nachrichten ([offizielle Seite](https://faq.whatsapp.com/5957850900902049)). Bestehen Sie auf einer Anbindung über die offizielle Plattform.
- **Am ersten Tag alles automatisieren.** Lassen Sie den Agenten Ihre fünf häufigsten Fragen beantworten, prüfen Sie eine Woche lang mit und erweitern Sie dann.
- **Den Ausweg verstecken.** Ein Kunde muss immer nach einem Menschen fragen können, vor allem bei einer Beschwerde oder einer Erstattung.

## Und Aevia Inbox?

Aevia Inbox, unser eigenes Produkt, gehört zu Stufe 3. Es vereint WhatsApp, Instagram, Messenger, E-Mail, Website-Chat und Telefon, ab 79 € pro Monat plus 100 € Einrichtung, mit 14 Tagen Test. Automatische Antworten stellen Sie Kanal für Kanal ein, und über eine Erstattung entscheidet immer ein Mensch.

Was es nicht kann: WhatsApp-Massenkampagnen, Unterhaltungen per SMS und TikTok. Der Tarif für 79 € verbindet höchstens 3 Nachrichtenkanäle, dazu den Website-Chat. Wenn Sie nur WhatsApp und einfache Fragen abdecken möchten, sind die Stufen 1 und 2 günstiger. Andernfalls finden Sie Details auf der [Preisseite](https://inbox.aevia.services/en/pricing) (auf Englisch) und auf der [Seite zur WhatsApp-Anbindung](https://inbox.aevia.services/en/solutions/whatsapp-business).

Zum Weiterlesen: [Termine über WhatsApp vereinbaren](/de/blog/prise-rendez-vous-whatsapp) und [App oder API, was ist der Unterschied](/de/blog/whatsapp-business-api-ou-application-difference).`,
      faq: [
        {
          q: "Kann ich WhatsApp Business kostenlos automatisieren?",
          a: "Ja, mit festen Texten: Begrüßungsnachricht, Abwesenheitsnachricht und Schnellantworten sind in der App kostenlos. Auch der KI-Agent von Meta ist dort bis zu einem Limit kostenlos, sofern Ihr Unternehmen Zugang hat.",
        },
        {
          q: "Was unterscheidet eine automatische Nachricht von einem KI-Agenten?",
          a: "Die automatische Nachricht sendet immer denselben Text. Der KI-Agent liest die Frage, sucht die Antwort in Ihren Informationen und kann handeln, zum Beispiel einen Termin vorschlagen.",
        },
        {
          q: "Brauche ich die WhatsApp-API, um Antworten zu automatisieren?",
          a: "Nein für automatische Nachrichten und den Agenten von Meta, die Sie in der App einrichten. Ja, wenn Sie den KI-Agenten einer anderen Software anbinden möchten.",
        },
        {
          q: "Kann ich durch die Automatisierung meine Nummer verlieren?",
          a: "Das Risiko liegt bei inoffiziellen Werkzeugen, denn WhatsApp verbietet nicht autorisierte automatisierte Nachrichten. Nutzen Sie die Werkzeuge der App oder die offizielle Plattform.",
        },
      ],
    },
    pt: {
      title: "Como automatizar o WhatsApp Business: os 4 níveis, do gratuito ao agente de IA",
      metaTitle: "Como automatizar o WhatsApp Business: 4 níveis e preços",
      metaDescription:
        "Mensagens automáticas grátis, agente de IA da Meta, sistema com agente de IA ou n8n: o que cada nível faz, quanto custa e qual escolher.",
      excerpt:
        "Automatizar o WhatsApp Business pode significar quatro coisas: uma mensagem de ausência, o agente de IA da Meta, um sistema conectado à API ou um projeto sob medida. O que cada um faz, quanto custa e como escolher.",
      category: "CRM e Atendimento",
      content: `Para automatizar o WhatsApp Business, comece pelas ferramentas gratuitas do aplicativo: mensagem de saudação, mensagem de ausência e respostas rápidas. Se os seus clientes fazem perguntas que um texto fixo não resolve, você precisa de um agente de IA: o da Meta ou o de um sistema conectado à API oficial. Um projeto sob medida só se justifica para uma necessidade específica.

## Os 4 níveis em uma tabela

| Nível | O que faz | Quanto custa | Para quem |
|---|---|---|---|
| Ferramentas do aplicativo | Envia um texto fixo | Gratuito | Poucas mensagens por dia |
| Agente de IA da Meta | Lê a pergunta e responde | Gratuito até um limite no aplicativo | Só WhatsApp, perguntas simples |
| Sistema com agente de IA | Responde, anota uma reserva, passa a conversa | Uma assinatura, mais as tarifas da Meta | Vários canais ou várias pessoas |
| Projeto sob medida (n8n, desenvolvedor) | O que você construir | O seu tempo, a hospedagem, as tarifas da Meta | Uma necessidade muito específica |

---

## Nível 1: as mensagens automáticas do aplicativo

Elas são configuradas na aba **Ferramentas** do WhatsApp Business:

- **Mensagem de saudação**: sai na primeira mensagem de um cliente, ou depois de 14 dias sem contato ([fonte: WhatsApp](https://faq.whatsapp.com/501866148528310)).
- **Mensagem de ausência**: sai quando você está fechado ou ocupado ([fonte: WhatsApp](https://faq.whatsapp.com/2565868990219715)).
- **Respostas rápidas**: até 50 textos salvos, que você mesmo insere digitando "/" ([fonte: WhatsApp](https://faq.whatsapp.com/1791149784551042)).

Faça isso hoje, seja qual for a escolha depois. Os nossos [exemplos de mensagem de ausência para copiar](/pt/blog/message-absence-whatsapp-business-exemples) economizam o seu tempo. O limite é simples: todo mundo recebe o mesmo texto e ninguém lê a pergunta.

## Nível 2: o agente de IA da Meta

O Meta Business Agent lê a pergunta do cliente e responde com as suas informações. Ele é ativado no aplicativo se a sua empresa tiver acesso, o que ainda não acontece em todo lugar. Em troca, pode desativar as suas mensagens de saudação e de ausência, e desconecta os seus aparelhos conectados ([fonte: WhatsApp](https://faq.whatsapp.com/291930066973116)).

Preço, ativação, desativação e setores excluídos: está tudo no [nosso guia do Meta Business Agent](/pt/blog/meta-business-agent-whatsapp).

## Nível 3: um sistema com agente de IA

O sistema se conecta à plataforma oficial do WhatsApp. O agente responde, e a sua equipe acompanha tudo em uma caixa de entrada compartilhada. Este nível é útil em três casos:

- os seus clientes também escrevem pelo Instagram, por e-mail ou pelo seu site, ou ligam;
- várias pessoas respondem, e é preciso saber quem cuida de quê;
- o agente precisa **fazer** alguma coisa: verificar um horário, anotar um pedido, localizar uma entrega.

### O que a Meta cobra à parte

- **As respostas**: as primeiras 1.000 de cada mês são gratuitas para cada número, e depois cada uma é cobrada ([fonte: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)). Para a França, conte de 2 a 3 centavos de euro por resposta no fim de 2026; o Brasil tem uma tarifa própria.
- **As mensagens que você envia primeiro**, como um lembrete: elas exigem um modelo aprovado pela Meta quando o cliente não escreveu recentemente ([fonte: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)), e são cobradas uma a uma.

Exemplo: com 1.500 respostas no mês na França, 500 são cobradas, ou seja, de 10 a 15 €.

## Nível 4: um projeto sob medida

Uma ferramenta como o n8n tem um módulo oficial para enviar mensagens e modelos do WhatsApp ([fonte: n8n](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp/)). É flexível, e cabe a você prever tudo: as mensagens perdidas, os clientes irritados, a passagem para uma pessoa, as regras sobre dados pessoais. Escolha esse caminho se alguém do seu lado souber consertar o projeto em um sábado à noite.

## Três erros a evitar

- **Usar uma ferramenta que controla o WhatsApp Web escondido.** O WhatsApp proíbe mensagens automatizadas não autorizadas ([página oficial](https://faq.whatsapp.com/5957850900902049)). Exija uma conexão pela plataforma oficial.
- **Automatizar tudo no primeiro dia.** Deixe o agente responder às suas cinco perguntas mais frequentes, revise durante uma semana e depois amplie.
- **Esconder a saída.** Um cliente sempre deve poder pedir para falar com uma pessoa, principalmente em caso de reclamação ou reembolso.

## E o Aevia Inbox?

O Aevia Inbox, que nós fazemos, fica no nível 3. Ele reúne WhatsApp, Instagram, Messenger, e-mail, chat do site e telefone, a partir de 79 € por mês mais 100 € de implantação, com 14 dias de teste. As respostas automáticas são ajustadas canal por canal, e um reembolso é sempre decidido por uma pessoa.

O que ele não faz: campanhas em massa no WhatsApp, conversas por SMS e TikTok. O plano de 79 € conecta no máximo 3 canais de mensagens, além do chat do site. Se a sua necessidade se limita ao WhatsApp e a perguntas simples, os níveis 1 e 2 vão custar menos. Caso contrário, veja a [página de Preços](https://inbox.aevia.services/pt-br/pricing) e [como funciona a conexão com o WhatsApp](https://inbox.aevia.services/pt-br/solutions/whatsapp-business).

Para continuar: [agendar horários pelo WhatsApp](/pt/blog/prise-rendez-vous-whatsapp) e [aplicativo ou API, qual é a diferença](/pt/blog/whatsapp-business-api-ou-application-difference).`,
      faq: [
        {
          q: "Dá para automatizar o WhatsApp Business de graça?",
          a: "Sim, com textos fixos: mensagem de saudação, mensagem de ausência e respostas rápidas são gratuitas no aplicativo. O agente de IA da Meta também é gratuito ali até um limite, se a sua empresa tiver acesso.",
        },
        {
          q: "Qual é a diferença entre uma mensagem automática e um agente de IA?",
          a: "A mensagem automática envia sempre o mesmo texto. O agente de IA lê a pergunta, procura a resposta nas suas informações e pode agir, por exemplo sugerindo um horário.",
        },
        {
          q: "Preciso da API do WhatsApp para automatizar as respostas?",
          a: "Não para as mensagens automáticas nem para o agente da Meta, que são configurados no aplicativo. Sim para conectar o agente de IA de outro sistema.",
        },
        {
          q: "Posso perder meu número ao automatizar o WhatsApp?",
          a: "O risco vem das ferramentas não oficiais, porque o WhatsApp proíbe mensagens automatizadas não autorizadas. Use as ferramentas do aplicativo ou a plataforma oficial.",
        },
      ],
    },
  },
};
