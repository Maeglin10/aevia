import type { BlogPost } from "../blog-posts";

/*
  Article pilier du 13/12/2026 — requête visée : « chatbot IA Shopify »
  (en : « AI chatbot for Shopify », es : « chatbot con IA para Shopify »).

  Angle distinct de agent-ia-whatsapp-boutique-en-ligne (qui traite WhatsApp
  et détaille la vérification pas à pas) : ici, choisir un chatbot pour une
  boutique Shopify, et dire exactement ce qu'Aevia fait et ne fait pas.

  Faits Aevia relus le 13/12/2026 sur skybot-inbox origin/main :
  - src/shopify/support/support-boutique.service.ts : commandes, produits et
    stock, politiques de la boutique lus dans Shopify ; vérification de la
    commande par le code (`trouverCommandeProuvee`, numéro + e-mail ou
    téléphone), essais limités (`LimiteurTentativesCommande`), escalade
    imposée par le code (`handoffImpose` : remboursement, retour,
    annulation, changement d'adresse) ;
  - src/workflow-engine/workflows/info.workflow.ts : le bloc de support est
    branché sur l'agent écrit ;
  - connexion Shopify : mise en place avec le commerçant au démarrage
    (arbitrage du 14/12/2026 : plus de « formule Business 399 € » ni de
    « Starter/Growth/Pro ne lisent pas les commandes ») ;
  - application Aevia Inbox pour le Shopify App Store : EN PRÉPARATION
    (décision du 2026-12-13), pas publiée — l'article ne dit jamais le
    contraire ;
  - langues : l'agent répond dans la langue du client (llms.txt du hub).
  Aucun client, aucun résultat chiffré.
*/
export const CHATBOT_SHOPIFY: BlogPost = {
  slug: "chatbot-ia-shopify",
  title: "Chatbot IA pour Shopify : les critères pour bien choisir, et ce qu'Aevia fait aujourd'hui",
  metaTitle: "Chatbot IA pour Shopify : bien choisir, ce qu'Aevia fait",
  metaDescription:
    "Les critères pour choisir un chatbot IA Shopify : stock et délais lus en direct, suivi de commande vérifié, retours confiés à une personne.",
  excerpt:
    "Un chatbot IA sur une boutique Shopify doit répondre juste sur le stock, les délais et le suivi de commande, sans jamais livrer la commande d'un client à un autre. Les critères pour choisir, les questions à poser à un éditeur, et ce que fait réellement Aevia Inbox avec Shopify.",
  date: "2026-12-13",
  readingTime: "6 min",
  category: "CRM & Support",
  content: `## À retenir en 30 secondes

- **Un bon chatbot Shopify lit la boutique en direct** : stock, prix, politiques de livraison et de retour, statut des commandes.
- **Le suivi de commande exige une preuve** : numéro de commande et e-mail ou téléphone de la commande, comparés par le logiciel et non jugés par l'IA.
- **Un remboursement, une annulation ou un retour passent toujours à une personne.**
- **Chez Aevia Inbox, la connexion Shopify se met en place avec vous au démarrage** ; une application Aevia Inbox pour le Shopify App Store est en préparation.

---

## Chatbot à scénarios ou agent IA ?

Beaucoup d'applications de chat proposent des arbres de questions : le client clique sur « Où est ma commande ? » et suit un parcours fixe. Cela marche tant que la question entre dans une case. Un agent IA lit la phrase du client telle qu'elle est écrite, va chercher la réponse dans la boutique et répond en une fois. La différence est détaillée dans [notre comparatif chatbot et agent IA](/fr/blog/chatbot-vs-agent-ia-conversationnel-difference).

## Les critères pour choisir

1. **Lecture en direct du catalogue** : stock et prix lus au moment de la question, pas recopiés une fois et vite périmés.
2. **Suivi de commande vérifié** : sans second élément, comme l'e-mail ou le téléphone de la commande, un chatbot qui répond sur un simple numéro donne l'adresse de vos clients à n'importe qui.
3. **Aucun indice pour un curieux** : une preuve fausse reçoit la même réponse qu'une commande introuvable, et le nombre d'essais est limité.
4. **Politiques lues dans la boutique** : délais, frais de port, retours, tels que vous les avez écrits dans Shopify.
5. **Remboursements transmis, jamais accordés** : l'agent recueille le numéro et le motif, puis vous passe la main.
6. **La langue du client** : une boutique qui vend à l'étranger reçoit des messages dans plusieurs langues.
7. **Un historique lisible** : chaque réponse donnée en votre nom reste visible, et vous reprenez la main dans le même fil.

## Ce qu'Aevia Inbox fait aujourd'hui avec Shopify

- **Suivi de commande** : l'agent donne le statut et le suivi d'une commande seulement quand le numéro et l'e-mail ou le téléphone de la commande correspondent. La comparaison est faite par le code, et les essais sont limités.
- **Produits et stock** : lus dans votre boutique au moment de la question.
- **Politiques de la boutique** : livraison, retours et remboursements, lus dans Shopify.
- **Transmission imposée par le code** : une demande de remboursement, de retour, d'annulation ou de changement d'adresse part vers votre équipe, même si le modèle oublie de le faire.
- **Tous vos canaux au même endroit** : chat du site, WhatsApp, Instagram, Facebook Messenger et e-mail arrivent dans la même boîte.

Pour le pas à pas de la vérification sur WhatsApp, voir [notre article sur l'agent IA WhatsApp d'une boutique en ligne](/fr/blog/agent-ia-whatsapp-boutique-en-ligne).

## Ce qu'Aevia ne fait pas (encore)

- **Pas encore sur le Shopify App Store** : l'application Aevia Inbox est en préparation. Aujourd'hui, la connexion Shopify se met en place avec vous au démarrage.
- **Aucune action sur une commande** : l'agent ne rembourse pas, n'annule pas et ne change pas une adresse.
- **Une seule plateforme de boutique connectée** : la lecture directe des commandes se fait avec Shopify. Pour une autre boutique en ligne, l'agent répond à partir de vos conditions écrites et vous transmet les questions de commande.

## Combien ça coûte

La connexion Shopify se met en place avec vous au démarrage. Les formules d'Aevia Inbox vont de 79 € à 999 € par mois, sans engagement, plus 100 € de mise en service unique. Hors zone euro, le même montant est facturé en dollars. Le détail est sur la [page Tarifs](https://inbox.aevia.services/fr/pricing).

Les premiers commerces peuvent aussi profiter de l'offre « Commerce fondateur » : garantie de 30 jours et, au choix, la mise en service offerte ou un site Aevia Launch. Les conditions sont sur [la page de l'offre](/fr/founder-offer).

## Cinq questions à poser à un éditeur

1. Comment le suivi de commande est-il protégé ?
2. Le stock est-il lu en direct, ou copié une fois ?
3. Que se passe-t-il quand un client demande un remboursement ?
4. Puis-je couper les réponses automatiques pendant les soldes ?
5. Où puis-je relire ce que l'agent a répondu en mon nom ?

Pour organiser le service client autour de l'agent, voir aussi [notre guide pour gérer seul le SAV de sa boutique](/fr/blog/sav-boutique-en-ligne-seul).`,
  faq: [
    {
      q: "Un chatbot IA peut-il donner le suivi d'une commande Shopify ?",
      a: "Oui, à condition de vérifier que la commande appartient bien au client : numéro de commande plus e-mail ou téléphone de la commande, comparés par le logiciel.",
    },
    {
      q: "Le chatbot peut-il rembourser un client ?",
      a: "Il ne doit pas. Chez Aevia Inbox, une demande de remboursement est transmise à une personne de votre équipe, qui décide.",
    },
    {
      q: "Aevia Inbox est-il disponible sur le Shopify App Store ?",
      a: "Pas encore : l'application est en préparation. Aujourd'hui, la connexion Shopify se met en place avec vous au démarrage.",
    },
    {
      q: "Combien coûte la connexion Shopify chez Aevia ?",
      a: "La connexion se met en place avec vous au démarrage : écrivez-nous pour en parler. Les formules d'Aevia Inbox vont de 79 € à 999 € par mois, plus 100 € de mise en service unique, sans engagement.",
    },
    {
      q: "Le chatbot répond-il dans la langue du client ?",
      a: "Oui : l'agent répond dans la langue dans laquelle le client écrit, ce qui compte pour une boutique qui vend à l'étranger.",
    },
    {
      q: "Fonctionne-t-il aussi sur WhatsApp et Instagram ?",
      a: "Oui : les messages du chat du site, de WhatsApp, d'Instagram, de Messenger et de l'e-mail arrivent dans la même boîte, et l'agent y répond avec les mêmes règles.",
    },
  ],
  i18n: {
    en: {
      title: "AI chatbot for Shopify: how to choose well, and what Aevia does today",
      metaTitle: "AI chatbot for Shopify: how to choose, and what Aevia does",
      metaDescription:
        "How to choose an AI chatbot for Shopify: live stock and delivery times, verified order tracking, returns handed to a person.",
      excerpt:
        "An AI chatbot on a Shopify store must answer correctly about stock, delivery times and order tracking, without ever handing one customer's order to someone else. The criteria for choosing, the questions to ask a vendor, and what Aevia Inbox really does with Shopify.",
      category: "CRM & Support",
      content: `## Key points in 30 seconds

- **A good Shopify chatbot reads the store live**: stock, prices, shipping and return policies, order status.
- **Order tracking requires proof**: order number plus the order's email or phone number, compared by the software and not judged by the AI.
- **A refund, a cancellation or a return always goes to a person.**
- **At Aevia Inbox, the Shopify connection is set up with you when you start**; an Aevia Inbox app for the Shopify App Store is in preparation.

---

## Scripted chatbot or AI agent?

Many chat apps offer question trees: the customer clicks “Where is my order?” and follows a fixed path. That works as long as the question fits a box. An AI agent reads the customer's sentence as written, looks up the answer in the store and replies in one go. The difference is detailed in [our chatbot versus AI agent comparison](/en/blog/chatbot-vs-agent-ia-conversationnel-difference).

## The criteria for choosing

1. **Live catalogue reading**: stock and prices read at the moment of the question, not copied once and soon out of date.
2. **Verified order tracking**: without a second element, such as the order's email or phone number, a chatbot that answers on a bare number gives your customers' addresses to anyone.
3. **No clue for a snoop**: false proof gets the same answer as an order that cannot be found, and the number of attempts is limited.
4. **Policies read from the store**: delivery times, shipping costs, returns, as you wrote them in Shopify.
5. **Refunds passed on, never granted**: the agent collects the number and the reason, then hands over to you.
6. **The customer's language**: a store that sells abroad receives messages in several languages.
7. **A readable history**: every reply given in your name stays visible, and you take back control in the same thread.

## What Aevia Inbox does today with Shopify

- **Order tracking**: the agent gives an order's status and tracking only when the number and the order's email or phone number match. The comparison is done by the code, and attempts are limited.
- **Products and stock**: read from your store at the moment of the question.
- **Store policies**: shipping, returns and refunds, read from Shopify.
- **Handover enforced by the code**: a request for a refund, a return, a cancellation or an address change goes to your team, even if the model forgets to do it.
- **All your channels in one place**: website chat, WhatsApp, Instagram, Facebook Messenger and email arrive in the same inbox.

For the step-by-step verification on WhatsApp, see [our article on an online store's AI WhatsApp agent](/en/blog/agent-ia-whatsapp-boutique-en-ligne).

## What Aevia does not do (yet)

- **Not on the Shopify App Store yet**: the Aevia Inbox app is in preparation. Today, the Shopify connection is set up with you when you start.
- **No action on an order**: the agent does not refund, cancel or change an address.
- **A single connected store platform**: direct order reading works with Shopify. For another online store, the agent answers from your written terms and passes order questions on to you.

## What it costs

The Shopify connection is set up with you when you start. Aevia Inbox plans range from €79 to €999 per month, with no commitment, plus a one-time €100 setup fee. Outside the euro zone, the same amount is billed in US dollars. Details are on the [Pricing page](https://inbox.aevia.services/en/pricing).

The first businesses can also benefit from the “Commerce fondateur” (founding business) offer: a 30-day guarantee and either free setup or an Aevia Launch website. The terms are on [the offer page](/en/founder-offer).

## Five questions to ask a vendor

1. How is order tracking protected?
2. Is stock read live, or copied once?
3. What happens when a customer asks for a refund?
4. Can I switch off automatic replies during sales?
5. Where can I reread what the agent replied in my name?

To organise customer service around the agent, see also [our guide to running your store's customer service alone](/en/blog/sav-boutique-en-ligne-seul).`,
      faq: [
        {
          q: "Can an AI chatbot give tracking for a Shopify order?",
          a: "Yes, provided it checks that the order really belongs to the customer: order number plus the order's email or phone number, compared by the software.",
        },
        {
          q: "Can the chatbot refund a customer?",
          a: "It must not. At Aevia Inbox, a refund request is passed to a person on your team, who decides.",
        },
        {
          q: "Is Aevia Inbox available on the Shopify App Store?",
          a: "Not yet: the app is in preparation. Today, the Shopify connection is set up with you when you start.",
        },
        {
          q: "How much does the Shopify connection cost at Aevia?",
          a: "The connection is set up with you when you start: write to us to talk it through. Aevia Inbox plans range from €79 to €999 per month, plus a one-time €100 setup fee, with no commitment.",
        },
        {
          q: "Does the chatbot answer in the customer's language?",
          a: "Yes: the agent answers in the language the customer writes in, which matters for a store that sells abroad.",
        },
        {
          q: "Does it also work on WhatsApp and Instagram?",
          a: "Yes: messages from the website chat, WhatsApp, Instagram, Messenger and email arrive in the same inbox, and the agent answers them with the same rules.",
        },
      ],
    },
    es: {
      title: "Chatbot con IA para Shopify: los criterios para elegir bien y lo que Aevia hace hoy",
      metaTitle: "Chatbot con IA para Shopify: cómo elegir y qué hace Aevia",
      metaDescription:
        "Cómo elegir un chatbot con IA para Shopify: stock y plazos leídos en directo, seguimiento de pedido verificado, devoluciones a una persona.",
      excerpt:
        "Un chatbot con IA en una tienda Shopify debe responder con exactitud sobre el stock, los plazos y el seguimiento del pedido, sin entregar nunca el pedido de un cliente a otro. Los criterios para elegir, las preguntas que hacer a un proveedor y lo que Aevia Inbox hace realmente con Shopify.",
      category: "CRM y Soporte",
      content: `## Lo esencial en 30 segundos

- **Un buen chatbot de Shopify lee la tienda en directo**: stock, precios, políticas de envío y de devolución, estado de los pedidos.
- **El seguimiento de un pedido exige una prueba**: número de pedido y correo o teléfono del pedido, comparados por el software y no juzgados por la IA.
- **Un reembolso, una anulación o una devolución pasan siempre a una persona.**
- **En Aevia Inbox, la conexión con Shopify se configura contigo al empezar**; una aplicación Aevia Inbox para la Shopify App Store está en preparación.

---

## ¿Chatbot con guion o agente IA?

Muchas aplicaciones de chat ofrecen árboles de preguntas: el cliente pulsa «¿Dónde está mi pedido?» y sigue un recorrido fijo. Funciona mientras la pregunta encaje en una casilla. Un agente IA lee la frase del cliente tal como está escrita, busca la respuesta en la tienda y responde de una vez. La diferencia se explica en [nuestra comparativa entre chatbot y agente IA](/es/blog/chatbot-vs-agent-ia-conversationnel-difference).

## Los criterios para elegir

1. **Lectura del catálogo en directo**: stock y precios leídos en el momento de la pregunta, no copiados una vez y pronto desfasados.
2. **Seguimiento del pedido verificado**: sin un segundo dato, como el correo o el teléfono del pedido, un chatbot que responde con un simple número da la dirección de tus clientes a cualquiera.
3. **Ninguna pista para un curioso**: una prueba falsa recibe la misma respuesta que un pedido inexistente, y el número de intentos está limitado.
4. **Políticas leídas en la tienda**: plazos, gastos de envío, devoluciones, tal como los escribiste en Shopify.
5. **Reembolsos transmitidos, nunca concedidos**: el agente recoge el número y el motivo, y te pasa el control.
6. **El idioma del cliente**: una tienda que vende al extranjero recibe mensajes en varios idiomas.
7. **Un historial legible**: cada respuesta dada en tu nombre queda visible, y retomas el control en el mismo hilo.

## Lo que Aevia Inbox hace hoy con Shopify

- **Seguimiento del pedido**: el agente da el estado y el seguimiento de un pedido solo cuando el número y el correo o el teléfono del pedido coinciden. La comparación la hace el código, y los intentos están limitados.
- **Productos y stock**: leídos en tu tienda en el momento de la pregunta.
- **Políticas de la tienda**: envíos, devoluciones y reembolsos, leídos en Shopify.
- **Traspaso impuesto por el código**: una petición de reembolso, devolución, anulación o cambio de dirección se envía a tu equipo, aunque el modelo olvide hacerlo.
- **Todos tus canales en un solo lugar**: el chat de la web, WhatsApp, Instagram, Facebook Messenger y el correo llegan a la misma bandeja.

Para el paso a paso de la verificación en WhatsApp, consulta [nuestro artículo sobre el agente IA de WhatsApp de una tienda online](/es/blog/agent-ia-whatsapp-boutique-en-ligne).

## Lo que Aevia no hace (todavía)

- **Todavía no está en la Shopify App Store**: la aplicación Aevia Inbox está en preparación. Hoy, la conexión con Shopify se configura contigo al empezar.
- **Ninguna acción sobre un pedido**: el agente no reembolsa, no anula y no cambia una dirección.
- **Una sola plataforma de tienda conectada**: la lectura directa de pedidos funciona con Shopify. Para otra tienda online, el agente responde a partir de tus condiciones escritas y te transmite las preguntas sobre pedidos.

## Cuánto cuesta

La conexión con Shopify se configura contigo al empezar. Los planes de Aevia Inbox van de 79 € a 999 € al mes, sin permanencia, más una cuota única de puesta en marcha de 100 €. Fuera de la zona euro, se factura el mismo importe en dólares. El detalle está en la [página de precios](https://inbox.aevia.services/es/pricing).

Los primeros comercios también pueden aprovechar la oferta «Commerce fondateur» (comercio fundador): garantía de 30 días y, a elegir, la puesta en marcha gratuita o una web Aevia Launch. Las condiciones están en [la página de la oferta](/es/founder-offer).

## Cinco preguntas para un proveedor

1. ¿Cómo se protege el seguimiento de los pedidos?
2. ¿El stock se lee en directo o se copia una vez?
3. ¿Qué pasa cuando un cliente pide un reembolso?
4. ¿Puedo desactivar las respuestas automáticas durante las rebajas?
5. ¿Dónde puedo releer lo que el agente respondió en mi nombre?

Para organizar la atención al cliente alrededor del agente, consulta también [nuestra guía para gestionar sola o solo la posventa de tu tienda](/es/blog/sav-boutique-en-ligne-seul).`,
      faq: [
        {
          q: "¿Puede un chatbot con IA dar el seguimiento de un pedido de Shopify?",
          a: "Sí, siempre que compruebe que el pedido pertenece al cliente: número de pedido más el correo o el teléfono del pedido, comparados por el software.",
        },
        {
          q: "¿Puede el chatbot reembolsar a un cliente?",
          a: "No debe. En Aevia Inbox, una petición de reembolso se transmite a una persona de tu equipo, que decide.",
        },
        {
          q: "¿Está Aevia Inbox disponible en la Shopify App Store?",
          a: "Todavía no: la aplicación está en preparación. Hoy, la conexión con Shopify se configura contigo al empezar.",
        },
        {
          q: "¿Cuánto cuesta la conexión con Shopify en Aevia?",
          a: "La conexión se configura contigo al empezar: escríbenos para hablarlo. Los planes de Aevia Inbox van de 79 € a 999 € al mes, más una cuota única de puesta en marcha de 100 €, sin permanencia.",
        },
        {
          q: "¿El chatbot responde en el idioma del cliente?",
          a: "Sí: el agente responde en el idioma en el que escribe el cliente, algo importante para una tienda que vende al extranjero.",
        },
        {
          q: "¿Funciona también en WhatsApp e Instagram?",
          a: "Sí: los mensajes del chat de la web, de WhatsApp, de Instagram, de Messenger y del correo llegan a la misma bandeja, y el agente responde con las mismas reglas.",
        },
      ],
    },
    de: {
      title: "KI-Chatbot für Shopify: Kriterien für die richtige Wahl, und was Aevia heute macht",
      metaTitle: "KI-Chatbot für Shopify: richtig wählen, was Aevia macht",
      metaDescription:
        "So wählen Sie einen KI-Chatbot für Shopify: Bestand und Lieferzeiten live, geprüfte Sendungsverfolgung, Rücksendungen an einen Menschen.",
      excerpt:
        "Ein KI-Chatbot in einem Shopify-Shop muss korrekt über Bestand, Lieferzeiten und Sendungsverfolgung antworten, ohne jemals die Bestellung eines Kunden an einen anderen herauszugeben. Die Kriterien für die Wahl, die Fragen an einen Anbieter, und was Aevia Inbox mit Shopify wirklich macht.",
      category: "CRM & Support",
      content: `## Das Wichtigste in 30 Sekunden

- **Ein guter Shopify-Chatbot liest den Shop live**: Bestand, Preise, Versand- und Rückgaberichtlinien, Bestellstatus.
- **Die Sendungsverfolgung verlangt einen Nachweis**: Bestellnummer plus E-Mail oder Telefonnummer der Bestellung, von der Software verglichen und nicht von der KI beurteilt.
- **Eine Erstattung, eine Stornierung oder eine Rücksendung geht immer an einen Menschen.**
- **Bei Aevia Inbox richten wir die Shopify-Anbindung beim Start mit Ihnen ein**; eine Aevia-Inbox-App für den Shopify App Store ist in Vorbereitung.

---

## Chatbot mit Skript oder KI-Agent?

Viele Chat-Apps bieten Fragebäume: Der Kunde klickt auf „Wo ist meine Bestellung?“ und folgt einem festen Pfad. Das funktioniert, solange die Frage in ein Kästchen passt. Ein KI-Agent liest den Satz des Kunden so, wie er geschrieben ist, sucht die Antwort im Shop und antwortet in einem Schritt. Den Unterschied erklärt [unser Vergleich zwischen Chatbot und KI-Agent](/de/blog/chatbot-vs-agent-ia-conversationnel-difference).

## Die Kriterien für die Wahl

1. **Katalog live gelesen**: Bestand und Preise zum Zeitpunkt der Frage gelesen, nicht einmal kopiert und bald veraltet.
2. **Geprüfte Sendungsverfolgung**: Ohne zweites Merkmal, etwa die E-Mail oder Telefonnummer der Bestellung, gibt ein Chatbot, der auf eine bloße Nummer antwortet, die Adressen Ihrer Kunden an jeden heraus.
3. **Kein Hinweis für Neugierige**: Ein falscher Nachweis erhält dieselbe Antwort wie eine unauffindbare Bestellung, und die Zahl der Versuche ist begrenzt.
4. **Richtlinien aus dem Shop gelesen**: Lieferzeiten, Versandkosten, Rückgaben, so wie Sie sie in Shopify geschrieben haben.
5. **Erstattungen weitergeleitet, nie gewährt**: Der Agent nimmt Nummer und Grund auf und übergibt dann an Sie.
6. **Die Sprache des Kunden**: Ein Shop, der ins Ausland verkauft, erhält Nachrichten in mehreren Sprachen.
7. **Ein lesbarer Verlauf**: Jede in Ihrem Namen gegebene Antwort bleibt sichtbar, und Sie übernehmen im selben Faden.

## Was Aevia Inbox heute mit Shopify macht

- **Sendungsverfolgung**: Der Agent nennt Status und Sendungsverfolgung einer Bestellung nur, wenn Nummer und E-Mail oder Telefonnummer der Bestellung übereinstimmen. Der Vergleich erfolgt im Code, und die Versuche sind begrenzt.
- **Produkte und Bestand**: zum Zeitpunkt der Frage aus Ihrem Shop gelesen.
- **Richtlinien des Shops**: Versand, Rückgaben und Erstattungen, aus Shopify gelesen.
- **Übergabe durch den Code erzwungen**: Eine Anfrage zu Erstattung, Rücksendung, Stornierung oder Adressänderung geht an Ihr Team, auch wenn das Modell es vergisst.
- **Alle Kanäle an einem Ort**: Website-Chat, WhatsApp, Instagram, Facebook Messenger und E-Mail landen im selben Posteingang.

Die Prüfung Schritt für Schritt auf WhatsApp beschreibt [unser Artikel über den KI-Agenten für WhatsApp eines Onlineshops](/de/blog/agent-ia-whatsapp-boutique-en-ligne).

## Was Aevia (noch) nicht macht

- **Noch nicht im Shopify App Store**: Die App Aevia Inbox ist in Vorbereitung. Heute richten wir die Shopify-Anbindung beim Start mit Ihnen ein.
- **Keine Aktion an einer Bestellung**: Der Agent erstattet nicht, storniert nicht und ändert keine Adresse.
- **Eine einzige angebundene Shop-Plattform**: Das direkte Lesen von Bestellungen funktioniert mit Shopify. Bei einem anderen Onlineshop antwortet der Agent auf Grundlage Ihrer schriftlichen Bedingungen und leitet Bestellfragen an Sie weiter.

## Was es kostet

Die Shopify-Anbindung richten wir beim Start mit Ihnen ein. Die Tarife von Aevia Inbox kosten 79 € bis 999 € pro Monat, ohne Mindestlaufzeit, zuzüglich einer einmaligen Einrichtungsgebühr von 100 €. Außerhalb der Eurozone wird derselbe Betrag in US-Dollar berechnet. Details stehen auf der [Preisseite](https://inbox.aevia.services/en/pricing).

Die ersten Betriebe können außerdem das Angebot „Commerce fondateur“ (Gründungsbetrieb) nutzen: 30 Tage Garantie und nach Wahl die kostenlose Einrichtung oder eine Aevia-Launch-Website. Die Bedingungen stehen auf [der Angebotsseite](/de/founder-offer).

## Fünf Fragen an einen Anbieter

1. Wie ist die Sendungsverfolgung geschützt?
2. Wird der Bestand live gelesen oder einmal kopiert?
3. Was passiert, wenn ein Kunde eine Erstattung verlangt?
4. Kann ich automatische Antworten während des Schlussverkaufs abschalten?
5. Wo kann ich nachlesen, was der Agent in meinem Namen geantwortet hat?

Wie Sie den Kundenservice um den Agenten herum organisieren, lesen Sie in [unserem Leitfaden, den Kundenservice eines Shops allein zu stemmen](/de/blog/sav-boutique-en-ligne-seul).`,
      faq: [
        {
          q: "Kann ein KI-Chatbot die Sendungsverfolgung einer Shopify-Bestellung nennen?",
          a: "Ja, sofern er prüft, dass die Bestellung wirklich dem Kunden gehört: Bestellnummer plus E-Mail oder Telefonnummer der Bestellung, von der Software verglichen.",
        },
        {
          q: "Kann der Chatbot einem Kunden Geld erstatten?",
          a: "Das darf er nicht. Bei Aevia Inbox wird eine Erstattungsanfrage an eine Person in Ihrem Team weitergeleitet, die entscheidet.",
        },
        {
          q: "Ist Aevia Inbox im Shopify App Store verfügbar?",
          a: "Noch nicht: Die App ist in Vorbereitung. Heute richten wir die Shopify-Anbindung beim Start mit Ihnen ein.",
        },
        {
          q: "Was kostet die Shopify-Anbindung bei Aevia?",
          a: "Die Anbindung richten wir beim Start mit Ihnen ein: Schreiben Sie uns. Die Tarife von Aevia Inbox kosten 79 € bis 999 € pro Monat, zuzüglich einer einmaligen Einrichtungsgebühr von 100 €, ohne Mindestlaufzeit.",
        },
        {
          q: "Antwortet der Chatbot in der Sprache des Kunden?",
          a: "Ja: Der Agent antwortet in der Sprache, in der der Kunde schreibt, was für einen Shop mit Kunden im Ausland wichtig ist.",
        },
        {
          q: "Funktioniert er auch auf WhatsApp und Instagram?",
          a: "Ja: Nachrichten aus dem Website-Chat, von WhatsApp, Instagram, Messenger und per E-Mail landen im selben Posteingang, und der Agent beantwortet sie nach denselben Regeln.",
        },
      ],
    },
    pt: {
      title: "Chatbot com IA para Shopify: os critérios para escolher bem e o que a Aevia faz hoje",
      metaTitle: "Chatbot com IA para Shopify: como escolher, o que Aevia faz",
      metaDescription:
        "Como escolher um chatbot com IA para Shopify: estoque e prazos lidos ao vivo, rastreio de pedido verificado, devoluções para uma pessoa.",
      excerpt:
        "Um chatbot com IA em uma loja Shopify precisa responder com precisão sobre estoque, prazos e rastreamento do pedido, sem nunca entregar o pedido de um cliente a outra pessoa. Os critérios para escolher, as perguntas para fazer a um fornecedor e o que o Aevia Inbox realmente faz com a Shopify.",
      category: "CRM e Suporte",
      content: `## O essencial em 30 segundos

- **Um bom chatbot para Shopify lê a loja em tempo real**: estoque, preços, políticas de entrega e de devolução, status dos pedidos.
- **O rastreamento do pedido exige uma prova**: número do pedido e e-mail ou telefone do pedido, comparados pelo software e não julgados pela IA.
- **Um reembolso, um cancelamento ou uma devolução sempre vão para uma pessoa.**
- **No Aevia Inbox, a conexão com a Shopify é configurada com você no início**; um aplicativo Aevia Inbox para a Shopify App Store está em preparação.

---

## Chatbot com roteiro ou agente de IA?

Muitos aplicativos de chat oferecem árvores de perguntas: o cliente clica em “Onde está meu pedido?” e segue um caminho fixo. Funciona enquanto a pergunta cabe em uma opção. Um agente de IA lê a frase do cliente do jeito que ela foi escrita, busca a resposta na loja e responde de uma vez. A diferença está explicada no [nosso comparativo entre chatbot e agente de IA](/pt/blog/chatbot-vs-agent-ia-conversationnel-difference).

## Os critérios para escolher

1. **Leitura do catálogo em tempo real**: estoque e preços lidos no momento da pergunta, não copiados uma vez e logo desatualizados.
2. **Rastreamento do pedido verificado**: sem um segundo dado, como o e-mail ou o telefone do pedido, um chatbot que responde a um simples número entrega o endereço dos seus clientes a qualquer um.
3. **Nenhuma pista para um curioso**: uma prova falsa recebe a mesma resposta que um pedido inexistente, e o número de tentativas é limitado.
4. **Políticas lidas na loja**: prazos, frete, devoluções, do jeito que você escreveu na Shopify.
5. **Reembolsos repassados, nunca concedidos**: o agente coleta o número e o motivo, e depois passa o controle para você.
6. **O idioma do cliente**: uma loja que vende para o exterior recebe mensagens em vários idiomas.
7. **Um histórico legível**: cada resposta dada em seu nome fica visível, e você retoma o controle na mesma conversa.

## O que o Aevia Inbox faz hoje com a Shopify

- **Rastreamento do pedido**: o agente informa o status e o rastreamento de um pedido só quando o número e o e-mail ou o telefone do pedido coincidem. A comparação é feita pelo código, e as tentativas são limitadas.
- **Produtos e estoque**: lidos na sua loja no momento da pergunta.
- **Políticas da loja**: entrega, devoluções e reembolsos, lidos na Shopify.
- **Repasse imposto pelo código**: um pedido de reembolso, devolução, cancelamento ou mudança de endereço vai para a sua equipe, mesmo que o modelo esqueça de fazer isso.
- **Todos os seus canais no mesmo lugar**: o chat do site, WhatsApp, Instagram, Facebook Messenger e e-mail chegam na mesma caixa de entrada.

Para o passo a passo da verificação no WhatsApp, veja [nosso artigo sobre o agente de IA no WhatsApp de uma loja virtual](/pt/blog/agent-ia-whatsapp-boutique-en-ligne).

## O que a Aevia (ainda) não faz

- **Ainda não está na Shopify App Store**: o aplicativo Aevia Inbox está em preparação. Hoje, a conexão com a Shopify é configurada com você no início.
- **Nenhuma ação sobre um pedido**: o agente não reembolsa, não cancela e não muda um endereço.
- **Uma única plataforma de loja conectada**: a leitura direta dos pedidos funciona com a Shopify. Para outra loja virtual, o agente responde a partir das suas condições escritas e repassa para você as perguntas sobre pedidos.

## Quanto custa

A conexão com a Shopify é configurada com você no início. Os planos do Aevia Inbox vão de 79 € a 999 € por mês, sem fidelidade, mais uma taxa única de implantação de 100 €. Fora da zona do euro, o mesmo valor é cobrado em dólares. Os detalhes estão na [página de preços](https://inbox.aevia.services/pt-br/pricing).

Os primeiros comércios também podem aproveitar a oferta “Commerce fondateur” (comércio fundador): garantia de 30 dias e, à sua escolha, a implantação gratuita ou um site Aevia Launch. As condições estão na [página da oferta](/pt/founder-offer).

## Cinco perguntas para um fornecedor

1. Como o rastreamento dos pedidos é protegido?
2. O estoque é lido em tempo real ou copiado uma vez?
3. O que acontece quando um cliente pede um reembolso?
4. Posso desligar as respostas automáticas durante as promoções?
5. Onde posso reler o que o agente respondeu em meu nome?

Para organizar o atendimento ao cliente em torno do agente, veja também [nosso guia para cuidar sozinho do pós-venda da sua loja](/pt/blog/sav-boutique-en-ligne-seul).`,
      faq: [
        {
          q: "Um chatbot com IA consegue informar o rastreamento de um pedido da Shopify?",
          a: "Sim, desde que verifique que o pedido pertence mesmo ao cliente: número do pedido mais o e-mail ou o telefone do pedido, comparados pelo software.",
        },
        {
          q: "O chatbot pode reembolsar um cliente?",
          a: "Não deve. No Aevia Inbox, um pedido de reembolso é repassado para uma pessoa da sua equipe, que decide.",
        },
        {
          q: "O Aevia Inbox está disponível na Shopify App Store?",
          a: "Ainda não: o aplicativo está em preparação. Hoje, a conexão com a Shopify é configurada com você no início.",
        },
        {
          q: "Quanto custa a conexão com a Shopify na Aevia?",
          a: "A conexão é configurada com você no início: escreva para nós. Os planos do Aevia Inbox vão de 79 € a 999 € por mês, mais uma taxa única de implantação de 100 €, sem fidelidade.",
        },
        {
          q: "O chatbot responde no idioma do cliente?",
          a: "Sim: o agente responde no idioma em que o cliente escreve, o que importa para uma loja que vende para o exterior.",
        },
        {
          q: "Funciona também no WhatsApp e no Instagram?",
          a: "Sim: as mensagens do chat do site, do WhatsApp, do Instagram, do Messenger e do e-mail chegam na mesma caixa de entrada, e o agente responde com as mesmas regras.",
        },
      ],
    },
  },
};
