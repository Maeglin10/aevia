// Full translations of the Privacy Policy. Rendered by page.tsx via useLocale().
// FR is the authoritative source; en/es/de/pt are faithful legal translations
// (RGPD art. 12 — information in a language accessible to the visitor).

export interface Processor {
  name: string;
  tag: string;
  desc: string;
  transfer: string;
  href: string;
  linkLabel: string;
}

/** Une plateforme de vente : ce qui est lu, puis ce qui n'est pas fait. */
export interface BlocMarketplace {
  titre: string;
  intro: string;
  dataItems: string[];
  points: string[];
}

export interface PrivacyContent {
  lastUpdated: string;
  title: string;
  intro: string;
  s1: {
    heading: string;
    lead: string;
    entity: string;
    directorLabel: string;
    sirenLabel: string;
    sirenValue: string;
    countryLabel: string;
    country: string;
    addressLabel: string;
    address: string;
    contactLabel: string;
    dpoLabel: string;
  };
  s2: { heading: string; lead: string; products: { name: string; desc: string }[] };
  s3: {
    heading: string;
    h31: string; lead31: string; items31: string[];
    h32: string; lead32: string; items32: string[]; note32Pre: string; note32Strong: string; note32Post: string;
    h33: string; items33: string[];
    h34: string; items34: string[];
    h35: string; text35: string;
    h36: string; items36: string[];
    h37: string; p37a: string; items37: string[]; p37b: string; note37Strong: string; note37Post: string;
    // 3.8 — autorisations Google RÉELLEMENT demandées par l'app Aevia Inbox. La liste doit rester
    // celle de l'écran de consentement (console Google Cloud) : toute portée ajoutée ou retirée
    // là-bas se répercute ici, dans les cinq langues.
    h38: string; lead38: string; scopes38: { scope: string; category: string; use: string }[]; note38: string;
    // 3.9 — mentions exigées par les YouTube API Services Developer Policies (III.A).
    h39: string;
    yt: {
      uses: string; termsLabel: string; privacyPre: string; privacyLabel: string;
      dataLead: string; dataItems: string[]; use: string; share: string;
      revokePre: string; revokeLabel: string; revokePost: string; retention: string; contact: string;
    };
    // 3.10 à 3.14 (2026-12-13) — clauses lues par les revues TikTok, Shopify, Amazon,
    // Mercado Libre, LinkedIn et Microsoft, et fournisseurs d'IA. Chaque engagement
    // (délai, effacement, révocation) est celui que le code d'Aevia Inbox applique
    // réellement : tests/legal-plateformes.test.mjs garde qu'aucun délai non tenu n'y entre.
    h310: string;
    ai: { lead: string; items: string[]; noTraining: string };
    h311: string;
    tiktok: {
      intro: string; dataLead: string; dataItems: string[]; content: string; use: string;
      revoke: string; privacyPre: string; privacyLabel: string;
    };
    h312: string;
    shopify: {
      intro: string; services: string; dataLead: string; dataItems: string[]; use: string;
      transfers: string; noContact: string; deletion: string; contact: string;
    };
    h313: string;
    // Revue Fable, point 2 (14/12/2026) : Amazon et Mercado Libre séparés, chacun
    // aligné sur ce que lit le code (skybot-inbox, branche marketplace/2026-12-13).
    marketplaces: {
      intro: string;
      amazon: BlocMarketplace;
      mercadoLibre: BlocMarketplace;
      sharing: string;
      deletion: string;
    };
    h314: string;
    linkedinMicrosoft: { items: string[] };
  };
  s4: { heading: string; bases: { title: string; desc: string }[] };
  s5: { heading: string; colCat: string; colDur: string; rows: [string, string][] };
  s6: { heading: string; lead: string; processors: Processor[] };
  s7: { heading: string; p1a: string; p1cct: string; p1b: string; p2a: string };
  s8: {
    heading: string; lead: string; rights: { title: string; desc: string }[];
    exerciseTitle: string; exerciseP1a: string; exerciseP1b: string; exerciseP1c: string;
    complaintA: string; complaintCnil: string; complaintB: string;
    // Instructions de suppression exigées par Meta (Platform Terms §3.d, §4.b) : ouvertes
    // à toute personne, avec la page de suivi servie par Inbox (`/<langue>/data-deletion`).
    metaDeletion: {
      heading: string; lead: string; steps: string[];
      statusPre: string; statusUrl: string; statusPost: string; emailPre: string;
    };
  };
  s9: { heading: string; p1a: string; p1strong: string; p1b: string; p2a: string; p2subject: string };
  s10: { heading: string; p1: string; p2a: string; p2link: string };
  s11: { heading: string; lead: string; items: string[] };
  s12: { heading: string; text: string };
  s13: { heading: string; title: string; emailLabel: string; generalLabel: string; controllerLabel: string; controllerValue: string };
  disclaimer: string;
}

const fr: PrivacyContent = {
  lastUpdated: "Dernière mise à jour : 23 décembre 2026",
  title: 'Politique de Confidentialité',
  intro:
    'La présente Politique de Confidentialité décrit la manière dont Aevia collecte, utilise, conserve et protège vos données personnelles conformément au Règlement Général sur la Protection des Données (RGPD — Règlement UE 2016/679) et à la loi française Informatique et Libertés.',
  s1: {
    heading: '1. Responsable du traitement',
    lead: 'Le responsable du traitement de vos données personnelles est :',
    entity: 'entrepreneur individuel (auto-entrepreneur)',
    directorLabel: 'Directeur de la publication',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — RCS de Bourg-en-Bresse',
    countryLabel: "Pays d'établissement",
    country: 'France',
    addressLabel: 'Adresse',
    address: 'Adresse du siège social communiquée sur demande à valentinmilliand@aevia.services',
    contactLabel: 'Contact',
    dpoLabel: 'Contact DPO / Vie privée',
  },
  s2: {
    heading: '2. Produits concernés par cette politique',
    lead: "La présente politique s'applique à l'ensemble des produits et services commercialisés sous la marque Aevia :",
    products: [
      { name: 'Aevia Inbox', desc: '(inbox.aevia.services) — CRM multi-canal B2B. Centralise les conversations webchat, email et voix (WhatsApp et Instagram à venir) pour les entreprises. Abonnement mensuel (79, 99, 199, 399 ou 999 €/mois HT selon le palier ; devise adaptée à la région).' },
      { name: 'AeviaLaunch', desc: "(launch.aevia.services) — Générateur de sites web assisté par IA. Crée des sites web professionnels à partir de données de formulaire. Paiement unique (599 €, 899 € ou 1 499 €) + maintenance optionnelle 20 €/mois." },
      { name: 'AeviaSecurity', desc: "(security.aevia.services) — Plateforme d'audit de sécurité automatisé. Analyse SSL, DNS, performances et failles de sécurité de sites web. Scan gratuit + prestations correctives à la carte (forfait unique, de 149 € à 2 490 € HT selon le périmètre)." },
    ],
  },
  s3: {
    heading: '3. Données personnelles collectées',
    h31: "3.1 Données de compte et d'identification",
    lead31: "Lors de la création d'un compte sur l'un de nos services, nous collectons :",
    items31: ['Nom et prénom', 'Adresse email professionnelle', "Nom de l'entreprise", 'Numéro de téléphone (optionnel)', 'Mot de passe (stocké sous forme de hash bcrypt, jamais en clair)', 'Adresse IP de connexion et informations de navigateur (User-Agent)'],
    h32: '3.2 Données de conversations et de clients finaux (Aevia Inbox)',
    lead32: "Dans le cadre d'Aevia Inbox, nos clients (les entreprises abonnées) nous transmettent des données relatives à leurs propres clients finaux. Ces données incluent notamment :",
    items32: ['Noms et identifiants des contacts (WhatsApp, Instagram, email)', 'Contenu des conversations (textes, médias, pièces jointes)', 'Historique des échanges et horodatages', 'Métadonnées de livraison et de lecture des messages', 'Données analytiques (volumes de messages, taux de réponse)'],
    note32Pre: 'Note importante : Pour ces données, Aevia agit en qualité de ',
    note32Strong: 'sous-traitant',
    note32Post: " au sens du RGPD. Le client abonné demeure responsable du traitement vis-à-vis de ses propres clients finaux. Un accord de traitement des données (DPA) est disponible sur demande à privacy@aevia.services.",
    h33: '3.3 Données d\'audit (AeviaSecurity)',
    items33: ['URL et noms de domaine soumis à l\'analyse', 'Résultats des audits SSL, DNS, sécurité et performances', 'Historique des audits effectués'],
    h34: '3.4 Données de génération de site (AeviaLaunch)',
    items34: ["Informations saisies dans le formulaire de création (secteur d'activité, description, charte graphique, textes)", 'Contenu généré par l\'IA à partir de ces informations', 'Fichiers uploadés (logos, images)'],
    h35: '3.5 Données de paiement',
    text35: 'Les paiements sont traités exclusivement par Stripe. Aevia ne collecte ni ne stocke jamais vos coordonnées bancaires. Nous ne conservons que les références de transaction Stripe, l\'historique des abonnements et les montants facturés.',
    h36: '3.6 Données de navigation et logs',
    items36: ['Adresse IP (pseudonymisée)', 'Pages visitées, durée de session', 'Logs techniques (erreurs, performances)', 'Statistiques d\'usage agrégées via Google Analytics 4, uniquement si vous acceptez les cookies de mesure'],
    h37: '3.7 Connexion via Google (Google Sign-In)',
    p37a: "Vous pouvez créer votre compte Aevia et vous connecter à l'ensemble des produits Aevia (Inbox, Launch, Security) à l'aide de votre compte Google. Lorsque vous choisissez « Se connecter avec Google », nous accédons uniquement aux données suivantes, avec votre autorisation explicite via l'écran de consentement Google :",
    items37: ['Votre adresse email Google', 'Votre nom et prénom', 'Votre photo de profil Google (le cas échéant)'],
    p37b: "Ces données sont utilisées exclusivement pour : créer et identifier votre compte Aevia unique, vous authentifier de façon sécurisée, et pré-remplir votre profil. Nous n'accédons à aucune autre donnée de votre compte Google (Gmail, Drive, Contacts, Agenda, etc.) au titre de cette connexion. Les autorisations Google supplémentaires décrites aux points 3.8 et 3.9 ne sont demandées que si vous décidez de connecter un service Google dans Aevia Inbox.",
    note37Strong: 'Conformité Google API Services User Data Policy : ',
    note37Post: "L'utilisation et le transfert par Aevia des informations reçues des API Google respectent la Google API Services User Data Policy, y compris ses exigences d'utilisation limitée (Limited Use). Les données Google ne sont jamais vendues, ni utilisées à des fins publicitaires, ni transférées à des tiers sauf pour fournir ou améliorer le service, se conformer à la loi, ou avec votre consentement explicite. Aucune donnée Google n'est utilisée pour entraîner des modèles d'IA.",
    h38: "3.8 Services Google connectés dans Aevia Inbox (autorisations demandées)",
    lead38: "Dans Aevia Inbox, vous pouvez choisir de connecter certains services Google. Chaque connexion est facultative, lancée par vous depuis la page Intégrations, et passe par l'écran de consentement Google, qui affiche l'autorisation demandée. Voici la liste exacte des autorisations (scopes) que l'application Aevia Inbox demande à Google, et l'usage de chacune :",
    scopes38: [
      { scope: "https://www.googleapis.com/auth/calendar.events", category: "sensible", use: "Google Agenda. Lire les événements et les disponibilités de votre agenda principal, et y créer, modifier ou supprimer les rendez-vous pris par vos clients ou par votre agent. Utilisée seulement après que vous avez connecté Google Agenda." },
      { scope: "https://www.googleapis.com/auth/analytics.readonly", category: "sensible", use: "Google Analytics. Lire, sans jamais les modifier, les statistiques d'audience de vos propriétés Google Analytics pour les afficher dans vos tableaux de bord Aevia. Utilisée seulement après que vous avez connecté Google Analytics." },
      { scope: "https://www.googleapis.com/auth/youtube.upload", category: "sensible", use: "YouTube. Envoyer sur votre chaîne les vidéos que vous choisissez de publier depuis Aevia, avec le titre, la description et la visibilité que vous avez réglés. Rien n'est envoyé sans une publication que vous avez créée ou programmée." },
      { scope: "https://www.googleapis.com/auth/youtube.readonly", category: "sensible", use: "YouTube. Lire le nom et l'image de votre chaîne au moment de la connexion, puis l'état de traitement des vidéos que vous avez envoyées depuis Aevia. Nous ne lisons ni votre historique, ni vos abonnements, ni vos playlists." },
      { scope: "https://www.googleapis.com/auth/webmasters.readonly", category: "non sensible", use: "Google Search Console. Lire, sans les modifier, les données de performance de recherche (requêtes, clics, impressions) des sites que vous avez validés, pour le suivi de votre référencement. Utilisée seulement après que vous avez connecté Search Console." },
      { scope: "https://www.googleapis.com/auth/drive.file", category: "non sensible", use: "Google Drive. Accéder uniquement aux fichiers que vous sélectionnez vous-même ou que l'application crée. Nous n'avons aucun accès au reste de votre Drive." },
    ],
    note38: "Aevia Inbox ne demande aucune autorisation Google de catégorie « restreinte » (restricted). Vous pouvez retirer chaque autorisation à tout moment, en déconnectant le service dans Aevia Inbox (Paramètres > Intégrations) ou depuis la page des autorisations de votre compte Google.",
    h39: "3.9 Services d'API YouTube (YouTube API Services)",
    yt: {
      uses: "La publication de vidéos depuis Aevia Inbox utilise les Services d'API YouTube (YouTube API Services). En connectant votre chaîne YouTube à Aevia, vous acceptez d'être lié par les ",
      termsLabel: "Conditions d'utilisation de YouTube",
      privacyPre: "Les données que Google traite à cette occasion sont régies par les ",
      privacyLabel: "Règles de confidentialité de Google",
      dataLead: "Données YouTube auxquelles nous accédons et que nous conservons :",
      dataItems: ["Le nom, l'image et l'identifiant de votre chaîne, lus au moment de la connexion", "L'identifiant et l'état de traitement des vidéos que vous avez envoyées depuis Aevia", "Les jetons d'accès OAuth délivrés par Google, conservés chiffrés"],
      use: "Ces données servent uniquement à afficher la chaîne connectée dans votre espace, à envoyer les vidéos que vous décidez de publier et à vous indiquer si l'envoi a abouti. Elles ne servent ni à la publicité, ni au profilage, ni à l'entraînement de modèles d'IA.",
      share: "Elles ne sont ni vendues ni partagées avec des tiers. Y accèdent seulement les utilisateurs de votre compte Aevia, l'administrateur de la plateforme pour la maintenance, et nos sous-traitants d'hébergement listés à la section 6, pour la seule exécution du service. Aevia n'affiche aucune publicité et ne laisse aucun tiers diffuser de contenu à partir de ces données.",
      revokePre: "Vous pouvez retirer cet accès à tout moment, de deux façons : en déconnectant votre chaîne dans Aevia Inbox (Paramètres > Intégrations), ou depuis la ",
      revokeLabel: "page des autorisations de votre compte Google",
      revokePost: " (https://security.google.com/settings/security/permissions).",
      retention: "Lorsque vous déconnectez votre chaîne dans Aevia, les jetons d'accès sont effacés immédiatement et les autres données YouTube conservées (nom, image et identifiant de la chaîne, identifiants et états des vidéos) sont supprimées dans un délai maximal de 7 jours calendaires. Si vous retirez l'accès depuis votre compte Google, ces données sont supprimées dans un délai maximal de 30 jours calendaires. Vous pouvez aussi demander leur suppression à tout moment : elle est effectuée sous 7 jours calendaires.",
      contact: "Pour toute question, demande de suppression ou réclamation concernant vos données YouTube : ",
    },
    h310: "3.10 Intelligence artificielle : fournisseurs et absence d'entraînement",
    ai: {
      lead: "Certaines fonctions d'Aevia Inbox s'appuient sur des fournisseurs d'intelligence artificielle. Chacun ne reçoit que les données nécessaires à la fonction que vous utilisez :",
      items: [
        "Anthropic (API Claude) : rédaction des réponses de l'agent, filtrage de sécurité des messages entrants, extraction du texte des documents importés dans votre base de connaissances",
        "OpenAI : transcription des messages vocaux, indexation de votre base de connaissances et analyse des conversations pour vos rapports",
        "Google (API Gemini) : agent vocal en direct, qui traite l'audio des appels, et synthèse vocale",
        "Groq : génération de contenus et réponses automatiques de certains agents",
        "ElevenLabs : lecture à voix haute de vos textes et création d'une voix personnalisée, si vous utilisez ces fonctions",
      ],
      noTraining: "Aevia n'utilise jamais les données reçues des plateformes connectées (Google, Meta, TikTok, Shopify, Amazon, Mercado Libre, LinkedIn, Microsoft) ni celles des marchands pour entraîner ou améliorer un modèle d'intelligence artificielle, le sien ou celui d'un tiers. Ces données ne sont transmises à un fournisseur d'IA que pour exécuter la fonction demandée, et ne servent ni à la publicité ni au profilage. Les conditions des API d'Anthropic et d'OpenAI excluent l'usage des données soumises pour entraîner leurs modèles.",
    },
    h311: "3.11 TikTok",
    tiktok: {
      intro: "Si vous connectez un compte TikTok dans Aevia Inbox (connexion facultative, lancée par vous depuis la page Intégrations), Aevia utilise TikTok Login Kit et l'API de publication de contenus de TikTok, avec l'autorisation que vous donnez sur l'écran de consentement de TikTok.",
      dataLead: "Données TikTok auxquelles nous accédons et que nous conservons :",
      dataItems: [
        "L'identifiant de votre compte TikTok (open_id)",
        "Votre nom affiché et votre avatar, lus au moment de la connexion pour afficher le compte connecté",
        "Les jetons d'accès délivrés par TikTok, conservés chiffrés",
      ],
      content: "Contenus envoyés à TikTok : uniquement les vidéos que vous choisissez d'envoyer depuis Aevia. Chaque vidéo arrive en brouillon dans la boîte de réception TikTok du créateur, qui règle la légende et la visibilité puis publie lui-même depuis l'application TikTok. Aevia ne publie pas directement sur votre compte.",
      use: "Ces données servent uniquement à afficher le compte connecté et à envoyer les vidéos que vous avez choisies. Elles ne sont ni vendues, ni utilisées pour la publicité, le profilage ou l'entraînement de modèles d'IA.",
      revoke: "Lorsque vous déconnectez TikTok dans Aevia Inbox (Paramètres > Intégrations), nous demandons à TikTok de révoquer le jeton d'accès, puis nous effaçons immédiatement nos jetons ainsi que l'identifiant, le nom et l'avatar du compte. Vous pouvez aussi retirer l'accès d'Aevia depuis les réglages des autorisations d'applications de votre compte TikTok.",
      privacyPre: "Les données que TikTok traite de son côté sont régies par la ",
      privacyLabel: "Politique de confidentialité de TikTok",
    },
    h312: "3.12 Shopify (application Aevia pour les boutiques)",
    shopify: {
      intro: "Si vous installez l'application Aevia sur votre boutique Shopify, c'est vous, le marchand, qui activez l'intégration. Aevia agit alors en qualité de sous-traitant pour votre compte.",
      services: "Service fourni : un agent de discussion sur votre boutique, qui répond aux questions de vos clients sur leurs commandes (suivi, statut), vos produits et vos politiques (retours, livraison), et transmet à un membre de votre équipe ce qu'il ne peut pas traiter. L'agent ne rembourse, n'annule ni ne modifie aucune commande.",
      dataLead: "Données de la boutique que nous lisons, en lecture seule et selon les autorisations que vous accordez à l'installation :",
      dataItems: [
        "Les commandes, lues à la demande à partir de leur numéro, après vérification que l'e-mail ou le téléphone donné par le client correspond à celui de la commande",
        "L'identifiant, l'e-mail et le téléphone du client concerné, pour ce seul motif : le service client",
        "Les produits, les stocks et les politiques de la boutique, pour répondre aux questions courantes",
        "Les conversations et contacts du chat de votre boutique, que vous gérez dans Aevia comme ceux de vos autres canaux",
      ],
      use: "Ces données servent uniquement à fournir ce service à votre boutique. Elles ne sont jamais vendues, ni utilisées pour la publicité, le marketing ou l'entraînement de modèles d'IA. Hors conversations du chat, aucune donnée client Shopify n'est stockée durablement : les commandes sont lues au moment de la question.",
      transfers: "Transferts : les faits nécessaires à la réponse (par exemple le statut d'une commande) sont transmis à notre fournisseur d'IA (point 3.10) ; les données sont hébergées par nos sous-traitants listés à la section 6, liés par contrat, avec une base de données située dans l'Union européenne. Aucun autre tiers n'y a accès.",
      noContact: "Aevia ne contacte jamais de sa propre initiative les clients de votre boutique : l'agent répond seulement aux personnes qui lui écrivent. Tout autre envoi à vos clients relève de vous et du consentement que vous avez recueilli auprès d'eux.",
      deletion: "Effacement : à la désinstallation de l'application, le jeton d'accès à votre boutique est effacé immédiatement. Shopify nous envoie ensuite, 48 heures après la désinstallation, une demande d'effacement (webhook shop/redact) : dès sa réception, nous effaçons les commandes et produits Shopify enregistrés, la configuration de l'intégration, et les conversations, contacts et fichiers du chat de la boutique. Seule exception : si ce chat sert aussi un autre site que vous gardez sur Aevia, ses conversations restent dans votre compte Aevia ; vous pouvez les supprimer vous-même ou nous en demander l'effacement. Les demandes d'effacement de vos clients transmises par Shopify (customers/redact) effacent leurs commandes, contacts, conversations et messages enregistrés chez vous.",
      contact: "Pour toute question sur les données de votre boutique : ",
    },
    h313: "3.13 Amazon et Mercado Libre",
    marketplaces: {
      intro: "Ces deux intégrations sont facultatives, indépendantes l'une de l'autre, et en préparation : les applications n'ont pas encore été soumises à Amazon ni à Mercado Libre. Ce qui suit décrit ce que le code d'Aevia lit lorsqu'un vendeur les connecte.",
      amazon: {
        titre: "Amazon (Selling Partner API)",
        intro: "Si vous connectez votre compte vendeur Amazon, Aevia lit, avec votre autorisation :",
        dataItems: [
          "Votre catalogue : SKU, titre, prix de l'offre et stock que vous expédiez vous-même (le stock confié à Amazon, FBA, n'est pas lu)",
          "Vos commandes des 30 derniers jours : numéro, date, statut, articles, quantités et montants",
        ],
        points: [
          "Aucune donnée personnelle d'acheteur : Aevia ne demande pas l'accès aux données personnelles restreintes d'Amazon. Ni le nom, ni l'adresse, ni le téléphone, ni l'e-mail de l'acheteur ne sont lus.",
          "Aucun message d'acheteur par l'API : Amazon n'en propose pas la lecture. Si vous faites suivre, depuis Seller Central, les messages de vos acheteurs vers la boîte e-mail connectée à Aevia, ils y arrivent comme des e-mails (texte du message et adresse de relais d'Amazon) et sont conservés comme les autres e-mails de cette boîte.",
          "Aucune réponse automatique : l'agent IA d'Aevia ne répond jamais seul à un message venu d'Amazon, c'est vous qui répondez. Avant l'envoi vers le relais d'Amazon, les liens externes, adresses e-mail et numéros de téléphone sont retirés, comme l'exigent les règles d'Amazon.",
          "Ces données servent uniquement à afficher votre catalogue et vos commandes dans Aevia. Elles ne sont jamais utilisées à des fins marketing ou publicitaires, ni pour cibler les clients d'Amazon, ni agrégées entre vendeurs : les données de chaque vendeur restent cloisonnées dans son propre compte Aevia.",
        ],
      },
      mercadoLibre: {
        titre: "Mercado Libre",
        intro: "Si vous connectez votre compte vendeur Mercado Libre, Aevia lit, avec votre autorisation :",
        dataItems: [
          "Vos annonces : titre, prix, devise, stock disponible, état et conditions de livraison",
          "Les questions posées sur vos annonces avant achat : texte, date et identifiant numérique de l'acheteur sur Mercado Libre",
          "Les messages après-vente échangés avec l'acheteur dans le fil de la vente, et son identifiant numérique",
          "Vos commandes des 30 derniers jours : numéro, date, statut, articles, quantités et montants",
          "Les réclamations ouvertes par un acheteur : motif, étape et statut",
        ],
        points: [
          "Aevia ne lit ni le nom, ni l'adresse, ni le téléphone, ni l'e-mail de l'acheteur : il n'est connu que par son identifiant numérique sur Mercado Libre.",
          "Réponses de l'IA désactivées par défaut. Si vous les activez, l'agent répond aux questions et aux messages à partir des informations de votre annonce lues au moment de la question, en s'appuyant sur les fournisseurs d'IA du point 3.10. Les réclamations, remboursements et retours sont toujours transmis à une personne : l'agent n'y répond jamais.",
          "Ces données servent uniquement à répondre à vos acheteurs et à suivre leurs commandes. Elles ne sont jamais utilisées à des fins marketing ou publicitaires, ni pour cibler les clients de Mercado Libre, ni agrégées entre vendeurs : les données de chaque vendeur restent cloisonnées dans son propre compte Aevia.",
        ],
      },
      sharing: "Partage : uniquement avec les sous-traitants nécessaires au service (hébergement, base de données, fournisseur d'IA), listés au point 3.10 et à la section 6 et liés par contrat. Aucune vente, aucun autre destinataire.",
      deletion: "Suppression : les données d'acheteur sont conservées dans votre compte Aevia tant que vous utilisez l'intégration. Vous, ou tout acheteur concerné, pouvez en demander la suppression à tout moment à privacy@aevia.services ; nous l'effectuons dans le délai indiqué à la section 8.",
    },
    h314: "3.14 LinkedIn et Microsoft",
    linkedinMicrosoft: {
      items: [
        "LinkedIn : si vous connectez LinkedIn, Aevia reçoit votre identifiant, votre nom, votre adresse e-mail et votre photo de profil, ainsi que l'autorisation de publier en votre nom les publications que vous créez dans Aevia",
        "Microsoft : si vous connectez une boîte Outlook ou Microsoft 365, Aevia reçoit un accès à cette boîte (jeton conservé chiffré) pour y lire vos e-mails entrants et envoyer vos réponses depuis Aevia Inbox",
        "Ces données ne servent qu'à ces fonctions : elles ne sont jamais vendues, ni utilisées pour la publicité, le profilage ou l'entraînement de modèles d'IA",
        "Suppression : sur simple demande à privacy@aevia.services, nous supprimons les données reçues de LinkedIn ou de Microsoft (jetons, profil, e-mails synchronisés) sans attendre la fin de votre contrat ; à la fermeture de votre compte Aevia, la même demande couvre toutes les données reçues de Microsoft. Vous pouvez aussi retirer l'accès d'Aevia à tout moment depuis les réglages de votre compte LinkedIn ou Microsoft",
      ],
    },
  },
  s4: {
    heading: '4. Bases légales des traitements (RGPD Art. 6)',
    bases: [
      { title: 'Art. 6.1.b — Exécution du contrat', desc: 'Traitement des données de compte, des abonnements, de la facturation et de la fourniture des services (Inbox, Launch, Security). Sans ces données, nous ne pouvons pas vous fournir les services souscrits.' },
      { title: 'Art. 6.1.c — Obligation légale', desc: 'Conservation des données de facturation (10 ans conformément au Code de commerce français), lutte contre la fraude, obligations fiscales.' },
      { title: 'Art. 6.1.f — Intérêt légitime', desc: 'Amélioration de nos services, sécurité technique de nos infrastructures, détection de comportements abusifs, statistiques d\'usage agrégées.' },
      { title: 'Art. 6.1.a — Consentement', desc: 'Envoi de communications marketing et newsletters. Vous pouvez retirer votre consentement à tout moment via le lien de désinscription présent dans chaque email.' },
      { title: "Art. 6.1.a et 6.1.f — Mesure de nos propres publicités (Aevia Inbox)", desc: "Nos serveurs signalent à Meta, OpenAI et Google trois étapes du parcours sur Aevia Inbox (demande d'accès anticipé, création de compte, premier paiement d'un abonnement), avec l'adresse e-mail hachée, pour mesurer nos propres campagnes. Dans l'Espace économique européen, au Royaume-Uni et en Suisse : uniquement avec votre consentement (« Accepter » sur le bandeau cookies d'Inbox). Ailleurs, si vous n'avez fait aucun choix : intérêt légitime, adresse e-mail et identifiant de compte hachés seulement, sans adresse IP ni navigateur. Si vous refusez, rien n'est envoyé." },
    ],
  },
  s5: {
    heading: '5. Durées de conservation des données',
    colCat: 'Catégorie de données',
    colDur: 'Durée de conservation',
    rows: [
      ['Données de compte (actif)', 'Durée de la relation contractuelle'],
      ['Données de compte (après résiliation)', '3 ans (prescription commerciale)'],
      ['Données de facturation et contrats', '10 ans (obligation légale)'],
      ['Conversations Inbox', "Durée de l'abonnement + 6 mois"],
      ['Résultats d\'audits AeviaSecurity', '12 mois à compter de l\'audit'],
      ['Données de site généré (AeviaLaunch)', 'Livraison + 6 mois (support)'],
      ['Logs techniques', '90 jours'],
      ['Données de prospection (consentement)', '3 ans à compter du dernier contact'],
      ["Données YouTube (chaîne connectée, vidéos envoyées)", "Jusqu'à la déconnexion de la chaîne, puis suppression sous 7 jours calendaires (30 jours si l'accès est retiré depuis le compte Google)"],
    ],
  },
  s6: {
    heading: '6. Destinataires des données et sous-traitants',
    lead: 'Aevia ne vend jamais vos données personnelles à des tiers. Nous faisons appel aux prestataires suivants, chacun lié par des garanties contractuelles conformes au RGPD :',
    processors: [
      { name: 'Stripe, Inc.', tag: 'Paiements', desc: 'Traitement de l\'ensemble des paiements par carte bancaire et gestion des abonnements récurrents. Stripe est certifié PCI DSS niveau 1.', transfer: 'Transfert international : États-Unis — Stripe adhère aux Clauses Contractuelles Types (CCT) de la Commission européenne.', href: 'https://stripe.com/fr/privacy', linkLabel: 'Politique de confidentialité Stripe' },
      { name: 'Anthropic, PBC', tag: "IA — Inbox & Security", desc: "Dans Aevia Inbox, l'API Claude rédige des réponses de l'agent et analyse certains messages entrants (filtrage de sécurité). Dans Aevia Security, elle rédige le rapport d'audit à partir du domaine audité et des résultats techniques. Les données soumises à l'API Anthropic ne sont pas utilisées pour entraîner les modèles (conformément à notre accord API commercial).", transfer: 'Transfert international : États-Unis — Anthropic est soumis aux CCT et garanties équivalentes.', href: 'https://www.anthropic.com/privacy', linkLabel: 'Politique de confidentialité Anthropic' },
      { name: 'Railway Corp.', tag: 'Hébergement back-end', desc: "Hébergement des serveurs back-end (API NestJS, service vocal, API d'Aevia Security), exécution des traitements applicatifs et des tâches planifiées. L'infrastructure de calcul est située dans l'Union européenne, aux Pays-Bas (région europe-west4 de Railway, centre de données d'Amsterdam). La base de données d'Aevia Security (PostgreSQL) y est aussi hébergée ; celle d'Aevia Inbox est chez Neon, ci-dessous.", transfer: 'Transfert international : Railway Corp. est établie aux États-Unis — tout accès depuis les États-Unis est encadré par les Clauses Contractuelles Types (CCT) de la Commission européenne.', href: 'https://railway.app/legal/privacy', linkLabel: 'Politique de confidentialité Railway' },
      { name: 'Neon, Inc.', tag: 'Base de données', desc: 'Base de données PostgreSQL gérée où sont stockées les données applicatives (comptes, conversations, contacts, historique des messages). Les données sont hébergées dans l\'Union européenne (région de Francfort, Allemagne).', transfer: 'Localisation : Union européenne — aucun transfert hors UE pour la base de données principale.', href: 'https://neon.tech/privacy-policy', linkLabel: 'Politique de confidentialité Neon' },
      { name: 'Upstash, Inc.', tag: "Cache / file d'attente", desc: 'Cache et file d\'attente de messages éphémère (Redis) accélérant le traitement des conversations. Les données n\'y sont conservées que de façon transitoire, le temps du traitement.', transfer: 'Transfert international : hors Union européenne — encadré par les Clauses Contractuelles Types (CCT).', href: 'https://upstash.com/trust/privacy.pdf', linkLabel: 'Politique de confidentialité Upstash' },
      { name: 'Groq, Inc.', tag: "IA — Inbox, Launch & Security", desc: "Inférence de modèles de langage pour les réponses automatiques des agents d'Aevia Inbox (traitement du texte des messages reçus). Les données envoyées à l'API Groq ne sont pas utilisées pour entraîner des modèles. Groq sert aussi de secours pour rédiger les textes d'un site Aevia Launch (réponses du formulaire de création) et le rapport d'audit d'Aevia Security (domaine audité et résultats techniques).", transfer: 'Transfert international : États-Unis — encadré par les Clauses Contractuelles Types (CCT).', href: 'https://groq.com/privacy-policy/', linkLabel: 'Politique de confidentialité Groq' },
      { name: 'OpenAI', tag: 'IA — Aevia Inbox', desc: "Transcription des messages vocaux, indexation de la base de connaissances et analyse des conversations pour les rapports d'Aevia Inbox, lorsque ces fonctions sont utilisées. Les données soumises à l'API OpenAI ne sont pas utilisées pour entraîner ses modèles.", transfer: 'Transfert international : États-Unis — encadré par les Clauses Contractuelles Types (CCT).', href: 'https://openai.com/policies/privacy-policy/', linkLabel: 'Politique de confidentialité OpenAI' },
      { name: 'Google LLC — API Gemini', tag: "IA — Inbox, Launch & Security", desc: "Agent vocal en direct d'Aevia Inbox, qui traite l'audio des appels, et synthèse vocale. Rédaction des textes d'un site Aevia Launch à partir des réponses du formulaire de création et, en secours, du rapport d'audit d'Aevia Security (domaine audité et résultats techniques).", transfer: 'Transfert international : États-Unis — Google opère sous les Clauses Contractuelles Types (CCT).', href: 'https://policies.google.com/privacy', linkLabel: 'Politique de confidentialité Google' },
      { name: 'Vercel, Inc.', tag: 'CDN / Front-end', desc: 'Hébergement et distribution des interfaces front-end (Next.js). Vercel agit comme réseau de diffusion de contenu (CDN) avec des nœuds de cache à travers le monde.', transfer: 'Transfert international : États-Unis — Vercel est conforme aux CCT.', href: 'https://vercel.com/legal/privacy-policy', linkLabel: 'Politique de confidentialité Vercel' },
      { name: 'Meta Platforms, Inc.', tag: 'API — Aevia Inbox', desc: "Accès aux API WhatsApp Business, Instagram Messaging et Facebook Messenger pour la réception et l'envoi de messages dans Aevia Inbox. Les messages transitent par l'infrastructure Meta avant d'être reçus par nos serveurs.", transfer: 'Transfert international : États-Unis — Meta opère sous les CCT européennes.', href: 'https://www.facebook.com/privacy/policy', linkLabel: 'Politique de confidentialité Meta' },
      { name: "Twilio Inc.", tag: "Téléphonie — Aevia Inbox", desc: "Numéros de téléphone de la ligne IA d'Aevia Inbox, acheminement des appels vers l'agent vocal et envoi des SMS de confirmation. Twilio traite le numéro de l'appelant et l'audio de l'appel le temps de son acheminement.", transfer: "Transfert international : États-Unis — encadré par les Clauses Contractuelles Types (CCT).", href: "https://www.twilio.com/legal/privacy", linkLabel: "Politique de confidentialité Twilio" },
      { name: "Deepgram, Inc.", tag: "IA vocale — Aevia Inbox", desc: "Reconnaissance de la parole (transcription de l'audio de l'appelant) pour une partie des appels de la ligne IA d'Aevia Inbox.", transfer: "Transfert international : États-Unis — encadré par les Clauses Contractuelles Types (CCT).", href: "https://deepgram.com/privacy", linkLabel: "Politique de confidentialité Deepgram" },
      { name: "Eleven Labs Inc. (ElevenLabs)", tag: "IA vocale — Aevia Inbox", desc: "Synthèse vocale : lecture à voix haute des textes que vous lui soumettez et voix de secours de l'agent téléphonique. Si vous créez une voix personnalisée, ElevenLabs reçoit aussi l'échantillon de voix que vous fournissez.", transfer: "Transfert international : États-Unis — encadré par les Clauses Contractuelles Types (CCT).", href: "https://elevenlabs.io/privacy-policy", linkLabel: "Politique de confidentialité ElevenLabs" },
      { name: "Daily (Daily.co)", tag: "Appels de démonstration", desc: "Appels passés depuis le navigateur pour essayer l'agent vocal : Daily transporte l'audio de l'appel et reçoit l'adresse IP et les données techniques de la connexion.", transfer: "Transfert international : États-Unis — Daily déclare adhérer au Data Privacy Framework UE–États-Unis.", href: "https://www.daily.co/legal/privacy/", linkLabel: "Politique de confidentialité Daily" },
      { name: "Plus Five Five, Inc. (Resend)", tag: "E-mails transactionnels", desc: "Envoi des e-mails de service (confirmations, alertes, réponses aux formulaires) d'Aevia Inbox, Launch, Security et de ce site : nom, adresse e-mail et contenu du message.", transfer: "Transfert international : États-Unis — encadré par les Clauses Contractuelles Types (CCT).", href: "https://resend.com/legal/privacy-policy", linkLabel: "Politique de confidentialité Resend" },
      { name: "Cloudflare, Inc.", tag: "Réseau / sécurité", desc: "DNS du domaine aevia.services et intermédiaire réseau (proxy) devant l'API d'Aevia Inbox (inbox-api.aevia.services) : les requêtes vers nos serveurs, avec l'adresse IP et les données techniques de la connexion, transitent par son réseau, qui les protège contre les attaques. Cloudflare stocke aussi les fichiers téléversés dans Aevia Inbox et les sauvegardes chiffrées de sa base (service R2), et vérifie que les formulaires de connexion et d'inscription ne sont pas remplis par un robot (Turnstile).", transfer: "Transfert international : réseau mondial, société établie aux États-Unis — encadré par les Clauses Contractuelles Types (CCT).", href: "https://www.cloudflare.com/privacypolicy/", linkLabel: "Politique de confidentialité Cloudflare" },
      { name: "Functional Software, Inc. (Sentry)", tag: "Suivi des erreurs", desc: "Signalement des erreurs techniques des serveurs d'Aevia Inbox : adresse appelée, message d'erreur et contexte technique. Les en-têtes d'authentification et les cookies sont retirés avant l'envoi.", transfer: "Transfert international : États-Unis — encadré par les Clauses Contractuelles Types (CCT).", href: "https://sentry.io/privacy/", linkLabel: "Politique de confidentialité Sentry" },
      { name: 'Google LLC', tag: 'Authentification (Google Sign-In)', desc: "Service d'authentification « Se connecter avec Google » (Google OAuth 2.0). Lorsque vous l'utilisez, nous recevons votre email, votre nom et votre photo de profil pour créer et sécuriser votre compte Aevia unique. La simple connexion ne demande aucune autorisation sensible ; les autorisations demandées lorsque vous connectez un service Google dans Aevia Inbox (Agenda, Analytics, Search Console, Drive, YouTube) sont détaillées aux points 3.8 et 3.9. L'usage des données respecte la Google API Services User Data Policy (Limited Use).", transfer: 'Transfert international : États-Unis — Google opère sous les Clauses Contractuelles Types (CCT).', href: 'https://policies.google.com/privacy', linkLabel: 'Politique de confidentialité Google' },
      { name: 'Google Analytics 4 — Google Ireland Ltd', tag: 'Statistiques', desc: "Mesure d'audience. Le tag n'est chargé qu'après votre acceptation explicite du bandeau : si vous refusez, aucun cookie de mesure n'est déposé et rien n'est transmis à Google. Si vous acceptez, les cookies _ga et _ga_* sont posés pour 13 mois et les données peuvent être traitées hors de l'Union européenne par Google LLC, sur la base du Data Privacy Framework. L'anonymisation d'IP est activée.", transfer: '', href: 'https://policies.google.com/privacy', linkLabel: 'Politique de confidentialité Google' },
      { name: "Meta, OpenAI et Google (Google Ads)", tag: "Mesure publicitaire — Aevia Inbox", desc: "Destinataires des signalements de conversion décrits en section 4 (API Conversions de Meta, API Conversions de ChatGPT Ads, Google Ads) : adresse e-mail et identifiant de compte hachés (SHA-256), pays, et pour le premier paiement le montant et la devise ; adresse IP et navigateur seulement si vous avez accepté le bandeau. Ces régies traitent ces données selon leurs propres politiques de confidentialité.", transfer: "Transfert international : notamment États-Unis, selon les conditions de chaque régie.", href: "https://inbox.aevia.services/fr/legal/privacy#aevia-ads-conversions", linkLabel: "Détail et opposition — politique de confidentialité d'Aevia Inbox" },
    ],
  },
  s7: {
    heading: '7. Transferts de données hors Union européenne',
    p1a: 'Certains de nos sous-traitants (Stripe, Anthropic, OpenAI, Google, Groq, Railway, Upstash, Vercel, Meta, Twilio, Deepgram, ElevenLabs, Resend, Cloudflare, Sentry) sont établis aux États-Unis. Ces transferts sont encadrés par des ',
    p1cct: 'Clauses Contractuelles Types (CCT)',
    p1b: " adoptées par la Commission européenne conformément à l'article 46 du RGPD, garantissant un niveau de protection équivalent à celui offert au sein de l'Espace économique européen. Notre base de données principale (Neon) est en revanche hébergée dans l'Union européenne (Francfort), sans transfert hors UE. Les données de mesure publicitaire envoyées à Meta, OpenAI et Google (section 4) peuvent aussi être traitées aux États-Unis par ces régies, selon leurs propres conditions. Daily, également établie aux États-Unis, déclare adhérer au Data Privacy Framework.",
    p2a: 'Pour obtenir une copie des garanties mises en place ou plus d\'informations sur ces transferts, vous pouvez nous contacter à privacy@aevia.services.',
  },
  s8: {
    heading: '8. Vos droits sur vos données personnelles',
    lead: 'Conformément au RGPD (articles 15 à 22), vous disposez des droits suivants concernant vos données personnelles :',
    rights: [
      { title: "Droit d'accès (Art. 15)", desc: 'Obtenir une copie de toutes les données personnelles que nous détenons sur vous.' },
      { title: 'Droit de rectification (Art. 16)', desc: 'Faire corriger des données inexactes ou compléter des données incomplètes.' },
      { title: "Droit à l'effacement (Art. 17)", desc: 'Demander la suppression de vos données, sous réserve de nos obligations légales de conservation.' },
      { title: 'Droit à la portabilité (Art. 20)', desc: 'Recevoir vos données dans un format structuré et lisible par machine pour les transférer.' },
      { title: "Droit d'opposition (Art. 21)", desc: 'Vous opposer au traitement fondé sur l\'intérêt légitime ou à des fins de prospection.' },
      { title: 'Droit à la limitation (Art. 18)', desc: 'Demander la suspension temporaire du traitement de vos données dans certains cas.' },
    ],
    exerciseTitle: 'Comment exercer vos droits',
    exerciseP1a: 'Envoyez votre demande par email à privacy@aevia.services en précisant votre nom, l\'adresse email associée à votre compte et la nature de votre demande. Nous répondrons dans un délai d\'',
    exerciseP1b: 'un mois',
    exerciseP1c: ' à compter de la réception (délai extensible à 3 mois pour les demandes complexes, avec notification).',
    complaintA: 'Si vous estimez que vos droits ne sont pas respectés, vous avez le droit d\'introduire une réclamation auprès de la ',
    complaintCnil: "Commission Nationale de l'Informatique et des Libertés (CNIL)",
    complaintB: ' — 3 Place de Fontenoy, 75007 Paris — www.cnil.fr.',
    metaDeletion: {
      heading: 'Supprimer vos données reçues de Facebook ou Instagram',
      lead: "Toute personne, cliente d'Aevia ou non (par exemple parce qu'elle a écrit à un commerçant qui utilise Aevia Inbox), peut demander la suppression des données qu'Aevia détient à partir de son compte Facebook ou Instagram :",
      steps: [
        "Depuis Facebook ou Instagram : Paramètres › Applications et sites web › Aevia › Supprimer, en demandant la suppression des données. Meta nous transmet alors une demande signée, dont nous vérifions la signature avant toute action.",
        "Ce qui est effacé : les jetons d'accès et l'accès aux Pages et comptes connectés sont révoqués ; les profils et identifiants rattachés à votre identifiant Meta sont effacés ; le contenu de vos conversations Facebook et Instagram avec les commerçants utilisant Aevia est vidé, et la fiche contact est anonymisée si elle ne porte aucun autre canal.",
        "Retrait de l'application sans demande de suppression : seuls les accès et les jetons sont révoqués ; vos conversations sont conservées.",
      ],
      statusPre: 'Suivi : Meta vous remet un code de confirmation et un lien vers notre page de suivi, ',
      statusUrl: 'https://inbox.aevia.services/fr/data-deletion',
      statusPost: ", qui indique l'état de la demande (reçue, terminée, reprise manuelle) à partir de ce code, sans afficher aucune donnée personnelle.",
      emailPre: 'Vous pouvez aussi faire la demande par e-mail, en indiquant si possible votre code de confirmation : ',
    },
  },
  s9: {
    heading: '9. Accord de traitement des données (DPA)',
    p1a: 'Si vous utilisez Aevia Inbox dans le cadre professionnel et que vous transmettez des données de vos propres clients, vous pouvez nous demander la signature d\'un ',
    p1strong: 'Accord de Traitement des Données (Data Processing Agreement — DPA)',
    p1b: ' conforme à l\'article 28 du RGPD, formalisant nos obligations réciproques en tant que responsable du traitement (vous) et sous-traitant (Aevia).',
    p2a: 'Pour obtenir un DPA, contactez-nous à privacy@aevia.services avec l\'objet ',
    p2subject: '« Demande DPA »',
  },
  s10: {
    heading: '10. Cookies et traceurs',
    p1: "Nos sites utilisent un nombre limité de cookies. Les cookies strictement nécessaires au fonctionnement du service (authentification, session) ne nécessitent pas votre consentement. Les cookies de mesure d'audience (Google Analytics 4) ne bénéficient d'aucune exemption : ils ne sont déposés qu'après votre acceptation explicite, et refuser n'enlève rien au service.",
    p2a: 'Pour en savoir plus, consultez notre ',
    p2link: 'Politique de Cookies',
  },
  s11: {
    heading: '11. Sécurité des données',
    lead: 'Aevia met en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, perte, destruction ou divulgation, notamment :',
    items: ['Chiffrement des communications par TLS 1.2+ (HTTPS)', 'Hachage des mots de passe (bcrypt)', 'Authentification par JWT avec expiration de session', 'Isolation des données par compte (multi-tenant strict)', 'Sauvegardes chiffrées de la base de données', 'Accès aux données de production restreint aux administrateurs', 'Journalisation des accès aux données sensibles'],
  },
  s12: {
    heading: '12. Modifications de la présente politique',
    text: 'Nous pouvons mettre à jour cette Politique de Confidentialité à tout moment pour refléter des changements dans nos pratiques ou dans la réglementation applicable. En cas de modification substantielle, nous vous notifierons par email à l\'adresse associée à votre compte au moins 30 jours avant l\'entrée en vigueur des changements. La date de dernière mise à jour est indiquée en tête de ce document. La poursuite de l\'utilisation de nos services après notification vaut acceptation des modifications.',
  },
  s13: {
    heading: '13. Contact',
    title: 'Pour toute question relative à cette politique :',
    emailLabel: 'Email',
    generalLabel: 'Email général',
    controllerLabel: 'Responsable du traitement',
    controllerValue: 'Valentin Milliand — Aevia, France',
  },
  disclaimer: "Ce document est publié à titre informatif et constitue la politique de confidentialité effective d'Aevia. Pour toute question spécifique à votre situation, consultez un avocat ou expert juridique qualifié en droit des données personnelles.",
};

const en: PrivacyContent = {
  lastUpdated: "Last updated: 23 December 2026",
  title: 'Privacy Policy',
  intro:
    'This Privacy Policy describes how Aevia collects, uses, stores and protects your personal data in accordance with the General Data Protection Regulation (GDPR — EU Regulation 2016/679) and the French Data Protection Act.',
  s1: {
    heading: '1. Data controller',
    lead: 'The controller of your personal data is:',
    entity: 'sole trader (auto-entrepreneur)',
    directorLabel: 'Publication director',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — Trade and Companies Register (RCS) of Bourg-en-Bresse',
    countryLabel: 'Country of establishment',
    country: 'France',
    addressLabel: 'Address',
    address: 'Registered-office address provided on request to valentinmilliand@aevia.services',
    contactLabel: 'Contact',
    dpoLabel: 'DPO / Privacy contact',
  },
  s2: {
    heading: '2. Products covered by this policy',
    lead: 'This policy applies to all products and services marketed under the Aevia brand:',
    products: [
      { name: 'Aevia Inbox', desc: '(inbox.aevia.services) — Multi-channel B2B CRM. Centralises webchat, email and voice conversations (WhatsApp and Instagram coming soon) for businesses. Monthly subscription (€79, 99, 199, 399 or 999/month excl. VAT depending on the tier; currency adapted to the region).' },
      { name: 'AeviaLaunch', desc: '(launch.aevia.services) — AI-assisted website generator. Creates professional websites from form data. One-off payment (€599, €899 or €1,499) + optional maintenance €20/month.' },
      { name: 'AeviaSecurity', desc: '(security.aevia.services) — Automated security-audit platform. Analyses the SSL, DNS, performance and security flaws of websites. Free scan + à-la-carte remediation services (one-off package, from €149 to €2,490 excl. VAT depending on scope).' },
    ],
  },
  s3: {
    heading: '3. Personal data collected',
    h31: '3.1 Account and identification data',
    lead31: 'When you create an account on one of our services, we collect:',
    items31: ['First and last name', 'Business email address', 'Company name', 'Phone number (optional)', 'Password (stored as a bcrypt hash, never in clear text)', 'Login IP address and browser information (User-Agent)'],
    h32: '3.2 Conversation and end-customer data (Aevia Inbox)',
    lead32: 'Within Aevia Inbox, our clients (the subscribing businesses) transmit to us data about their own end customers. This data notably includes:',
    items32: ['Contact names and identifiers (WhatsApp, Instagram, email)', 'Conversation content (text, media, attachments)', 'Exchange history and timestamps', 'Message delivery and read metadata', 'Analytics data (message volumes, response rates)'],
    note32Pre: 'Important note: For this data, Aevia acts as a ',
    note32Strong: 'processor',
    note32Post: ' within the meaning of the GDPR. The subscribing client remains the controller with respect to its own end customers. A data processing agreement (DPA) is available on request at privacy@aevia.services.',
    h33: '3.3 Audit data (AeviaSecurity)',
    items33: ['URLs and domain names submitted for analysis', 'Results of SSL, DNS, security and performance audits', 'History of audits performed'],
    h34: '3.4 Site-generation data (AeviaLaunch)',
    items34: ['Information entered in the creation form (industry, description, brand guidelines, texts)', 'Content generated by AI from this information', 'Uploaded files (logos, images)'],
    h35: '3.5 Payment data',
    text35: 'Payments are processed exclusively by Stripe. Aevia never collects or stores your bank details. We only keep Stripe transaction references, subscription history and billed amounts.',
    h36: '3.6 Browsing data and logs',
    items36: ['IP address (pseudonymised)', 'Pages visited, session duration', 'Technical logs (errors, performance)', 'Aggregated usage statistics via Google Analytics 4, only if you accept measurement cookies'],
    h37: '3.7 Sign in with Google (Google Sign-In)',
    p37a: 'You can create your Aevia account and sign in to all Aevia products (Inbox, Launch, Security) using your Google account. When you choose “Sign in with Google”, we access only the following data, with your explicit authorisation via the Google consent screen:',
    items37: ['Your Google email address', 'Your first and last name', 'Your Google profile picture (if any)'],
    p37b: 'This data is used exclusively to: create and identify your single Aevia account, authenticate you securely, and pre-fill your profile. We do not access any other data in your Google account (Gmail, Drive, Contacts, Calendar, etc.) for this sign-in. The additional Google permissions described in sections 3.8 and 3.9 are requested only if you decide to connect a Google service in Aevia Inbox.',
    note37Strong: 'Google API Services User Data Policy compliance: ',
    note37Post: "Aevia's use and transfer of information received from Google APIs adhere to the Google API Services User Data Policy, including its Limited Use requirements. Google data is never sold, used for advertising, or transferred to third parties except to provide or improve the service, comply with the law, or with your explicit consent. No Google data is used to train AI models.",
    h38: "3.8 Google services connected in Aevia Inbox (permissions requested)",
    lead38: "In Aevia Inbox you can choose to connect certain Google services. Each connection is optional, started by you from the Integrations page, and goes through the Google consent screen, which shows the permission requested. Here is the exact list of permissions (scopes) the Aevia Inbox application requests from Google, and what each one is used for:",
    scopes38: [
      { scope: "https://www.googleapis.com/auth/calendar.events", category: "sensitive", use: "Google Calendar. Read the events and free/busy times of your primary calendar, and create, edit or delete the appointments booked by your customers or by your agent. Used only after you have connected Google Calendar." },
      { scope: "https://www.googleapis.com/auth/analytics.readonly", category: "sensitive", use: "Google Analytics. Read, never modify, the audience statistics of your Google Analytics properties to display them in your Aevia dashboards. Used only after you have connected Google Analytics." },
      { scope: "https://www.googleapis.com/auth/youtube.upload", category: "sensitive", use: "YouTube. Upload to your channel the videos you choose to publish from Aevia, with the title, description and visibility you have set. Nothing is uploaded without a post you created or scheduled." },
      { scope: "https://www.googleapis.com/auth/youtube.readonly", category: "sensitive", use: "YouTube. Read your channel's name and picture when you connect it, then the processing status of the videos you uploaded from Aevia. We do not read your history, your subscriptions or your playlists." },
      { scope: "https://www.googleapis.com/auth/webmasters.readonly", category: "non-sensitive", use: "Google Search Console. Read, without modifying, the search performance data (queries, clicks, impressions) of the sites you have verified, to track your search visibility. Used only after you have connected Search Console." },
      { scope: "https://www.googleapis.com/auth/drive.file", category: "non-sensitive", use: "Google Drive. Access only the files you select yourself or that the application creates. We have no access to the rest of your Drive." },
    ],
    note38: "Aevia Inbox requests no Google permission in the “restricted” category. You can withdraw each permission at any time, by disconnecting the service in Aevia Inbox (Settings > Integrations) or from the permissions page of your Google account.",
    h39: "3.9 YouTube API Services",
    yt: {
      uses: "Video publishing from Aevia Inbox uses YouTube API Services. By connecting your YouTube channel to Aevia, you agree to be bound by the ",
      termsLabel: "YouTube Terms of Service",
      privacyPre: "The data Google processes in this context is governed by the ",
      privacyLabel: "Google Privacy Policy",
      dataLead: "YouTube data we access and store:",
      dataItems: ["Your channel's name, picture and ID, read when you connect it", "The ID and processing status of the videos you uploaded from Aevia", "The OAuth access tokens issued by Google, stored encrypted"],
      use: "This data is used only to show the connected channel in your workspace, to upload the videos you decide to publish and to tell you whether the upload succeeded. It is not used for advertising, profiling or training AI models.",
      share: "It is neither sold nor shared with third parties. It is accessed only by the users of your Aevia account, by the platform administrator for maintenance, and by our hosting processors listed in section 6, solely to run the service. Aevia shows no advertising and lets no third party serve content based on this data.",
      revokePre: "You can withdraw this access at any time, in two ways: by disconnecting your channel in Aevia Inbox (Settings > Integrations), or from the ",
      revokeLabel: "Google security settings page",
      revokePost: " (https://security.google.com/settings/security/permissions).",
      retention: "When you disconnect your channel in Aevia, the access tokens are erased immediately and the other stored YouTube data (channel name, picture and ID, video IDs and statuses) is deleted within 7 calendar days at most. If you withdraw access from your Google account, this data is deleted within 30 calendar days at most. You can also request its deletion at any time: it is carried out within 7 calendar days.",
      contact: "For any question, deletion request or complaint about your YouTube data: ",
    },
    h310: "3.10 Artificial intelligence: providers and no model training",
    ai: {
      lead: "Some Aevia Inbox features rely on artificial intelligence providers. Each one receives only the data needed for the feature you use:",
      items: [
        "Anthropic (Claude API): drafting the agent's replies, security filtering of incoming messages, extracting text from documents imported into your knowledge base",
        "OpenAI: transcription of voice messages, indexing of your knowledge base and analysis of conversations for your reports",
        "Google (Gemini API): the live voice agent, which processes call audio, and speech synthesis",
        "Groq: content generation and automatic replies of some agents",
        "ElevenLabs: reading your texts aloud and creating a custom voice, if you use these features",
      ],
      noTraining: "Aevia never uses data received from connected platforms (Google, Meta, TikTok, Shopify, Amazon, Mercado Libre, LinkedIn, Microsoft) or from merchants to train or improve any artificial intelligence model, whether its own or a third party's. This data is sent to an AI provider only to perform the feature requested, and is never used for advertising or profiling. The API terms of Anthropic and OpenAI exclude the use of submitted data to train their models.",
    },
    h311: "3.11 TikTok",
    tiktok: {
      intro: "If you connect a TikTok account in Aevia Inbox (optional, started by you from the Integrations page), Aevia uses TikTok Login Kit and TikTok's Content Posting API, with the permission you grant on TikTok's consent screen.",
      dataLead: "TikTok data we access and store:",
      dataItems: [
        "Your TikTok account identifier (open_id)",
        "Your display name and avatar, read when you connect, to show the connected account",
        "The access tokens issued by TikTok, stored encrypted",
      ],
      content: "Content sent to TikTok: only the videos you choose to send from Aevia. Each video lands as a draft in the creator's TikTok inbox; the creator sets the caption and visibility and publishes it from the TikTok app. Aevia does not post directly to your account.",
      use: "This data is used only to show the connected account and to send the videos you chose. It is never sold, nor used for advertising, profiling or training AI models.",
      revoke: "When you disconnect TikTok in Aevia Inbox (Settings > Integrations), we ask TikTok to revoke the access token, then immediately erase our tokens and the account's identifier, name and avatar. You can also remove Aevia's access from the app permission settings of your TikTok account.",
      privacyPre: "Data that TikTok processes on its side is governed by the ",
      privacyLabel: "TikTok Privacy Policy",
    },
    h312: "3.12 Shopify (the Aevia app for stores)",
    shopify: {
      intro: "If you install the Aevia app on your Shopify store, you, the merchant, turn the integration on. Aevia then acts as a processor on your behalf.",
      services: "Service provided: a chat agent on your store that answers your customers' questions about their orders (tracking, status), your products and your policies (returns, shipping), and hands over to a member of your team whatever it cannot handle. The agent never refunds, cancels or changes an order.",
      dataLead: "Store data we read, read-only and within the permissions you grant at installation:",
      dataItems: [
        "Orders, read on demand from their number, after checking that the email or phone given by the customer matches the order",
        "The identifier, email and phone of the customer concerned, for this sole purpose: customer service",
        "The store's products, inventory and policies, to answer common questions",
        "The conversations and contacts of your store chat, which you manage in Aevia like those of your other channels",
      ],
      use: "This data is used only to provide this service to your store. It is never sold, nor used for advertising, marketing or training AI models. Apart from chat conversations, no Shopify customer data is stored long-term: orders are read at the time of the question.",
      transfers: "Transfers: the facts needed for a reply (for example an order's status) are sent to our AI provider (point 3.10); the data is hosted by our processors listed in section 6, bound by contract, with a database located in the European Union. No other third party has access.",
      noContact: "Aevia never contacts your store's customers on its own initiative: the agent only answers people who write to it. Any other message to your customers is yours to send, based on the consent you collected from them.",
      deletion: "Erasure: when the app is uninstalled, the access token to your store is erased immediately. Shopify then sends us, 48 hours after uninstallation, an erasure request (shop/redact webhook): as soon as it arrives, we erase the stored Shopify orders and products, the integration's configuration, and the conversations, contacts and files of the store chat. One exception: if this chat also serves another website you keep on Aevia, its conversations stay in your Aevia account; you can delete them yourself or ask us to erase them. Erasure requests from your customers forwarded by Shopify (customers/redact) erase their orders, contacts, conversations and messages stored in your account.",
      contact: "For any question about your store's data: ",
    },
    h313: "3.13 Amazon and Mercado Libre",
    marketplaces: {
      intro: "Both integrations are optional, independent of each other, and in preparation: the apps have not yet been submitted to Amazon or Mercado Libre. What follows describes what Aevia's code reads when a seller connects them.",
      amazon: {
        titre: "Amazon (Selling Partner API)",
        intro: "If you connect your Amazon seller account, Aevia reads, with your permission:",
        dataItems: [
          "Your catalogue: SKU, title, offer price and the stock you ship yourself (stock held by Amazon, FBA, is not read)",
          "Your orders from the last 30 days: number, date, status, items, quantities and amounts",
        ],
        points: [
          "No buyer personal data: Aevia does not request access to Amazon's restricted personal data. The buyer's name, address, phone number and email are not read.",
          "No buyer messages through the API: Amazon does not offer a way to read them. If you forward your buyers' messages from Seller Central to the email inbox connected to Aevia, they arrive there as emails (message text and Amazon's relay address) and are kept like the other emails of that inbox.",
          "No automatic reply: Aevia's AI agent never answers a message from Amazon on its own; you do. Before anything is sent to Amazon's relay, external links, email addresses and phone numbers are removed, as Amazon's rules require.",
          "This data is used only to show your catalogue and orders in Aevia. It is never used for marketing or advertising, to target Amazon's customers, or aggregated across sellers: each seller's data stays isolated in their own Aevia account.",
        ],
      },
      mercadoLibre: {
        titre: "Mercado Libre",
        intro: "If you connect your Mercado Libre seller account, Aevia reads, with your permission:",
        dataItems: [
          "Your listings: title, price, currency, available stock, condition and shipping terms",
          "Questions asked on your listings before purchase: text, date and the buyer's numeric Mercado Libre ID",
          "Post-sale messages exchanged with the buyer in the sale's thread, and their numeric ID",
          "Your orders from the last 30 days: number, date, status, items, quantities and amounts",
          "Claims opened by a buyer: reason, stage and status",
        ],
        points: [
          "Aevia does not read the buyer's name, address, phone number or email: the buyer is known only by their numeric Mercado Libre ID.",
          "AI replies are off by default. If you turn them on, the agent answers questions and messages from your listing's information read at the time of the question, using the AI providers listed in 3.10. Claims, refunds and returns are always handed to a person: the agent never answers them.",
          "This data is used only to answer your buyers and track their orders. It is never used for marketing or advertising, to target Mercado Libre's customers, or aggregated across sellers: each seller's data stays isolated in their own Aevia account.",
        ],
      },
      sharing: "Sharing: only with the processors needed for the service (hosting, database, AI provider), listed in point 3.10 and section 6 and bound by contract. No sale, no other recipient.",
      deletion: "Deletion: buyer data is kept in your Aevia account for as long as you use the integration. You, or any buyer concerned, can ask for its deletion at any time at privacy@aevia.services; we carry it out within the time limit stated in section 8.",
    },
    h314: "3.14 LinkedIn and Microsoft",
    linkedinMicrosoft: {
      items: [
        "LinkedIn: if you connect LinkedIn, Aevia receives your identifier, name, email address and profile picture, and permission to publish on your behalf the posts you create in Aevia",
        "Microsoft: if you connect an Outlook or Microsoft 365 mailbox, Aevia receives access to that mailbox (token stored encrypted) to read your incoming emails and send your replies from Aevia Inbox",
        "This data is used only for these features: it is never sold, nor used for advertising, profiling or training AI models",
        "Deletion: on simple request to privacy@aevia.services, we delete the data received from LinkedIn or Microsoft (tokens, profile, synced emails) without waiting for the end of your contract; when you close your Aevia account, the same request covers all data received from Microsoft. You can also remove Aevia's access at any time from your LinkedIn or Microsoft account settings",
      ],
    },
  },
  s4: {
    heading: '4. Legal bases for processing (GDPR Art. 6)',
    bases: [
      { title: 'Art. 6.1.b — Performance of a contract', desc: 'Processing of account, subscription, billing and service-delivery data (Inbox, Launch, Security). Without this data, we cannot provide the services you subscribed to.' },
      { title: 'Art. 6.1.c — Legal obligation', desc: 'Retention of billing data (10 years under the French Commercial Code), fraud prevention, tax obligations.' },
      { title: 'Art. 6.1.f — Legitimate interest', desc: 'Improving our services, technical security of our infrastructure, detecting abusive behaviour, aggregated usage statistics.' },
      { title: 'Art. 6.1.a — Consent', desc: 'Sending marketing communications and newsletters. You may withdraw your consent at any time via the unsubscribe link in every email.' },
      { title: "Art. 6.1.a and 6.1.f — Measuring our own advertising (Aevia Inbox)", desc: "Our servers report three steps of your journey on Aevia Inbox (early-access request, account creation, first subscription payment) to Meta, OpenAI and Google, with your hashed email address, to measure our own campaigns. In the European Economic Area, the United Kingdom and Switzerland: only with your consent (\"Accept\" on the Inbox cookie banner). Elsewhere, if you have made no choice: legitimate interest, hashed email address and account identifier only, without IP address or browser data. If you decline, nothing is sent." },
    ],
  },
  s5: {
    heading: '5. Data retention periods',
    colCat: 'Data category',
    colDur: 'Retention period',
    rows: [
      ['Account data (active)', 'Duration of the contractual relationship'],
      ['Account data (after termination)', '3 years (commercial limitation period)'],
      ['Billing data and contracts', '10 years (legal obligation)'],
      ['Inbox conversations', 'Subscription duration + 6 months'],
      ['AeviaSecurity audit results', '12 months from the audit'],
      ['Generated-site data (AeviaLaunch)', 'Delivery + 6 months (support)'],
      ['Technical logs', '90 days'],
      ['Prospecting data (consent)', '3 years from the last contact'],
      ["YouTube data (connected channel, uploaded videos)", "Until the channel is disconnected, then deleted within 7 calendar days (30 days if access is withdrawn from the Google account)"],
    ],
  },
  s6: {
    heading: '6. Data recipients and processors',
    lead: 'Aevia never sells your personal data to third parties. We use the following providers, each bound by contractual safeguards compliant with the GDPR:',
    processors: [
      { name: 'Stripe, Inc.', tag: 'Payments', desc: 'Processing of all card payments and management of recurring subscriptions. Stripe is PCI DSS Level 1 certified.', transfer: 'International transfer: United States — Stripe adheres to the European Commission\'s Standard Contractual Clauses (SCCs).', href: 'https://stripe.com/privacy', linkLabel: 'Stripe Privacy Policy' },
      { name: 'Anthropic, PBC', tag: "AI — Inbox & Security", desc: "In Aevia Inbox, the Claude API drafts the agent's replies and analyses certain incoming messages (safety filtering). In Aevia Security, it writes the audit report from the audited domain and the technical results. Data submitted to the Anthropic API is not used to train models (in accordance with our commercial API agreement).", transfer: 'International transfer: United States — Anthropic is subject to SCCs and equivalent safeguards.', href: 'https://www.anthropic.com/privacy', linkLabel: 'Anthropic Privacy Policy' },
      { name: 'Railway Corp.', tag: 'Back-end hosting', desc: 'Hosting of the back-end servers (NestJS API, voice service, Aevia Security API), execution of application processing and scheduled tasks. The compute infrastructure is located in the European Union, in the Netherlands (Railway europe-west4 region, Amsterdam data centre). The Aevia Security database (PostgreSQL) is hosted there too; the Aevia Inbox database is at Neon, below.', transfer: 'International transfer: Railway Corp. is established in the United States — any access from the United States is framed by the European Commission\'s Standard Contractual Clauses (SCCs).', href: 'https://railway.app/legal/privacy', linkLabel: 'Railway Privacy Policy' },
      { name: 'Neon, Inc.', tag: 'Database', desc: 'Managed PostgreSQL database storing application data (accounts, conversations, contacts, message history). The data is hosted in the European Union (Frankfurt region, Germany).', transfer: 'Location: European Union — no transfer outside the EU for the main database.', href: 'https://neon.tech/privacy-policy', linkLabel: 'Neon Privacy Policy' },
      { name: 'Upstash, Inc.', tag: 'Cache / queue', desc: 'Ephemeral cache and message queue (Redis) speeding up conversation processing. Data is kept there only transiently, for the duration of processing.', transfer: 'International transfer: outside the European Union — framed by Standard Contractual Clauses (SCCs).', href: 'https://upstash.com/trust/privacy.pdf', linkLabel: 'Upstash Privacy Policy' },
      { name: 'Groq, Inc.', tag: "AI — Inbox, Launch & Security", desc: "Language-model inference for the automatic replies of Aevia Inbox agents (processing of incoming message text). Data sent to the Groq API is not used to train models. Groq is also a fallback for writing the copy of an Aevia Launch site (creation-form answers) and the Aevia Security audit report (audited domain and technical results).", transfer: 'International transfer: United States — framed by Standard Contractual Clauses (SCCs).', href: 'https://groq.com/privacy-policy/', linkLabel: 'Groq Privacy Policy' },
      { name: 'OpenAI', tag: 'AI — Aevia Inbox', desc: 'Transcription of voice messages, indexing of the knowledge base and analysis of conversations for Aevia Inbox reports, when these features are used. Data submitted to the OpenAI API is not used to train its models.', transfer: 'International transfer: United States — framed by Standard Contractual Clauses (SCCs).', href: 'https://openai.com/policies/privacy-policy/', linkLabel: 'OpenAI Privacy Policy' },
      { name: 'Google LLC — Gemini API', tag: "AI — Inbox, Launch & Security", desc: "The Aevia Inbox live voice agent, which processes call audio, and speech synthesis. Writing the copy of an Aevia Launch site from the creation-form answers and, as a fallback, the Aevia Security audit report (audited domain and technical results).", transfer: 'International transfer: United States — Google operates under Standard Contractual Clauses (SCCs).', href: 'https://policies.google.com/privacy', linkLabel: 'Google Privacy Policy' },
      { name: 'Vercel, Inc.', tag: 'CDN / Front-end', desc: 'Hosting and distributionof the front-end interfaces (Next.js). Vercel acts as a content delivery network (CDN) with cache nodes worldwide.', transfer: 'International transfer: United States — Vercel complies with SCCs.', href: 'https://vercel.com/legal/privacy-policy', linkLabel: 'Vercel Privacy Policy' },
      { name: 'Meta Platforms, Inc.', tag: 'API — Aevia Inbox', desc: 'Access to the WhatsApp Business, Instagram Messaging and Facebook Messenger APIs to receive and send messages in Aevia Inbox. Messages transit through Meta\'s infrastructure before reaching our servers.', transfer: 'International transfer: United States — Meta operates under the European SCCs.', href: 'https://www.facebook.com/privacy/policy', linkLabel: 'Meta Privacy Policy' },
      { name: "Twilio Inc.", tag: "Telephony — Aevia Inbox", desc: "Phone numbers for the Aevia Inbox AI line, routing of calls to the voice agent and sending of confirmation text messages. Twilio processes the caller's number and the call audio while routing it.", transfer: "International transfer: United States — framed by the Standard Contractual Clauses (SCCs).", href: "https://www.twilio.com/legal/privacy", linkLabel: "Twilio Privacy Policy" },
      { name: "Deepgram, Inc.", tag: "Voice AI — Aevia Inbox", desc: "Speech recognition (transcription of the caller's audio) for some of the calls on the Aevia Inbox AI line.", transfer: "International transfer: United States — framed by the Standard Contractual Clauses (SCCs).", href: "https://deepgram.com/privacy", linkLabel: "Deepgram Privacy Policy" },
      { name: "Eleven Labs Inc. (ElevenLabs)", tag: "Voice AI — Aevia Inbox", desc: "Speech synthesis: reading aloud the texts you submit, and fallback voice of the phone agent. If you create a custom voice, ElevenLabs also receives the voice sample you provide.", transfer: "International transfer: United States — framed by the Standard Contractual Clauses (SCCs).", href: "https://elevenlabs.io/privacy-policy", linkLabel: "ElevenLabs Privacy Policy" },
      { name: "Daily (Daily.co)", tag: "Demo calls", desc: "Calls made from the browser to try the voice agent: Daily carries the call audio and receives the IP address and technical connection data.", transfer: "International transfer: United States — Daily states that it adheres to the EU–US Data Privacy Framework.", href: "https://www.daily.co/legal/privacy/", linkLabel: "Daily Privacy Policy" },
      { name: "Plus Five Five, Inc. (Resend)", tag: "Transactional e-mail", desc: "Sending of service e-mails (confirmations, alerts, replies to forms) for Aevia Inbox, Launch, Security and this website: name, e-mail address and message content.", transfer: "International transfer: United States — framed by the Standard Contractual Clauses (SCCs).", href: "https://resend.com/legal/privacy-policy", linkLabel: "Resend Privacy Policy" },
      { name: "Cloudflare, Inc.", tag: "Network / security", desc: "DNS for the aevia.services domain and network intermediary (proxy) in front of the Aevia Inbox API (inbox-api.aevia.services): requests to our servers, with the IP address and the technical connection data, pass through its network, which protects them against attacks. Cloudflare also stores the files uploaded to Aevia Inbox and the encrypted backups of its database (R2 service), and checks that the sign-in and sign-up forms are not filled in by a bot (Turnstile).", transfer: "International transfer: global network, company established in the United States — framed by the Standard Contractual Clauses (SCCs).", href: "https://www.cloudflare.com/privacypolicy/", linkLabel: "Cloudflare Privacy Policy" },
      { name: "Functional Software, Inc. (Sentry)", tag: "Error monitoring", desc: "Reporting of technical errors on the Aevia Inbox servers: requested address, error message and technical context. Authentication headers and cookies are removed before sending.", transfer: "International transfer: United States — framed by the Standard Contractual Clauses (SCCs).", href: "https://sentry.io/privacy/", linkLabel: "Sentry Privacy Policy" },
      { name: 'Google LLC', tag: 'Authentication (Google Sign-In)', desc: '“Sign in with Google” authentication service (Google OAuth 2.0). When you use it, we receive your email, name and profile picture to create and secure your single Aevia account. Sign-in alone requests no sensitive permission; the permissions requested when you connect a Google service in Aevia Inbox (Calendar, Analytics, Search Console, Drive, YouTube) are detailed in sections 3.8 and 3.9. Data use complies with the Google API Services User Data Policy (Limited Use).', transfer: 'International transfer: United States — Google operates under Standard Contractual Clauses (SCCs).', href: 'https://policies.google.com/privacy', linkLabel: 'Google Privacy Policy' },
      { name: 'Google Analytics 4 — Google Ireland Ltd', tag: 'Statistics', desc: 'Audience measurement. The tag is loaded only after your explicit acceptance of the banner: if you refuse, no measurement cookie is placed and nothing is sent to Google. If you accept, the _ga and _ga_* cookies are placed for 13 months and data may be processed outside the European Union by Google LLC, on the basis of the Data Privacy Framework. IP anonymisation is enabled.', transfer: '', href: 'https://policies.google.com/privacy', linkLabel: 'Google Privacy Policy' },
      { name: "Meta, OpenAI and Google (Google Ads)", tag: "Advertising measurement — Aevia Inbox", desc: "Recipients of the conversion reports described in section 4 (Meta Conversions API, ChatGPT Ads Conversions API, Google Ads): hashed (SHA-256) email address and account identifier, country, and for the first payment the amount and currency; IP address and browser data only if you accepted the banner. These ad platforms process this data under their own privacy policies.", transfer: "International transfer: notably the United States, under each platform's own terms.", href: "https://inbox.aevia.services/en/legal/privacy#aevia-ads-conversions", linkLabel: "Details and opt-out — Aevia Inbox privacy policy" },
    ],
  },
  s7: {
    heading: '7. Data transfers outside the European Union',
    p1a: 'Some of our processors (Stripe, Anthropic, OpenAI, Google, Groq, Railway, Upstash, Vercel, Meta, Twilio, Deepgram, ElevenLabs, Resend, Cloudflare, Sentry) are established in the United States. These transfers are framed by ',
    p1cct: 'Standard Contractual Clauses (SCCs)',
    p1b: " adopted by the European Commission in accordance with Article 46 of the GDPR, guaranteeing a level of protection equivalent to that offered within the European Economic Area. Our main database (Neon), by contrast, is hosted in the European Union (Frankfurt), with no transfer outside the EU. Advertising measurement data sent to Meta, OpenAI and Google (section 4) may also be processed in the United States by these platforms, under their own terms. Daily, also established in the United States, states that it adheres to the Data Privacy Framework.",
    p2a: 'To obtain a copy of the safeguards in place or more information about these transfers, you can contact us at privacy@aevia.services.',
  },
  s8: {
    heading: '8. Your rights over your personal data',
    lead: 'In accordance with the GDPR (Articles 15 to 22), you have the following rights over your personal data:',
    rights: [
      { title: 'Right of access (Art. 15)', desc: 'Obtain a copy of all the personal data we hold about you.' },
      { title: 'Right to rectification (Art. 16)', desc: 'Have inaccurate data corrected or incomplete data completed.' },
      { title: 'Right to erasure (Art. 17)', desc: 'Request the deletion of your data, subject to our legal retention obligations.' },
      { title: 'Right to portability (Art. 20)', desc: 'Receive your data in a structured, machine-readable format in order to transfer it.' },
      { title: 'Right to object (Art. 21)', desc: 'Object to processing based on legitimate interest or for prospecting purposes.' },
      { title: 'Right to restriction (Art. 18)', desc: 'Request the temporary suspension of the processing of your data in certain cases.' },
    ],
    exerciseTitle: 'How to exercise your rights',
    exerciseP1a: 'Send your request by email to privacy@aevia.services, stating your name, the email address associated with your account and the nature of your request. We will respond within ',
    exerciseP1b: 'one month',
    exerciseP1c: ' of receipt (extendable to 3 months for complex requests, with notice).',
    complaintA: 'If you consider that your rights are not respected, you have the right to lodge a complaint with the ',
    complaintCnil: 'French Data Protection Authority (CNIL)',
    complaintB: ' — 3 Place de Fontenoy, 75007 Paris — www.cnil.fr.',
    metaDeletion: {
      heading: 'Deleting your data received from Facebook or Instagram',
      lead: "Anyone, whether an Aevia customer or not (for example because they wrote to a business that uses Aevia Inbox), can ask for the deletion of the data Aevia holds from their Facebook or Instagram account:",
      steps: [
        "From Facebook or Instagram: Settings › Apps and websites › Aevia › Remove, and request deletion of your data. Meta then sends us a signed request, whose signature we verify before taking any action.",
        "What is erased: access tokens and access to the connected Pages and accounts are revoked; the profiles and identifiers linked to your Meta ID are erased; the content of your Facebook and Instagram conversations with businesses using Aevia is emptied, and the contact record is anonymised if it carries no other channel.",
        "Removing the app without a deletion request: only access and tokens are revoked; your conversations are kept.",
      ],
      statusPre: 'Tracking: Meta gives you a confirmation code and a link to our status page, ',
      statusUrl: 'https://inbox.aevia.services/en/data-deletion',
      statusPost: ', which shows the status of the request (received, completed, manual follow-up) from that code, without displaying any personal data.',
      emailPre: 'You can also make the request by email, quoting your confirmation code if you have one: ',
    },
  },
  s9: {
    heading: '9. Data Processing Agreement (DPA)',
    p1a: 'If you use Aevia Inbox in a professional context and transmit data about your own customers, you can ask us to sign a ',
    p1strong: 'Data Processing Agreement (DPA)',
    p1b: ' compliant with Article 28 of the GDPR, formalising our mutual obligations as controller (you) and processor (Aevia).',
    p2a: 'To obtain a DPA, contact us at privacy@aevia.services with the subject ',
    p2subject: '“DPA request”',
  },
  s10: {
    heading: '10. Cookies and trackers',
    p1: 'Our sites use a limited number of cookies. Cookies strictly necessary for the operation of the service (authentication, session) do not require your consent. Audience-measurement cookies (Google Analytics 4) benefit from no exemption: they are placed only after your explicit acceptance, and refusing takes nothing away from the service.',
    p2a: 'To find out more, see our ',
    p2link: 'Cookie Policy',
  },
  s11: {
    heading: '11. Data security',
    lead: 'Aevia implements appropriate technical and organisational measures to protect your data against any unauthorised access, loss, destruction or disclosure, notably:',
    items: ['Encryption of communications via TLS 1.2+ (HTTPS)', 'Password hashing (bcrypt)', 'JWT authentication with session expiry', 'Per-account data isolation (strict multi-tenant)', 'Encrypted database backups', 'Production data access restricted to administrators', 'Logging of access to sensitive data'],
  },
  s12: {
    heading: '12. Changes to this policy',
    text: 'We may update this Privacy Policy at any time to reflect changes in our practices or in applicable regulations. In the event of a substantial change, we will notify you by email at the address associated with your account at least 30 days before the changes take effect. The last-updated date is shown at the top of this document. Continued use of our services after notification constitutes acceptance of the changes.',
  },
  s13: {
    heading: '13. Contact',
    title: 'For any question regarding this policy:',
    emailLabel: 'Email',
    generalLabel: 'General email',
    controllerLabel: 'Data controller',
    controllerValue: 'Valentin Milliand — Aevia, France',
  },
  disclaimer: "This document is published for information purposes and constitutes Aevia's effective privacy policy. For any question specific to your situation, consult a lawyer or legal expert qualified in personal-data law.",
};

const es: PrivacyContent = {
  lastUpdated: "Última actualización: 23 de diciembre de 2026",
  title: 'Política de Privacidad',
  intro:
    'La presente Política de Privacidad describe cómo Aevia recopila, utiliza, conserva y protege sus datos personales de conformidad con el Reglamento General de Protección de Datos (RGPD — Reglamento UE 2016/679) y la ley francesa de Protección de Datos.',
  s1: {
    heading: '1. Responsable del tratamiento',
    lead: 'El responsable del tratamiento de sus datos personales es:',
    entity: 'empresario individual (autónomo)',
    directorLabel: 'Director de la publicación',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — Registro Mercantil y de Sociedades (RCS) de Bourg-en-Bresse',
    countryLabel: 'País de establecimiento',
    country: 'Francia',
    addressLabel: 'Dirección',
    address: 'Dirección del domicilio social facilitada previa solicitud a valentinmilliand@aevia.services',
    contactLabel: 'Contacto',
    dpoLabel: 'Contacto DPO / Privacidad',
  },
  s2: {
    heading: '2. Productos cubiertos por esta política',
    lead: 'Esta política se aplica a todos los productos y servicios comercializados bajo la marca Aevia:',
    products: [
      { name: 'Aevia Inbox', desc: '(inbox.aevia.services) — CRM multicanal B2B. Centraliza las conversaciones de webchat, correo y voz (WhatsApp e Instagram próximamente) para empresas. Suscripción mensual (79, 99, 199, 399 o 999 €/mes sin IVA según el nivel; moneda adaptada a la región).' },
      { name: 'AeviaLaunch', desc: '(launch.aevia.services) — Generador de sitios web asistido por IA. Crea sitios web profesionales a partir de datos de un formulario. Pago único (599 €, 899 € o 1499 €) + mantenimiento opcional 20 €/mes.' },
      { name: 'AeviaSecurity', desc: '(security.aevia.services) — Plataforma de auditoría de seguridad automatizada. Analiza SSL, DNS, rendimiento y fallos de seguridad de sitios web. Escaneo gratuito + servicios correctivos a la carta (paquete único, de 149 € a 2490 € sin IVA según el alcance).' },
    ],
  },
  s3: {
    heading: '3. Datos personales recopilados',
    h31: '3.1 Datos de cuenta e identificación',
    lead31: 'Al crear una cuenta en uno de nuestros servicios, recopilamos:',
    items31: ['Nombre y apellidos', 'Dirección de correo profesional', 'Nombre de la empresa', 'Número de teléfono (opcional)', 'Contraseña (almacenada como hash bcrypt, nunca en texto claro)', 'Dirección IP de conexión e información del navegador (User-Agent)'],
    h32: '3.2 Datos de conversaciones y de clientes finales (Aevia Inbox)',
    lead32: 'En el marco de Aevia Inbox, nuestros clientes (las empresas suscriptoras) nos transmiten datos relativos a sus propios clientes finales. Estos datos incluyen en particular:',
    items32: ['Nombres e identificadores de contactos (WhatsApp, Instagram, correo)', 'Contenido de las conversaciones (textos, medios, archivos adjuntos)', 'Historial de intercambios y marcas de tiempo', 'Metadatos de entrega y lectura de los mensajes', 'Datos analíticos (volúmenes de mensajes, tasas de respuesta)'],
    note32Pre: 'Nota importante: Para estos datos, Aevia actúa como ',
    note32Strong: 'encargado del tratamiento',
    note32Post: ' en el sentido del RGPD. El cliente suscriptor sigue siendo el responsable del tratamiento respecto a sus propios clientes finales. Un acuerdo de tratamiento de datos (DPA) está disponible previa solicitud en privacy@aevia.services.',
    h33: '3.3 Datos de auditoría (AeviaSecurity)',
    items33: ['URL y nombres de dominio enviados para el análisis', 'Resultados de las auditorías SSL, DNS, seguridad y rendimiento', 'Historial de las auditorías realizadas'],
    h34: '3.4 Datos de generación de sitios (AeviaLaunch)',
    items34: ['Información introducida en el formulario de creación (sector de actividad, descripción, identidad gráfica, textos)', 'Contenido generado por la IA a partir de esta información', 'Archivos subidos (logotipos, imágenes)'],
    h35: '3.5 Datos de pago',
    text35: 'Los pagos son procesados exclusivamente por Stripe. Aevia nunca recopila ni almacena sus datos bancarios. Solo conservamos las referencias de transacción de Stripe, el historial de suscripciones y los importes facturados.',
    h36: '3.6 Datos de navegación y registros',
    items36: ['Dirección IP (seudonimizada)', 'Páginas visitadas, duración de la sesión', 'Registros técnicos (errores, rendimiento)', 'Estadísticas de uso agregadas mediante Google Analytics 4, únicamente si acepta las cookies de medición'],
    h37: '3.7 Inicio de sesión con Google (Google Sign-In)',
    p37a: 'Puede crear su cuenta Aevia e iniciar sesión en todos los productos Aevia (Inbox, Launch, Security) con su cuenta de Google. Cuando elige «Iniciar sesión con Google», accedemos únicamente a los siguientes datos, con su autorización explícita a través de la pantalla de consentimiento de Google:',
    items37: ['Su dirección de correo de Google', 'Su nombre y apellidos', 'Su foto de perfil de Google (si la hubiera)'],
    p37b: 'Estos datos se utilizan exclusivamente para: crear e identificar su cuenta Aevia única, autenticarle de forma segura y precompletar su perfil. No accedemos a ningún otro dato de su cuenta de Google (Gmail, Drive, Contactos, Calendario, etc.) con motivo de este inicio de sesión. Los permisos adicionales de Google descritos en los apartados 3.8 y 3.9 solo se solicitan si usted decide conectar un servicio de Google en Aevia Inbox.',
    note37Strong: 'Cumplimiento de la Google API Services User Data Policy: ',
    note37Post: 'El uso y la transferencia por parte de Aevia de la información recibida de las API de Google respetan la Google API Services User Data Policy, incluidos sus requisitos de uso limitado (Limited Use). Los datos de Google nunca se venden, ni se utilizan con fines publicitarios, ni se transfieren a terceros salvo para prestar o mejorar el servicio, cumplir con la ley o con su consentimiento explícito. Ningún dato de Google se utiliza para entrenar modelos de IA.',
    h38: "3.8 Servicios de Google conectados en Aevia Inbox (permisos solicitados)",
    lead38: "En Aevia Inbox puede optar por conectar determinados servicios de Google. Cada conexión es opcional, la inicia usted desde la página Integraciones y pasa por la pantalla de consentimiento de Google, que muestra el permiso solicitado. Esta es la lista exacta de permisos (scopes) que la aplicación Aevia Inbox solicita a Google y el uso de cada uno:",
    scopes38: [
      { scope: "https://www.googleapis.com/auth/calendar.events", category: "sensible", use: "Google Calendar. Leer los eventos y la disponibilidad de su calendario principal, y crear, modificar o eliminar en él las citas reservadas por sus clientes o por su agente. Solo se utiliza después de que usted haya conectado Google Calendar." },
      { scope: "https://www.googleapis.com/auth/analytics.readonly", category: "sensible", use: "Google Analytics. Leer, sin modificarlas nunca, las estadísticas de audiencia de sus propiedades de Google Analytics para mostrarlas en sus paneles de Aevia. Solo se utiliza después de que usted haya conectado Google Analytics." },
      { scope: "https://www.googleapis.com/auth/youtube.upload", category: "sensible", use: "YouTube. Subir a su canal los vídeos que usted decide publicar desde Aevia, con el título, la descripción y la visibilidad que haya configurado. No se sube nada sin una publicación que usted haya creado o programado." },
      { scope: "https://www.googleapis.com/auth/youtube.readonly", category: "sensible", use: "YouTube. Leer el nombre y la imagen de su canal en el momento de la conexión y, después, el estado de procesamiento de los vídeos que usted ha subido desde Aevia. No leemos su historial, sus suscripciones ni sus listas de reproducción." },
      { scope: "https://www.googleapis.com/auth/webmasters.readonly", category: "no sensible", use: "Google Search Console. Leer, sin modificarlos, los datos de rendimiento en la búsqueda (consultas, clics, impresiones) de los sitios que usted ha verificado, para el seguimiento de su posicionamiento. Solo se utiliza después de que usted haya conectado Search Console." },
      { scope: "https://www.googleapis.com/auth/drive.file", category: "no sensible", use: "Google Drive. Acceder únicamente a los archivos que usted mismo selecciona o que la aplicación crea. No tenemos ningún acceso al resto de su Drive." },
    ],
    note38: "Aevia Inbox no solicita ningún permiso de Google de la categoría «restringida» (restricted). Puede retirar cada permiso en cualquier momento, desconectando el servicio en Aevia Inbox (Ajustes > Integraciones) o desde la página de permisos de su cuenta de Google.",
    h39: "3.9 Servicios de API de YouTube (YouTube API Services)",
    yt: {
      uses: "La publicación de vídeos desde Aevia Inbox utiliza los Servicios de API de YouTube (YouTube API Services). Al conectar su canal de YouTube a Aevia, usted acepta quedar vinculado por los ",
      termsLabel: "Términos del Servicio de YouTube",
      privacyPre: "Los datos que Google trata en este contexto se rigen por la ",
      privacyLabel: "Política de Privacidad de Google",
      dataLead: "Datos de YouTube a los que accedemos y que conservamos:",
      dataItems: ["El nombre, la imagen y el identificador de su canal, leídos en el momento de la conexión", "El identificador y el estado de procesamiento de los vídeos que usted ha subido desde Aevia", "Los tokens de acceso OAuth emitidos por Google, conservados cifrados"],
      use: "Estos datos se utilizan únicamente para mostrar el canal conectado en su espacio, subir los vídeos que usted decide publicar e indicarle si la subida se ha completado. No se utilizan para publicidad, elaboración de perfiles ni entrenamiento de modelos de IA.",
      share: "No se venden ni se comparten con terceros. Solo acceden a ellos los usuarios de su cuenta de Aevia, el administrador de la plataforma para el mantenimiento y nuestros encargados de alojamiento indicados en la sección 6, exclusivamente para prestar el servicio. Aevia no muestra publicidad ni permite que terceros difundan contenido a partir de estos datos.",
      revokePre: "Puede retirar este acceso en cualquier momento, de dos maneras: desconectando su canal en Aevia Inbox (Ajustes > Integraciones), o desde la ",
      revokeLabel: "página de permisos de su cuenta de Google",
      revokePost: " (https://security.google.com/settings/security/permissions).",
      retention: "Cuando usted desconecta su canal en Aevia, los tokens de acceso se borran de inmediato y los demás datos de YouTube conservados (nombre, imagen e identificador del canal, identificadores y estados de los vídeos) se eliminan en un plazo máximo de 7 días naturales. Si retira el acceso desde su cuenta de Google, estos datos se eliminan en un plazo máximo de 30 días naturales. También puede solicitar su eliminación en cualquier momento: se realiza en un plazo de 7 días naturales.",
      contact: "Para cualquier pregunta, solicitud de eliminación o reclamación sobre sus datos de YouTube: ",
    },
    h310: "3.10 Inteligencia artificial: proveedores y ausencia de entrenamiento",
    ai: {
      lead: "Algunas funciones de Aevia Inbox se apoyan en proveedores de inteligencia artificial. Cada uno recibe solo los datos necesarios para la función que usted utiliza:",
      items: [
        "Anthropic (API Claude): redacción de las respuestas del agente, filtrado de seguridad de los mensajes entrantes, extracción del texto de los documentos importados en su base de conocimientos",
        "OpenAI: transcripción de los mensajes de voz, indexación de su base de conocimientos y análisis de las conversaciones para sus informes",
        "Google (API Gemini): agente de voz en directo, que trata el audio de las llamadas, y síntesis de voz",
        "Groq: generación de contenidos y respuestas automáticas de algunos agentes",
        "ElevenLabs: lectura en voz alta de sus textos y creación de una voz personalizada, si utiliza estas funciones",
      ],
      noTraining: "Aevia nunca utiliza los datos recibidos de las plataformas conectadas (Google, Meta, TikTok, Shopify, Amazon, Mercado Libre, LinkedIn, Microsoft) ni los de los comerciantes para entrenar o mejorar un modelo de inteligencia artificial, propio o de un tercero. Estos datos solo se transmiten a un proveedor de IA para ejecutar la función solicitada, y no se usan para publicidad ni para elaboración de perfiles. Las condiciones de las API de Anthropic y de OpenAI excluyen el uso de los datos enviados para entrenar sus modelos.",
    },
    h311: "3.11 TikTok",
    tiktok: {
      intro: "Si conecta una cuenta de TikTok en Aevia Inbox (conexión opcional, iniciada por usted desde la página Integraciones), Aevia utiliza TikTok Login Kit y la API de publicación de contenidos de TikTok, con la autorización que usted otorga en la pantalla de consentimiento de TikTok.",
      dataLead: "Datos de TikTok a los que accedemos y que conservamos:",
      dataItems: [
        "El identificador de su cuenta de TikTok (open_id)",
        "Su nombre visible y su avatar, leídos en el momento de la conexión para mostrar la cuenta conectada",
        "Los tokens de acceso emitidos por TikTok, conservados cifrados",
      ],
      content: "Contenidos enviados a TikTok: únicamente los vídeos que usted decide enviar desde Aevia. Cada vídeo llega como borrador a la bandeja de entrada de TikTok del creador, que ajusta el texto y la visibilidad y lo publica él mismo desde la aplicación TikTok. Aevia no publica directamente en su cuenta.",
      use: "Estos datos sirven únicamente para mostrar la cuenta conectada y enviar los vídeos que usted ha elegido. No se venden ni se utilizan para publicidad, elaboración de perfiles o entrenamiento de modelos de IA.",
      revoke: "Cuando desconecta TikTok en Aevia Inbox (Ajustes > Integraciones), pedimos a TikTok que revoque el token de acceso y borramos de inmediato nuestros tokens, así como el identificador, el nombre y el avatar de la cuenta. También puede retirar el acceso de Aevia desde los ajustes de permisos de aplicaciones de su cuenta de TikTok.",
      privacyPre: "Los datos que TikTok trata por su parte se rigen por la ",
      privacyLabel: "Política de privacidad de TikTok",
    },
    h312: "3.12 Shopify (la aplicación Aevia para tiendas)",
    shopify: {
      intro: "Si instala la aplicación Aevia en su tienda Shopify, es usted, el comerciante, quien activa la integración. Aevia actúa entonces como encargado del tratamiento por cuenta suya.",
      services: "Servicio prestado: un agente de chat en su tienda, que responde a las preguntas de sus clientes sobre sus pedidos (seguimiento, estado), sus productos y sus políticas (devoluciones, envíos), y transfiere a un miembro de su equipo lo que no puede resolver. El agente nunca reembolsa, cancela ni modifica un pedido.",
      dataLead: "Datos de la tienda que leemos, en modo de solo lectura y según los permisos que usted concede en la instalación:",
      dataItems: [
        "Los pedidos, leídos a petición a partir de su número, tras comprobar que el correo o el teléfono indicado por el cliente coincide con el del pedido",
        "El identificador, el correo y el teléfono del cliente afectado, con un único fin: la atención al cliente",
        "Los productos, el inventario y las políticas de la tienda, para responder a las preguntas habituales",
        "Las conversaciones y contactos del chat de su tienda, que usted gestiona en Aevia como los de sus demás canales",
      ],
      use: "Estos datos sirven únicamente para prestar este servicio a su tienda. Nunca se venden ni se utilizan para publicidad, marketing o entrenamiento de modelos de IA. Salvo las conversaciones del chat, ningún dato de clientes de Shopify se almacena de forma duradera: los pedidos se leen en el momento de la pregunta.",
      transfers: "Transferencias: los datos necesarios para la respuesta (por ejemplo, el estado de un pedido) se transmiten a nuestro proveedor de IA (punto 3.10); los datos están alojados por nuestros encargados del tratamiento enumerados en la sección 6, vinculados por contrato, con una base de datos situada en la Unión Europea. Ningún otro tercero tiene acceso.",
      noContact: "Aevia nunca contacta por iniciativa propia a los clientes de su tienda: el agente solo responde a las personas que le escriben. Cualquier otro envío a sus clientes le corresponde a usted, con el consentimiento que haya obtenido de ellos.",
      deletion: "Supresión: al desinstalar la aplicación, el token de acceso a su tienda se borra de inmediato. Shopify nos envía después, 48 horas tras la desinstalación, una solicitud de supresión (webhook shop/redact): en cuanto la recibimos, borramos los pedidos y productos de Shopify registrados, la configuración de la integración y las conversaciones, contactos y archivos del chat de la tienda. Única excepción: si ese chat también sirve a otro sitio que usted mantiene en Aevia, sus conversaciones permanecen en su cuenta de Aevia; puede borrarlas usted mismo o pedirnos su supresión. Las solicitudes de supresión de sus clientes transmitidas por Shopify (customers/redact) borran sus pedidos, contactos, conversaciones y mensajes registrados en su cuenta.",
      contact: "Para cualquier pregunta sobre los datos de su tienda: ",
    },
    h313: "3.13 Amazon y Mercado Libre",
    marketplaces: {
      intro: "Estas dos integraciones son opcionales, independientes entre sí y están en preparación: las aplicaciones aún no se han presentado a Amazon ni a Mercado Libre. Lo que sigue describe lo que lee el código de Aevia cuando un vendedor las conecta.",
      amazon: {
        titre: "Amazon (Selling Partner API)",
        intro: "Si conecta su cuenta de vendedor de Amazon, Aevia lee, con su autorización:",
        dataItems: [
          "Su catálogo: SKU, título, precio de la oferta y el stock que envía usted mismo (el stock confiado a Amazon, FBA, no se lee)",
          "Sus pedidos de los últimos 30 días: número, fecha, estado, artículos, cantidades e importes",
        ],
        points: [
          "Ningún dato personal del comprador: Aevia no solicita acceso a los datos personales restringidos de Amazon. No se leen ni el nombre, ni la dirección, ni el teléfono, ni el correo del comprador.",
          "Ningún mensaje del comprador por la API: Amazon no permite leerlos. Si reenvía desde Seller Central los mensajes de sus compradores al buzón de correo conectado a Aevia, llegan allí como correos (texto del mensaje y dirección de reenvío de Amazon) y se conservan como los demás correos de ese buzón.",
          "Ninguna respuesta automática: el agente de IA de Aevia nunca responde solo a un mensaje de Amazon; responde usted. Antes de enviar algo al reenvío de Amazon se eliminan los enlaces externos, las direcciones de correo y los números de teléfono, como exigen las normas de Amazon.",
          "Estos datos sirven únicamente para mostrar su catálogo y sus pedidos en Aevia. Nunca se utilizan con fines de marketing o publicidad, ni para dirigirse a los clientes de Amazon, ni se agregan entre vendedores: los datos de cada vendedor permanecen aislados en su propia cuenta de Aevia.",
        ],
      },
      mercadoLibre: {
        titre: "Mercado Libre",
        intro: "Si conecta su cuenta de vendedor de Mercado Libre, Aevia lee, con su autorización:",
        dataItems: [
          "Sus publicaciones: título, precio, moneda, stock disponible, condición y condiciones de envío",
          "Las preguntas hechas en sus publicaciones antes de la compra: texto, fecha e identificador numérico del comprador en Mercado Libre",
          "Los mensajes de posventa intercambiados con el comprador en el hilo de la venta, y su identificador numérico",
          "Sus pedidos de los últimos 30 días: número, fecha, estado, artículos, cantidades e importes",
          "Los reclamos abiertos por un comprador: motivo, etapa y estado",
        ],
        points: [
          "Aevia no lee ni el nombre, ni la dirección, ni el teléfono, ni el correo del comprador: solo se le conoce por su identificador numérico en Mercado Libre.",
          "Respuestas de la IA desactivadas por defecto. Si las activa, el agente responde a las preguntas y mensajes a partir de la información de su publicación leída en el momento de la pregunta, con los proveedores de IA del punto 3.10. Los reclamos, reembolsos y devoluciones se transmiten siempre a una persona: el agente nunca los responde.",
          "Estos datos sirven únicamente para responder a sus compradores y hacer el seguimiento de sus pedidos. Nunca se utilizan con fines de marketing o publicidad, ni para dirigirse a los clientes de Mercado Libre, ni se agregan entre vendedores: los datos de cada vendedor permanecen aislados en su propia cuenta de Aevia.",
        ],
      },
      sharing: "Comunicación: solo a los encargados del tratamiento necesarios para el servicio (alojamiento, base de datos, proveedor de IA), enumerados en el punto 3.10 y en la sección 6 y vinculados por contrato. Ninguna venta, ningún otro destinatario.",
      deletion: "Supresión: los datos de los compradores se conservan en su cuenta de Aevia mientras utilice la integración. Usted, o cualquier comprador afectado, puede solicitar su supresión en cualquier momento en privacy@aevia.services; la realizamos en el plazo indicado en la sección 8.",
    },
    h314: "3.14 LinkedIn y Microsoft",
    linkedinMicrosoft: {
      items: [
        "LinkedIn: si conecta LinkedIn, Aevia recibe su identificador, su nombre, su dirección de correo y su foto de perfil, así como la autorización para publicar en su nombre las publicaciones que usted crea en Aevia",
        "Microsoft: si conecta un buzón de Outlook o Microsoft 365, Aevia recibe un acceso a ese buzón (token conservado cifrado) para leer sus correos entrantes y enviar sus respuestas desde Aevia Inbox",
        "Estos datos solo sirven para esas funciones: nunca se venden ni se utilizan para publicidad, elaboración de perfiles o entrenamiento de modelos de IA",
        "Supresión: con una simple solicitud a privacy@aevia.services, suprimimos los datos recibidos de LinkedIn o de Microsoft (tokens, perfil, correos sincronizados) sin esperar al final de su contrato; al cerrar su cuenta de Aevia, la misma solicitud cubre todos los datos recibidos de Microsoft. También puede retirar el acceso de Aevia en cualquier momento desde los ajustes de su cuenta de LinkedIn o de Microsoft",
      ],
    },
  },
  s4: {
    heading: '4. Bases jurídicas del tratamiento (RGPD Art. 6)',
    bases: [
      { title: 'Art. 6.1.b — Ejecución del contrato', desc: 'Tratamiento de los datos de cuenta, suscripciones, facturación y prestación de los servicios (Inbox, Launch, Security). Sin estos datos, no podemos prestarle los servicios contratados.' },
      { title: 'Art. 6.1.c — Obligación legal', desc: 'Conservación de los datos de facturación (10 años conforme al Código de Comercio francés), lucha contra el fraude, obligaciones fiscales.' },
      { title: 'Art. 6.1.f — Interés legítimo', desc: 'Mejora de nuestros servicios, seguridad técnica de nuestras infraestructuras, detección de comportamientos abusivos, estadísticas de uso agregadas.' },
      { title: 'Art. 6.1.a — Consentimiento', desc: 'Envío de comunicaciones de marketing y boletines. Puede retirar su consentimiento en cualquier momento a través del enlace de baja presente en cada correo.' },
      { title: "Art. 6.1.a y 6.1.f — Medición de nuestra propia publicidad (Aevia Inbox)", desc: "Nuestros servidores comunican a Meta, OpenAI y Google tres etapas de su recorrido en Aevia Inbox (solicitud de acceso anticipado, creación de cuenta, primer pago de una suscripción), con su dirección de correo electrónico cifrada mediante hash, para medir nuestras propias campañas. En el Espacio Económico Europeo, el Reino Unido y Suiza: solo con su consentimiento («Aceptar» en el banner de cookies de Inbox). En otros lugares, si no ha elegido nada: interés legítimo, solo el correo electrónico y el identificador de cuenta cifrados mediante hash, sin dirección IP ni datos del navegador. Si lo rechaza, no se envía nada." },
    ],
  },
  s5: {
    heading: '5. Plazos de conservación de los datos',
    colCat: 'Categoría de datos',
    colDur: 'Plazo de conservación',
    rows: [
      ['Datos de cuenta (activa)', 'Duración de la relación contractual'],
      ['Datos de cuenta (tras la baja)', '3 años (prescripción mercantil)'],
      ['Datos de facturación y contratos', '10 años (obligación legal)'],
      ['Conversaciones de Inbox', 'Duración de la suscripción + 6 meses'],
      ['Resultados de auditorías AeviaSecurity', '12 meses desde la auditoría'],
      ['Datos de sitio generado (AeviaLaunch)', 'Entrega + 6 meses (soporte)'],
      ['Registros técnicos', '90 días'],
      ['Datos de prospección (consentimiento)', '3 años desde el último contacto'],
      ["Datos de YouTube (canal conectado, vídeos subidos)", "Hasta la desconexión del canal y, después, eliminación en 7 días naturales (30 días si el acceso se retira desde la cuenta de Google)"],
    ],
  },
  s6: {
    heading: '6. Destinatarios de los datos y encargados del tratamiento',
    lead: 'Aevia nunca vende sus datos personales a terceros. Recurrimos a los siguientes proveedores, cada uno vinculado por garantías contractuales conformes al RGPD:',
    processors: [
      { name: 'Stripe, Inc.', tag: 'Pagos', desc: 'Tratamiento de todos los pagos con tarjeta y gestión de las suscripciones recurrentes. Stripe cuenta con la certificación PCI DSS de nivel 1.', transfer: 'Transferencia internacional: Estados Unidos — Stripe se adhiere a las Cláusulas Contractuales Tipo (CCT) de la Comisión Europea.', href: 'https://stripe.com/privacy', linkLabel: 'Política de privacidad de Stripe' },
      { name: 'Anthropic, PBC', tag: "IA — Inbox y Security", desc: "En Aevia Inbox, la API Claude redacta respuestas del agente y analiza determinados mensajes entrantes (filtrado de seguridad). En Aevia Security, redacta el informe de auditoría a partir del dominio auditado y de los resultados técnicos. Los datos enviados a la API de Anthropic no se utilizan para entrenar los modelos (conforme a nuestro acuerdo de API comercial).", transfer: 'Transferencia internacional: Estados Unidos — Anthropic está sujeto a las CCT y garantías equivalentes.', href: 'https://www.anthropic.com/privacy', linkLabel: 'Política de privacidad de Anthropic' },
      { name: 'Railway Corp.', tag: 'Alojamiento back-end', desc: 'Alojamiento de los servidores back-end (API NestJS, servicio de voz, API de Aevia Security), ejecución de los tratamientos de la aplicación y de las tareas programadas. La infraestructura de cálculo se encuentra en la Unión Europea, en los Países Bajos (región europe-west4 de Railway, centro de datos de Ámsterdam). La base de datos de Aevia Security (PostgreSQL) también se aloja allí; la de Aevia Inbox está en Neon, más abajo.', transfer: 'Transferencia internacional: Railway Corp. está establecida en Estados Unidos — todo acceso desde Estados Unidos está enmarcado por las Cláusulas Contractuales Tipo (CCT) de la Comisión Europea.', href: 'https://railway.app/legal/privacy', linkLabel: 'Política de privacidad de Railway' },
      { name: 'Neon, Inc.', tag: 'Base de datos', desc: 'Base de datos PostgreSQL gestionada donde se almacenan los datos de la aplicación (cuentas, conversaciones, contactos, historial de mensajes). Los datos se alojan en la Unión Europea (región de Fráncfort, Alemania).', transfer: 'Ubicación: Unión Europea — sin transferencia fuera de la UE para la base de datos principal.', href: 'https://neon.tech/privacy-policy', linkLabel: 'Política de privacidad de Neon' },
      { name: 'Upstash, Inc.', tag: 'Caché / cola', desc: 'Caché y cola de mensajes efímera (Redis) que acelera el tratamiento de las conversaciones. Los datos solo se conservan de forma transitoria, durante el tratamiento.', transfer: 'Transferencia internacional: fuera de la Unión Europea — enmarcada por las Cláusulas Contractuales Tipo (CCT).', href: 'https://upstash.com/trust/privacy.pdf', linkLabel: 'Política de privacidad de Upstash' },
      { name: 'Groq, Inc.', tag: "IA — Inbox, Launch y Security", desc: "Inferencia de modelos de lenguaje para las respuestas automáticas de los agentes de Aevia Inbox (tratamiento del texto de los mensajes recibidos). Los datos enviados a la API de Groq no se utilizan para entrenar modelos. Groq sirve también de respaldo para redactar los textos de un sitio Aevia Launch (respuestas del formulario de creación) y el informe de auditoría de Aevia Security (dominio auditado y resultados técnicos).", transfer: 'Transferencia internacional: Estados Unidos — enmarcada por las Cláusulas Contractuales Tipo (CCT).', href: 'https://groq.com/privacy-policy/', linkLabel: 'Política de privacidad de Groq' },
      { name: 'OpenAI', tag: 'IA — Aevia Inbox', desc: 'Transcripción de los mensajes de voz, indexación de la base de conocimientos y análisis de las conversaciones para los informes de Aevia Inbox, cuando se utilizan estas funciones. Los datos enviados a la API de OpenAI no se utilizan para entrenar sus modelos.', transfer: 'Transferencia internacional: Estados Unidos — enmarcada por Cláusulas Contractuales Tipo (CCT).', href: 'https://openai.com/policies/privacy-policy/', linkLabel: 'Política de privacidad de OpenAI' },
      { name: 'Google LLC — API Gemini', tag: "IA — Inbox, Launch y Security", desc: "Agente de voz en directo de Aevia Inbox, que trata el audio de las llamadas, y síntesis de voz. Redacción de los textos de un sitio Aevia Launch a partir de las respuestas del formulario de creación y, como respaldo, del informe de auditoría de Aevia Security (dominio auditado y resultados técnicos).", transfer: 'Transferencia internacional: Estados Unidos — Google opera bajo Cláusulas Contractuales Tipo (CCT).', href: 'https://policies.google.com/privacy', linkLabel: 'Política de privacidad de Google' },
      { name: 'Vercel, Inc.', tag: 'CDN / Front-end', desc: 'Alojamiento y distribución de las interfaces front-end (Next.js). Vercel actúa como red de distribución de contenidos (CDN) con nodos de caché en todo el mundo.', transfer: 'Transferencia internacional: Estados Unidos — Vercel cumple con las CCT.', href: 'https://vercel.com/legal/privacy-policy', linkLabel: 'Política de privacidad de Vercel' },
      { name: 'Meta Platforms, Inc.', tag: 'API — Aevia Inbox', desc: 'Acceso a las API de WhatsApp Business, Instagram Messaging y Facebook Messenger para recibir y enviar mensajes en Aevia Inbox. Los mensajes transitan por la infraestructura de Meta antes de llegar a nuestros servidores.', transfer: 'Transferencia internacional: Estados Unidos — Meta opera bajo las CCT europeas.', href: 'https://www.facebook.com/privacy/policy', linkLabel: 'Política de privacidad de Meta' },
      { name: "Twilio Inc.", tag: "Telefonía — Aevia Inbox", desc: "Números de teléfono de la línea de IA de Aevia Inbox, encaminamiento de las llamadas hacia el agente de voz y envío de SMS de confirmación. Twilio trata el número de quien llama y el audio de la llamada mientras la encamina.", transfer: "Transferencia internacional: Estados Unidos — enmarcada en las Cláusulas Contractuales Tipo (CCT).", href: "https://www.twilio.com/legal/privacy", linkLabel: "Política de privacidad de Twilio" },
      { name: "Deepgram, Inc.", tag: "IA de voz — Aevia Inbox", desc: "Reconocimiento de voz (transcripción del audio de quien llama) para una parte de las llamadas de la línea de IA de Aevia Inbox.", transfer: "Transferencia internacional: Estados Unidos — enmarcada en las Cláusulas Contractuales Tipo (CCT).", href: "https://deepgram.com/privacy", linkLabel: "Política de privacidad de Deepgram" },
      { name: "Eleven Labs Inc. (ElevenLabs)", tag: "IA de voz — Aevia Inbox", desc: "Síntesis de voz: lectura en voz alta de los textos que usted envía y voz de respaldo del agente telefónico. Si crea una voz personalizada, ElevenLabs recibe también la muestra de voz que usted facilita.", transfer: "Transferencia internacional: Estados Unidos — enmarcada en las Cláusulas Contractuales Tipo (CCT).", href: "https://elevenlabs.io/privacy-policy", linkLabel: "Política de privacidad de ElevenLabs" },
      { name: "Daily (Daily.co)", tag: "Llamadas de demostración", desc: "Llamadas realizadas desde el navegador para probar el agente de voz: Daily transporta el audio de la llamada y recibe la dirección IP y los datos técnicos de la conexión.", transfer: "Transferencia internacional: Estados Unidos — Daily declara adherirse al Data Privacy Framework UE–EE. UU.", href: "https://www.daily.co/legal/privacy/", linkLabel: "Política de privacidad de Daily" },
      { name: "Plus Five Five, Inc. (Resend)", tag: "Correos transaccionales", desc: "Envío de los correos de servicio (confirmaciones, alertas, respuestas a formularios) de Aevia Inbox, Launch, Security y de este sitio: nombre, dirección de correo electrónico y contenido del mensaje.", transfer: "Transferencia internacional: Estados Unidos — enmarcada en las Cláusulas Contractuales Tipo (CCT).", href: "https://resend.com/legal/privacy-policy", linkLabel: "Política de privacidad de Resend" },
      { name: "Cloudflare, Inc.", tag: "Red / seguridad", desc: "DNS del dominio aevia.services e intermediario de red (proxy) delante de la API de Aevia Inbox (inbox-api.aevia.services): las solicitudes a nuestros servidores, con la dirección IP y los datos técnicos de la conexión, pasan por su red, que las protege contra ataques. Cloudflare también almacena los archivos subidos a Aevia Inbox y las copias de seguridad cifradas de su base de datos (servicio R2), y comprueba que los formularios de inicio de sesión y de registro no los rellena un robot (Turnstile).", transfer: "Transferencia internacional: red mundial, empresa establecida en Estados Unidos — enmarcada en las Cláusulas Contractuales Tipo (CCT).", href: "https://www.cloudflare.com/privacypolicy/", linkLabel: "Política de privacidad de Cloudflare" },
      { name: "Functional Software, Inc. (Sentry)", tag: "Seguimiento de errores", desc: "Notificación de los errores técnicos de los servidores de Aevia Inbox: dirección solicitada, mensaje de error y contexto técnico. Las cabeceras de autenticación y las cookies se eliminan antes del envío.", transfer: "Transferencia internacional: Estados Unidos — enmarcada en las Cláusulas Contractuales Tipo (CCT).", href: "https://sentry.io/privacy/", linkLabel: "Política de privacidad de Sentry" },
      { name: 'Google LLC', tag: 'Autenticación (Google Sign-In)', desc: 'Servicio de autenticación «Iniciar sesión con Google» (Google OAuth 2.0). Cuando lo utiliza, recibimos su correo, su nombre y su foto de perfil para crear y proteger su cuenta Aevia única. El simple inicio de sesión no solicita ningún permiso sensible; los permisos solicitados cuando usted conecta un servicio de Google en Aevia Inbox (Calendar, Analytics, Search Console, Drive, YouTube) se detallan en los apartados 3.8 y 3.9. El uso de los datos respeta la Google API Services User Data Policy (Limited Use).', transfer: 'Transferencia internacional: Estados Unidos — Google opera bajo las Cláusulas Contractuales Tipo (CCT).', href: 'https://policies.google.com/privacy', linkLabel: 'Política de privacidad de Google' },
      { name: 'Google Analytics 4 — Google Ireland Ltd', tag: 'Estadísticas', desc: 'Medición de audiencia. La etiqueta solo se carga tras su aceptación explícita del banner: si la rechaza, no se deposita ninguna cookie de medición y no se transmite nada a Google. Si la acepta, las cookies _ga y _ga_* se colocan durante 13 meses y los datos pueden tratarse fuera de la Unión Europea por Google LLC, sobre la base del Data Privacy Framework. La anonimización de IP está activada.', transfer: '', href: 'https://policies.google.com/privacy', linkLabel: 'Política de privacidad de Google' },
      { name: "Meta, OpenAI y Google (Google Ads)", tag: "Medición publicitaria — Aevia Inbox", desc: "Destinatarios de las comunicaciones de conversión descritas en la sección 4 (API de Conversiones de Meta, API de Conversiones de ChatGPT Ads, Google Ads): correo electrónico e identificador de cuenta cifrados mediante hash (SHA-256), país y, para el primer pago, el importe y la moneda; dirección IP y datos del navegador solo si aceptó el banner. Estas plataformas publicitarias tratan estos datos según sus propias políticas de privacidad.", transfer: "Transferencia internacional: en particular a Estados Unidos, según las condiciones de cada plataforma.", href: "https://inbox.aevia.services/es/legal/privacy#aevia-ads-conversions", linkLabel: "Detalle y oposición — política de privacidad de Aevia Inbox" },
    ],
  },
  s7: {
    heading: '7. Transferencias de datos fuera de la Unión Europea',
    p1a: 'Algunos de nuestros encargados del tratamiento (Stripe, Anthropic, OpenAI, Google, Groq, Railway, Upstash, Vercel, Meta, Twilio, Deepgram, ElevenLabs, Resend, Cloudflare, Sentry) están establecidos en Estados Unidos. Estas transferencias se enmarcan en las ',
    p1cct: 'Cláusulas Contractuales Tipo (CCT)',
    p1b: " adoptadas por la Comisión Europea de conformidad con el artículo 46 del RGPD, que garantizan un nivel de protección equivalente al ofrecido dentro del Espacio Económico Europeo. Nuestra base de datos principal (Neon), en cambio, está alojada en la Unión Europea (Fráncfort), sin transferencia fuera de la UE. Los datos de medición publicitaria enviados a Meta, OpenAI y Google (sección 4) también pueden ser tratados en Estados Unidos por dichas plataformas, según sus propias condiciones. Daily, también establecida en Estados Unidos, declara adherirse al Data Privacy Framework.",
    p2a: 'Para obtener una copia de las garantías establecidas o más información sobre estas transferencias, puede contactarnos en privacy@aevia.services.',
  },
  s8: {
    heading: '8. Sus derechos sobre sus datos personales',
    lead: 'De conformidad con el RGPD (artículos 15 a 22), dispone de los siguientes derechos sobre sus datos personales:',
    rights: [
      { title: 'Derecho de acceso (Art. 15)', desc: 'Obtener una copia de todos los datos personales que tenemos sobre usted.' },
      { title: 'Derecho de rectificación (Art. 16)', desc: 'Hacer corregir datos inexactos o completar datos incompletos.' },
      { title: 'Derecho de supresión (Art. 17)', desc: 'Solicitar la eliminación de sus datos, sin perjuicio de nuestras obligaciones legales de conservación.' },
      { title: 'Derecho a la portabilidad (Art. 20)', desc: 'Recibir sus datos en un formato estructurado y legible por máquina para transferirlos.' },
      { title: 'Derecho de oposición (Art. 21)', desc: 'Oponerse al tratamiento basado en el interés legítimo o con fines de prospección.' },
      { title: 'Derecho a la limitación (Art. 18)', desc: 'Solicitar la suspensión temporal del tratamiento de sus datos en determinados casos.' },
    ],
    exerciseTitle: 'Cómo ejercer sus derechos',
    exerciseP1a: 'Envíe su solicitud por correo a privacy@aevia.services indicando su nombre, la dirección de correo asociada a su cuenta y la naturaleza de su solicitud. Responderemos en un plazo de ',
    exerciseP1b: 'un mes',
    exerciseP1c: ' desde la recepción (ampliable a 3 meses para solicitudes complejas, con notificación).',
    complaintA: 'Si considera que sus derechos no se respetan, tiene derecho a presentar una reclamación ante la ',
    complaintCnil: 'Autoridad Francesa de Protección de Datos (CNIL)',
    complaintB: ' — 3 Place de Fontenoy, 75007 París — www.cnil.fr.',
    metaDeletion: {
      heading: 'Suprimir sus datos recibidos de Facebook o Instagram',
      lead: "Cualquier persona, sea o no cliente de Aevia (por ejemplo, porque escribió a un comercio que utiliza Aevia Inbox), puede solicitar la supresión de los datos que Aevia conserva a partir de su cuenta de Facebook o Instagram:",
      steps: [
        "Desde Facebook o Instagram: Configuración › Aplicaciones y sitios web › Aevia › Eliminar, solicitando la supresión de los datos. Meta nos transmite entonces una solicitud firmada, cuya firma verificamos antes de cualquier acción.",
        "Qué se borra: se revocan los tokens de acceso y el acceso a las Páginas y cuentas conectadas; se borran los perfiles e identificadores vinculados a su identificador de Meta; se vacía el contenido de sus conversaciones de Facebook e Instagram con los comercios que utilizan Aevia, y la ficha de contacto se anonimiza si no tiene ningún otro canal.",
        "Retirada de la aplicación sin solicitud de supresión: solo se revocan los accesos y los tokens; sus conversaciones se conservan.",
      ],
      statusPre: 'Seguimiento: Meta le entrega un código de confirmación y un enlace a nuestra página de seguimiento, ',
      statusUrl: 'https://inbox.aevia.services/es/data-deletion',
      statusPost: ', que indica el estado de la solicitud (recibida, terminada, revisión manual) a partir de ese código, sin mostrar ningún dato personal.',
      emailPre: 'También puede hacer la solicitud por correo, indicando si es posible su código de confirmación: ',
    },
  },
  s9: {
    heading: '9. Acuerdo de tratamiento de datos (DPA)',
    p1a: 'Si utiliza Aevia Inbox en un contexto profesional y transmite datos de sus propios clientes, puede solicitarnos la firma de un ',
    p1strong: 'Acuerdo de Tratamiento de Datos (Data Processing Agreement — DPA)',
    p1b: ' conforme al artículo 28 del RGPD, que formaliza nuestras obligaciones recíprocas como responsable del tratamiento (usted) y encargado del tratamiento (Aevia).',
    p2a: 'Para obtener un DPA, contáctenos en privacy@aevia.services con el asunto ',
    p2subject: '«Solicitud de DPA»',
  },
  s10: {
    heading: '10. Cookies y rastreadores',
    p1: 'Nuestros sitios utilizan un número limitado de cookies. Las cookies estrictamente necesarias para el funcionamiento del servicio (autenticación, sesión) no requieren su consentimiento. Las cookies de medición de audiencia (Google Analytics 4) no gozan de ninguna exención: solo se depositan tras su aceptación explícita, y rechazarlas no resta nada al servicio.',
    p2a: 'Para saber más, consulte nuestra ',
    p2link: 'Política de Cookies',
  },
  s11: {
    heading: '11. Seguridad de los datos',
    lead: 'Aevia aplica medidas técnicas y organizativas adecuadas para proteger sus datos contra todo acceso no autorizado, pérdida, destrucción o divulgación, en particular:',
    items: ['Cifrado de las comunicaciones mediante TLS 1.2+ (HTTPS)', 'Hash de las contraseñas (bcrypt)', 'Autenticación mediante JWT con expiración de sesión', 'Aislamiento de datos por cuenta (multi-tenant estricto)', 'Copias de seguridad cifradas de la base de datos', 'Acceso a los datos de producción restringido a los administradores', 'Registro de los accesos a datos sensibles'],
  },
  s12: {
    heading: '12. Modificaciones de la presente política',
    text: 'Podemos actualizar esta Política de Privacidad en cualquier momento para reflejar cambios en nuestras prácticas o en la normativa aplicable. En caso de modificación sustancial, se lo notificaremos por correo a la dirección asociada a su cuenta al menos 30 días antes de la entrada en vigor de los cambios. La fecha de última actualización se indica al principio de este documento. El uso continuado de nuestros servicios tras la notificación constituye la aceptación de las modificaciones.',
  },
  s13: {
    heading: '13. Contacto',
    title: 'Para cualquier pregunta relativa a esta política:',
    emailLabel: 'Correo',
    generalLabel: 'Correo general',
    controllerLabel: 'Responsable del tratamiento',
    controllerValue: 'Valentin Milliand — Aevia, Francia',
  },
  disclaimer: 'Este documento se publica con carácter informativo y constituye la política de privacidad efectiva de Aevia. Para cualquier pregunta específica sobre su situación, consulte a un abogado o experto jurídico cualificado en derecho de protección de datos personales.',
};

const de: PrivacyContent = {
  lastUpdated: "Zuletzt aktualisiert: 23. Dezember 2026",
  title: 'Datenschutzerklärung',
  intro:
    'Diese Datenschutzerklärung beschreibt, wie Aevia Ihre personenbezogenen Daten gemäß der Datenschutz-Grundverordnung (DSGVO — Verordnung EU 2016/679) und dem französischen Datenschutzgesetz erhebt, verwendet, speichert und schützt.',
  s1: {
    heading: '1. Verantwortlicher',
    lead: 'Verantwortlicher für die Verarbeitung Ihrer personenbezogenen Daten ist:',
    entity: 'Einzelunternehmer (Kleinunternehmer)',
    directorLabel: 'Verantwortlich für die Veröffentlichung',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — Handels- und Gesellschaftsregister (RCS) Bourg-en-Bresse',
    countryLabel: 'Land der Niederlassung',
    country: 'Frankreich',
    addressLabel: 'Adresse',
    address: 'Anschrift des Firmensitzes auf Anfrage unter valentinmilliand@aevia.services',
    contactLabel: 'Kontakt',
    dpoLabel: 'DSB / Datenschutz-Kontakt',
  },
  s2: {
    heading: '2. Von dieser Richtlinie erfasste Produkte',
    lead: 'Diese Richtlinie gilt für alle unter der Marke Aevia vermarkteten Produkte und Dienstleistungen:',
    products: [
      { name: 'Aevia Inbox', desc: '(inbox.aevia.services) — Multichannel-B2B-CRM. Bündelt Webchat-, E-Mail- und Sprachkonversationen (WhatsApp und Instagram in Kürze) für Unternehmen. Monatliches Abonnement (79, 99, 199, 399 oder 999 €/Monat zzgl. MwSt. je nach Stufe; Währung an die Region angepasst).' },
      { name: 'AeviaLaunch', desc: '(launch.aevia.services) — KI-gestützter Website-Generator. Erstellt professionelle Websites aus Formulardaten. Einmalzahlung (599 €, 899 € oder 1.499 €) + optionale Wartung 20 €/Monat.' },
      { name: 'AeviaSecurity', desc: '(security.aevia.services) — Plattform für automatisierte Sicherheitsaudits. Analysiert SSL, DNS, Leistung und Sicherheitslücken von Websites. Kostenloser Scan + Behebungsleistungen à la carte (Einmalpaket, von 149 € bis 2.490 € zzgl. MwSt. je nach Umfang).' },
    ],
  },
  s3: {
    heading: '3. Erhobene personenbezogene Daten',
    h31: '3.1 Konto- und Identifikationsdaten',
    lead31: 'Bei der Erstellung eines Kontos in einem unserer Dienste erheben wir:',
    items31: ['Vor- und Nachname', 'Geschäftliche E-Mail-Adresse', 'Firmenname', 'Telefonnummer (optional)', 'Passwort (als bcrypt-Hash gespeichert, niemals im Klartext)', 'Verbindungs-IP-Adresse und Browser-Informationen (User-Agent)'],
    h32: '3.2 Konversations- und Endkundendaten (Aevia Inbox)',
    lead32: 'Im Rahmen von Aevia Inbox übermitteln uns unsere Kunden (die abonnierenden Unternehmen) Daten zu ihren eigenen Endkunden. Diese Daten umfassen insbesondere:',
    items32: ['Namen und Kennungen von Kontakten (WhatsApp, Instagram, E-Mail)', 'Inhalt der Konversationen (Texte, Medien, Anhänge)', 'Verlauf der Kommunikation und Zeitstempel', 'Zustell- und Lesemetadaten der Nachrichten', 'Analysedaten (Nachrichtenvolumen, Antwortquoten)'],
    note32Pre: 'Wichtiger Hinweis: Für diese Daten handelt Aevia als ',
    note32Strong: 'Auftragsverarbeiter',
    note32Post: ' im Sinne der DSGVO. Der abonnierende Kunde bleibt gegenüber seinen eigenen Endkunden Verantwortlicher. Ein Auftragsverarbeitungsvertrag (AVV) ist auf Anfrage unter privacy@aevia.services erhältlich.',
    h33: '3.3 Auditdaten (AeviaSecurity)',
    items33: ['Zur Analyse übermittelte URLs und Domainnamen', 'Ergebnisse der SSL-, DNS-, Sicherheits- und Leistungsaudits', 'Verlauf der durchgeführten Audits'],
    h34: '3.4 Daten zur Website-Erstellung (AeviaLaunch)',
    items34: ['Im Erstellungsformular eingegebene Informationen (Branche, Beschreibung, Corporate Design, Texte)', 'Von der KI aus diesen Informationen generierte Inhalte', 'Hochgeladene Dateien (Logos, Bilder)'],
    h35: '3.5 Zahlungsdaten',
    text35: 'Zahlungen werden ausschließlich von Stripe verarbeitet. Aevia erhebt oder speichert niemals Ihre Bankdaten. Wir bewahren nur die Stripe-Transaktionsreferenzen, den Abonnementverlauf und die in Rechnung gestellten Beträge auf.',
    h36: '3.6 Navigations- und Protokolldaten',
    items36: ['IP-Adresse (pseudonymisiert)', 'Besuchte Seiten, Sitzungsdauer', 'Technische Protokolle (Fehler, Leistung)', 'Aggregierte Nutzungsstatistiken über Google Analytics 4, nur wenn Sie die Mess-Cookies akzeptieren'],
    h37: '3.7 Anmeldung mit Google (Google Sign-In)',
    p37a: 'Sie können Ihr Aevia-Konto erstellen und sich bei allen Aevia-Produkten (Inbox, Launch, Security) mit Ihrem Google-Konto anmelden. Wenn Sie „Mit Google anmelden“ wählen, greifen wir mit Ihrer ausdrücklichen Zustimmung über den Google-Einwilligungsbildschirm nur auf folgende Daten zu:',
    items37: ['Ihre Google-E-Mail-Adresse', 'Ihren Vor- und Nachnamen', 'Ihr Google-Profilbild (falls vorhanden)'],
    p37b: 'Diese Daten werden ausschließlich verwendet, um: Ihr eindeutiges Aevia-Konto zu erstellen und zu identifizieren, Sie sicher zu authentifizieren und Ihr Profil vorauszufüllen. Wir greifen auf keine anderen Daten Ihres Google-Kontos zu (Gmail, Drive, Kontakte, Kalender usw.) im Rahmen dieser Anmeldung. Die in den Abschnitten 3.8 und 3.9 beschriebenen zusätzlichen Google-Berechtigungen werden nur angefordert, wenn Sie sich entscheiden, einen Google-Dienst in Aevia Inbox zu verbinden.',
    note37Strong: 'Einhaltung der Google API Services User Data Policy: ',
    note37Post: 'Die Verwendung und Weitergabe der von den Google-APIs erhaltenen Informationen durch Aevia entspricht der Google API Services User Data Policy, einschließlich ihrer Limited-Use-Anforderungen. Google-Daten werden niemals verkauft, zu Werbezwecken verwendet oder an Dritte weitergegeben, außer zur Bereitstellung oder Verbesserung des Dienstes, zur Einhaltung des Gesetzes oder mit Ihrer ausdrücklichen Zustimmung. Es werden keine Google-Daten zum Training von KI-Modellen verwendet.',
    h38: "3.8 In Aevia Inbox verbundene Google-Dienste (angeforderte Berechtigungen)",
    lead38: "In Aevia Inbox können Sie bestimmte Google-Dienste verbinden. Jede Verbindung ist freiwillig, wird von Ihnen auf der Seite Integrationen gestartet und läuft über den Google-Zustimmungsbildschirm, der die angeforderte Berechtigung anzeigt. Dies ist die genaue Liste der Berechtigungen (Scopes), die die Anwendung Aevia Inbox bei Google anfordert, und der Zweck jeder einzelnen:",
    scopes38: [
      { scope: "https://www.googleapis.com/auth/calendar.events", category: "sensibel", use: "Google Kalender. Termine und Verfügbarkeiten Ihres Hauptkalenders lesen sowie die von Ihren Kunden oder Ihrem Agenten gebuchten Termine darin anlegen, ändern oder löschen. Wird nur verwendet, nachdem Sie Google Kalender verbunden haben." },
      { scope: "https://www.googleapis.com/auth/analytics.readonly", category: "sensibel", use: "Google Analytics. Die Besucherstatistiken Ihrer Google-Analytics-Properties lesen, niemals ändern, um sie in Ihren Aevia-Dashboards anzuzeigen. Wird nur verwendet, nachdem Sie Google Analytics verbunden haben." },
      { scope: "https://www.googleapis.com/auth/youtube.upload", category: "sensibel", use: "YouTube. Die Videos, die Sie aus Aevia veröffentlichen möchten, mit dem von Ihnen festgelegten Titel, der Beschreibung und der Sichtbarkeit auf Ihren Kanal hochladen. Ohne einen von Ihnen erstellten oder geplanten Beitrag wird nichts hochgeladen." },
      { scope: "https://www.googleapis.com/auth/youtube.readonly", category: "sensibel", use: "YouTube. Name und Bild Ihres Kanals beim Verbinden lesen, anschließend den Verarbeitungsstatus der Videos, die Sie aus Aevia hochgeladen haben. Wir lesen weder Ihren Verlauf noch Ihre Abonnements oder Playlists." },
      { scope: "https://www.googleapis.com/auth/webmasters.readonly", category: "nicht sensibel", use: "Google Search Console. Die Suchleistungsdaten (Suchanfragen, Klicks, Impressionen) der von Ihnen bestätigten Websites lesen, ohne sie zu ändern, um Ihre Sichtbarkeit in der Suche zu verfolgen. Wird nur verwendet, nachdem Sie die Search Console verbunden haben." },
      { scope: "https://www.googleapis.com/auth/drive.file", category: "nicht sensibel", use: "Google Drive. Zugriff ausschließlich auf die Dateien, die Sie selbst auswählen oder die die Anwendung erstellt. Auf den Rest Ihres Drive haben wir keinen Zugriff." },
    ],
    note38: "Aevia Inbox fordert keine Google-Berechtigung der Kategorie „eingeschränkt“ (restricted) an. Sie können jede Berechtigung jederzeit widerrufen, indem Sie den Dienst in Aevia Inbox trennen (Einstellungen > Integrationen) oder über die Berechtigungsseite Ihres Google-Kontos.",
    h39: "3.9 YouTube-API-Dienste (YouTube API Services)",
    yt: {
      uses: "Die Veröffentlichung von Videos aus Aevia Inbox nutzt die YouTube-API-Dienste (YouTube API Services). Indem Sie Ihren YouTube-Kanal mit Aevia verbinden, akzeptieren Sie die ",
      termsLabel: "YouTube-Nutzungsbedingungen",
      privacyPre: "Für die Daten, die Google in diesem Zusammenhang verarbeitet, gilt die ",
      privacyLabel: "Datenschutzerklärung von Google",
      dataLead: "YouTube-Daten, auf die wir zugreifen und die wir speichern:",
      dataItems: ["Name, Bild und ID Ihres Kanals, beim Verbinden gelesen", "ID und Verarbeitungsstatus der Videos, die Sie aus Aevia hochgeladen haben", "Die von Google ausgestellten OAuth-Zugriffstoken, verschlüsselt gespeichert"],
      use: "Diese Daten dienen ausschließlich dazu, den verbundenen Kanal in Ihrem Bereich anzuzeigen, die Videos hochzuladen, die Sie veröffentlichen möchten, und Ihnen mitzuteilen, ob der Upload erfolgreich war. Sie werden weder für Werbung noch für Profilbildung oder das Training von KI-Modellen verwendet.",
      share: "Sie werden weder verkauft noch an Dritte weitergegeben. Zugriff haben nur die Nutzer Ihres Aevia-Kontos, der Plattformadministrator zu Wartungszwecken und unsere in Abschnitt 6 genannten Hosting-Auftragsverarbeiter, ausschließlich zur Erbringung des Dienstes. Aevia zeigt keine Werbung und lässt keine Dritten Inhalte auf Grundlage dieser Daten ausspielen.",
      revokePre: "Sie können diesen Zugriff jederzeit auf zwei Wegen widerrufen: indem Sie Ihren Kanal in Aevia Inbox trennen (Einstellungen > Integrationen) oder über die ",
      revokeLabel: "Berechtigungsseite Ihres Google-Kontos",
      revokePost: " (https://security.google.com/settings/security/permissions).",
      retention: "Wenn Sie Ihren Kanal in Aevia trennen, werden die Zugriffstoken sofort gelöscht und die übrigen gespeicherten YouTube-Daten (Name, Bild und ID des Kanals, IDs und Status der Videos) innerhalb von höchstens 7 Kalendertagen gelöscht. Wenn Sie den Zugriff über Ihr Google-Konto widerrufen, werden diese Daten innerhalb von höchstens 30 Kalendertagen gelöscht. Sie können die Löschung auch jederzeit verlangen: Sie erfolgt innerhalb von 7 Kalendertagen.",
      contact: "Bei Fragen, Löschanträgen oder Beschwerden zu Ihren YouTube-Daten: ",
    },
    h310: "3.10 Künstliche Intelligenz: Anbieter und kein Modelltraining",
    ai: {
      lead: "Einige Funktionen von Aevia Inbox nutzen Anbieter künstlicher Intelligenz. Jeder erhält nur die Daten, die für die von Ihnen genutzte Funktion erforderlich sind:",
      items: [
        "Anthropic (Claude-API): Verfassen der Antworten des Agenten, Sicherheitsfilterung eingehender Nachrichten, Textextraktion aus Dokumenten, die in Ihre Wissensdatenbank importiert werden",
        "OpenAI: Transkription von Sprachnachrichten, Indexierung Ihrer Wissensdatenbank und Analyse von Gesprächen für Ihre Berichte",
        "Google (Gemini-API): Live-Sprachagent, der den Ton der Anrufe verarbeitet, und Sprachsynthese",
        "Groq: Erstellung von Inhalten und automatische Antworten einiger Agenten",
        "ElevenLabs: Vorlesen Ihrer Texte und Erstellung einer eigenen Stimme, wenn Sie diese Funktionen nutzen",
      ],
      noTraining: "Aevia verwendet Daten, die von verbundenen Plattformen (Google, Meta, TikTok, Shopify, Amazon, Mercado Libre, LinkedIn, Microsoft) oder von Händlern stammen, niemals, um ein Modell künstlicher Intelligenz zu trainieren oder zu verbessern – weder ein eigenes noch das eines Dritten. Diese Daten werden nur zur Ausführung der angeforderten Funktion an einen KI-Anbieter übermittelt und weder für Werbung noch für Profilbildung verwendet. Die API-Bedingungen von Anthropic und OpenAI schließen die Nutzung übermittelter Daten zum Training ihrer Modelle aus.",
    },
    h311: "3.11 TikTok",
    tiktok: {
      intro: "Wenn Sie in Aevia Inbox ein TikTok-Konto verbinden (optional, von Ihnen über die Seite Integrationen gestartet), nutzt Aevia TikTok Login Kit und die Content-Posting-API von TikTok, mit der Berechtigung, die Sie auf dem Zustimmungsbildschirm von TikTok erteilen.",
      dataLead: "TikTok-Daten, auf die wir zugreifen und die wir speichern:",
      dataItems: [
        "Die Kennung Ihres TikTok-Kontos (open_id)",
        "Ihr Anzeigename und Ihr Avatar, beim Verbinden gelesen, um das verbundene Konto anzuzeigen",
        "Die von TikTok ausgestellten Zugriffstoken, verschlüsselt gespeichert",
      ],
      content: "An TikTok gesendete Inhalte: nur die Videos, die Sie aus Aevia senden möchten. Jedes Video landet als Entwurf im TikTok-Posteingang des Creators, der Beschreibung und Sichtbarkeit festlegt und es selbst in der TikTok-App veröffentlicht. Aevia veröffentlicht nicht direkt in Ihrem Konto.",
      use: "Diese Daten dienen ausschließlich dazu, das verbundene Konto anzuzeigen und die von Ihnen gewählten Videos zu senden. Sie werden weder verkauft noch für Werbung, Profilbildung oder das Training von KI-Modellen verwendet.",
      revoke: "Wenn Sie TikTok in Aevia Inbox trennen (Einstellungen > Integrationen), bitten wir TikTok, das Zugriffstoken zu widerrufen, und löschen sofort unsere Token sowie Kennung, Namen und Avatar des Kontos. Sie können den Zugriff von Aevia auch in den App-Berechtigungseinstellungen Ihres TikTok-Kontos entziehen.",
      privacyPre: "Die Daten, die TikTok seinerseits verarbeitet, unterliegen der ",
      privacyLabel: "Datenschutzrichtlinie von TikTok",
    },
    h312: "3.12 Shopify (die Aevia-App für Shops)",
    shopify: {
      intro: "Wenn Sie die Aevia-App in Ihrem Shopify-Shop installieren, aktivieren Sie als Händler die Integration. Aevia handelt dann als Auftragsverarbeiter in Ihrem Auftrag.",
      services: "Erbrachter Dienst: ein Chat-Agent in Ihrem Shop, der die Fragen Ihrer Kunden zu ihren Bestellungen (Sendungsverfolgung, Status), Ihren Produkten und Ihren Richtlinien (Rückgabe, Versand) beantwortet und an ein Mitglied Ihres Teams weitergibt, was er nicht bearbeiten kann. Der Agent erstattet, storniert oder ändert niemals eine Bestellung.",
      dataLead: "Shop-Daten, die wir lesen, nur lesend und im Rahmen der Berechtigungen, die Sie bei der Installation erteilen:",
      dataItems: [
        "Bestellungen, bei Bedarf anhand ihrer Nummer gelesen, nachdem geprüft wurde, dass die vom Kunden angegebene E-Mail-Adresse oder Telefonnummer mit der Bestellung übereinstimmt",
        "Kennung, E-Mail-Adresse und Telefonnummer des betreffenden Kunden, ausschließlich für den Kundenservice",
        "Produkte, Lagerbestände und Richtlinien des Shops, um häufige Fragen zu beantworten",
        "Die Gespräche und Kontakte des Chats Ihres Shops, die Sie in Aevia wie die Ihrer anderen Kanäle verwalten",
      ],
      use: "Diese Daten dienen ausschließlich der Erbringung dieses Dienstes für Ihren Shop. Sie werden niemals verkauft oder für Werbung, Marketing oder das Training von KI-Modellen verwendet. Abgesehen von den Chat-Gesprächen werden keine Shopify-Kundendaten dauerhaft gespeichert: Bestellungen werden zum Zeitpunkt der Frage gelesen.",
      transfers: "Übermittlungen: Die für eine Antwort nötigen Angaben (zum Beispiel der Status einer Bestellung) werden an unseren KI-Anbieter übermittelt (Punkt 3.10); die Daten werden von unseren in Abschnitt 6 aufgeführten, vertraglich gebundenen Auftragsverarbeitern gehostet, mit einer Datenbank in der Europäischen Union. Kein anderer Dritter hat Zugriff.",
      noContact: "Aevia kontaktiert die Kunden Ihres Shops niemals aus eigener Initiative: Der Agent antwortet nur Personen, die ihm schreiben. Jede andere Nachricht an Ihre Kunden liegt bei Ihnen und beruht auf der Einwilligung, die Sie von ihnen eingeholt haben.",
      deletion: "Löschung: Bei der Deinstallation der App wird das Zugriffstoken für Ihren Shop sofort gelöscht. Shopify sendet uns anschließend, 48 Stunden nach der Deinstallation, eine Löschanfrage (Webhook shop/redact): Sobald sie eingeht, löschen wir die gespeicherten Shopify-Bestellungen und -Produkte, die Konfiguration der Integration sowie die Gespräche, Kontakte und Dateien des Shop-Chats. Einzige Ausnahme: Wenn dieser Chat auch eine andere Website bedient, die Sie bei Aevia behalten, bleiben deren Gespräche in Ihrem Aevia-Konto; Sie können sie selbst löschen oder uns um ihre Löschung bitten. Von Shopify weitergeleitete Löschanfragen Ihrer Kunden (customers/redact) löschen deren in Ihrem Konto gespeicherte Bestellungen, Kontakte, Gespräche und Nachrichten.",
      contact: "Bei Fragen zu den Daten Ihres Shops: ",
    },
    h313: "3.13 Amazon und Mercado Libre",
    marketplaces: {
      intro: "Beide Integrationen sind optional, voneinander unabhängig und in Vorbereitung: Die Apps wurden Amazon und Mercado Libre noch nicht zur Prüfung vorgelegt. Im Folgenden steht, was der Code von Aevia liest, wenn ein Verkäufer sie verbindet.",
      amazon: {
        titre: "Amazon (Selling Partner API)",
        intro: "Wenn Sie Ihr Amazon-Verkäuferkonto verbinden, liest Aevia mit Ihrer Erlaubnis:",
        dataItems: [
          "Ihren Katalog: SKU, Titel, Angebotspreis und den Bestand, den Sie selbst versenden (bei Amazon eingelagerter Bestand, FBA, wird nicht gelesen)",
          "Ihre Bestellungen der letzten 30 Tage: Nummer, Datum, Status, Artikel, Mengen und Beträge",
        ],
        points: [
          "Keine personenbezogenen Käuferdaten: Aevia beantragt keinen Zugriff auf die eingeschränkten personenbezogenen Daten von Amazon. Name, Adresse, Telefonnummer und E-Mail-Adresse des Käufers werden nicht gelesen.",
          "Keine Käufernachrichten über die API: Amazon bietet dafür keinen Lesezugriff. Wenn Sie die Nachrichten Ihrer Käufer in Seller Central an das mit Aevia verbundene E-Mail-Postfach weiterleiten, kommen sie dort als E-Mails an (Nachrichtentext und Weiterleitungsadresse von Amazon) und werden wie die übrigen E-Mails dieses Postfachs gespeichert.",
          "Keine automatische Antwort: Der KI-Agent von Aevia beantwortet eine Nachricht von Amazon nie selbstständig, das tun Sie. Vor dem Versand an die Weiterleitung von Amazon werden externe Links, E-Mail-Adressen und Telefonnummern entfernt, wie es die Regeln von Amazon verlangen.",
          "Diese Daten dienen ausschließlich dazu, Ihren Katalog und Ihre Bestellungen in Aevia anzuzeigen. Sie werden nie für Marketing oder Werbung verwendet, nicht zur gezielten Ansprache von Amazon-Kunden und nicht verkäuferübergreifend zusammengeführt: Die Daten jedes Verkäufers bleiben in seinem eigenen Aevia-Konto getrennt.",
        ],
      },
      mercadoLibre: {
        titre: "Mercado Libre",
        intro: "Wenn Sie Ihr Mercado-Libre-Verkäuferkonto verbinden, liest Aevia mit Ihrer Erlaubnis:",
        dataItems: [
          "Ihre Angebote: Titel, Preis, Währung, verfügbarer Bestand, Zustand und Versandbedingungen",
          "Fragen zu Ihren Angeboten vor dem Kauf: Text, Datum und numerische Mercado-Libre-Kennung des Käufers",
          "Nachrichten nach dem Kauf, die im Verlauf des Verkaufs mit dem Käufer ausgetauscht werden, und seine numerische Kennung",
          "Ihre Bestellungen der letzten 30 Tage: Nummer, Datum, Status, Artikel, Mengen und Beträge",
          "Von einem Käufer eröffnete Reklamationen: Grund, Phase und Status",
        ],
        points: [
          "Aevia liest weder Name noch Adresse, Telefonnummer oder E-Mail-Adresse des Käufers: Er ist nur über seine numerische Mercado-Libre-Kennung bekannt.",
          "KI-Antworten sind standardmäßig ausgeschaltet. Wenn Sie sie einschalten, beantwortet der Agent Fragen und Nachrichten anhand der Angaben Ihres Angebots, die zum Zeitpunkt der Frage gelesen werden, mit den KI-Anbietern aus Punkt 3.10. Reklamationen, Erstattungen und Rücksendungen gehen immer an einen Menschen: Der Agent beantwortet sie nie.",
          "Diese Daten dienen ausschließlich dazu, Ihren Käufern zu antworten und ihre Bestellungen zu verfolgen. Sie werden nie für Marketing oder Werbung verwendet, nicht zur gezielten Ansprache von Mercado-Libre-Kunden und nicht verkäuferübergreifend zusammengeführt: Die Daten jedes Verkäufers bleiben in seinem eigenen Aevia-Konto getrennt.",
        ],
      },
      sharing: "Weitergabe: nur an die für den Dienst erforderlichen Auftragsverarbeiter (Hosting, Datenbank, KI-Anbieter), aufgeführt in Punkt 3.10 und Abschnitt 6 und vertraglich gebunden. Kein Verkauf, keine weiteren Empfänger.",
      deletion: "Löschung: Käuferdaten werden in Ihrem Aevia-Konto aufbewahrt, solange Sie die Integration nutzen. Sie oder jeder betroffene Käufer können ihre Löschung jederzeit unter privacy@aevia.services beantragen; wir führen sie innerhalb der in Abschnitt 8 genannten Frist durch.",
    },
    h314: "3.14 LinkedIn und Microsoft",
    linkedinMicrosoft: {
      items: [
        "LinkedIn: Wenn Sie LinkedIn verbinden, erhält Aevia Ihre Kennung, Ihren Namen, Ihre E-Mail-Adresse und Ihr Profilbild sowie die Berechtigung, die von Ihnen in Aevia erstellten Beiträge in Ihrem Namen zu veröffentlichen",
        "Microsoft: Wenn Sie ein Outlook- oder Microsoft-365-Postfach verbinden, erhält Aevia Zugriff auf dieses Postfach (Token verschlüsselt gespeichert), um Ihre eingehenden E-Mails zu lesen und Ihre Antworten aus Aevia Inbox zu senden",
        "Diese Daten dienen nur diesen Funktionen: Sie werden niemals verkauft oder für Werbung, Profilbildung oder das Training von KI-Modellen verwendet",
        "Löschung: Auf einfache Anfrage an privacy@aevia.services löschen wir die von LinkedIn oder Microsoft erhaltenen Daten (Token, Profil, synchronisierte E-Mails), ohne das Ende Ihres Vertrags abzuwarten; bei der Schließung Ihres Aevia-Kontos umfasst dieselbe Anfrage alle von Microsoft erhaltenen Daten. Sie können den Zugriff von Aevia außerdem jederzeit in den Einstellungen Ihres LinkedIn- oder Microsoft-Kontos entziehen",
      ],
    },
  },
  s4: {
    heading: '4. Rechtsgrundlagen der Verarbeitung (DSGVO Art. 6)',
    bases: [
      { title: 'Art. 6.1.b — Vertragserfüllung', desc: 'Verarbeitung von Konto-, Abonnement-, Abrechnungs- und Leistungserbringungsdaten (Inbox, Launch, Security). Ohne diese Daten können wir die abonnierten Dienste nicht bereitstellen.' },
      { title: 'Art. 6.1.c — Rechtliche Verpflichtung', desc: 'Aufbewahrung der Abrechnungsdaten (10 Jahre gemäß dem französischen Handelsgesetzbuch), Betrugsbekämpfung, steuerliche Pflichten.' },
      { title: 'Art. 6.1.f — Berechtigtes Interesse', desc: 'Verbesserung unserer Dienste, technische Sicherheit unserer Infrastruktur, Erkennung missbräuchlichen Verhaltens, aggregierte Nutzungsstatistiken.' },
      { title: 'Art. 6.1.a — Einwilligung', desc: 'Versand von Marketingmitteilungen und Newslettern. Sie können Ihre Einwilligung jederzeit über den Abmeldelink in jeder E-Mail widerrufen.' },
      { title: "Art. 6.1.a und 6.1.f — Messung unserer eigenen Werbung (Aevia Inbox)", desc: "Unsere Server melden Meta, OpenAI und Google drei Schritte Ihres Wegs bei Aevia Inbox (Anfrage für den frühen Zugang, Kontoerstellung, erste Zahlung eines Abonnements) mit Ihrer gehashten E-Mail-Adresse, um unsere eigenen Kampagnen zu messen. Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz: nur mit Ihrer Einwilligung („Akzeptieren“ im Cookie-Banner von Inbox). Anderswo, wenn Sie keine Wahl getroffen haben: berechtigtes Interesse, nur gehashte E-Mail-Adresse und Kontokennung, ohne IP-Adresse und Browserdaten. Wenn Sie ablehnen, wird nichts gesendet." },
    ],
  },
  s5: {
    heading: '5. Speicherfristen der Daten',
    colCat: 'Datenkategorie',
    colDur: 'Speicherfrist',
    rows: [
      ['Kontodaten (aktiv)', 'Dauer der Vertragsbeziehung'],
      ['Kontodaten (nach Kündigung)', '3 Jahre (handelsrechtliche Verjährung)'],
      ['Abrechnungsdaten und Verträge', '10 Jahre (gesetzliche Pflicht)'],
      ['Inbox-Konversationen', 'Abonnementdauer + 6 Monate'],
      ['AeviaSecurity-Auditergebnisse', '12 Monate ab dem Audit'],
      ['Daten der generierten Website (AeviaLaunch)', 'Lieferung + 6 Monate (Support)'],
      ['Technische Protokolle', '90 Tage'],
      ['Akquisedaten (Einwilligung)', '3 Jahre ab dem letzten Kontakt'],
      ["YouTube-Daten (verbundener Kanal, hochgeladene Videos)", "Bis zur Trennung des Kanals, danach Löschung innerhalb von 7 Kalendertagen (30 Tage, wenn der Zugriff über das Google-Konto widerrufen wird)"],
    ],
  },
  s6: {
    heading: '6. Datenempfänger und Auftragsverarbeiter',
    lead: 'Aevia verkauft Ihre personenbezogenen Daten niemals an Dritte. Wir setzen die folgenden Dienstleister ein, die jeweils durch DSGVO-konforme vertragliche Garantien gebunden sind:',
    processors: [
      { name: 'Stripe, Inc.', tag: 'Zahlungen', desc: 'Verarbeitung aller Kartenzahlungen und Verwaltung der wiederkehrenden Abonnements. Stripe ist nach PCI DSS Level 1 zertifiziert.', transfer: 'Internationale Übermittlung: USA — Stripe hält sich an die Standardvertragsklauseln (SVK) der Europäischen Kommission.', href: 'https://stripe.com/privacy', linkLabel: 'Datenschutzerklärung von Stripe' },
      { name: 'Anthropic, PBC', tag: "KI — Inbox & Security", desc: "In Aevia Inbox verfasst die Claude-API Antworten des Agenten und analysiert bestimmte eingehende Nachrichten (Sicherheitsfilterung). In Aevia Security erstellt sie den Auditbericht aus der geprüften Domain und den technischen Ergebnissen. An die Anthropic-API übermittelte Daten werden nicht zum Training der Modelle verwendet (gemäß unserem kommerziellen API-Vertrag).", transfer: 'Internationale Übermittlung: USA — Anthropic unterliegt den SVK und gleichwertigen Garantien.', href: 'https://www.anthropic.com/privacy', linkLabel: 'Datenschutzerklärung von Anthropic' },
      { name: 'Railway Corp.', tag: 'Back-end-Hosting', desc: 'Hosting der Back-end-Server (NestJS-API, Sprachdienst, API von Aevia Security), Ausführung der Anwendungsverarbeitung und der geplanten Aufgaben. Die Recheninfrastruktur befindet sich in der Europäischen Union, in den Niederlanden (Railway-Region europe-west4, Rechenzentrum Amsterdam). Dort liegt auch die Datenbank von Aevia Security (PostgreSQL); die Datenbank von Aevia Inbox liegt bei Neon, siehe unten.', transfer: 'Internationale Übermittlung: Railway Corp. hat ihren Sitz in den USA — jeder Zugriff aus den USA ist durch die Standardvertragsklauseln (SVK) der Europäischen Kommission abgesichert.', href: 'https://railway.app/legal/privacy', linkLabel: 'Datenschutzerklärung von Railway' },
      { name: 'Neon, Inc.', tag: 'Datenbank', desc: 'Verwaltete PostgreSQL-Datenbank, in der die Anwendungsdaten (Konten, Konversationen, Kontakte, Nachrichtenverlauf) gespeichert werden. Die Daten werden in der Europäischen Union (Region Frankfurt, Deutschland) gehostet.', transfer: 'Standort: Europäische Union — keine Übermittlung außerhalb der EU für die Hauptdatenbank.', href: 'https://neon.tech/privacy-policy', linkLabel: 'Datenschutzerklärung von Neon' },
      { name: 'Upstash, Inc.', tag: 'Cache / Warteschlange', desc: 'Flüchtiger Cache und Nachrichtenwarteschlange (Redis) zur Beschleunigung der Konversationsverarbeitung. Die Daten werden dort nur vorübergehend, für die Dauer der Verarbeitung, gespeichert.', transfer: 'Internationale Übermittlung: außerhalb der Europäischen Union — abgesichert durch Standardvertragsklauseln (SVK).', href: 'https://upstash.com/trust/privacy.pdf', linkLabel: 'Datenschutzerklärung von Upstash' },
      { name: 'Groq, Inc.', tag: "KI — Inbox, Launch & Security", desc: "Sprachmodell-Inferenz für die automatischen Antworten der Aevia-Inbox-Agenten (Verarbeitung des Textes eingehender Nachrichten). An die Groq-API gesendete Daten werden nicht zum Training von Modellen verwendet. Groq dient außerdem als Ausweichlösung für die Texte einer Aevia-Launch-Website (Antworten aus dem Erstellungsformular) und den Auditbericht von Aevia Security (geprüfte Domain und technische Ergebnisse).", transfer: 'Internationale Übermittlung: USA — abgesichert durch Standardvertragsklauseln (SVK).', href: 'https://groq.com/privacy-policy/', linkLabel: 'Datenschutzerklärung von Groq' },
      { name: 'OpenAI', tag: 'KI — Aevia Inbox', desc: 'Transkription von Sprachnachrichten, Indexierung der Wissensdatenbank und Analyse von Gesprächen für die Berichte von Aevia Inbox, wenn diese Funktionen genutzt werden. An die OpenAI-API übermittelte Daten werden nicht zum Training ihrer Modelle verwendet.', transfer: 'Internationale Übermittlung: USA — abgesichert durch Standardvertragsklauseln (SCC).', href: 'https://openai.com/policies/privacy-policy/', linkLabel: 'Datenschutzerklärung von OpenAI' },
      { name: 'Google LLC — Gemini-API', tag: "KI — Inbox, Launch & Security", desc: "Live-Sprachagent von Aevia Inbox, der den Ton der Anrufe verarbeitet, und Sprachsynthese. Erstellung der Texte einer Aevia-Launch-Website aus den Antworten des Erstellungsformulars und, als Ausweichlösung, des Auditberichts von Aevia Security (geprüfte Domain und technische Ergebnisse).", transfer: 'Internationale Übermittlung: USA — Google arbeitet auf Grundlage von Standardvertragsklauseln (SCC).', href: 'https://policies.google.com/privacy', linkLabel: 'Datenschutzerklärung von Google' },
      { name: 'Vercel, Inc.', tag: 'CDN / Front-end', desc: 'Hosting und Auslieferungder Front-end-Oberflächen (Next.js). Vercel fungiert als Content-Delivery-Network (CDN) mit Cache-Knoten weltweit.', transfer: 'Internationale Übermittlung: USA — Vercel entspricht den SVK.', href: 'https://vercel.com/legal/privacy-policy', linkLabel: 'Datenschutzerklärung von Vercel' },
      { name: 'Meta Platforms, Inc.', tag: 'API — Aevia Inbox', desc: 'Zugriff auf die APIs von WhatsApp Business, Instagram Messaging und Facebook Messenger zum Empfangen und Senden von Nachrichten in Aevia Inbox. Die Nachrichten laufen über die Meta-Infrastruktur, bevor sie unsere Server erreichen.', transfer: 'Internationale Übermittlung: USA — Meta arbeitet unter den europäischen SVK.', href: 'https://www.facebook.com/privacy/policy', linkLabel: 'Datenschutzerklärung von Meta' },
      { name: "Twilio Inc.", tag: "Telefonie — Aevia Inbox", desc: "Telefonnummern der KI-Leitung von Aevia Inbox, Weiterleitung der Anrufe an den Sprachagenten und Versand von Bestätigungs-SMS. Twilio verarbeitet die Nummer des Anrufers und das Audio des Anrufs während der Weiterleitung.", transfer: "Internationale Übermittlung: USA — abgesichert durch die Standardvertragsklauseln (SVK).", href: "https://www.twilio.com/legal/privacy", linkLabel: "Datenschutzerklärung von Twilio" },
      { name: "Deepgram, Inc.", tag: "Sprach-KI — Aevia Inbox", desc: "Spracherkennung (Transkription des Audios des Anrufers) für einen Teil der Anrufe auf der KI-Leitung von Aevia Inbox.", transfer: "Internationale Übermittlung: USA — abgesichert durch die Standardvertragsklauseln (SVK).", href: "https://deepgram.com/privacy", linkLabel: "Datenschutzerklärung von Deepgram" },
      { name: "Eleven Labs Inc. (ElevenLabs)", tag: "Sprach-KI — Aevia Inbox", desc: "Sprachsynthese: Vorlesen der von Ihnen übermittelten Texte und Ersatzstimme des Telefonagenten. Wenn Sie eine eigene Stimme erstellen, erhält ElevenLabs auch die von Ihnen bereitgestellte Stimmprobe.", transfer: "Internationale Übermittlung: USA — abgesichert durch die Standardvertragsklauseln (SVK).", href: "https://elevenlabs.io/privacy-policy", linkLabel: "Datenschutzerklärung von ElevenLabs" },
      { name: "Daily (Daily.co)", tag: "Demo-Anrufe", desc: "Anrufe aus dem Browser zum Testen des Sprachagenten: Daily überträgt den Ton des Anrufs und erhält die IP-Adresse und die technischen Verbindungsdaten.", transfer: "Internationale Übermittlung: USA — Daily erklärt, am EU-US Data Privacy Framework teilzunehmen.", href: "https://www.daily.co/legal/privacy/", linkLabel: "Datenschutzerklärung von Daily" },
      { name: "Plus Five Five, Inc. (Resend)", tag: "Transaktions-E-Mails", desc: "Versand der Service-E-Mails (Bestätigungen, Warnungen, Antworten auf Formulare) von Aevia Inbox, Launch, Security und dieser Website: Name, E-Mail-Adresse und Inhalt der Nachricht.", transfer: "Internationale Übermittlung: USA — abgesichert durch die Standardvertragsklauseln (SVK).", href: "https://resend.com/legal/privacy-policy", linkLabel: "Datenschutzerklärung von Resend" },
      { name: "Cloudflare, Inc.", tag: "Netzwerk / Sicherheit", desc: "DNS der Domain aevia.services und Netzwerk-Vermittler (Proxy) vor der API von Aevia Inbox (inbox-api.aevia.services): Anfragen an unsere Server laufen mit der IP-Adresse und den technischen Verbindungsdaten über sein Netzwerk, das sie vor Angriffen schützt. Cloudflare speichert außerdem die in Aevia Inbox hochgeladenen Dateien und die verschlüsselten Sicherungen der Datenbank (Dienst R2) und prüft, dass Anmelde- und Registrierungsformulare nicht von einem Bot ausgefüllt werden (Turnstile).", transfer: "Internationale Übermittlung: weltweites Netzwerk, Unternehmen mit Sitz in den USA — abgesichert durch die Standardvertragsklauseln (SVK).", href: "https://www.cloudflare.com/privacypolicy/", linkLabel: "Datenschutzerklärung von Cloudflare" },
      { name: "Functional Software, Inc. (Sentry)", tag: "Fehlerüberwachung", desc: "Meldung technischer Fehler der Server von Aevia Inbox: aufgerufene Adresse, Fehlermeldung und technischer Kontext. Authentifizierungs-Header und Cookies werden vor dem Versand entfernt.", transfer: "Internationale Übermittlung: USA — abgesichert durch die Standardvertragsklauseln (SVK).", href: "https://sentry.io/privacy/", linkLabel: "Datenschutzerklärung von Sentry" },
      { name: 'Google LLC', tag: 'Authentifizierung (Google Sign-In)', desc: 'Authentifizierungsdienst „Mit Google anmelden“ (Google OAuth 2.0). Bei der Nutzung erhalten wir Ihre E-Mail, Ihren Namen und Ihr Profilbild, um Ihr eindeutiges Aevia-Konto zu erstellen und zu sichern. Die bloße Anmeldung fordert keine sensible Berechtigung an; die Berechtigungen, die angefordert werden, wenn Sie einen Google-Dienst in Aevia Inbox verbinden (Kalender, Analytics, Search Console, Drive, YouTube), sind in den Abschnitten 3.8 und 3.9 aufgeführt. Die Datennutzung entspricht der Google API Services User Data Policy (Limited Use).', transfer: 'Internationale Übermittlung: USA — Google arbeitet unter Standardvertragsklauseln (SVK).', href: 'https://policies.google.com/privacy', linkLabel: 'Datenschutzerklärung von Google' },
      { name: 'Google Analytics 4 — Google Ireland Ltd', tag: 'Statistiken', desc: 'Reichweitenmessung. Das Tag wird erst nach Ihrer ausdrücklichen Annahme des Banners geladen: Wenn Sie ablehnen, wird kein Mess-Cookie gesetzt und nichts an Google übermittelt. Wenn Sie zustimmen, werden die Cookies _ga und _ga_* für 13 Monate gesetzt und die Daten können von Google LLC außerhalb der Europäischen Union auf Grundlage des Data Privacy Framework verarbeitet werden. Die IP-Anonymisierung ist aktiviert.', transfer: '', href: 'https://policies.google.com/privacy', linkLabel: 'Datenschutzerklärung von Google' },
      { name: "Meta, OpenAI und Google (Google Ads)", tag: "Werbemessung — Aevia Inbox", desc: "Empfänger der in Abschnitt 4 beschriebenen Conversion-Meldungen (Meta Conversions API, ChatGPT Ads Conversions API, Google Ads): gehashte (SHA-256) E-Mail-Adresse und Kontokennung, Land und bei der ersten Zahlung Betrag und Währung; IP-Adresse und Browserdaten nur, wenn Sie das Banner akzeptiert haben. Diese Werbeplattformen verarbeiten die Daten nach ihren eigenen Datenschutzrichtlinien.", transfer: "Internationale Übermittlung: insbesondere in die Vereinigten Staaten, nach den Bedingungen der jeweiligen Plattform.", href: "https://inbox.aevia.services/en/legal/privacy#aevia-ads-conversions", linkLabel: "Einzelheiten und Widerspruch — Datenschutzerklärung von Aevia Inbox" },
    ],
  },
  s7: {
    heading: '7. Datenübermittlungen außerhalb der Europäischen Union',
    p1a: 'Einige unserer Auftragsverarbeiter (Stripe, Anthropic, OpenAI, Google, Groq, Railway, Upstash, Vercel, Meta, Twilio, Deepgram, ElevenLabs, Resend, Cloudflare, Sentry) sind in den USA ansässig. Diese Übermittlungen sind durch ',
    p1cct: 'Standardvertragsklauseln (SVK)',
    p1b: " abgesichert, die von der Europäischen Kommission gemäß Artikel 46 DSGVO angenommen wurden und ein Schutzniveau gewährleisten, das dem im Europäischen Wirtschaftsraum gebotenen entspricht. Unsere Hauptdatenbank (Neon) wird hingegen in der Europäischen Union (Frankfurt) gehostet, ohne Übermittlung außerhalb der EU. Die an Meta, OpenAI und Google gesendeten Daten zur Werbemessung (Abschnitt 4) können von diesen Plattformen ebenfalls in den Vereinigten Staaten verarbeitet werden, nach deren eigenen Bedingungen. Daily, ebenfalls in den USA ansässig, erklärt, am Data Privacy Framework teilzunehmen.",
    p2a: 'Um eine Kopie der getroffenen Garantien oder weitere Informationen zu diesen Übermittlungen zu erhalten, können Sie uns unter privacy@aevia.services kontaktieren.',
  },
  s8: {
    heading: '8. Ihre Rechte bezüglich Ihrer personenbezogenen Daten',
    lead: 'Gemäß der DSGVO (Artikel 15 bis 22) stehen Ihnen die folgenden Rechte bezüglich Ihrer personenbezogenen Daten zu:',
    rights: [
      { title: 'Auskunftsrecht (Art. 15)', desc: 'Eine Kopie aller personenbezogenen Daten erhalten, die wir über Sie speichern.' },
      { title: 'Recht auf Berichtigung (Art. 16)', desc: 'Unrichtige Daten korrigieren oder unvollständige Daten vervollständigen lassen.' },
      { title: 'Recht auf Löschung (Art. 17)', desc: 'Die Löschung Ihrer Daten verlangen, vorbehaltlich unserer gesetzlichen Aufbewahrungspflichten.' },
      { title: 'Recht auf Datenübertragbarkeit (Art. 20)', desc: 'Ihre Daten in einem strukturierten, maschinenlesbaren Format erhalten, um sie zu übertragen.' },
      { title: 'Widerspruchsrecht (Art. 21)', desc: 'Der auf berechtigtem Interesse beruhenden Verarbeitung oder zu Akquisezwecken widersprechen.' },
      { title: 'Recht auf Einschränkung (Art. 18)', desc: 'In bestimmten Fällen die vorübergehende Aussetzung der Verarbeitung Ihrer Daten verlangen.' },
    ],
    exerciseTitle: 'So üben Sie Ihre Rechte aus',
    exerciseP1a: 'Senden Sie Ihre Anfrage per E-Mail an privacy@aevia.services unter Angabe Ihres Namens, der mit Ihrem Konto verknüpften E-Mail-Adresse und der Art Ihrer Anfrage. Wir antworten innerhalb von ',
    exerciseP1b: 'einem Monat',
    exerciseP1c: ' nach Eingang (bei komplexen Anfragen mit Benachrichtigung auf 3 Monate verlängerbar).',
    complaintA: 'Wenn Sie der Ansicht sind, dass Ihre Rechte nicht gewahrt werden, haben Sie das Recht, eine Beschwerde bei der ',
    complaintCnil: 'französischen Datenschutzbehörde (CNIL)',
    complaintB: ' einzureichen — 3 Place de Fontenoy, 75007 Paris — www.cnil.fr.',
    metaDeletion: {
      heading: 'Löschung Ihrer von Facebook oder Instagram erhaltenen Daten',
      lead: "Jede Person, ob Kunde von Aevia oder nicht (zum Beispiel, weil sie einem Unternehmen geschrieben hat, das Aevia Inbox nutzt), kann die Löschung der Daten beantragen, die Aevia aus ihrem Facebook- oder Instagram-Konto besitzt:",
      steps: [
        "Über Facebook oder Instagram: Einstellungen › Apps und Websites › Aevia › Entfernen, und dabei die Löschung der Daten beantragen. Meta übermittelt uns dann eine signierte Anfrage, deren Signatur wir vor jeder Maßnahme prüfen.",
        "Was gelöscht wird: Zugriffstoken und der Zugriff auf die verbundenen Seiten und Konten werden widerrufen; die mit Ihrer Meta-Kennung verknüpften Profile und Kennungen werden gelöscht; der Inhalt Ihrer Facebook- und Instagram-Gespräche mit Unternehmen, die Aevia nutzen, wird geleert, und der Kontakteintrag wird anonymisiert, wenn er keinen anderen Kanal enthält.",
        "Entfernen der App ohne Löschanfrage: Nur Zugriffe und Token werden widerrufen; Ihre Gespräche bleiben erhalten.",
      ],
      statusPre: 'Nachverfolgung: Meta gibt Ihnen einen Bestätigungscode und einen Link zu unserer Statusseite (auf Englisch), ',
      statusUrl: 'https://inbox.aevia.services/en/data-deletion',
      statusPost: ', die den Stand der Anfrage (eingegangen, abgeschlossen, manuelle Bearbeitung) anhand dieses Codes anzeigt, ohne personenbezogene Daten darzustellen.',
      emailPre: 'Sie können die Anfrage auch per E-Mail stellen und dabei nach Möglichkeit Ihren Bestätigungscode angeben: ',
    },
  },
  s9: {
    heading: '9. Auftragsverarbeitungsvertrag (AVV)',
    p1a: 'Wenn Sie Aevia Inbox im beruflichen Kontext nutzen und Daten Ihrer eigenen Kunden übermitteln, können Sie uns um den Abschluss eines ',
    p1strong: 'Auftragsverarbeitungsvertrags (Data Processing Agreement — DPA)',
    p1b: ' gemäß Artikel 28 DSGVO bitten, der unsere gegenseitigen Pflichten als Verantwortlicher (Sie) und Auftragsverarbeiter (Aevia) formalisiert.',
    p2a: 'Um einen AVV zu erhalten, kontaktieren Sie uns unter privacy@aevia.services mit dem Betreff ',
    p2subject: '„AVV-Anfrage“',
  },
  s10: {
    heading: '10. Cookies und Tracker',
    p1: 'Unsere Websites verwenden eine begrenzte Anzahl von Cookies. Cookies, die für den Betrieb des Dienstes unbedingt erforderlich sind (Authentifizierung, Sitzung), bedürfen nicht Ihrer Einwilligung. Cookies zur Reichweitenmessung (Google Analytics 4) genießen keine Ausnahme: Sie werden erst nach Ihrer ausdrücklichen Zustimmung gesetzt, und eine Ablehnung nimmt dem Dienst nichts.',
    p2a: 'Weitere Informationen finden Sie in unserer ',
    p2link: 'Cookie-Richtlinie',
  },
  s11: {
    heading: '11. Datensicherheit',
    lead: 'Aevia trifft geeignete technische und organisatorische Maßnahmen, um Ihre Daten vor unbefugtem Zugriff, Verlust, Zerstörung oder Offenlegung zu schützen, insbesondere:',
    items: ['Verschlüsselung der Kommunikation über TLS 1.2+ (HTTPS)', 'Hashing der Passwörter (bcrypt)', 'Authentifizierung per JWT mit Sitzungsablauf', 'Datenisolierung pro Konto (strikte Mandantentrennung)', 'Verschlüsselte Datenbank-Backups', 'Zugriff auf Produktionsdaten auf Administratoren beschränkt', 'Protokollierung der Zugriffe auf sensible Daten'],
  },
  s12: {
    heading: '12. Änderungen dieser Richtlinie',
    text: 'Wir können diese Datenschutzerklärung jederzeit aktualisieren, um Änderungen unserer Praktiken oder der geltenden Vorschriften Rechnung zu tragen. Im Falle einer wesentlichen Änderung benachrichtigen wir Sie mindestens 30 Tage vor Inkrafttreten der Änderungen per E-Mail an die mit Ihrem Konto verknüpfte Adresse. Das Datum der letzten Aktualisierung ist am Anfang dieses Dokuments angegeben. Die weitere Nutzung unserer Dienste nach der Benachrichtigung gilt als Annahme der Änderungen.',
  },
  s13: {
    heading: '13. Kontakt',
    title: 'Bei allen Fragen zu dieser Richtlinie:',
    emailLabel: 'E-Mail',
    generalLabel: 'Allgemeine E-Mail',
    controllerLabel: 'Verantwortlicher',
    controllerValue: 'Valentin Milliand — Aevia, Frankreich',
  },
  disclaimer: 'Dieses Dokument wird zu Informationszwecken veröffentlicht und stellt die geltende Datenschutzerklärung von Aevia dar. Bei Fragen, die Ihre konkrete Situation betreffen, wenden Sie sich an einen im Datenschutzrecht qualifizierten Anwalt oder Rechtsexperten.',
};

const pt: PrivacyContent = {
  lastUpdated: "Última atualização: 23 de dezembro de 2026",
  title: 'Política de Privacidade',
  intro:
    'A presente Política de Privacidade descreve como a Aevia recolhe, utiliza, conserva e protege os seus dados pessoais em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD — Regulamento UE 2016/679) e a lei francesa de Proteção de Dados.',
  s1: {
    heading: '1. Responsável pelo tratamento',
    lead: 'O responsável pelo tratamento dos seus dados pessoais é:',
    entity: 'empresário em nome individual (autónomo)',
    directorLabel: 'Diretor de publicação',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — Registo do Comércio e das Sociedades (RCS) de Bourg-en-Bresse',
    countryLabel: 'País de estabelecimento',
    country: 'França',
    addressLabel: 'Endereço',
    address: 'Endereço da sede social fornecido mediante pedido para valentinmilliand@aevia.services',
    contactLabel: 'Contacto',
    dpoLabel: 'Contacto DPO / Privacidade',
  },
  s2: {
    heading: '2. Produtos abrangidos por esta política',
    lead: 'Esta política aplica-se a todos os produtos e serviços comercializados sob a marca Aevia:',
    products: [
      { name: 'Aevia Inbox', desc: '(inbox.aevia.services) — CRM multicanal B2B. Centraliza as conversas de webchat, e-mail e voz (WhatsApp e Instagram em breve) para empresas. Assinatura mensal (79, 99, 199, 399 ou 999 €/mês sem IVA consoante o nível; moeda adaptada à região).' },
      { name: 'AeviaLaunch', desc: '(launch.aevia.services) — Gerador de sites assistido por IA. Cria sites profissionais a partir dos dados de um formulário. Pagamento único (599 €, 899 € ou 1499 €) + manutenção opcional 20 €/mês.' },
      { name: 'AeviaSecurity', desc: '(security.aevia.services) — Plataforma de auditoria de segurança automatizada. Analisa SSL, DNS, desempenho e falhas de segurança de sites. Verificação gratuita + serviços corretivos à la carte (pacote único, de 149 € a 2490 € sem IVA consoante o âmbito).' },
    ],
  },
  s3: {
    heading: '3. Dados pessoais recolhidos',
    h31: '3.1 Dados de conta e de identificação',
    lead31: 'Ao criar uma conta num dos nossos serviços, recolhemos:',
    items31: ['Nome e apelido', 'Endereço de e-mail profissional', 'Nome da empresa', 'Número de telefone (opcional)', 'Palavra-passe (armazenada como hash bcrypt, nunca em texto simples)', 'Endereço IP de ligação e informações do navegador (User-Agent)'],
    h32: '3.2 Dados de conversas e de clientes finais (Aevia Inbox)',
    lead32: 'No âmbito do Aevia Inbox, os nossos clientes (as empresas assinantes) transmitem-nos dados relativos aos seus próprios clientes finais. Estes dados incluem, nomeadamente:',
    items32: ['Nomes e identificadores de contactos (WhatsApp, Instagram, e-mail)', 'Conteúdo das conversas (textos, multimédia, anexos)', 'Histórico de trocas e marcações temporais', 'Metadados de entrega e leitura das mensagens', 'Dados analíticos (volumes de mensagens, taxas de resposta)'],
    note32Pre: 'Nota importante: Para estes dados, a Aevia atua na qualidade de ',
    note32Strong: 'subcontratante',
    note32Post: ' na aceção do RGPD. O cliente assinante permanece responsável pelo tratamento perante os seus próprios clientes finais. Um acordo de tratamento de dados (DPA) está disponível mediante pedido em privacy@aevia.services.',
    h33: '3.3 Dados de auditoria (AeviaSecurity)',
    items33: ['URL e nomes de domínio submetidos à análise', 'Resultados das auditorias SSL, DNS, segurança e desempenho', 'Histórico das auditorias efetuadas'],
    h34: '3.4 Dados de geração de sites (AeviaLaunch)',
    items34: ['Informações introduzidas no formulário de criação (setor de atividade, descrição, identidade gráfica, textos)', 'Conteúdo gerado pela IA a partir destas informações', 'Ficheiros carregados (logótipos, imagens)'],
    h35: '3.5 Dados de pagamento',
    text35: 'Os pagamentos são processados exclusivamente pela Stripe. A Aevia nunca recolhe nem armazena os seus dados bancários. Conservamos apenas as referências de transação da Stripe, o histórico de assinaturas e os montantes faturados.',
    h36: '3.6 Dados de navegação e registos',
    items36: ['Endereço IP (pseudonimizado)', 'Páginas visitadas, duração da sessão', 'Registos técnicos (erros, desempenho)', 'Estatísticas de utilização agregadas via Google Analytics 4, apenas se aceitar os cookies de medição'],
    h37: '3.7 Início de sessão com o Google (Google Sign-In)',
    p37a: 'Pode criar a sua conta Aevia e iniciar sessão em todos os produtos Aevia (Inbox, Launch, Security) com a sua conta Google. Quando escolhe «Iniciar sessão com o Google», acedemos apenas aos seguintes dados, com a sua autorização explícita através do ecrã de consentimento do Google:',
    items37: ['O seu endereço de e-mail do Google', 'O seu nome e apelido', 'A sua foto de perfil do Google (se aplicável)'],
    p37b: 'Estes dados são utilizados exclusivamente para: criar e identificar a sua conta Aevia única, autenticá-lo de forma segura e pré-preencher o seu perfil. Não acedemos a nenhum outro dado da sua conta Google (Gmail, Drive, Contactos, Calendário, etc.) no âmbito deste início de sessão. As autorizações adicionais do Google descritas nos pontos 3.8 e 3.9 só são solicitadas se decidir ligar um serviço Google no Aevia Inbox.',
    note37Strong: 'Conformidade com a Google API Services User Data Policy: ',
    note37Post: 'A utilização e a transferência pela Aevia das informações recebidas das APIs do Google respeitam a Google API Services User Data Policy, incluindo os seus requisitos de utilização limitada (Limited Use). Os dados do Google nunca são vendidos, nem utilizados para fins publicitários, nem transferidos para terceiros, exceto para fornecer ou melhorar o serviço, cumprir a lei, ou com o seu consentimento explícito. Nenhum dado do Google é utilizado para treinar modelos de IA.',
    h38: "3.8 Serviços Google ligados no Aevia Inbox (autorizações solicitadas)",
    lead38: "No Aevia Inbox, pode optar por ligar determinados serviços Google. Cada ligação é facultativa, iniciada por si na página Integrações, e passa pelo ecrã de consentimento do Google, que mostra a autorização solicitada. Eis a lista exata das autorizações (scopes) que a aplicação Aevia Inbox solicita ao Google e a utilização de cada uma:",
    scopes38: [
      { scope: "https://www.googleapis.com/auth/calendar.events", category: "sensível", use: "Google Calendar. Ler os eventos e a disponibilidade do seu calendário principal e nele criar, alterar ou eliminar as marcações feitas pelos seus clientes ou pelo seu agente. Utilizada apenas depois de ligar o Google Calendar." },
      { scope: "https://www.googleapis.com/auth/analytics.readonly", category: "sensível", use: "Google Analytics. Ler, sem nunca as alterar, as estatísticas de audiência das suas propriedades do Google Analytics para as apresentar nos seus painéis Aevia. Utilizada apenas depois de ligar o Google Analytics." },
      { scope: "https://www.googleapis.com/auth/youtube.upload", category: "sensível", use: "YouTube. Enviar para o seu canal os vídeos que decide publicar a partir da Aevia, com o título, a descrição e a visibilidade que definiu. Nada é enviado sem uma publicação que tenha criado ou agendado." },
      { scope: "https://www.googleapis.com/auth/youtube.readonly", category: "sensível", use: "YouTube. Ler o nome e a imagem do seu canal no momento da ligação e, depois, o estado de processamento dos vídeos que enviou a partir da Aevia. Não lemos o seu histórico, as suas subscrições nem as suas listas de reprodução." },
      { scope: "https://www.googleapis.com/auth/webmasters.readonly", category: "não sensível", use: "Google Search Console. Ler, sem os alterar, os dados de desempenho na pesquisa (consultas, cliques, impressões) dos sites que validou, para acompanhar o seu posicionamento. Utilizada apenas depois de ligar a Search Console." },
      { scope: "https://www.googleapis.com/auth/drive.file", category: "não sensível", use: "Google Drive. Aceder apenas aos ficheiros que o próprio seleciona ou que a aplicação cria. Não temos qualquer acesso ao resto do seu Drive." },
    ],
    note38: "O Aevia Inbox não solicita nenhuma autorização Google da categoria «restrita» (restricted). Pode retirar cada autorização a qualquer momento, desligando o serviço no Aevia Inbox (Definições > Integrações) ou na página de autorizações da sua conta Google.",
    h39: "3.9 Serviços de API do YouTube (YouTube API Services)",
    yt: {
      uses: "A publicação de vídeos a partir do Aevia Inbox utiliza os Serviços de API do YouTube (YouTube API Services). Ao ligar o seu canal do YouTube à Aevia, aceita ficar vinculado aos ",
      termsLabel: "Termos de Utilização do YouTube",
      privacyPre: "Os dados que o Google trata neste contexto regem-se pela ",
      privacyLabel: "Política de Privacidade do Google",
      dataLead: "Dados do YouTube a que acedemos e que conservamos:",
      dataItems: ["O nome, a imagem e o identificador do seu canal, lidos no momento da ligação", "O identificador e o estado de processamento dos vídeos que enviou a partir da Aevia", "Os tokens de acesso OAuth emitidos pelo Google, conservados cifrados"],
      use: "Estes dados servem apenas para mostrar o canal ligado no seu espaço, enviar os vídeos que decide publicar e indicar-lhe se o envio foi concluído. Não são utilizados para publicidade, definição de perfis nem treino de modelos de IA.",
      share: "Não são vendidos nem partilhados com terceiros. Só lhes acedem os utilizadores da sua conta Aevia, o administrador da plataforma para manutenção e os nossos subcontratantes de alojamento indicados na secção 6, exclusivamente para a prestação do serviço. A Aevia não apresenta publicidade nem permite que terceiros difundam conteúdo com base nestes dados.",
      revokePre: "Pode retirar este acesso a qualquer momento, de duas formas: desligando o seu canal no Aevia Inbox (Definições > Integrações), ou na ",
      revokeLabel: "página de autorizações da sua conta Google",
      revokePost: " (https://security.google.com/settings/security/permissions).",
      retention: "Quando desliga o seu canal na Aevia, os tokens de acesso são apagados de imediato e os restantes dados do YouTube conservados (nome, imagem e identificador do canal, identificadores e estados dos vídeos) são eliminados no prazo máximo de 7 dias de calendário. Se retirar o acesso a partir da sua conta Google, estes dados são eliminados no prazo máximo de 30 dias de calendário. Pode também pedir a sua eliminação a qualquer momento: é efetuada no prazo de 7 dias de calendário.",
      contact: "Para qualquer questão, pedido de eliminação ou reclamação sobre os seus dados do YouTube: ",
    },
    h310: "3.10 Inteligência artificial: fornecedores e ausência de treino",
    ai: {
      lead: "Algumas funções do Aevia Inbox recorrem a fornecedores de inteligência artificial. Cada um recebe apenas os dados necessários à função que utiliza:",
      items: [
        "Anthropic (API Claude): redação das respostas do agente, filtragem de segurança das mensagens recebidas, extração do texto dos documentos importados para a sua base de conhecimento",
        "OpenAI: transcrição das mensagens de voz, indexação da sua base de conhecimento e análise das conversas para os seus relatórios",
        "Google (API Gemini): agente de voz em direto, que trata o áudio das chamadas, e síntese de voz",
        "Groq: geração de conteúdos e respostas automáticas de alguns agentes",
        "ElevenLabs: leitura em voz alta dos seus textos e criação de uma voz personalizada, se utilizar estas funções",
      ],
      noTraining: "A Aevia nunca utiliza os dados recebidos das plataformas ligadas (Google, Meta, TikTok, Shopify, Amazon, Mercado Libre, LinkedIn, Microsoft) nem os dos comerciantes para treinar ou melhorar um modelo de inteligência artificial, próprio ou de terceiros. Estes dados só são transmitidos a um fornecedor de IA para executar a função pedida, e não são usados para publicidade nem para definição de perfis. As condições das API da Anthropic e da OpenAI excluem a utilização dos dados enviados para treinar os seus modelos.",
    },
    h311: "3.11 TikTok",
    tiktok: {
      intro: "Se ligar uma conta TikTok no Aevia Inbox (ligação facultativa, iniciada por si na página Integrações), a Aevia utiliza o TikTok Login Kit e a API de publicação de conteúdos do TikTok, com a autorização que concede no ecrã de consentimento do TikTok.",
      dataLead: "Dados do TikTok a que acedemos e que conservamos:",
      dataItems: [
        "O identificador da sua conta TikTok (open_id)",
        "O seu nome de apresentação e o seu avatar, lidos no momento da ligação para mostrar a conta ligada",
        "Os tokens de acesso emitidos pelo TikTok, conservados cifrados",
      ],
      content: "Conteúdos enviados ao TikTok: apenas os vídeos que decide enviar a partir da Aevia. Cada vídeo chega como rascunho à caixa de entrada TikTok do criador, que define a legenda e a visibilidade e o publica ele próprio na aplicação TikTok. A Aevia não publica diretamente na sua conta.",
      use: "Estes dados servem apenas para mostrar a conta ligada e enviar os vídeos que escolheu. Não são vendidos nem utilizados para publicidade, definição de perfis ou treino de modelos de IA.",
      revoke: "Quando desliga o TikTok no Aevia Inbox (Definições > Integrações), pedimos ao TikTok que revogue o token de acesso e apagamos de imediato os nossos tokens, bem como o identificador, o nome e o avatar da conta. Também pode retirar o acesso da Aevia nas definições de permissões de aplicações da sua conta TikTok.",
      privacyPre: "Os dados que o TikTok trata do seu lado regem-se pela ",
      privacyLabel: "Política de Privacidade do TikTok",
    },
    h312: "3.12 Shopify (a aplicação Aevia para lojas)",
    shopify: {
      intro: "Se instalar a aplicação Aevia na sua loja Shopify, é o comerciante quem ativa a integração. A Aevia atua então como subcontratante por sua conta.",
      services: "Serviço prestado: um agente de conversa na sua loja, que responde às perguntas dos seus clientes sobre as encomendas (seguimento, estado), os seus produtos e as suas políticas (devoluções, envios), e passa a um membro da sua equipa o que não consegue tratar. O agente nunca reembolsa, cancela nem altera uma encomenda.",
      dataLead: "Dados da loja que lemos, apenas em leitura e dentro das autorizações que concede na instalação:",
      dataItems: [
        "As encomendas, lidas a pedido a partir do seu número, depois de verificar que o e-mail ou o telefone indicado pelo cliente corresponde ao da encomenda",
        "O identificador, o e-mail e o telefone do cliente em causa, para um único fim: o apoio ao cliente",
        "Os produtos, os stocks e as políticas da loja, para responder às perguntas habituais",
        "As conversas e contactos do chat da sua loja, que gere na Aevia como os dos seus outros canais",
      ],
      use: "Estes dados servem apenas para prestar este serviço à sua loja. Nunca são vendidos nem utilizados para publicidade, marketing ou treino de modelos de IA. Fora das conversas do chat, nenhum dado de clientes Shopify é armazenado de forma duradoura: as encomendas são lidas no momento da pergunta.",
      transfers: "Transferências: os factos necessários à resposta (por exemplo, o estado de uma encomenda) são transmitidos ao nosso fornecedor de IA (ponto 3.10); os dados são alojados pelos nossos subcontratantes indicados na secção 6, vinculados por contrato, com uma base de dados situada na União Europeia. Nenhum outro terceiro tem acesso.",
      noContact: "A Aevia nunca contacta por iniciativa própria os clientes da sua loja: o agente responde apenas às pessoas que lhe escrevem. Qualquer outro envio aos seus clientes cabe a si, com base no consentimento que obteve deles.",
      deletion: "Eliminação: ao desinstalar a aplicação, o token de acesso à sua loja é apagado de imediato. A Shopify envia-nos depois, 48 horas após a desinstalação, um pedido de eliminação (webhook shop/redact): assim que o recebemos, apagamos as encomendas e produtos Shopify registados, a configuração da integração e as conversas, contactos e ficheiros do chat da loja. Única exceção: se esse chat servir também outro site que mantém na Aevia, as suas conversas ficam na sua conta Aevia; pode apagá-las ou pedir-nos a sua eliminação. Os pedidos de eliminação dos seus clientes transmitidos pela Shopify (customers/redact) apagam as encomendas, contactos, conversas e mensagens deles registados na sua conta.",
      contact: "Para qualquer questão sobre os dados da sua loja: ",
    },
    h313: "3.13 Amazon e Mercado Libre",
    marketplaces: {
      intro: "Essas duas integrações são opcionais, independentes uma da outra e estão em preparação: os aplicativos ainda não foram enviados à Amazon nem ao Mercado Libre. O que segue descreve o que o código da Aevia lê quando um vendedor as conecta.",
      amazon: {
        titre: "Amazon (Selling Partner API)",
        intro: "Se você conectar sua conta de vendedor Amazon, a Aevia lê, com a sua autorização:",
        dataItems: [
          "Seu catálogo: SKU, título, preço da oferta e o estoque que você mesmo envia (o estoque confiado à Amazon, FBA, não é lido)",
          "Seus pedidos dos últimos 30 dias: número, data, status, itens, quantidades e valores",
        ],
        points: [
          "Nenhum dado pessoal do comprador: a Aevia não pede acesso aos dados pessoais restritos da Amazon. Nome, endereço, telefone e e-mail do comprador não são lidos.",
          "Nenhuma mensagem do comprador pela API: a Amazon não permite lê-las. Se você encaminhar, a partir do Seller Central, as mensagens dos seus compradores para a caixa de e-mail conectada à Aevia, elas chegam como e-mails (texto da mensagem e endereço de retransmissão da Amazon) e são guardadas como os outros e-mails dessa caixa.",
          "Nenhuma resposta automática: o agente de IA da Aevia nunca responde sozinho a uma mensagem vinda da Amazon; quem responde é você. Antes do envio para a retransmissão da Amazon, links externos, endereços de e-mail e números de telefone são retirados, como exigem as regras da Amazon.",
          "Esses dados servem apenas para mostrar seu catálogo e seus pedidos na Aevia. Nunca são usados para marketing ou publicidade, nem para segmentar os clientes da Amazon, nem agregados entre vendedores: os dados de cada vendedor ficam isolados na própria conta Aevia.",
        ],
      },
      mercadoLibre: {
        titre: "Mercado Libre",
        intro: "Se você conectar sua conta de vendedor Mercado Libre, a Aevia lê, com a sua autorização:",
        dataItems: [
          "Seus anúncios: título, preço, moeda, estoque disponível, condição e condições de envio",
          "As perguntas feitas nos seus anúncios antes da compra: texto, data e identificador numérico do comprador no Mercado Libre",
          "As mensagens de pós-venda trocadas com o comprador no fio da venda, e seu identificador numérico",
          "Seus pedidos dos últimos 30 dias: número, data, status, itens, quantidades e valores",
          "As reclamações abertas por um comprador: motivo, etapa e status",
        ],
        points: [
          "A Aevia não lê nome, endereço, telefone nem e-mail do comprador: ele só é conhecido pelo identificador numérico no Mercado Libre.",
          "Respostas da IA desativadas por padrão. Se você as ativar, o agente responde às perguntas e mensagens a partir das informações do seu anúncio lidas no momento da pergunta, com os provedores de IA do item 3.10. Reclamações, reembolsos e devoluções são sempre transmitidos a uma pessoa: o agente nunca responde a elas.",
          "Esses dados servem apenas para responder aos seus compradores e acompanhar os pedidos. Nunca são usados para marketing ou publicidade, nem para segmentar os clientes do Mercado Libre, nem agregados entre vendedores: os dados de cada vendedor ficam isolados na própria conta Aevia.",
        ],
      },
      sharing: "Partilha: apenas com os subcontratantes necessários ao serviço (alojamento, base de dados, fornecedor de IA), indicados no ponto 3.10 e na secção 6 e vinculados por contrato. Nenhuma venda, nenhum outro destinatário.",
      deletion: "Eliminação: os dados dos compradores são conservados na sua conta Aevia enquanto utilizar a integração. O vendedor, ou qualquer comprador em causa, pode pedir a sua eliminação a qualquer momento através de privacy@aevia.services; efetuamo-la no prazo indicado na secção 8.",
    },
    h314: "3.14 LinkedIn e Microsoft",
    linkedinMicrosoft: {
      items: [
        "LinkedIn: se ligar o LinkedIn, a Aevia recebe o seu identificador, o seu nome, o seu endereço de e-mail e a sua fotografia de perfil, bem como a autorização para publicar em seu nome as publicações que cria na Aevia",
        "Microsoft: se ligar uma caixa de correio Outlook ou Microsoft 365, a Aevia recebe um acesso a essa caixa (token conservado cifrado) para ler os seus e-mails recebidos e enviar as suas respostas a partir do Aevia Inbox",
        "Estes dados servem apenas para essas funções: nunca são vendidos nem utilizados para publicidade, definição de perfis ou treino de modelos de IA",
        "Eliminação: mediante simples pedido para privacy@aevia.services, eliminamos os dados recebidos do LinkedIn ou da Microsoft (tokens, perfil, e-mails sincronizados) sem esperar pelo fim do seu contrato; ao encerrar a sua conta Aevia, o mesmo pedido abrange todos os dados recebidos da Microsoft. Também pode retirar o acesso da Aevia a qualquer momento nas definições da sua conta LinkedIn ou Microsoft",
      ],
    },
  },
  s4: {
    heading: '4. Bases jurídicas dos tratamentos (RGPD Art. 6)',
    bases: [
      { title: 'Art. 6.1.b — Execução do contrato', desc: 'Tratamento dos dados de conta, assinaturas, faturação e prestação dos serviços (Inbox, Launch, Security). Sem estes dados, não podemos prestar-lhe os serviços contratados.' },
      { title: 'Art. 6.1.c — Obrigação legal', desc: 'Conservação dos dados de faturação (10 anos em conformidade com o Código Comercial francês), luta contra a fraude, obrigações fiscais.' },
      { title: 'Art. 6.1.f — Interesse legítimo', desc: 'Melhoria dos nossos serviços, segurança técnica das nossas infraestruturas, deteção de comportamentos abusivos, estatísticas de utilização agregadas.' },
      { title: 'Art. 6.1.a — Consentimento', desc: 'Envio de comunicações de marketing e newsletters. Pode retirar o seu consentimento a qualquer momento através do link de cancelamento presente em cada e-mail.' },
      { title: "Art. 6.1.a e 6.1.f — Medição da nossa própria publicidade (Aevia Inbox)", desc: "Os nossos servidores comunicam à Meta, à OpenAI e à Google três etapas do seu percurso na Aevia Inbox (pedido de acesso antecipado, criação de conta, primeiro pagamento de uma subscrição), com o seu endereço de e-mail cifrado por hash, para medir as nossas próprias campanhas. No Espaço Económico Europeu, no Reino Unido e na Suíça: apenas com o seu consentimento («Aceitar» no banner de cookies da Inbox). Noutros locais, se não tiver feito nenhuma escolha: interesse legítimo, apenas o e-mail e o identificador de conta cifrados por hash, sem endereço IP nem dados do navegador. Se recusar, nada é enviado." },
    ],
  },
  s5: {
    heading: '5. Prazos de conservação dos dados',
    colCat: 'Categoria de dados',
    colDur: 'Prazo de conservação',
    rows: [
      ['Dados de conta (ativa)', 'Duração da relação contratual'],
      ['Dados de conta (após rescisão)', '3 anos (prescrição comercial)'],
      ['Dados de faturação e contratos', '10 anos (obrigação legal)'],
      ['Conversas do Inbox', 'Duração da assinatura + 6 meses'],
      ['Resultados de auditorias AeviaSecurity', '12 meses a contar da auditoria'],
      ['Dados de site gerado (AeviaLaunch)', 'Entrega + 6 meses (suporte)'],
      ['Registos técnicos', '90 dias'],
      ['Dados de prospeção (consentimento)', '3 anos a contar do último contacto'],
      ["Dados do YouTube (canal ligado, vídeos enviados)", "Até o canal ser desligado e, depois, eliminação em 7 dias de calendário (30 dias se o acesso for retirado na conta Google)"],
    ],
  },
  s6: {
    heading: '6. Destinatários dos dados e subcontratantes',
    lead: 'A Aevia nunca vende os seus dados pessoais a terceiros. Recorremos aos seguintes fornecedores, cada um vinculado por garantias contratuais conformes com o RGPD:',
    processors: [
      { name: 'Stripe, Inc.', tag: 'Pagamentos', desc: 'Tratamento de todos os pagamentos com cartão e gestão das assinaturas recorrentes. A Stripe possui a certificação PCI DSS de nível 1.', transfer: 'Transferência internacional: Estados Unidos — a Stripe adere às Cláusulas Contratuais-Tipo (CCT) da Comissão Europeia.', href: 'https://stripe.com/privacy', linkLabel: 'Política de privacidade da Stripe' },
      { name: 'Anthropic, PBC', tag: "IA — Inbox e Security", desc: "No Aevia Inbox, a API Claude redige respostas do agente e analisa determinadas mensagens recebidas (filtragem de segurança). No Aevia Security, redige o relatório de auditoria a partir do domínio auditado e dos resultados técnicos. Os dados enviados para a API da Anthropic não são utilizados para treinar os modelos (em conformidade com o nosso acordo de API comercial).", transfer: 'Transferência internacional: Estados Unidos — a Anthropic está sujeita às CCT e a garantias equivalentes.', href: 'https://www.anthropic.com/privacy', linkLabel: 'Política de privacidade da Anthropic' },
      { name: 'Railway Corp.', tag: 'Alojamento back-end', desc: 'Alojamento dos servidores back-end (API NestJS, serviço de voz, API do Aevia Security), execução dos tratamentos da aplicação e das tarefas agendadas. A infraestrutura de cálculo está localizada na União Europeia, nos Países Baixos (região europe-west4 da Railway, centro de dados de Amsterdã). O banco de dados do Aevia Security (PostgreSQL) também fica lá; o do Aevia Inbox fica na Neon, abaixo.', transfer: 'Transferência internacional: a Railway Corp. está estabelecida nos Estados Unidos — qualquer acesso a partir dos Estados Unidos é enquadrado pelas Cláusulas Contratuais-Tipo (CCT) da Comissão Europeia.', href: 'https://railway.app/legal/privacy', linkLabel: 'Política de privacidade da Railway' },
      { name: 'Neon, Inc.', tag: 'Base de dados', desc: 'Base de dados PostgreSQL gerida onde são armazenados os dados da aplicação (contas, conversas, contactos, histórico de mensagens). Os dados são alojados na União Europeia (região de Frankfurt, Alemanha).', transfer: 'Localização: União Europeia — sem transferência para fora da UE para a base de dados principal.', href: 'https://neon.tech/privacy-policy', linkLabel: 'Política de privacidade da Neon' },
      { name: 'Upstash, Inc.', tag: 'Cache / fila', desc: 'Cache e fila de mensagens efémera (Redis) que acelera o tratamento das conversas. Os dados são conservados apenas de forma transitória, durante o tratamento.', transfer: 'Transferência internacional: fora da União Europeia — enquadrada pelas Cláusulas Contratuais-Tipo (CCT).', href: 'https://upstash.com/trust/privacy.pdf', linkLabel: 'Política de privacidade da Upstash' },
      { name: 'Groq, Inc.', tag: "IA — Inbox, Launch e Security", desc: "Inferência de modelos de linguagem para as respostas automáticas dos agentes do Aevia Inbox (tratamento do texto das mensagens recebidas). Os dados enviados para a API da Groq não são utilizados para treinar modelos. A Groq serve também de recurso alternativo para redigir os textos de um site Aevia Launch (respostas do formulário de criação) e o relatório de auditoria do Aevia Security (domínio auditado e resultados técnicos).", transfer: 'Transferência internacional: Estados Unidos — enquadrada pelas Cláusulas Contratuais-Tipo (CCT).', href: 'https://groq.com/privacy-policy/', linkLabel: 'Política de privacidade da Groq' },
      { name: 'OpenAI', tag: 'IA — Aevia Inbox', desc: 'Transcrição das mensagens de voz, indexação da base de conhecimento e análise das conversas para os relatórios do Aevia Inbox, quando estas funções são utilizadas. Os dados enviados à API da OpenAI não são utilizados para treinar os seus modelos.', transfer: 'Transferência internacional: Estados Unidos — enquadrada por Cláusulas Contratuais-Tipo (CCT).', href: 'https://openai.com/policies/privacy-policy/', linkLabel: 'Política de privacidade da OpenAI' },
      { name: 'Google LLC — API Gemini', tag: "IA — Inbox, Launch e Security", desc: "Agente de voz em direto do Aevia Inbox, que trata o áudio das chamadas, e síntese de voz. Redação dos textos de um site Aevia Launch a partir das respostas do formulário de criação e, como recurso alternativo, do relatório de auditoria do Aevia Security (domínio auditado e resultados técnicos).", transfer: 'Transferência internacional: Estados Unidos — a Google opera ao abrigo de Cláusulas Contratuais-Tipo (CCT).', href: 'https://policies.google.com/privacy', linkLabel: 'Política de privacidade da Google' },
      { name: 'Vercel, Inc.', tag: 'CDN / Front-end', desc: 'Alojamento e distribuição das interfaces front-end (Next.js). A Vercel atua como rede de distribuição de conteúdos (CDN) com nós de cache em todo o mundo.', transfer: 'Transferência internacional: Estados Unidos — a Vercel cumpre as CCT.', href: 'https://vercel.com/legal/privacy-policy', linkLabel: 'Política de privacidade da Vercel' },
      { name: 'Meta Platforms, Inc.', tag: 'API — Aevia Inbox', desc: 'Acesso às APIs do WhatsApp Business, Instagram Messaging e Facebook Messenger para receber e enviar mensagens no Aevia Inbox. As mensagens transitam pela infraestrutura da Meta antes de chegarem aos nossos servidores.', transfer: 'Transferência internacional: Estados Unidos — a Meta opera sob as CCT europeias.', href: 'https://www.facebook.com/privacy/policy', linkLabel: 'Política de privacidade da Meta' },
      { name: "Twilio Inc.", tag: "Telefonia — Aevia Inbox", desc: "Números de telefone da linha de IA do Aevia Inbox, encaminhamento das chamadas para o agente de voz e envio de SMS de confirmação. A Twilio trata o número de quem liga e o áudio da chamada durante o encaminhamento.", transfer: "Transferência internacional: Estados Unidos — enquadrada pelas Cláusulas Contratuais-Tipo (CCT).", href: "https://www.twilio.com/legal/privacy", linkLabel: "Política de privacidade da Twilio" },
      { name: "Deepgram, Inc.", tag: "IA de voz — Aevia Inbox", desc: "Reconhecimento de fala (transcrição do áudio de quem liga) para uma parte das chamadas da linha de IA do Aevia Inbox.", transfer: "Transferência internacional: Estados Unidos — enquadrada pelas Cláusulas Contratuais-Tipo (CCT).", href: "https://deepgram.com/privacy", linkLabel: "Política de privacidade da Deepgram" },
      { name: "Eleven Labs Inc. (ElevenLabs)", tag: "IA de voz — Aevia Inbox", desc: "Síntese de voz: leitura em voz alta dos textos que envia e voz alternativa do agente telefónico. Se criar uma voz personalizada, a ElevenLabs recebe também a amostra de voz que fornecer.", transfer: "Transferência internacional: Estados Unidos — enquadrada pelas Cláusulas Contratuais-Tipo (CCT).", href: "https://elevenlabs.io/privacy-policy", linkLabel: "Política de privacidade da ElevenLabs" },
      { name: "Daily (Daily.co)", tag: "Chamadas de demonstração", desc: "Chamadas feitas a partir do navegador para experimentar o agente de voz: a Daily transporta o áudio da chamada e recebe o endereço IP e os dados técnicos da ligação.", transfer: "Transferência internacional: Estados Unidos — a Daily declara aderir ao Data Privacy Framework UE–EUA.", href: "https://www.daily.co/legal/privacy/", linkLabel: "Política de privacidade da Daily" },
      { name: "Plus Five Five, Inc. (Resend)", tag: "E-mails transacionais", desc: "Envio dos e-mails de serviço (confirmações, alertas, respostas a formulários) do Aevia Inbox, Launch, Security e deste site: nome, endereço de e-mail e conteúdo da mensagem.", transfer: "Transferência internacional: Estados Unidos — enquadrada pelas Cláusulas Contratuais-Tipo (CCT).", href: "https://resend.com/legal/privacy-policy", linkLabel: "Política de privacidade da Resend" },
      { name: "Cloudflare, Inc.", tag: "Rede / segurança", desc: "DNS do domínio aevia.services e intermediário de rede (proxy) à frente da API do Aevia Inbox (inbox-api.aevia.services): os pedidos aos nossos servidores, com o endereço IP e os dados técnicos da ligação, passam pela sua rede, que os protege contra ataques. A Cloudflare armazena também os ficheiros carregados no Aevia Inbox e as cópias de segurança cifradas da sua base de dados (serviço R2), e verifica que os formulários de início de sessão e de registo não são preenchidos por um robô (Turnstile).", transfer: "Transferência internacional: rede mundial, empresa estabelecida nos Estados Unidos — enquadrada pelas Cláusulas Contratuais-Tipo (CCT).", href: "https://www.cloudflare.com/privacypolicy/", linkLabel: "Política de privacidade da Cloudflare" },
      { name: "Functional Software, Inc. (Sentry)", tag: "Monitorização de erros", desc: "Comunicação dos erros técnicos dos servidores do Aevia Inbox: endereço pedido, mensagem de erro e contexto técnico. Os cabeçalhos de autenticação e os cookies são removidos antes do envio.", transfer: "Transferência internacional: Estados Unidos — enquadrada pelas Cláusulas Contratuais-Tipo (CCT).", href: "https://sentry.io/privacy/", linkLabel: "Política de privacidade da Sentry" },
      { name: 'Google LLC', tag: 'Autenticação (Google Sign-In)', desc: 'Serviço de autenticação «Iniciar sessão com o Google» (Google OAuth 2.0). Quando o utiliza, recebemos o seu e-mail, o seu nome e a sua foto de perfil para criar e proteger a sua conta Aevia única. O simples início de sessão não solicita nenhuma autorização sensível; as autorizações solicitadas quando liga um serviço Google no Aevia Inbox (Calendar, Analytics, Search Console, Drive, YouTube) estão detalhadas nos pontos 3.8 e 3.9. A utilização dos dados respeita a Google API Services User Data Policy (Limited Use).', transfer: 'Transferência internacional: Estados Unidos — o Google opera sob Cláusulas Contratuais-Tipo (CCT).', href: 'https://policies.google.com/privacy', linkLabel: 'Política de privacidade da Google' },
      { name: 'Google Analytics 4 — Google Ireland Ltd', tag: 'Estatísticas', desc: 'Medição de audiência. A tag só é carregada após a sua aceitação explícita do banner: se recusar, nenhum cookie de medição é colocado e nada é transmitido ao Google. Se aceitar, os cookies _ga e _ga_* são colocados durante 13 meses e os dados podem ser tratados fora da União Europeia pela Google LLC, com base no Data Privacy Framework. A anonimização de IP está ativada.', transfer: '', href: 'https://policies.google.com/privacy', linkLabel: 'Política de privacidade da Google' },
      { name: "Meta, OpenAI e Google (Google Ads)", tag: "Medição publicitária — Aevia Inbox", desc: "Destinatários das comunicações de conversão descritas na secção 4 (API de Conversões da Meta, API de Conversões do ChatGPT Ads, Google Ads): e-mail e identificador de conta cifrados por hash (SHA-256), país e, no primeiro pagamento, o montante e a moeda; endereço IP e dados do navegador apenas se aceitou o banner. Estas plataformas publicitárias tratam estes dados segundo as suas próprias políticas de privacidade.", transfer: "Transferência internacional: nomeadamente para os Estados Unidos, segundo as condições de cada plataforma.", href: "https://inbox.aevia.services/pt/legal/privacy#aevia-ads-conversions", linkLabel: "Detalhe e oposição — política de privacidade da Aevia Inbox" },
    ],
  },
  s7: {
    heading: '7. Transferências de dados para fora da União Europeia',
    p1a: 'Alguns dos nossos subcontratantes (Stripe, Anthropic, OpenAI, Google, Groq, Railway, Upstash, Vercel, Meta, Twilio, Deepgram, ElevenLabs, Resend, Cloudflare, Sentry) estão estabelecidos nos Estados Unidos. Estas transferências são enquadradas por ',
    p1cct: 'Cláusulas Contratuais-Tipo (CCT)',
    p1b: " adotadas pela Comissão Europeia em conformidade com o artigo 46.º do RGPD, garantindo um nível de proteção equivalente ao oferecido no Espaço Económico Europeu. A nossa base de dados principal (Neon), por outro lado, está alojada na União Europeia (Frankfurt), sem transferência para fora da UE. Os dados de medição publicitária enviados à Meta, à OpenAI e à Google (secção 4) podem também ser tratados nos Estados Unidos por essas plataformas, segundo as suas próprias condições. A Daily, também estabelecida nos Estados Unidos, declara aderir ao Data Privacy Framework.",
    p2a: 'Para obter uma cópia das garantias implementadas ou mais informações sobre estas transferências, pode contactar-nos em privacy@aevia.services.',
  },
  s8: {
    heading: '8. Os seus direitos sobre os seus dados pessoais',
    lead: 'Em conformidade com o RGPD (artigos 15.º a 22.º), dispõe dos seguintes direitos sobre os seus dados pessoais:',
    rights: [
      { title: 'Direito de acesso (Art. 15.º)', desc: 'Obter uma cópia de todos os dados pessoais que detemos sobre si.' },
      { title: 'Direito de retificação (Art. 16.º)', desc: 'Fazer corrigir dados inexatos ou completar dados incompletos.' },
      { title: 'Direito ao apagamento (Art. 17.º)', desc: 'Solicitar a eliminação dos seus dados, sob reserva das nossas obrigações legais de conservação.' },
      { title: 'Direito à portabilidade (Art. 20.º)', desc: 'Receber os seus dados num formato estruturado e legível por máquina para os transferir.' },
      { title: 'Direito de oposição (Art. 21.º)', desc: 'Opor-se ao tratamento baseado no interesse legítimo ou para fins de prospeção.' },
      { title: 'Direito à limitação (Art. 18.º)', desc: 'Solicitar a suspensão temporária do tratamento dos seus dados em determinados casos.' },
    ],
    exerciseTitle: 'Como exercer os seus direitos',
    exerciseP1a: 'Envie o seu pedido por e-mail para privacy@aevia.services, indicando o seu nome, o endereço de e-mail associado à sua conta e a natureza do seu pedido. Responderemos no prazo de ',
    exerciseP1b: 'um mês',
    exerciseP1c: ' a contar da receção (prorrogável para 3 meses no caso de pedidos complexos, com notificação).',
    complaintA: 'Se considerar que os seus direitos não são respeitados, tem o direito de apresentar uma reclamação junto da ',
    complaintCnil: 'Autoridade Francesa de Proteção de Dados (CNIL)',
    complaintB: ' — 3 Place de Fontenoy, 75007 Paris — www.cnil.fr.',
    metaDeletion: {
      heading: 'Eliminar os seus dados recebidos do Facebook ou do Instagram',
      lead: "Qualquer pessoa, cliente da Aevia ou não (por exemplo, porque escreveu a um comerciante que utiliza o Aevia Inbox), pode pedir a eliminação dos dados que a Aevia detém a partir da sua conta Facebook ou Instagram:",
      steps: [
        "A partir do Facebook ou do Instagram: Definições › Aplicações e sites › Aevia › Remover, pedindo a eliminação dos dados. A Meta transmite-nos então um pedido assinado, cuja assinatura verificamos antes de qualquer ação.",
        "O que é apagado: os tokens de acesso e o acesso às Páginas e contas ligadas são revogados; os perfis e identificadores associados ao seu identificador Meta são apagados; o conteúdo das suas conversas do Facebook e do Instagram com os comerciantes que utilizam a Aevia é esvaziado, e a ficha de contacto é anonimizada se não tiver nenhum outro canal.",
        "Remoção da aplicação sem pedido de eliminação: apenas os acessos e os tokens são revogados; as suas conversas são conservadas.",
      ],
      statusPre: 'Acompanhamento: a Meta entrega-lhe um código de confirmação e uma ligação para a nossa página de acompanhamento, ',
      statusUrl: 'https://inbox.aevia.services/pt/data-deletion',
      statusPost: ', que indica o estado do pedido (recebido, concluído, retoma manual) a partir desse código, sem mostrar nenhum dado pessoal.',
      emailPre: 'Também pode fazer o pedido por e-mail, indicando se possível o seu código de confirmação: ',
    },
  },
  s9: {
    heading: '9. Acordo de tratamento de dados (DPA)',
    p1a: 'Se utilizar o Aevia Inbox num contexto profissional e transmitir dados dos seus próprios clientes, pode solicitar-nos a assinatura de um ',
    p1strong: 'Acordo de Tratamento de Dados (Data Processing Agreement — DPA)',
    p1b: ' conforme ao artigo 28.º do RGPD, que formaliza as nossas obrigações recíprocas enquanto responsável pelo tratamento (o cliente) e subcontratante (Aevia).',
    p2a: 'Para obter um DPA, contacte-nos em privacy@aevia.services com o assunto ',
    p2subject: '«Pedido de DPA»',
  },
  s10: {
    heading: '10. Cookies e rastreadores',
    p1: 'Os nossos sites utilizam um número limitado de cookies. Os cookies estritamente necessários ao funcionamento do serviço (autenticação, sessão) não requerem o seu consentimento. Os cookies de medição de audiência (Google Analytics 4) não beneficiam de qualquer isenção: só são colocados após a sua aceitação explícita, e recusar não retira nada ao serviço.',
    p2a: 'Para saber mais, consulte a nossa ',
    p2link: 'Política de Cookies',
  },
  s11: {
    heading: '11. Segurança dos dados',
    lead: 'A Aevia aplica medidas técnicas e organizativas adequadas para proteger os seus dados contra qualquer acesso não autorizado, perda, destruição ou divulgação, nomeadamente:',
    items: ['Cifragem das comunicações via TLS 1.2+ (HTTPS)', 'Hash das palavras-passe (bcrypt)', 'Autenticação por JWT com expiração de sessão', 'Isolamento dos dados por conta (multi-tenant estrito)', 'Cópias de segurança cifradas da base de dados', 'Acesso aos dados de produção restrito aos administradores', 'Registo dos acessos aos dados sensíveis'],
  },
  s12: {
    heading: '12. Alterações à presente política',
    text: 'Podemos atualizar esta Política de Privacidade a qualquer momento para refletir alterações nas nossas práticas ou na regulamentação aplicável. Em caso de alteração substancial, notificá-lo-emos por e-mail para o endereço associado à sua conta pelo menos 30 dias antes da entrada em vigor das alterações. A data da última atualização é indicada no início deste documento. A continuação da utilização dos nossos serviços após a notificação constitui a aceitação das alterações.',
  },
  s13: {
    heading: '13. Contacto',
    title: 'Para qualquer questão relativa a esta política:',
    emailLabel: 'E-mail',
    generalLabel: 'E-mail geral',
    controllerLabel: 'Responsável pelo tratamento',
    controllerValue: 'Valentin Milliand — Aevia, França',
  },
  disclaimer: 'Este documento é publicado a título informativo e constitui a política de privacidade efetiva da Aevia. Para qualquer questão específica da sua situação, consulte um advogado ou perito jurídico qualificado em direito de proteção de dados pessoais.',
};

export const PRIVACY_CONTENT: Record<string, PrivacyContent> = { fr, en, es, de, pt };
