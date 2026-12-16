import type { BlogPost } from "../blog-posts";

/*
  Article pilier du 13/12/2026 — requête visée : « répondre automatiquement
  Instagram boutique » (en : « auto-reply to Instagram DMs for an online
  store », es : « responder automáticamente a los mensajes de Instagram de
  una tienda »).

  Angle distinct de repondre-messages-instagram-salon-coiffure (salon,
  rendez-vous) : une boutique, les règles de Meta, et les limites réelles
  d'un outil tiers sur Instagram.

  Sources Meta lues le 13/12/2026 :
  - « Messaging API », Instagram Platform
    (developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api) :
    la fenêtre de réponse dépend de l'action de l'utilisateur, « for most
    user actions, it lasts 24 hours » ; après une publicité Click-to-Direct,
    « up to 7 days » ; étiquette Human Agent = fenêtre séparée de 7 jours ;
    envoi depuis un compte Instagram professionnel ;
  - « Human Agent » (developers.facebook.com/docs/features-reference/human-agent) :
    « extends the 24-hour response window to 7 days », réponses manuelles,
    App Review et vérification de l'entreprise requises.

  Faits Aevia relus le 13/12/2026 :
  - permissions Meta de l'app Aevia-WS (vérifiées le 2026-09-13) :
    `instagram_business_manage_messages` accordée ; publication
    (`instagram_business_content_publish`), commentaires et « Human Agent »
    NON accordés → Aevia ne publie pas, ne gère pas les commentaires, et ne
    répond pas au-delà de 24 heures ;
  - skybot-inbox origin/main src/common/meta/fenetre-reponse-meta.ts : un
    envoi automatique entre 24 heures et 7 jours est refusé par le code ;
  - réponses automatiques coupables canal par canal : page
    inbox.aevia.services/fr/solutions/whatsapp-business ;
  - prix : grille `INBOX_TARIFS` (lib/vs-content.ts) ; offre « Commerce
    fondateur » : CGV Inbox art. 6.
*/
export const INSTAGRAM_BOUTIQUE: BlogPost = {
  slug: "repondre-automatiquement-instagram-boutique",
  title: "Répondre automatiquement aux messages Instagram d'une boutique : règles de Meta, limites et méthode",
  metaTitle: "Réponse automatique Instagram pour boutique : règles Meta",
  metaDescription:
    "Répondre automatiquement aux messages Instagram d'une boutique : ce que Meta autorise, les limites à connaître et la méthode.",
  excerpt:
    "Une boutique reçoit sur Instagram des questions de prix, de taille et de livraison à toute heure. Ce qu'une réponse automatique peut faire, les règles de Meta (fenêtre de 24 heures, fonction Human Agent), ce qu'un outil tiers ne peut pas faire sur Instagram, et la méthode avec Aevia Inbox.",
  date: "2026-12-13",
  readingTime: "6 min",
  category: "CRM & Support",
  content: `## À retenir en 30 secondes

- **Une réponse automatique sur Instagram passe par l'API officielle de Meta**, depuis un compte Instagram professionnel.
- **La réponse est libre pendant 24 heures** après le dernier message du client. Au-delà, Meta n'autorise qu'une réponse humaine, par une fonction soumise à sa validation.
- **Un agent IA répond à partir de vos informations** : catalogue, tailles, délais, retours. Il transmet ce qui engage la boutique.
- **Aevia Inbox répond aux messages privés Instagram**, mais ne publie pas de contenu et ne gère pas les commentaires.

---

## Les trois niveaux d'automatisation

- **Les réponses enregistrées** d'Instagram : vous les choisissez vous-même, message par message.
- **Les scénarios à mots-clés** : un mot déclenche une réponse fixe. Utile pour un lien ou un code promo, mais muet dès que la question sort du script.
- **L'agent IA** : il lit la question telle qu'elle est écrite et répond à partir de vos informations, à toute heure.

Pour un salon qui transforme ses messages en rendez-vous, voir [notre article sur les messages Instagram d'un salon de coiffure](/fr/blog/repondre-messages-instagram-salon-coiffure).

## Les règles de Meta à connaître

Les faits ci-dessous viennent de la documentation de Meta pour les développeurs, relue le 13 décembre 2026 : [la messagerie Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api) et [la fonction Human Agent](https://developers.facebook.com/docs/features-reference/human-agent).

- **Fenêtre standard** : pour la plupart des actions du client, elle dure 24 heures et repart à chaque nouveau message. Après une publicité qui renvoie vers les messages Instagram, elle peut durer jusqu'à 7 jours.
- **Au-delà de 24 heures** : l'étiquette Human Agent prolonge la fenêtre à 7 jours, pour une réponse donnée par une personne. Meta la soumet à sa procédure de validation et à la vérification de l'entreprise.
- **Ensuite**, plus rien ne part tant que le client n'a pas réécrit.

## Ce qu'un agent IA peut traiter seul

- **Prix et disponibilité** d'un article, d'une taille ou d'une couleur, à partir de votre catalogue.
- **Livraison** : délais, frais, pays livrés, tels que vous les avez écrits.
- **Retours et échanges** : vos conditions, pas celles d'une autre boutique.
- **Suivi de commande**, si la boutique est connectée et que le client prouve que la commande est la sienne (voir [notre guide du chatbot IA pour Shopify](/fr/blog/chatbot-ia-shopify)).

## Ce qu'il doit vous laisser

- **Un remboursement, une annulation, un retour** sur une commande payée.
- **Un client mécontent** ou une réclamation sur un colis.
- **Une demande de partenariat ou de collaboration** : c'est à vous de juger.

## Ce qu'Aevia ne fait pas sur Instagram

- **Publier** des photos, des vidéos ou des stories.
- **Répondre aux commentaires** sous vos publications.
- **Répondre au-delà de 24 heures** : Aevia n'a pas obtenu la fonction Human Agent de Meta. Une réponse tardive se fait donc depuis l'application Instagram.

## La méthode avec Aevia Inbox

1. **Connectez votre compte Instagram professionnel** depuis les intégrations d'Aevia Inbox.
2. **Donnez à l'agent vos informations** : catalogue, délais, conditions de retour, horaires.
3. **Décidez canal par canal** : la réponse automatique se coupe à tout moment, par exemple pendant les soldes.
4. **Relisez les premières conversations** dans la boîte : chaque réponse donnée en votre nom y reste visible.

Les formules vont de 79 € par mois (Starter, 2 000 messages) à 999 € par mois (Scale, 40 000 messages), plus 100 € de mise en service unique, sans engagement. Instagram, WhatsApp, Facebook Messenger, l'e-mail et le chat du site arrivent dans la même boîte, au même prix. Voir la [page Tarifs](https://inbox.aevia.services/fr/pricing), et [l'offre « Commerce fondateur »](/fr/founder-offer) pour les premiers commerces.`,
  faq: [
    {
      q: "Peut-on répondre automatiquement aux messages privés Instagram ?",
      a: "Oui, par l'API officielle de Meta et avec un compte professionnel, dans les 24 heures qui suivent le dernier message du client.",
    },
    {
      q: "Que se passe-t-il après 24 heures ?",
      a: "Meta n'autorise plus qu'une réponse humaine, par la fonction Human Agent soumise à sa validation. Aevia ne l'a pas obtenue : répondez depuis l'application Instagram.",
    },
    {
      q: "Aevia répond-il aux commentaires Instagram ?",
      a: "Non. Aevia Inbox traite les messages privés ; il ne gère pas les commentaires et ne publie pas de contenu.",
    },
    {
      q: "Peut-on couper la réponse automatique ?",
      a: "Oui : la réponse automatique se coupe canal par canal, à tout moment, et vous répondez vous-même dans la même conversation.",
    },
    {
      q: "Combien coûte Aevia Inbox pour Instagram ?",
      a: "De 79 € à 999 € par mois selon le volume, plus 100 € de mise en service unique, sans engagement. Le même prix couvre tous les canaux.",
    },
  ],
  i18n: {
    en: {
      title: "Auto-replying to an online store's Instagram DMs: Meta's rules, limits and method",
      metaTitle: "Auto-reply to Instagram DMs for online stores: Meta rules",
      metaDescription:
        "How an online store can auto-reply to Instagram DMs: what Meta allows, the limits to know and the method.",
      excerpt:
        "A store gets questions about price, size and delivery on Instagram at any hour. What an automatic reply can do, Meta's rules (24-hour window, Human Agent feature), what a third-party tool cannot do on Instagram, and the method with Aevia Inbox.",
      category: "CRM & Support",
      content: `## Key points in 30 seconds

- **An automatic reply on Instagram goes through Meta's official API**, from a professional Instagram account.
- **Replies are free for 24 hours** after the customer's last message. Beyond that, Meta only allows a human reply, through a feature subject to its approval.
- **An AI agent answers from your information**: catalogue, sizes, delivery times, returns. It passes on anything that commits the store.
- **Aevia Inbox answers Instagram direct messages**, but does not publish content and does not manage comments.

---

## The three levels of automation

- **Instagram's saved replies**: you pick them yourself, message by message.
- **Keyword scenarios**: a word triggers a fixed reply. Useful for a link or a promo code, but silent as soon as the question leaves the script.
- **The AI agent**: it reads the question as written and answers from your information, at any hour.

For a salon that turns its messages into appointments, see [our article on a hair salon's Instagram messages](/en/blog/repondre-messages-instagram-salon-coiffure).

## Meta's rules to know

The facts below come from Meta's developer documentation, read on December 13, 2026: [Instagram messaging](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api) and [the Human Agent feature](https://developers.facebook.com/docs/features-reference/human-agent).

- **Standard window**: for most customer actions, it lasts 24 hours and restarts with each new message. After an ad that leads to Instagram messages, it can last up to 7 days.
- **Beyond 24 hours**: the Human Agent tag extends the window to 7 days, for a reply given by a person. Meta subjects it to its review process and to business verification.
- **After that**, nothing goes out until the customer writes again.

## What an AI agent can handle alone

- **Price and availability** of an item, a size or a colour, from your catalogue.
- **Delivery**: times, costs, countries served, as you wrote them.
- **Returns and exchanges**: your terms, not another store's.
- **Order tracking**, if the store is connected and the customer proves the order is theirs (see [our guide to AI chatbots for Shopify](/en/blog/chatbot-ia-shopify)).

## What it must leave to you

- **A refund, a cancellation, a return** on a paid order.
- **An unhappy customer** or a complaint about a parcel.
- **A partnership or collaboration request**: that is for you to judge.

## What Aevia does not do on Instagram

- **Publish** photos, videos or stories.
- **Reply to comments** under your posts.
- **Reply beyond 24 hours**: Aevia has not obtained Meta's Human Agent feature. A late reply is therefore sent from the Instagram app.

## The method with Aevia Inbox

1. **Connect your professional Instagram account** from the Aevia Inbox integrations.
2. **Give the agent your information**: catalogue, delivery times, return terms, opening hours.
3. **Decide channel by channel**: automatic replies can be switched off at any time, during sales for example.
4. **Reread the first conversations** in the inbox: every reply given in your name stays visible there.

Plans range from €79 per month (Starter, 2,000 messages) to €999 per month (Scale, 40,000 messages), plus a one-time €100 setup fee, with no commitment. Instagram, WhatsApp, Facebook Messenger, email and website chat arrive in the same inbox, at the same price. See the [Pricing page](https://inbox.aevia.services/en/pricing), and [the “Commerce fondateur” (founding business) offer](/en/founder-offer) for the first businesses.`,
      faq: [
        {
          q: "Can you auto-reply to Instagram direct messages?",
          a: "Yes, through Meta's official API and with a professional account, within the 24 hours after the customer's last message.",
        },
        {
          q: "What happens after 24 hours?",
          a: "Meta then only allows a human reply, through the Human Agent feature subject to its approval. Aevia has not obtained it: reply from the Instagram app.",
        },
        {
          q: "Does Aevia reply to Instagram comments?",
          a: "No. Aevia Inbox handles direct messages; it does not manage comments and does not publish content.",
        },
        {
          q: "Can automatic replies be switched off?",
          a: "Yes: automatic replies can be switched off channel by channel, at any time, and you answer yourself in the same conversation.",
        },
        {
          q: "How much does Aevia Inbox cost for Instagram?",
          a: "From €79 to €999 per month depending on volume, plus a one-time €100 setup fee, with no commitment. The same price covers every channel.",
        },
      ],
    },
    es: {
      title: "Responder automáticamente a los mensajes de Instagram de una tienda: reglas de Meta, límites y método",
      metaTitle: "Respuesta automática en Instagram para tiendas: reglas Meta",
      metaDescription:
        "Cómo una tienda puede responder automáticamente a los mensajes de Instagram: lo que Meta permite, los límites y el método.",
      excerpt:
        "Una tienda recibe en Instagram preguntas sobre precio, talla y envío a cualquier hora. Lo que puede hacer una respuesta automática, las reglas de Meta (ventana de 24 horas, función Human Agent), lo que una herramienta externa no puede hacer en Instagram y el método con Aevia Inbox.",
      category: "CRM y Soporte",
      content: `## Lo esencial en 30 segundos

- **Una respuesta automática en Instagram pasa por la API oficial de Meta**, desde una cuenta profesional de Instagram.
- **La respuesta es libre durante 24 horas** tras el último mensaje del cliente. Después, Meta solo permite una respuesta humana, mediante una función sujeta a su aprobación.
- **Un agente IA responde a partir de tu información**: catálogo, tallas, plazos, devoluciones. Transmite lo que compromete a la tienda.
- **Aevia Inbox responde a los mensajes directos de Instagram**, pero no publica contenido ni gestiona los comentarios.

---

## Los tres niveles de automatización

- **Las respuestas guardadas** de Instagram: las eliges tú, mensaje a mensaje.
- **Los escenarios por palabras clave**: una palabra activa una respuesta fija. Útil para un enlace o un código promocional, pero muda en cuanto la pregunta sale del guion.
- **El agente IA**: lee la pregunta tal como está escrita y responde a partir de tu información, a cualquier hora.

Para un salón que convierte sus mensajes en citas, consulta [nuestro artículo sobre los mensajes de Instagram de una peluquería](/es/blog/repondre-messages-instagram-salon-coiffure).

## Las reglas de Meta que hay que conocer

Los datos siguientes proceden de la documentación de Meta para desarrolladores, leída el 13 de diciembre de 2026: [la mensajería de Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api) y [la función Human Agent](https://developers.facebook.com/docs/features-reference/human-agent).

- **Ventana estándar**: para la mayoría de las acciones del cliente, dura 24 horas y se reinicia con cada mensaje nuevo. Tras un anuncio que lleva a los mensajes de Instagram, puede durar hasta 7 días.
- **Más allá de 24 horas**: la etiqueta Human Agent amplía la ventana a 7 días, para una respuesta dada por una persona. Meta la somete a su proceso de revisión y a la verificación de la empresa.
- **Después**, no sale nada hasta que el cliente vuelve a escribir.

## Lo que un agente IA puede resolver solo

- **Precio y disponibilidad** de un artículo, una talla o un color, a partir de tu catálogo.
- **Envío**: plazos, gastos, países a los que envías, tal como los escribiste.
- **Devoluciones y cambios**: tus condiciones, no las de otra tienda.
- **Seguimiento del pedido**, si la tienda está conectada y el cliente demuestra que el pedido es suyo (consulta [nuestra guía del chatbot con IA para Shopify](/es/blog/chatbot-ia-shopify)).

## Lo que debe dejarte a ti

- **Un reembolso, una anulación, una devolución** de un pedido pagado.
- **Un cliente descontento** o una reclamación sobre un paquete.
- **Una propuesta de colaboración**: eso lo juzgas tú.

## Lo que Aevia no hace en Instagram

- **Publicar** fotos, vídeos o historias.
- **Responder a los comentarios** de tus publicaciones.
- **Responder más allá de 24 horas**: Aevia no ha obtenido la función Human Agent de Meta. Una respuesta tardía se envía, por tanto, desde la aplicación de Instagram.

## El método con Aevia Inbox

1. **Conecta tu cuenta profesional de Instagram** desde las integraciones de Aevia Inbox.
2. **Dale al agente tu información**: catálogo, plazos, condiciones de devolución, horarios.
3. **Decide canal por canal**: la respuesta automática se desactiva en cualquier momento, por ejemplo durante las rebajas.
4. **Relee las primeras conversaciones** en la bandeja: cada respuesta dada en tu nombre queda visible allí.

Los planes van de 79 € al mes (Starter, 2.000 mensajes) a 999 € al mes (Scale, 40.000 mensajes), más una cuota única de puesta en marcha de 100 €, sin permanencia. Instagram, WhatsApp, Facebook Messenger, el correo y el chat de la web llegan a la misma bandeja, al mismo precio. Consulta la [página de precios](https://inbox.aevia.services/es/pricing) y [la oferta «Commerce fondateur» (comercio fundador)](/es/founder-offer) para los primeros comercios.`,
      faq: [
        {
          q: "¿Se puede responder automáticamente a los mensajes directos de Instagram?",
          a: "Sí, a través de la API oficial de Meta y con una cuenta profesional, dentro de las 24 horas siguientes al último mensaje del cliente.",
        },
        {
          q: "¿Qué pasa después de 24 horas?",
          a: "Meta solo permite entonces una respuesta humana, mediante la función Human Agent sujeta a su aprobación. Aevia no la ha obtenido: responde desde la aplicación de Instagram.",
        },
        {
          q: "¿Aevia responde a los comentarios de Instagram?",
          a: "No. Aevia Inbox gestiona los mensajes directos; no gestiona los comentarios ni publica contenido.",
        },
        {
          q: "¿Se puede desactivar la respuesta automática?",
          a: "Sí: la respuesta automática se desactiva canal por canal, en cualquier momento, y respondes tú en la misma conversación.",
        },
        {
          q: "¿Cuánto cuesta Aevia Inbox para Instagram?",
          a: "De 79 € a 999 € al mes según el volumen, más una cuota única de puesta en marcha de 100 €, sin permanencia. El mismo precio cubre todos los canales.",
        },
      ],
    },
    de: {
      title: "Instagram-Nachrichten eines Onlineshops automatisch beantworten: Regeln von Meta, Grenzen und Vorgehen",
      metaTitle: "Instagram-Nachrichten automatisch beantworten: Meta-Regeln",
      metaDescription:
        "Wie ein Onlineshop Instagram-Nachrichten automatisch beantwortet: was Meta erlaubt, welche Grenzen gelten und wie man vorgeht.",
      excerpt:
        "Ein Shop erhält auf Instagram zu jeder Stunde Fragen zu Preis, Größe und Lieferung. Was eine automatische Antwort leisten kann, die Regeln von Meta (24-Stunden-Fenster, Funktion Human Agent), was ein Drittanbieter-Tool auf Instagram nicht kann, und das Vorgehen mit Aevia Inbox.",
      category: "CRM & Support",
      content: `## Das Wichtigste in 30 Sekunden

- **Eine automatische Antwort auf Instagram läuft über die offizielle API von Meta**, von einem professionellen Instagram-Konto aus.
- **Antworten sind 24 Stunden lang frei** nach der letzten Nachricht des Kunden. Danach erlaubt Meta nur noch eine menschliche Antwort, über eine Funktion, die Meta genehmigen muss.
- **Ein KI-Agent antwortet auf Grundlage Ihrer Informationen**: Katalog, Größen, Lieferzeiten, Rückgaben. Was den Shop verpflichtet, gibt er weiter.
- **Aevia Inbox beantwortet Direktnachrichten auf Instagram**, veröffentlicht aber keine Inhalte und verwaltet keine Kommentare.

---

## Die drei Stufen der Automatisierung

- **Die gespeicherten Antworten** von Instagram: Sie wählen sie selbst aus, Nachricht für Nachricht.
- **Stichwort-Szenarien**: Ein Wort löst eine feste Antwort aus. Nützlich für einen Link oder einen Rabattcode, aber stumm, sobald die Frage vom Skript abweicht.
- **Der KI-Agent**: Er liest die Frage so, wie sie geschrieben ist, und antwortet mit Ihren Informationen, zu jeder Stunde.

Für einen Salon, der Nachrichten in Termine verwandelt, lesen Sie [unseren Artikel über die Instagram-Nachrichten eines Friseursalons](/de/blog/repondre-messages-instagram-salon-coiffure).

## Die Regeln von Meta, die Sie kennen sollten

Die folgenden Fakten stammen aus der Entwicklerdokumentation von Meta, gelesen am 13. Dezember 2026: [Instagram-Messaging](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api) und [die Funktion Human Agent](https://developers.facebook.com/docs/features-reference/human-agent).

- **Standardfenster**: Bei den meisten Aktionen des Kunden dauert es 24 Stunden und beginnt mit jeder neuen Nachricht von vorn. Nach einer Anzeige, die zu Instagram-Nachrichten führt, kann es bis zu 7 Tage dauern.
- **Nach 24 Stunden**: Das Etikett Human Agent verlängert das Fenster auf 7 Tage, für eine Antwort, die ein Mensch gibt. Meta unterwirft es seinem Prüfverfahren und der Unternehmensverifizierung.
- **Danach** geht nichts mehr hinaus, bis der Kunde erneut schreibt.

## Was ein KI-Agent allein erledigen kann

- **Preis und Verfügbarkeit** eines Artikels, einer Größe oder einer Farbe, aus Ihrem Katalog.
- **Lieferung**: Zeiten, Kosten, belieferte Länder, so wie Sie sie geschrieben haben.
- **Rückgaben und Umtausch**: Ihre Bedingungen, nicht die eines anderen Shops.
- **Sendungsverfolgung**, wenn der Shop angebunden ist und der Kunde nachweist, dass die Bestellung seine ist (siehe [unseren Leitfaden zum KI-Chatbot für Shopify](/de/blog/chatbot-ia-shopify)).

## Was er Ihnen überlassen muss

- **Eine Erstattung, eine Stornierung, eine Rücksendung** bei einer bezahlten Bestellung.
- **Einen unzufriedenen Kunden** oder eine Reklamation zu einem Paket.
- **Eine Anfrage für eine Partnerschaft oder Kooperation**: Das beurteilen Sie.

## Was Aevia auf Instagram nicht macht

- **Veröffentlichen** von Fotos, Videos oder Storys.
- **Auf Kommentare antworten** unter Ihren Beiträgen.
- **Nach 24 Stunden antworten**: Aevia hat die Funktion Human Agent von Meta nicht erhalten. Eine späte Antwort wird daher aus der Instagram-App gesendet.

## Das Vorgehen mit Aevia Inbox

1. **Verbinden Sie Ihr professionelles Instagram-Konto** über die Integrationen von Aevia Inbox.
2. **Geben Sie dem Agenten Ihre Informationen**: Katalog, Lieferzeiten, Rückgabebedingungen, Öffnungszeiten.
3. **Entscheiden Sie Kanal für Kanal**: Die automatische Antwort lässt sich jederzeit abschalten, etwa während des Schlussverkaufs.
4. **Lesen Sie die ersten Unterhaltungen nach** im Posteingang: Jede in Ihrem Namen gegebene Antwort bleibt dort sichtbar.

Die Tarife reichen von 79 € pro Monat (Starter, 2.000 Nachrichten) bis 999 € pro Monat (Scale, 40.000 Nachrichten), zuzüglich einer einmaligen Einrichtungsgebühr von 100 €, ohne Mindestlaufzeit. Instagram, WhatsApp, Facebook Messenger, E-Mail und Website-Chat landen im selben Posteingang, zum selben Preis. Siehe die [Preisseite](https://inbox.aevia.services/en/pricing) und [das Angebot „Commerce fondateur“ (Gründungsbetrieb)](/de/founder-offer) für die ersten Betriebe.`,
      faq: [
        {
          q: "Kann man Instagram-Direktnachrichten automatisch beantworten?",
          a: "Ja, über die offizielle API von Meta und mit einem professionellen Konto, innerhalb der 24 Stunden nach der letzten Nachricht des Kunden.",
        },
        {
          q: "Was passiert nach 24 Stunden?",
          a: "Meta erlaubt dann nur noch eine menschliche Antwort, über die Funktion Human Agent, die Meta genehmigen muss. Aevia hat sie nicht erhalten: Antworten Sie aus der Instagram-App.",
        },
        {
          q: "Antwortet Aevia auf Instagram-Kommentare?",
          a: "Nein. Aevia Inbox bearbeitet Direktnachrichten; es verwaltet keine Kommentare und veröffentlicht keine Inhalte.",
        },
        {
          q: "Lässt sich die automatische Antwort abschalten?",
          a: "Ja: Die automatische Antwort lässt sich Kanal für Kanal jederzeit abschalten, und Sie antworten selbst in derselben Unterhaltung.",
        },
        {
          q: "Was kostet Aevia Inbox für Instagram?",
          a: "Von 79 € bis 999 € pro Monat je nach Volumen, zuzüglich einer einmaligen Einrichtungsgebühr von 100 €, ohne Mindestlaufzeit. Derselbe Preis gilt für alle Kanäle.",
        },
      ],
    },
    pt: {
      title: "Responder automaticamente às mensagens do Instagram de uma loja: regras da Meta, limites e método",
      metaTitle: "Resposta automática no Instagram para lojas: regras da Meta",
      metaDescription:
        "Como uma loja pode responder automaticamente às mensagens do Instagram: o que a Meta permite, os limites e o método.",
      excerpt:
        "Uma loja recebe no Instagram perguntas sobre preço, tamanho e entrega a qualquer hora. O que uma resposta automática pode fazer, as regras da Meta (janela de 24 horas, recurso Human Agent), o que uma ferramenta externa não pode fazer no Instagram e o método com o Aevia Inbox.",
      category: "CRM e Suporte",
      content: `## O essencial em 30 segundos

- **Uma resposta automática no Instagram passa pela API oficial da Meta**, a partir de uma conta profissional do Instagram.
- **A resposta é livre durante 24 horas** depois da última mensagem do cliente. Depois disso, a Meta só permite uma resposta humana, por um recurso sujeito à aprovação dela.
- **Um agente de IA responde a partir das suas informações**: catálogo, tamanhos, prazos, devoluções. Ele repassa o que compromete a loja.
- **O Aevia Inbox responde às mensagens diretas do Instagram**, mas não publica conteúdo nem gerencia comentários.

---

## Os três níveis de automação

- **As respostas salvas** do Instagram: você mesmo escolhe, mensagem por mensagem.
- **Os cenários por palavra-chave**: uma palavra dispara uma resposta fixa. Útil para um link ou um cupom, mas muda assim que a pergunta sai do roteiro.
- **O agente de IA**: ele lê a pergunta do jeito que foi escrita e responde a partir das suas informações, a qualquer hora.

Para um salão que transforma mensagens em agendamentos, veja [nosso artigo sobre as mensagens do Instagram de um salão de beleza](/pt/blog/repondre-messages-instagram-salon-coiffure).

## As regras da Meta que você precisa conhecer

Os fatos abaixo vêm da documentação da Meta para desenvolvedores, lida em 13 de dezembro de 2026: [a mensageria do Instagram](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api) e [o recurso Human Agent](https://developers.facebook.com/docs/features-reference/human-agent).

- **Janela padrão**: para a maioria das ações do cliente, ela dura 24 horas e recomeça a cada nova mensagem. Depois de um anúncio que leva às mensagens do Instagram, pode durar até 7 dias.
- **Depois de 24 horas**: a etiqueta Human Agent amplia a janela para 7 dias, para uma resposta dada por uma pessoa. A Meta a submete ao seu processo de revisão e à verificação da empresa.
- **Depois disso**, nada é enviado até o cliente escrever de novo.

## O que um agente de IA resolve sozinho

- **Preço e disponibilidade** de um produto, de um tamanho ou de uma cor, a partir do seu catálogo.
- **Entrega**: prazos, frete, países atendidos, do jeito que você escreveu.
- **Devoluções e trocas**: as suas condições, não as de outra loja.
- **Rastreamento do pedido**, se a loja estiver conectada e o cliente provar que o pedido é dele (veja [nosso guia do chatbot com IA para Shopify](/pt/blog/chatbot-ia-shopify)).

## O que ele deve deixar para você

- **Um reembolso, um cancelamento, uma devolução** de um pedido pago.
- **Um cliente insatisfeito** ou uma reclamação sobre uma encomenda.
- **Um pedido de parceria ou de colaboração**: quem avalia é você.

## O que a Aevia não faz no Instagram

- **Publicar** fotos, vídeos ou stories.
- **Responder aos comentários** das suas publicações.
- **Responder depois de 24 horas**: a Aevia não obteve o recurso Human Agent da Meta. Uma resposta tardia, portanto, é enviada pelo aplicativo do Instagram.

## O método com o Aevia Inbox

1. **Conecte a sua conta profissional do Instagram** pelas integrações do Aevia Inbox.
2. **Passe para o agente as suas informações**: catálogo, prazos, condições de devolução, horários.
3. **Decida canal por canal**: a resposta automática pode ser desligada a qualquer momento, por exemplo durante as promoções.
4. **Releia as primeiras conversas** na caixa de entrada: cada resposta dada em seu nome fica visível ali.

Os planos vão de 79 € por mês (Starter, 2.000 mensagens) a 999 € por mês (Scale, 40.000 mensagens), mais uma taxa única de implantação de 100 €, sem fidelidade. Instagram, WhatsApp, Facebook Messenger, e-mail e o chat do site chegam na mesma caixa de entrada, pelo mesmo preço. Veja a [página de preços](https://inbox.aevia.services/pt-br/pricing) e [a oferta “Commerce fondateur” (comércio fundador)](/pt/founder-offer) para os primeiros comércios.`,
      faq: [
        {
          q: "É possível responder automaticamente às mensagens diretas do Instagram?",
          a: "Sim, pela API oficial da Meta e com uma conta profissional, dentro das 24 horas seguintes à última mensagem do cliente.",
        },
        {
          q: "O que acontece depois de 24 horas?",
          a: "A Meta passa a permitir só uma resposta humana, pelo recurso Human Agent, sujeito à aprovação dela. A Aevia não o obteve: responda pelo aplicativo do Instagram.",
        },
        {
          q: "A Aevia responde aos comentários do Instagram?",
          a: "Não. O Aevia Inbox trata as mensagens diretas; ele não gerencia comentários e não publica conteúdo.",
        },
        {
          q: "Dá para desligar a resposta automática?",
          a: "Sim: a resposta automática pode ser desligada canal por canal, a qualquer momento, e você mesmo responde na mesma conversa.",
        },
        {
          q: "Quanto custa o Aevia Inbox para o Instagram?",
          a: "De 79 € a 999 € por mês, conforme o volume, mais uma taxa única de implantação de 100 €, sem fidelidade. O mesmo preço cobre todos os canais.",
        },
      ],
    },
  },
};
