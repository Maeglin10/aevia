/*
  Page publique « Amazon & Mercado Libre » (13/12/2026).

  Pourquoi : Amazon demande, pour valider une application de vendeurs, un
  site qui décrit le service ; Mercado Libre, une démonstration. Cette page
  décrit le module tel qu'il est codé, rien de plus.

  D'OÙ VIENT CHAQUE FAIT : skybot-inbox, branche `marketplace/2026-12-13`
  (docs/chantiers/marketplace/etat-2026-12-13.md et le code de
  src/marketplace/) :
  - Mercado Libre : 9 pays (src/marketplace/regions/sites-mercadolibre.ts) ;
    questions avant achat et messages après-vente dans Inbox ; réponse de
    l'agent seulement si le vendeur l'active (désactivée par défaut), à
    partir des faits relus chez Mercado Libre ; réclamations (`post_purchase`)
    transmises à une personne avec alerte, l'agent n'y répond jamais ;
    remboursement / retour = humain ; e-mail, téléphone et liens retirés des
    réponses ; mention « assistant virtuel » ; alerte avant le délai de
    48 heures ouvrées (Brésil, Chili).
  - Amazon : 15 places de marché (src/marketplace/regions/regions-amazon.ts) ;
    catalogue, prix, stock géré par le vendeur, commandes des 30 derniers
    jours, SANS données personnelles d'acheteurs (pas de RDT) ; le stock FBA
    n'est pas lu ; aucune API ne lit les messages d'acheteurs : relais e-mail
    de Seller Central vers la boîte connectée ; la réponse automatique est
    refusée pour Amazon (400 dans le code).
  - Statut : applications en cours de validation par les deux plateformes.
    Ne JAMAIS écrire « disponible » tant que ce n'est pas vrai ; aucun prix.
  Le test tests/marketplaces.test.mjs garde ces faits.
*/
import type { LangueOffre } from "./offre-fondateur";

export const CHEMIN_MARKETPLACES = "amazon-mercado-libre";
export const DATE_MARKETPLACES = "2026-12-13";

export interface TexteMarketplaces {
  titreMeta: string;
  descriptionMeta: string;
  badge: string;
  h1: string;
  intro: string;
  statutTitre: string;
  statutTexte: string;
  mlTitre: string;
  mlPays: string;
  ml: string[];
  amazonTitre: string;
  amazonPays: string;
  amazon: string[];
  regleTitre: string;
  regles: string[];
  donneesTitre: string;
  donnees: string[];
  commentTitre: string;
  comment: string[];
  boutonContact: string;
  lienConfidentialite: string;
  lienConditions: string;
  nomService: string;
}

export const TEXTES_MARKETPLACES: Record<LangueOffre, TexteMarketplaces> = {
  fr: {
    titreMeta: "Amazon et Mercado Libre dans Aevia Inbox — messages vendeurs et commandes",
    descriptionMeta:
      "Ce que fait l'intégration Amazon et Mercado Libre d'Aevia Inbox : questions et messages des acheteurs Mercado Libre dans une seule boîte, réclamations transmises à une personne, catalogue et commandes Amazon lus sans données personnelles d'acheteurs. En cours de validation par les plateformes.",
    badge: "Aevia Inbox · Amazon et Mercado Libre",
    h1: "Amazon et Mercado Libre dans Aevia Inbox",
    intro:
      "Aevia Inbox réunit les messages de vos clients dans une seule boîte de réception. Pour les vendeurs sur Amazon et Mercado Libre, l'intégration relie votre compte vendeur à Aevia : vos annonces, votre stock et vos commandes sont lus pour répondre juste, et les questions de vos acheteurs arrivent au même endroit que vos autres messages.",
    statutTitre: "Statut : en cours de validation par les plateformes",
    statutTexte:
      "Les applications Aevia sont en cours de validation par Amazon et par Mercado Libre. L'intégration n'est pas encore ouverte à tous les vendeurs. Pour être prévenu de l'ouverture, écrivez-nous.",
    mlTitre: "Mercado Libre",
    mlPays: "Argentine, Brésil, Mexique, Colombie, Chili, Uruguay, Pérou, Équateur et Venezuela.",
    ml: [
      "Vous connectez votre compte vendeur depuis la page Intégrations d'Aevia Inbox, en choisissant votre pays ; l'autorisation se donne sur Mercado Libre.",
      "Les questions posées avant l'achat et les messages après la vente arrivent dans Aevia Inbox, avec l'annonce ou la commande concernée.",
      "Vous répondez depuis Aevia Inbox. Si vous l'activez (c'est désactivé par défaut), l'agent IA répond aussi, à partir du prix, du stock et du statut de commande relus chez Mercado Libre au moment de la question.",
      "Les réclamations entrent dans Aevia Inbox avec une alerte prioritaire. L'agent IA n'y répond jamais : une personne les traite.",
    ],
    amazonTitre: "Amazon",
    amazonPays:
      "Amazon.com, .ca, .com.mx, .com.br, .es, .fr, .de, .it, .co.uk, .ie, .nl, .com.be, .co.jp, .com.au et .sg.",
    amazon: [
      "Vous connectez votre compte depuis la page Intégrations d'Aevia Inbox ; l'autorisation se donne sur Seller Central.",
      "Aevia lit votre catalogue, vos prix, le stock que vous gérez vous-même et vos commandes des 30 derniers jours, sans aucune donnée personnelle des acheteurs (ni nom, ni adresse, ni téléphone). Le stock expédié par Amazon (FBA) n'est pas lu.",
      "Amazon ne permet pas de lire les messages des acheteurs par API. Vous pouvez les faire suivre depuis Seller Central vers la boîte e-mail que vous avez connectée à Aevia : ils arrivent alors dans Aevia Inbox comme des e-mails, et votre réponse repart par Amazon.",
      "Aevia ne propose pas de réponse automatique pour Amazon : chaque réponse à un acheteur Amazon est écrite ou validée par une personne.",
    ],
    regleTitre: "Ce que l'IA ne fait jamais",
    regles: [
      "Elle ne rembourse jamais et ne promet aucun remboursement : remboursements, retours et réclamations vont toujours à une personne.",
      "Elle ne met ni e-mail, ni numéro de téléphone, ni lien dans une réponse Mercado Libre, conformément aux règles de la plateforme.",
      "Elle se présente comme un assistant virtuel.",
      "Au Brésil et au Chili, une alerte vous prévient avant le délai de réponse de 48 heures ouvrées fixé par Mercado Libre.",
    ],
    donneesTitre: "Vos données et celles de vos acheteurs",
    donnees: [
      "Les données de chaque vendeur restent cloisonnées dans son propre compte Aevia : jamais vendues, jamais agrégées entre vendeurs, jamais utilisées pour la publicité ni pour entraîner un modèle d'IA.",
      "Vous pouvez déconnecter Amazon ou Mercado Libre à tout moment et demander la suppression des données à privacy@aevia.services.",
    ],
    commentTitre: "Comment ça se passe",
    comment: [
      "Vous créez votre compte Aevia Inbox.",
      "Dans Intégrations, vous choisissez Amazon ou Mercado Libre, puis votre pays, et vous autorisez Aevia sur la plateforme.",
      "Vos annonces, votre stock et vos commandes récentes sont synchronisés ; les nouveaux messages arrivent dans votre boîte de réception.",
    ],
    boutonContact: "Être prévenu de l'ouverture",
    lienConfidentialite: "Politique de confidentialité (Amazon et Mercado Libre)",
    lienConditions: "Conditions générales d'Aevia Inbox",
    nomService: "Aevia Inbox — intégration Amazon et Mercado Libre",
  },

  en: {
    titreMeta: "Amazon and Mercado Libre in Aevia Inbox — seller messages and orders",
    descriptionMeta:
      "What the Aevia Inbox integration with Amazon and Mercado Libre does: Mercado Libre buyer questions and messages in one inbox, claims passed to a person, Amazon catalog and orders read without buyers' personal data. Pending validation by the platforms.",
    badge: "Aevia Inbox · Amazon and Mercado Libre",
    h1: "Amazon and Mercado Libre in Aevia Inbox",
    intro:
      "Aevia Inbox brings your customers' messages into a single inbox. For sellers on Amazon and Mercado Libre, the integration links your seller account to Aevia: your listings, stock and orders are read so replies are accurate, and your buyers' questions arrive in the same place as your other messages.",
    statutTitre: "Status: pending validation by the platforms",
    statutTexte:
      "Aevia's applications are being reviewed by Amazon and by Mercado Libre. The integration is not yet open to all sellers. To be told when it opens, write to us.",
    mlTitre: "Mercado Libre",
    mlPays: "Argentina, Brazil, Mexico, Colombia, Chile, Uruguay, Peru, Ecuador and Venezuela.",
    ml: [
      "You connect your seller account from the Integrations page in Aevia Inbox, choosing your country; you grant access on Mercado Libre.",
      "Pre-sale questions and post-sale messages arrive in Aevia Inbox, with the listing or order they relate to.",
      "You reply from Aevia Inbox. If you turn it on (it is off by default), the AI agent also replies, using the price, stock and order status read from Mercado Libre at the time of the question.",
      "Claims arrive in Aevia Inbox with a priority alert. The AI agent never answers them: a person handles them.",
    ],
    amazonTitre: "Amazon",
    amazonPays:
      "Amazon.com, .ca, .com.mx, .com.br, .es, .fr, .de, .it, .co.uk, .ie, .nl, .com.be, .co.jp, .com.au and .sg.",
    amazon: [
      "You connect your account from the Integrations page in Aevia Inbox; you grant access on Seller Central.",
      "Aevia reads your catalog, your prices, the stock you fulfil yourself and your orders from the last 30 days, with no personal data about buyers (no name, address or phone number). Stock fulfilled by Amazon (FBA) is not read.",
      "Amazon does not let apps read buyer messages through its API. You can forward them from Seller Central to the email inbox you connected to Aevia: they then arrive in Aevia Inbox as emails, and your reply goes back through Amazon.",
      "Aevia offers no automatic replies for Amazon: every reply to an Amazon buyer is written or approved by a person.",
    ],
    regleTitre: "What the AI never does",
    regles: [
      "It never refunds and never promises a refund: refunds, returns and claims always go to a person.",
      "It never puts an email address, phone number or link in a Mercado Libre reply, in line with the platform's rules.",
      "It introduces itself as a virtual assistant.",
      "In Brazil and Chile, an alert warns you before Mercado Libre's 48-business-hour reply deadline.",
    ],
    donneesTitre: "Your data and your buyers' data",
    donnees: [
      "Each seller's data stays isolated in that seller's own Aevia account: never sold, never aggregated across sellers, never used for advertising or to train an AI model.",
      "You can disconnect Amazon or Mercado Libre at any time and ask for the data to be deleted at privacy@aevia.services.",
    ],
    commentTitre: "How it works",
    comment: [
      "You create your Aevia Inbox account.",
      "In Integrations, you choose Amazon or Mercado Libre, then your country, and you authorise Aevia on the platform.",
      "Your listings, stock and recent orders are synced; new messages arrive in your inbox.",
    ],
    boutonContact: "Get notified when it opens",
    lienConfidentialite: "Privacy policy (Amazon and Mercado Libre)",
    lienConditions: "Aevia Inbox terms and conditions",
    nomService: "Aevia Inbox — Amazon and Mercado Libre integration",
  },

  es: {
    titreMeta: "Amazon y Mercado Libre en Aevia Inbox — mensajes de vendedores y pedidos",
    descriptionMeta:
      "Lo que hace la integración de Aevia Inbox con Amazon y Mercado Libre: preguntas y mensajes de compradores de Mercado Libre en una sola bandeja, reclamos derivados a una persona, catálogo y pedidos de Amazon leídos sin datos personales de compradores. En proceso de validación por las plataformas.",
    badge: "Aevia Inbox · Amazon y Mercado Libre",
    h1: "Amazon y Mercado Libre en Aevia Inbox",
    intro:
      "Aevia Inbox reúne los mensajes de tus clientes en una sola bandeja de entrada. Para los vendedores de Amazon y Mercado Libre, la integración conecta tu cuenta de vendedor con Aevia: tus publicaciones, tu stock y tus pedidos se leen para responder con exactitud, y las preguntas de tus compradores llegan al mismo lugar que tus otros mensajes.",
    statutTitre: "Estado: en proceso de validación por las plataformas",
    statutTexte:
      "Las aplicaciones de Aevia están en revisión por Amazon y por Mercado Libre. La integración aún no está abierta a todos los vendedores. Para enterarte cuando se abra, escríbenos.",
    mlTitre: "Mercado Libre",
    mlPays: "Argentina, Brasil, México, Colombia, Chile, Uruguay, Perú, Ecuador y Venezuela.",
    ml: [
      "Conectas tu cuenta de vendedor desde la página Integraciones de Aevia Inbox, eligiendo tu país; la autorización se da en Mercado Libre.",
      "Las preguntas antes de la compra y los mensajes de posventa llegan a Aevia Inbox, con la publicación o el pedido correspondiente.",
      "Respondes desde Aevia Inbox. Si lo activas (está desactivado por defecto), el agente de IA también responde, con el precio, el stock y el estado del pedido leídos en Mercado Libre en el momento de la pregunta.",
      "Los reclamos llegan a Aevia Inbox con una alerta prioritaria. El agente de IA nunca los responde: los atiende una persona.",
    ],
    amazonTitre: "Amazon",
    amazonPays:
      "Amazon.com, .ca, .com.mx, .com.br, .es, .fr, .de, .it, .co.uk, .ie, .nl, .com.be, .co.jp, .com.au y .sg.",
    amazon: [
      "Conectas tu cuenta desde la página Integraciones de Aevia Inbox; la autorización se da en Seller Central.",
      "Aevia lee tu catálogo, tus precios, el stock que gestionas tú y tus pedidos de los últimos 30 días, sin ningún dato personal de los compradores (ni nombre, ni dirección, ni teléfono). El stock gestionado por Amazon (FBA) no se lee.",
      "Amazon no permite leer los mensajes de los compradores por API. Puedes reenviarlos desde Seller Central al correo que conectaste a Aevia: llegan entonces a Aevia Inbox como correos, y tu respuesta vuelve a salir por Amazon.",
      "Aevia no ofrece respuestas automáticas para Amazon: cada respuesta a un comprador de Amazon la escribe o la valida una persona.",
    ],
    regleTitre: "Lo que la IA nunca hace",
    regles: [
      "Nunca reembolsa ni promete un reembolso: reembolsos, devoluciones y reclamos siempre van a una persona.",
      "Nunca pone correo, teléfono ni enlace en una respuesta de Mercado Libre, según las reglas de la plataforma.",
      "Se presenta como un asistente virtual.",
      "En Brasil y Chile, una alerta te avisa antes del plazo de respuesta de 48 horas hábiles fijado por Mercado Libre.",
    ],
    donneesTitre: "Tus datos y los de tus compradores",
    donnees: [
      "Los datos de cada vendedor quedan aislados en su propia cuenta de Aevia: nunca se venden, nunca se agregan entre vendedores, nunca se usan para publicidad ni para entrenar un modelo de IA.",
      "Puedes desconectar Amazon o Mercado Libre en cualquier momento y pedir la eliminación de los datos a privacy@aevia.services.",
    ],
    commentTitre: "Cómo funciona",
    comment: [
      "Creas tu cuenta de Aevia Inbox.",
      "En Integraciones, eliges Amazon o Mercado Libre, luego tu país, y autorizas a Aevia en la plataforma.",
      "Tus publicaciones, tu stock y tus pedidos recientes se sincronizan; los mensajes nuevos llegan a tu bandeja de entrada.",
    ],
    boutonContact: "Avisarme cuando se abra",
    lienConfidentialite: "Política de privacidad (Amazon y Mercado Libre)",
    lienConditions: "Condiciones generales de Aevia Inbox",
    nomService: "Aevia Inbox — integración con Amazon y Mercado Libre",
  },

  de: {
    titreMeta: "Amazon und Mercado Libre in Aevia Inbox — Verkäufernachrichten und Bestellungen",
    descriptionMeta:
      "Was die Integration von Aevia Inbox mit Amazon und Mercado Libre leistet: Fragen und Nachrichten von Mercado-Libre-Käufern in einem Posteingang, Reklamationen an einen Menschen, Amazon-Katalog und -Bestellungen ohne personenbezogene Käuferdaten. Prüfung durch die Plattformen läuft.",
    badge: "Aevia Inbox · Amazon und Mercado Libre",
    h1: "Amazon und Mercado Libre in Aevia Inbox",
    intro:
      "Aevia Inbox bündelt die Nachrichten Ihrer Kunden in einem einzigen Posteingang. Für Verkäufer auf Amazon und Mercado Libre verbindet die Integration Ihr Verkäuferkonto mit Aevia: Angebote, Bestand und Bestellungen werden gelesen, damit Antworten stimmen, und die Fragen Ihrer Käufer landen am selben Ort wie Ihre anderen Nachrichten.",
    statutTitre: "Status: Prüfung durch die Plattformen läuft",
    statutTexte:
      "Die Anwendungen von Aevia werden derzeit von Amazon und von Mercado Libre geprüft. Die Integration steht noch nicht allen Verkäufern offen. Schreiben Sie uns, wenn Sie bei der Öffnung benachrichtigt werden möchten.",
    mlTitre: "Mercado Libre",
    mlPays: "Argentinien, Brasilien, Mexiko, Kolumbien, Chile, Uruguay, Peru, Ecuador und Venezuela.",
    ml: [
      "Sie verbinden Ihr Verkäuferkonto auf der Seite Integrationen von Aevia Inbox und wählen Ihr Land; die Freigabe erteilen Sie bei Mercado Libre.",
      "Fragen vor dem Kauf und Nachrichten nach dem Verkauf kommen in Aevia Inbox an, mit dem betreffenden Angebot oder der Bestellung.",
      "Sie antworten aus Aevia Inbox. Wenn Sie es einschalten (standardmäßig aus), antwortet auch der KI-Agent, auf Grundlage von Preis, Bestand und Bestellstatus, die zum Zeitpunkt der Frage bei Mercado Libre gelesen werden.",
      "Reklamationen kommen mit einer Prioritätswarnung in Aevia Inbox an. Der KI-Agent beantwortet sie nie: Ein Mensch bearbeitet sie.",
    ],
    amazonTitre: "Amazon",
    amazonPays:
      "Amazon.com, .ca, .com.mx, .com.br, .es, .fr, .de, .it, .co.uk, .ie, .nl, .com.be, .co.jp, .com.au und .sg.",
    amazon: [
      "Sie verbinden Ihr Konto auf der Seite Integrationen von Aevia Inbox; die Freigabe erteilen Sie in Seller Central.",
      "Aevia liest Ihren Katalog, Ihre Preise, den selbst versandten Bestand und Ihre Bestellungen der letzten 30 Tage, ohne personenbezogene Daten der Käufer (weder Name noch Adresse noch Telefonnummer). Der von Amazon versandte Bestand (FBA) wird nicht gelesen.",
      "Amazon erlaubt nicht, Käufernachrichten per API zu lesen. Sie können sie aus Seller Central an das mit Aevia verbundene E-Mail-Postfach weiterleiten: Sie kommen dann als E-Mails in Aevia Inbox an, und Ihre Antwort geht über Amazon zurück.",
      "Aevia bietet für Amazon keine automatischen Antworten: Jede Antwort an einen Amazon-Käufer wird von einem Menschen geschrieben oder freigegeben.",
    ],
    regleTitre: "Was die KI nie tut",
    regles: [
      "Sie erstattet nie und verspricht keine Erstattung: Erstattungen, Rücksendungen und Reklamationen gehen immer an einen Menschen.",
      "Sie setzt keine E-Mail-Adresse, Telefonnummer oder Link in eine Mercado-Libre-Antwort, gemäß den Regeln der Plattform.",
      "Sie stellt sich als virtueller Assistent vor.",
      "In Brasilien und Chile warnt Sie ein Hinweis vor Ablauf der von Mercado Libre gesetzten Antwortfrist von 48 Geschäftsstunden.",
    ],
    donneesTitre: "Ihre Daten und die Ihrer Käufer",
    donnees: [
      "Die Daten jedes Verkäufers bleiben in seinem eigenen Aevia-Konto getrennt: nie verkauft, nie über Verkäufer hinweg zusammengeführt, nie für Werbung oder zum Training eines KI-Modells verwendet.",
      "Sie können Amazon oder Mercado Libre jederzeit trennen und die Löschung der Daten unter privacy@aevia.services verlangen.",
    ],
    commentTitre: "So läuft es ab",
    comment: [
      "Sie erstellen Ihr Aevia-Inbox-Konto.",
      "Unter Integrationen wählen Sie Amazon oder Mercado Libre, dann Ihr Land, und geben Aevia auf der Plattform frei.",
      "Angebote, Bestand und aktuelle Bestellungen werden synchronisiert; neue Nachrichten kommen in Ihrem Posteingang an.",
    ],
    boutonContact: "Bei Öffnung benachrichtigen",
    lienConfidentialite: "Datenschutzerklärung (Amazon und Mercado Libre)",
    lienConditions: "Allgemeine Geschäftsbedingungen von Aevia Inbox (Englisch)",
    nomService: "Aevia Inbox — Integration mit Amazon und Mercado Libre",
  },

  pt: {
    titreMeta: "Amazon e Mercado Livre no Aevia Inbox — mensagens de vendedores e pedidos",
    descriptionMeta:
      "O que faz a integração do Aevia Inbox com a Amazon e o Mercado Livre: perguntas e mensagens de compradores do Mercado Livre numa só caixa, reclamações encaminhadas a uma pessoa, catálogo e pedidos da Amazon lidos sem dados pessoais de compradores. Em validação pelas plataformas.",
    badge: "Aevia Inbox · Amazon e Mercado Livre",
    h1: "Amazon e Mercado Livre no Aevia Inbox",
    intro:
      "O Aevia Inbox reúne as mensagens dos seus clientes numa única caixa de entrada. Para quem vende na Amazon e no Mercado Livre, a integração liga a sua conta de vendedor à Aevia: seus anúncios, seu estoque e seus pedidos são lidos para responder certo, e as perguntas dos seus compradores chegam no mesmo lugar que as suas outras mensagens.",
    statutTitre: "Status: em validação pelas plataformas",
    statutTexte:
      "Os aplicativos da Aevia estão em análise pela Amazon e pelo Mercado Livre. A integração ainda não está aberta a todos os vendedores. Para ser avisado quando abrir, escreva para nós.",
    mlTitre: "Mercado Livre",
    mlPays: "Argentina, Brasil, México, Colômbia, Chile, Uruguai, Peru, Equador e Venezuela.",
    ml: [
      "Você conecta sua conta de vendedor pela página Integrações do Aevia Inbox, escolhendo seu país; a autorização é dada no Mercado Livre.",
      "As perguntas antes da compra e as mensagens de pós-venda chegam ao Aevia Inbox, com o anúncio ou o pedido correspondente.",
      "Você responde pelo Aevia Inbox. Se você ativar (vem desativado), o agente de IA também responde, com o preço, o estoque e o status do pedido lidos no Mercado Livre no momento da pergunta.",
      "As reclamações chegam ao Aevia Inbox com um alerta prioritário. O agente de IA nunca as responde: uma pessoa cuida delas.",
    ],
    amazonTitre: "Amazon",
    amazonPays:
      "Amazon.com, .ca, .com.mx, .com.br, .es, .fr, .de, .it, .co.uk, .ie, .nl, .com.be, .co.jp, .com.au e .sg.",
    amazon: [
      "Você conecta sua conta pela página Integrações do Aevia Inbox; a autorização é dada no Seller Central.",
      "A Aevia lê seu catálogo, seus preços, o estoque que você mesmo envia e seus pedidos dos últimos 30 dias, sem nenhum dado pessoal dos compradores (nem nome, nem endereço, nem telefone). O estoque enviado pela Amazon (FBA) não é lido.",
      "A Amazon não permite ler as mensagens dos compradores por API. Você pode encaminhá-las do Seller Central para o e-mail que conectou à Aevia: elas chegam então ao Aevia Inbox como e-mails, e sua resposta volta pela Amazon.",
      "A Aevia não oferece resposta automática para a Amazon: cada resposta a um comprador da Amazon é escrita ou validada por uma pessoa.",
    ],
    regleTitre: "O que a IA nunca faz",
    regles: [
      "Ela nunca reembolsa nem promete reembolso: reembolsos, devoluções e reclamações sempre vão para uma pessoa.",
      "Ela nunca coloca e-mail, telefone ou link numa resposta do Mercado Livre, de acordo com as regras da plataforma.",
      "Ela se apresenta como assistente virtual.",
      "No Brasil e no Chile, um alerta avisa você antes do prazo de resposta de 48 horas úteis definido pelo Mercado Livre.",
    ],
    donneesTitre: "Seus dados e os dos seus compradores",
    donnees: [
      "Os dados de cada vendedor ficam isolados na sua própria conta Aevia: nunca vendidos, nunca agregados entre vendedores, nunca usados para publicidade nem para treinar um modelo de IA.",
      "Você pode desconectar a Amazon ou o Mercado Livre a qualquer momento e pedir a exclusão dos dados em privacy@aevia.services.",
    ],
    commentTitre: "Como funciona",
    comment: [
      "Você cria sua conta no Aevia Inbox.",
      "Em Integrações, escolhe Amazon ou Mercado Livre, depois seu país, e autoriza a Aevia na plataforma.",
      "Seus anúncios, seu estoque e seus pedidos recentes são sincronizados; as mensagens novas chegam na sua caixa de entrada.",
    ],
    boutonContact: "Ser avisado quando abrir",
    lienConfidentialite: "Política de privacidade (Amazon e Mercado Livre)",
    lienConditions: "Condições gerais do Aevia Inbox",
    nomService: "Aevia Inbox — integração com Amazon e Mercado Livre",
  },
};

const BASE = "https://aevia.services";
export const urlMarketplaces = (l: LangueOffre) => `${BASE}/${l}/${CHEMIN_MARKETPLACES}`;
/** Section 3.13 de la politique de confidentialité du hub. */
export const urlConfidentialiteMarketplaces = (l: LangueOffre) => `${BASE}/${l}/legal/privacy#amazon-mercado-libre`;

/** JSON-LD sobre : la page et le service décrit. Aucune offre, aucun prix. */
export function jsonLdMarketplaces(l: LangueOffre) {
  const t = TEXTES_MARKETPLACES[l];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${urlMarketplaces(l)}#page`,
        url: urlMarketplaces(l),
        name: t.titreMeta,
        description: t.descriptionMeta,
        inLanguage: l === "pt" ? "pt-BR" : l,
        datePublished: DATE_MARKETPLACES,
        publisher: { "@id": `${BASE}/#organization` },
        about: { "@id": `${urlMarketplaces(l)}#service` },
      },
      {
        "@type": "Service",
        "@id": `${urlMarketplaces(l)}#service`,
        name: t.nomService,
        serviceType: "Customer messaging for marketplace sellers",
        provider: { "@id": `${BASE}/#organization` },
        description: t.descriptionMeta,
      },
    ],
  };
}

/** Section lue par les IA dans llms.txt et llms-full.txt. Mêmes faits que la page. */
export function sectionMarketplacesLlms(): string {
  const fr = TEXTES_MARKETPLACES.fr;
  return `## Amazon et Mercado Libre (Aevia Inbox) — en cours de validation par les plateformes

Page : ${urlMarketplaces("fr")} (aussi en anglais, espagnol, allemand, portugais du Brésil). Statut : applications en cours de validation par Amazon et Mercado Libre, pas encore ouvertes à tous les vendeurs.

- Mercado Libre (${fr.mlPays.replace(/\.$/, "")}) : ${fr.ml.join(" ")}
- Amazon : ${fr.amazon.join(" ")}
- ${fr.regles.join(" ")}`;
}
