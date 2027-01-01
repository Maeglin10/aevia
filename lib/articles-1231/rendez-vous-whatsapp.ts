import type { BlogPost } from "../blog-posts";

/*
  Guide du 31/12/2026 — requêtes visées : « whatsapp appointment booking
  system / reminder », « sistema de reservas por whatsapp », « agendamento
  whatsapp », « whatsapp business terminbuchung » (saisie semi-automatique de
  Google, 31/12/2026).

  Voisins, non répétés : reservations-restaurant-instagram-whatsapp
  (restaurants), repondre-messages-instagram-salon-coiffure,
  prise-rendez-vous-ia-cabinet-dentaire (cabinets).

  Sources lues le 31/12/2026 : documentation Meta « Templates overview »
  (seul le modèle validé peut partir hors de la fenêtre de service),
  « Pricing » (1 000 messages de service gratuits), « Meta Business Agent
  overview » (santé exclue) ; aide WhatsApp 1791149784551042 (réponses
  rapides) ; aide WhatsApp sur le calendrier de Meta Business Agent (un seul
  compte à la fois, lue dans l'aide, adresse non relevée).

  Faits Aevia : inbox.aevia.services/fr/pricing et src/rappels/rappels-rendez-vous.service.ts (rappel activé par le
  commerçant, jamais par défaut ; WhatsApp par modèle validé). Aucune limite de
  formule n'est écrite ici : le code des rappels n'en applique pas.
  Aucun taux d'absence cité : pas de source solide lue.
*/
export const RENDEZ_VOUS_WHATSAPP: BlogPost = {
  slug: "prise-rendez-vous-whatsapp",
  title: "Prise de rendez-vous sur WhatsApp : 3 méthodes, les rappels et les messages à copier",
  metaTitle: "Prise de rendez-vous sur WhatsApp : 3 méthodes et rappels",
  metaDescription:
    "À la main, avec un lien de réservation ou avec un agent IA relié à l'agenda : comment prendre des rendez-vous sur WhatsApp et envoyer des rappels.",
  excerpt:
    "Vos clients veulent réserver en écrivant sur WhatsApp. Trois façons de faire : à la main, avec un lien de réservation, ou avec un agent IA relié à votre agenda. Avec les règles de Meta pour les rappels et des messages prêts à copier.",
  date: "2026-12-31",
  readingTime: "6 min",
  category: "CRM & Support",
  content: `On peut prendre des rendez-vous sur WhatsApp de trois façons : répondre à la main, envoyer un lien de réservation, ou laisser un agent IA proposer les créneaux libres de votre agenda. Sous une dizaine de demandes par semaine, la première suffit. Au-delà, ou si vous ne pouvez pas répondre pendant un soin ou un chantier, les deux autres évitent de perdre des clients.

## Quelle méthode choisir

| Méthode | Effort pour le client | Travail pour vous | Risque de double réservation |
|---|---|---|---|
| À la main | Il attend votre réponse | Chaque demande | Réel si vous notez plus tard |
| Lien de réservation | Il quitte WhatsApp et remplit un formulaire | Presque aucun | Faible, l'outil tient l'agenda |
| Agent IA relié à l'agenda | Il écrit normalement | Vérifier et corriger | Faible si l'agenda est à jour |

---

## Méthode 1 : à la main, mais bien organisée

Enregistrez trois réponses rapides dans WhatsApp Business (**Outils**, **Réponses rapides**), puis insérez-les en tapant « / » ([source : WhatsApp](https://faq.whatsapp.com/1791149784551042)).

- **Pour demander ce qui manque** : « Bonjour, avec plaisir. Pour quelle prestation, et plutôt quel jour ? Matin ou après-midi ? »
- **Pour proposer deux créneaux** : « Je peux vous recevoir [jour] à [heure] ou [jour] à [heure]. Lequel vous convient ? »
- **Pour confirmer** : « C'est noté : [prestation], [jour] à [heure], au nom de [nom]. En cas d'empêchement, répondez simplement à ce message. »

Proposer deux créneaux précis raccourcit l'échange, alors que « quand êtes-vous disponible ? » le rallonge. Notez le rendez-vous dans l'agenda **avant** d'envoyer la confirmation.

## Méthode 2 : un lien de réservation

Si vous avez déjà un outil de réservation en ligne, placez son lien dans votre message d'accueil et votre message d'absence. C'est fiable et peu coûteux. Le défaut : une partie des clients écrit sur WhatsApp justement pour ne pas remplir un formulaire. Gardez donc une réponse humaine pour ceux qui ne cliquent pas.

## Méthode 3 : un agent IA relié à votre agenda

L'agent comprend « vendredi après 17 h, pour une coupe », regarde les créneaux libres et propose. Avant de choisir un outil, posez quatre questions :

- **Lit-il vraiment l'agenda**, ou note-t-il seulement une demande que vous devrez confirmer ?
- **Que fait-il quand il ne sait pas** : passe-t-il la main à une personne ?
- **Le client peut-il déplacer ou annuler** en écrivant ?
- **Mon métier est-il accepté ?** Sur sa plateforme, Meta exclut la santé de son propre agent ([source : Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)).

L'agent de Meta peut planifier des rendez-vous si vous lui connectez un compte de calendrier dans l'application. Il faut y avoir accès : voyez [notre guide de Meta Business Agent](/fr/blog/meta-business-agent-whatsapp).

## Envoyer un rappel : les règles de Meta

- **Le client vient de vous écrire** : vous pouvez lui répondre librement, rappel compris.
- **Le rendez-vous est dans plusieurs jours** : passé la fenêtre de réponse de 24 heures, seul un **modèle de message validé par Meta** peut partir depuis un logiciel ([source : Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)). Chaque modèle envoyé est facturé par Meta.
- **Depuis l'application du téléphone**, vous pouvez écrire à la main à un client, sans modèle.

- **Un rappel court, à envoyer la veille** : « Bonjour [prénom], petit rappel de votre rendez-vous demain à [heure] chez [nom]. Répondez OUI pour confirmer, ou dites-nous si vous préférez un autre jour. »

Demandez l'accord du client au moment de la réservation, et cessez les rappels s'il le demande.

## Avec Aevia Inbox

Nous éditons Aevia Inbox, un logiciel dont l'agent IA prend les rendez-vous sur WhatsApp, Instagram, Messenger, par e-mail, sur le chat du site et au téléphone. Avec un agenda Google connecté, le créneau est vérifié avant d'être proposé. Sans agenda, l'agent note la demande et vous la confirmez.

Aevia Inbox peut aussi envoyer les rappels automatiquement ; ils sont désactivés au départ, et c'est vous qui les activez. Les formules commencent à 79 € par mois. Comptez aussi 100 € de mise en service et, au-delà de 1 000 réponses par mois, les frais de Meta. Tout est détaillé sur la [page Tarifs](https://inbox.aevia.services/fr/pricing).

Si vous avez un restaurant, lisez plutôt [les réservations reçues sur Instagram et WhatsApp](/fr/blog/reservations-restaurant-instagram-whatsapp) ou la [page réservation de restaurant](https://inbox.aevia.services/fr/solutions/reservation-restaurant). Pour un salon, voyez [comment répondre aux messages Instagram](/fr/blog/repondre-messages-instagram-salon-coiffure).`,
  faq: [
    {
      q: "Peut-on prendre des rendez-vous directement sur WhatsApp ?",
      a: "Oui : à la main avec des réponses rapides, par un lien vers votre outil de réservation, ou avec un agent IA relié à votre agenda.",
    },
    {
      q: "Comment envoyer un rappel de rendez-vous sur WhatsApp ?",
      a: "À la main depuis l'application, ou automatiquement depuis un logiciel. Dans ce second cas, il faut un modèle validé par Meta si le client n'a pas écrit dans les 24 heures.",
    },
    {
      q: "La prise de rendez-vous sur WhatsApp est-elle gratuite ?",
      a: "À la main, oui. Avec un logiciel, vous payez l'abonnement et, au-delà des 1 000 premières réponses du mois, les frais de Meta. Les modèles de rappel sont facturés à l'unité.",
    },
    {
      q: "Comment éviter les doubles réservations ?",
      a: "Gardez un seul agenda, et inscrivez-y le rendez-vous avant de confirmer. Un outil relié à cet agenda vérifie le créneau avant de le proposer.",
    },
  ],
  i18n: {
    en: {
      title: "WhatsApp appointment booking: 3 methods, reminders and messages to copy",
      metaTitle: "WhatsApp appointment booking: 3 methods and reminders",
      metaDescription:
        "By hand, with a booking link or with an AI agent connected to your calendar: how to take appointments on WhatsApp and send reminders.",
      excerpt:
        "Your customers want to book by writing on WhatsApp. Three ways to do it: by hand, with a booking link, or with an AI agent connected to your calendar. With Meta's rules for reminders and messages ready to copy.",
      category: "CRM & Support",
      content: `You can take appointments on WhatsApp in three ways: reply by hand, send a booking link, or let an AI agent offer the free slots in your calendar. Below about ten requests a week, the first is enough. Beyond that, or if you cannot reply during a treatment or on a job site, the other two stop you from losing customers.

## Which method to choose

| Method | Effort for the customer | Work for you | Risk of double booking |
|---|---|---|---|
| By hand | Waits for your reply | Every request | Real if you write it down later |
| Booking link | Leaves WhatsApp and fills in a form | Almost none | Low, the tool keeps the calendar |
| AI agent connected to the calendar | Writes normally | Check and correct | Low if the calendar is up to date |

---

## Method 1: by hand, but well organized

Save three quick replies in WhatsApp Business (**Tools**, **Quick replies**), then insert them by typing "/" ([source: WhatsApp](https://faq.whatsapp.com/1791149784551042)).

- **To ask for what is missing**: "Hello, with pleasure. Which service would you like, and on which day? Morning or afternoon?"
- **To offer two slots**: "I can see you on [day] at [time] or [day] at [time]. Which one suits you?"
- **To confirm**: "All set: [service], [day] at [time], under the name [name]. If something comes up, simply reply to this message."

Offering two precise slots shortens the conversation, while "when are you available?" makes it longer. Write the appointment in the calendar **before** you send the confirmation.

## Method 2: a booking link

If you already have an online booking tool, put its link in your greeting message and your away message. It is reliable and inexpensive. The drawback: some customers write on WhatsApp precisely to avoid filling in a form. Keep a human reply for those who do not click.

## Method 3: an AI agent connected to your calendar

The agent understands "Friday after 17:00, for a haircut", looks at the free slots and makes an offer. Before choosing a tool, ask four questions:

- **Does it really read the calendar**, or does it only note a request that you must confirm?
- **What does it do when it does not know**: does it hand over to a person?
- **Can the customer move or cancel** by writing?
- **Is my trade accepted?** On its platform, Meta excludes health from its own agent ([source: Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)).

Meta's agent can schedule appointments if you connect a calendar account to it in the app. You need access first: see [our guide to Meta Business Agent](/en/blog/meta-business-agent-whatsapp).

## Sending a reminder: Meta's rules

- **The customer has just written to you**: you can reply freely, reminder included.
- **The appointment is several days away**: once the 24-hour reply window has passed, only a **message template approved by Meta** can be sent from software ([source: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)). Meta charges for each template sent.
- **From the phone app**, you can write to a customer by hand, with no template.

- **A short reminder, to send the day before**: "Hello [first name], a quick reminder of your appointment tomorrow at [time] at [business name]. Reply YES to confirm, or tell us if you would prefer another day."

Ask for the customer's agreement when they book, and stop reminders if they ask you to.

## With Aevia Inbox

We make Aevia Inbox, software whose AI agent takes appointments on WhatsApp, Instagram, Messenger, by email, on your website chat and on the phone. With a Google Calendar connected, the slot is checked before it is offered. Without a calendar, the agent notes the request and you confirm it.

Aevia Inbox can also send reminders automatically; they are off at first, and you are the one who turns them on. Plans start at €79 per month. Also allow for a €100 setup fee and, beyond 1,000 replies a month, Meta's fees. Everything is on the [Pricing page](https://inbox.aevia.services/en/pricing).

If you run a restaurant, read [handling bookings from Instagram and WhatsApp](/en/blog/reservations-restaurant-instagram-whatsapp) or the [restaurant booking page](https://inbox.aevia.services/en/solutions/reservation-restaurant) instead. For a salon, see [how to reply to Instagram messages](/en/blog/repondre-messages-instagram-salon-coiffure).`,
      faq: [
        {
          q: "Can customers book appointments directly on WhatsApp?",
          a: "Yes: by hand with quick replies, through a link to your booking tool, or with an AI agent connected to your calendar.",
        },
        {
          q: "How do I send an appointment reminder on WhatsApp?",
          a: "By hand from the app, or automatically from software. In the second case, you need a template approved by Meta if the customer has not written in the last 24 hours.",
        },
        {
          q: "Is booking appointments on WhatsApp free?",
          a: "By hand, yes. With software, you pay the subscription and, beyond the first 1,000 replies of the month, Meta's fees. Reminder templates are charged one by one.",
        },
        {
          q: "How do I avoid double bookings?",
          a: "Keep a single calendar, and write the appointment in it before you confirm. A tool connected to that calendar checks the slot before offering it.",
        },
      ],
    },
    es: {
      title: "Agendar citas por WhatsApp: 3 métodos, los recordatorios y mensajes para copiar",
      metaTitle: "Agendar citas por WhatsApp: 3 métodos y recordatorios",
      metaDescription:
        "A mano, con un enlace de reservas o con un agente de IA conectado al calendario: cómo agendar citas por WhatsApp y enviar recordatorios.",
      excerpt:
        "Tus clientes quieren reservar escribiendo por WhatsApp. Tres maneras de hacerlo: a mano, con un enlace de reservas o con un agente de IA conectado a tu calendario. Con las reglas de Meta para los recordatorios y mensajes listos para copiar.",
      category: "CRM y Atención",
      content: `Puedes agendar citas por WhatsApp de tres maneras: responder a mano, enviar un enlace de reservas o dejar que un agente de IA proponga los horarios libres de tu calendario. Con menos de unas diez solicitudes por semana, basta con la primera. Con más, o si no puedes responder durante un tratamiento o una obra, las otras dos evitan que pierdas clientes.

## Qué método elegir

| Método | Esfuerzo para el cliente | Trabajo para ti | Riesgo de doble reserva |
|---|---|---|---|
| A mano | Espera tu respuesta | Cada solicitud | Real si lo anotas más tarde |
| Enlace de reservas | Sale de WhatsApp y rellena un formulario | Casi ninguno | Bajo, la herramienta lleva la agenda |
| Agente de IA conectado al calendario | Escribe con normalidad | Revisar y corregir | Bajo si el calendario está al día |

---

## Método 1: a mano, pero bien organizado

Guarda tres respuestas rápidas en WhatsApp Business (**Herramientas**, **Respuestas rápidas**) e insértalas escribiendo "/" ([fuente: WhatsApp](https://faq.whatsapp.com/1791149784551042)).

- **Para pedir lo que falta**: "Hola, con mucho gusto. ¿Para qué servicio y qué día te viene mejor? ¿Mañana o tarde?"
- **Para proponer dos horarios**: "Puedo atenderte el [día] a las [hora] o el [día] a las [hora]. ¿Cuál prefieres?"
- **Para confirmar**: "Anotado: [servicio], el [día] a las [hora], a nombre de [nombre]. Si te surge algo, responde a este mensaje."

Proponer dos horarios precisos acorta la conversación, mientras que "¿cuándo puedes?" la alarga. Anota la cita en el calendario **antes** de enviar la confirmación.

## Método 2: un enlace de reservas

Si ya tienes una herramienta de reservas en línea, pon su enlace en tu mensaje de bienvenida y en tu mensaje de ausencia. Es fiable y económico. El inconveniente: algunos clientes escriben por WhatsApp justamente para no rellenar un formulario. Mantén una respuesta humana para quienes no hacen clic.

## Método 3: un agente de IA conectado a tu calendario

El agente entiende "el viernes después de las 17, para un corte", mira los horarios libres y propone. Antes de elegir una herramienta, haz cuatro preguntas:

- **¿Lee de verdad el calendario**, o solo anota una solicitud que tendrás que confirmar?
- **¿Qué hace cuando no sabe**: pasa la conversación a una persona?
- **¿El cliente puede cambiar o cancelar** escribiendo?
- **¿Aceptan mi actividad?** En su plataforma, Meta excluye la salud de su propio agente ([fuente: Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)).

El agente de Meta puede programar citas si le conectas una cuenta de calendario en la aplicación. Hace falta tener acceso: mira [nuestra guía de Meta Business Agent](/es/blog/meta-business-agent-whatsapp).

## Enviar un recordatorio: las reglas de Meta

- **El cliente te acaba de escribir**: puedes responderle libremente, recordatorio incluido.
- **La cita es dentro de varios días**: pasada la ventana de respuesta de 24 horas, desde un programa solo puede salir una **plantilla de mensaje aprobada por Meta** ([fuente: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)). Meta cobra cada plantilla enviada.
- **Desde la aplicación del teléfono**, puedes escribir a mano a un cliente, sin plantilla.

- **Un recordatorio corto, para enviar el día anterior**: "Hola, [nombre]. Te recordamos tu cita de mañana a las [hora] en [negocio]. Responde SÍ para confirmar, o dinos si prefieres otro día."

Pide el acuerdo del cliente al reservar, y deja de enviar recordatorios si te lo pide.

## Con Aevia Inbox

Nosotros hacemos Aevia Inbox, un programa cuyo agente de IA agenda citas por WhatsApp, Instagram, Messenger, correo, chat del sitio y teléfono. Con un Google Calendar conectado, el horario se comprueba antes de proponerlo. Sin calendario, el agente anota la solicitud y tú la confirmas.

Aevia Inbox también puede enviar los recordatorios de forma automática; al principio están desactivados y eres tú quien los activa. Los planes empiezan en 79 € al mes. Cuenta también 100 € de puesta en marcha y, por encima de 1.000 respuestas al mes, las tarifas de Meta. Todo está en la [página de Precios](https://inbox.aevia.services/es/pricing).

Si tienes un restaurante, lee mejor [las reservas recibidas por Instagram y WhatsApp](/es/blog/reservations-restaurant-instagram-whatsapp) o la [página de reservas de restaurante](https://inbox.aevia.services/es/solutions/reservation-restaurant). Para una peluquería, mira [cómo responder los mensajes de Instagram](/es/blog/repondre-messages-instagram-salon-coiffure).`,
      faq: [
        {
          q: "¿Se pueden agendar citas directamente por WhatsApp?",
          a: "Sí: a mano con respuestas rápidas, con un enlace a tu herramienta de reservas o con un agente de IA conectado a tu calendario.",
        },
        {
          q: "¿Cómo enviar un recordatorio de cita por WhatsApp?",
          a: "A mano desde la aplicación, o de forma automática desde un programa. En el segundo caso hace falta una plantilla aprobada por Meta si el cliente no ha escrito en las últimas 24 horas.",
        },
        {
          q: "¿Agendar citas por WhatsApp es gratis?",
          a: "A mano, sí. Con un programa pagas la suscripción y, después de las primeras 1.000 respuestas del mes, las tarifas de Meta. Las plantillas de recordatorio se cobran una por una.",
        },
        {
          q: "¿Cómo evitar las reservas dobles?",
          a: "Lleva un solo calendario y anota ahí la cita antes de confirmar. Una herramienta conectada a ese calendario comprueba el horario antes de proponerlo.",
        },
      ],
    },
    de: {
      title: "Terminbuchung über WhatsApp: 3 Methoden, Erinnerungen und Vorlagen zum Kopieren",
      metaTitle: "Terminbuchung über WhatsApp: 3 Methoden, Erinnerungen",
      metaDescription:
        "Von Hand, mit Buchungslink oder mit einem KI-Agenten am Kalender: So vereinbaren Sie Termine über WhatsApp und versenden Terminerinnerungen.",
      excerpt:
        "Ihre Kunden möchten Termine einfach per WhatsApp vereinbaren. Drei Wege: von Hand, mit einem Buchungslink oder mit einem KI-Agenten an Ihrem Kalender. Dazu die Regeln von Meta für Erinnerungen und Vorlagen zum Kopieren.",
      category: "CRM & Support",
      content: `Termine über WhatsApp vereinbaren Sie auf drei Wegen: Sie antworten von Hand, Sie senden einen Buchungslink, oder ein KI-Agent schlägt freie Zeiten aus Ihrem Kalender vor. Bei weniger als etwa zehn Anfragen pro Woche genügt der erste Weg. Darüber hinaus, oder wenn Sie während einer Behandlung oder auf der Baustelle nicht antworten können, verlieren Sie mit den beiden anderen weniger Kunden.

## Welche Methode passt

| Methode | Aufwand für den Kunden | Arbeit für Sie | Risiko einer Doppelbuchung |
|---|---|---|---|
| Von Hand | Wartet auf Ihre Antwort | Jede Anfrage | Real, wenn Sie später eintragen |
| Buchungslink | Verlässt WhatsApp und füllt ein Formular aus | Fast keine | Gering, das Werkzeug führt den Kalender |
| KI-Agent am Kalender | Schreibt ganz normal | Prüfen und korrigieren | Gering, wenn der Kalender aktuell ist |

---

## Methode 1: von Hand, aber gut organisiert

Speichern Sie drei Schnellantworten in WhatsApp Business (**Tools**, **Schnellantworten**) und fügen Sie sie mit „/“ ein ([Quelle: WhatsApp](https://faq.whatsapp.com/1791149784551042)).

- **Um fehlende Angaben zu erfragen**: „Guten Tag, sehr gern. Für welche Leistung und an welchem Tag? Eher vormittags oder nachmittags?“
- **Um zwei Zeiten vorzuschlagen**: „Ich kann Ihnen [Tag] um [Uhrzeit] oder [Tag] um [Uhrzeit] anbieten. Was passt Ihnen besser?“
- **Um zu bestätigen**: „Notiert: [Leistung], [Tag] um [Uhrzeit], auf den Namen [Name]. Falls etwas dazwischenkommt, antworten Sie einfach auf diese Nachricht.“

Zwei konkrete Zeiten verkürzen das Gespräch, „Wann haben Sie Zeit?“ verlängert es. Tragen Sie den Termin in den Kalender ein, **bevor** Sie die Bestätigung senden.

## Methode 2: ein Buchungslink

Wenn Sie bereits ein Werkzeug für Onlinebuchungen haben, setzen Sie den Link in Ihre Begrüßungsnachricht und Ihre Abwesenheitsnachricht. Das ist zuverlässig und günstig. Der Nachteil: Manche Kunden schreiben gerade deshalb über WhatsApp, weil sie kein Formular ausfüllen möchten. Halten Sie für diese Kunden eine persönliche Antwort bereit.

## Methode 3: ein KI-Agent an Ihrem Kalender

Der Agent versteht „Freitag nach 17 Uhr, zum Haareschneiden“, sieht die freien Zeiten und macht einen Vorschlag. Stellen Sie vor der Wahl vier Fragen:

- **Liest er wirklich den Kalender**, oder notiert er nur eine Anfrage, die Sie bestätigen müssen?
- **Was tut er, wenn er nicht weiterweiß**: Übergibt er an einen Menschen?
- **Kann der Kunde per Nachricht verschieben oder absagen?**
- **Ist meine Branche zugelassen?** Auf seiner Plattform schließt Meta den Gesundheitsbereich für den eigenen Agenten aus ([Quelle: Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)).

Der Agent von Meta kann Termine planen, wenn Sie in der App ein Kalenderkonto verbinden. Dafür brauchen Sie Zugang: Mehr dazu in [unserem Leitfaden zu Meta Business Agent](/de/blog/meta-business-agent-whatsapp).

## Eine Erinnerung senden: die Regeln von Meta

- **Der Kunde hat Ihnen gerade geschrieben**: Sie können frei antworten, auch mit einer Erinnerung.
- **Der Termin liegt mehrere Tage entfernt**: Nach Ablauf des Antwortfensters von 24 Stunden darf aus einer Software nur eine **von Meta genehmigte Nachrichtenvorlage** gesendet werden ([Quelle: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)). Meta berechnet jede gesendete Vorlage.
- **Aus der App auf dem Telefon** können Sie einem Kunden von Hand schreiben, ohne Vorlage.

- **Eine kurze Erinnerung für den Vortag**: „Guten Tag [Name], wir erinnern Sie an Ihren Termin morgen um [Uhrzeit] bei [Betrieb]. Antworten Sie mit JA zur Bestätigung, oder sagen Sie uns, wenn Ihnen ein anderer Tag lieber ist.“

Holen Sie bei der Buchung die Zustimmung des Kunden ein, und beenden Sie die Erinnerungen, wenn er es wünscht.

## Mit Aevia Inbox

Aevia Inbox ist unsere Software: Der KI-Agent vereinbart Termine über WhatsApp, Instagram, Messenger, E-Mail, den Website-Chat und am Telefon. Mit einem verbundenen Google Kalender wird die Zeit geprüft, bevor sie vorgeschlagen wird. Ohne Kalender notiert der Agent die Anfrage, und Sie bestätigen sie.

Aevia Inbox kann Erinnerungen auch automatisch senden; sie sind anfangs ausgeschaltet, und Sie schalten sie selbst ein. Die Tarife beginnen bei 79 € pro Monat. Dazu kommen 100 € für die Einrichtung und, ab mehr als 1.000 Antworten pro Monat, die Gebühren von Meta. Alles steht auf der [Preisseite](https://inbox.aevia.services/en/pricing) (auf Englisch).

Für Restaurants lesen Sie besser [Reservierungen über Instagram und WhatsApp](/de/blog/reservations-restaurant-instagram-whatsapp) oder die [Seite zur Restaurantreservierung](https://inbox.aevia.services/en/solutions/reservation-restaurant). Für Salons zeigen wir, [wie Sie auf Instagram-Nachrichten antworten](/de/blog/repondre-messages-instagram-salon-coiffure).`,
      faq: [
        {
          q: "Kann man Termine direkt über WhatsApp buchen?",
          a: "Ja: von Hand mit Schnellantworten, über einen Link zu Ihrem Buchungswerkzeug oder mit einem KI-Agenten an Ihrem Kalender.",
        },
        {
          q: "Wie sende ich eine Terminerinnerung über WhatsApp?",
          a: "Von Hand aus der App oder automatisch aus einer Software. Im zweiten Fall brauchen Sie eine von Meta genehmigte Vorlage, wenn der Kunde in den letzten 24 Stunden nicht geschrieben hat.",
        },
        {
          q: "Ist die Terminbuchung über WhatsApp kostenlos?",
          a: "Von Hand ja. Mit einer Software zahlen Sie das Abonnement und nach den ersten 1.000 Antworten im Monat die Gebühren von Meta. Erinnerungsvorlagen werden einzeln berechnet.",
        },
        {
          q: "Wie vermeide ich Doppelbuchungen?",
          a: "Führen Sie nur einen Kalender und tragen Sie den Termin dort ein, bevor Sie bestätigen. Ein Werkzeug an diesem Kalender prüft die Zeit, bevor es sie vorschlägt.",
        },
      ],
    },
    pt: {
      title: "Agendamento pelo WhatsApp: 3 métodos, os lembretes e mensagens para copiar",
      metaTitle: "Agendamento pelo WhatsApp: 3 métodos e lembretes",
      metaDescription:
        "Manualmente, com um link de agendamento ou com um agente de IA conectado à agenda: como marcar horários pelo WhatsApp e enviar lembretes.",
      excerpt:
        "Os seus clientes querem marcar horário escrevendo no WhatsApp. Três jeitos de fazer isso: manualmente, com um link de agendamento ou com um agente de IA conectado à sua agenda. Com as regras da Meta para lembretes e mensagens prontas para copiar.",
      category: "CRM e Atendimento",
      content: `Dá para marcar horários pelo WhatsApp de três jeitos: responder manualmente, enviar um link de agendamento ou deixar um agente de IA sugerir os horários livres da sua agenda. Com menos de uns dez pedidos por semana, o primeiro basta. Acima disso, ou se você não consegue responder durante um atendimento ou uma obra, os outros dois evitam perder clientes.

## Qual método escolher

| Método | Esforço para o cliente | Trabalho para você | Risco de horário duplicado |
|---|---|---|---|
| Manualmente | Espera a sua resposta | Cada pedido | Real se você anota depois |
| Link de agendamento | Sai do WhatsApp e preenche um formulário | Quase nenhum | Baixo, a ferramenta cuida da agenda |
| Agente de IA conectado à agenda | Escreve normalmente | Verificar e corrigir | Baixo se a agenda está em dia |

---

## Método 1: manualmente, mas bem organizado

Salve três respostas rápidas no WhatsApp Business (**Ferramentas**, **Respostas rápidas**) e insira digitando "/" ([fonte: WhatsApp](https://faq.whatsapp.com/1791149784551042)).

- **Para pedir o que falta**: "Olá, com prazer. Para qual serviço e para que dia? De manhã ou à tarde?"
- **Para sugerir dois horários**: "Posso atender você [dia] às [hora] ou [dia] às [hora]. Qual fica melhor?"
- **Para confirmar**: "Anotado: [serviço], [dia] às [hora], em nome de [nome]. Se tiver algum imprevisto, é só responder a esta mensagem."

Sugerir dois horários precisos encurta a conversa, enquanto "quando você pode?" a alonga. Anote o horário na agenda **antes** de enviar a confirmação.

## Método 2: um link de agendamento

Se você já tem uma ferramenta de agendamento on-line, coloque o link na mensagem de saudação e na mensagem de ausência. É confiável e barato. O ponto fraco: parte dos clientes escreve no WhatsApp justamente para não preencher um formulário. Mantenha uma resposta humana para quem não clica.

## Método 3: um agente de IA conectado à sua agenda

O agente entende "sexta depois das 17, para um corte", olha os horários livres e sugere. Antes de escolher uma ferramenta, faça quatro perguntas:

- **Ele lê mesmo a agenda**, ou só anota um pedido que você terá de confirmar?
- **O que ele faz quando não sabe**: passa a conversa para uma pessoa?
- **O cliente pode remarcar ou cancelar** escrevendo?
- **Minha atividade é aceita?** Na plataforma, a Meta exclui a saúde do seu próprio agente ([fonte: Meta](https://developers.facebook.com/documentation/meta-business-agent/overview)).

O agente da Meta pode marcar horários se você conectar uma conta de calendário no aplicativo. É preciso ter acesso: veja [nosso guia do Meta Business Agent](/pt/blog/meta-business-agent-whatsapp).

## Enviar um lembrete: as regras da Meta

- **O cliente acabou de escrever**: você pode responder livremente, com lembrete e tudo.
- **O horário é daqui a vários dias**: passada a janela de resposta de 24 horas, só um **modelo de mensagem aprovado pela Meta** pode sair de um sistema ([fonte: Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)). A Meta cobra cada modelo enviado.
- **Pelo aplicativo do celular**, você pode escrever manualmente para um cliente, sem modelo.

- **Um lembrete curto, para enviar na véspera**: "Olá, [nome]. Lembrando do seu horário amanhã às [hora] em [empresa]. Responda SIM para confirmar, ou diga se prefere outro dia."

Peça a autorização do cliente na hora de marcar, e pare os lembretes se ele pedir.

## Com o Aevia Inbox

Nós fazemos o Aevia Inbox, um sistema cujo agente de IA marca horários pelo WhatsApp, Instagram, Messenger, e-mail, chat do site e telefone. Com um Google Agenda conectado, o horário é verificado antes de ser sugerido. Sem agenda, o agente anota o pedido e você confirma.

O Aevia Inbox também pode enviar os lembretes automaticamente; eles começam desativados, e é você quem ativa. Os planos começam em 79 € por mês. Conte também 100 € de implantação e, acima de 1.000 respostas por mês, as tarifas da Meta. Está tudo na [página de Preços](https://inbox.aevia.services/pt-br/pricing).

Se você tem um restaurante, leia [as reservas recebidas pelo Instagram e WhatsApp](/pt/blog/reservations-restaurant-instagram-whatsapp) ou a [página de reservas para restaurantes](https://inbox.aevia.services/pt-br/solutions/reservation-restaurant). Para um salão, veja [como responder às mensagens do Instagram](/pt/blog/repondre-messages-instagram-salon-coiffure).`,
      faq: [
        {
          q: "Dá para marcar horários direto pelo WhatsApp?",
          a: "Sim: manualmente com respostas rápidas, por um link para a sua ferramenta de agendamento ou com um agente de IA conectado à sua agenda.",
        },
        {
          q: "Como enviar um lembrete de horário pelo WhatsApp?",
          a: "Manualmente pelo aplicativo, ou automaticamente por um sistema. No segundo caso, é preciso um modelo aprovado pela Meta se o cliente não escreveu nas últimas 24 horas.",
        },
        {
          q: "O agendamento pelo WhatsApp é gratuito?",
          a: "Manualmente, sim. Com um sistema, você paga a assinatura e, depois das primeiras 1.000 respostas do mês, as tarifas da Meta. Os modelos de lembrete são cobrados um a um.",
        },
        {
          q: "Como evitar horários duplicados?",
          a: "Mantenha uma única agenda e anote o horário nela antes de confirmar. Uma ferramenta conectada a essa agenda verifica o horário antes de sugerir.",
        },
      ],
    },
  },
};
