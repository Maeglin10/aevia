// Full translations of the Terms of Service (CGU/CGV). Rendered by page.tsx via
// useLocale(). FR is the authoritative source; en/es/de/pt are faithful legal
// translations so the terms are readable to every visitor (RGPD art. 12 spirit).

export interface Row3 {
  a: string;
  b: string;
  c: string;
}

export interface TermsContent {
  lastUpdated: string;
  title: string;
  intro: string;
  s1: {
    heading: string;
    entity: string;
    directorLabel: string;
    sirenLabel: string;
    sirenValue: string;
    vatLabel: string;
    vatValue: string;
    countryLabel: string;
    country: string;
    addressLabel: string;
    address: string;
    contactLabel: string;
    siteLabel: string;
    b2b: string;
  };
  s2: {
    heading: string;
    h21: string; p21: string; items21: string[]; note21: string;
    h22: string; p22: string; items22: string[]; note22Strong: string; note22: string;
    h23: string; p23: string; items23: string[]; note23Strong: string; note23: string;
  };
  s3: { heading: string; lead: string; items: string[]; tail: string };
  s4: {
    heading: string;
    h41: string;
    inboxTitle: string; inboxCols: Row3; inboxRows: Row3[]; inboxNote: string;
    launchTitle: string; launchCols: Row3; launchRows: Row3[];
    secTitle: string; secLead: string; secColsFree: string; secCols: Row3; secRows: Row3[];
    h42: string; p42: string; items42: string[];
    h43: string; p43: string;
  };
  s5: {
    heading: string;
    h51: string; p51a: string; p51strong: string; p51b: string; p51contactA: string; p51contactB: string;
    waiverStrong: string; waiver: string;
    h52: string; p52: string; items52: string[];
    h53: string; p53: string; items53: string[];
  };
  s6: {
    heading: string; lead: string; items: string[];
    // Clause exigée par les YouTube API Services Developer Policies (III.A.1) : lien visible
    // vers les Conditions d'utilisation de YouTube, et acceptation de celles-ci.
    youtube: { pre: string; label: string; mid: string; privacyLabel: string; post: string };
  };
  s7: { heading: string; lead: string; items: string[]; note: string };
  s8: {
    heading: string;
    h81: string; p81: string;
    h82: string; p82: string;
    h83: string; p83: string; items83: string[];
  };
  s9: { heading: string; lead: string; items: string[]; tail: string };
  s10: { heading: string; lead: string; cards: { title: string; desc: string }[] };
  s11: {
    heading: string;
    h111: string; p111a: string; p111b: string;
    h112: string; p112: string; items112: string[]; tail112: string;
  };
  s12: { heading: string; text: string };
  s13: { heading: string; text: string };
  s14: { heading: string; p1a: string; p1law: string; p2: string; p3a: string; p3courts: string; p3b: string; p4: string };
  s15: { heading: string; title: string; emailLabel: string; editorLabel: string; editorValue: string; privacyLabel: string; cookiesLabel: string };
  disclaimer: string;
}

const fr: TermsContent = {
  lastUpdated: 'Dernière mise à jour : 10 décembre 2026',
  title: "Conditions Générales d'Utilisation et de Vente",
  intro:
    "Les présentes Conditions Générales d'Utilisation et de Vente (CGU/CGV) régissent l'accès et l'utilisation des services proposés par Aevia ainsi que les relations commerciales entre Aevia et ses clients. En accédant à nos services, vous acceptez sans réserve les présentes conditions.",
  s1: {
    heading: '1. Éditeur des services',
    entity: 'entrepreneur individuel (auto-entrepreneur)',
    directorLabel: 'Directeur de la publication',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — RCS de Bourg-en-Bresse',
    vatLabel: 'TVA',
    vatValue: 'TVA non applicable, art. 293 B du CGI',
    countryLabel: "Pays d'établissement",
    country: 'France',
    addressLabel: 'Adresse',
    address: 'Adresse du siège social communiquée sur demande à valentinmilliand@aevia.services',
    contactLabel: 'Contact',
    siteLabel: 'Site principal',
    b2b: "Aevia édite des services numériques exclusivement à destination d'une clientèle professionnelle (B2B). Les présentes CGU/CGV sont conclues entre Aevia et toute personne physique ou morale agissant dans le cadre de son activité professionnelle (ci-après le « Client »). La réglementation applicable aux consommateurs (notamment certaines dispositions du Code de la consommation) peut néanmoins s'appliquer si le Client est une personne physique utilisant les services à des fins non strictement professionnelles.",
  },
  s2: {
    heading: '2. Description des services',
    h21: '2.1 Aevia Inbox — CRM multi-canal',
    p21: "Aevia Inbox (inbox.aevia.services) est une plateforme SaaS de gestion de la relation client permettant aux entreprises de centraliser et gérer leurs conversations provenant de WhatsApp, Instagram Messaging, Facebook Messenger et email dans une interface unique. Le service inclut :",
    items21: ['Boîte de réception unifiée multi-canal', 'Gestion des contacts et historique des conversations', 'Réponses automatisées assistées par IA', 'Tableau de bord analytique (volumes, performances, temps de réponse)', 'Gestion multi-utilisateurs selon le plan souscrit'],
    note21: "L'accès à WhatsApp Business API requiert une approbation préalable de Meta. Aevia accompagne le Client dans cette démarche mais ne peut garantir l'obtention de l'approbation, qui relève de la décision exclusive de Meta.",
    h22: '2.2 AeviaLaunch — Création de site web assistée par IA',
    p22: "AeviaLaunch (launch.aevia.services) est un service de création de sites web professionnel alliant génération de contenu par intelligence artificielle (Claude AI) et développement artisanal. Le service comprend :",
    items22: ['Génération automatique du contenu (textes, structure) à partir du formulaire renseigné par le Client', "Développement et personnalisation du site sur la base d'un template au choix", 'Déploiement et mise en ligne du site livrable', 'Maintenance mensuelle optionnelle (mises à jour techniques, support)'],
    note22Strong: 'Nature de la prestation : ',
    note22: "AeviaLaunch constitue une prestation de service en deux temps — une composante de création automatisée (IA) et une composante de prestation artisanale (développement, intégration, déploiement). L'aperçu personnalisé est immédiat ; le site est publié sous 2 à 4 heures ouvrées après réception du formulaire complet et du paiement (48 h maximum en cas de forte affluence).",
    h23: '2.3 AeviaSecurity — Audit de sécurité automatisé',
    p23: "AeviaSecurity (security.aevia.services) est une plateforme d'analyse automatisée de la sécurité des sites web. Le service effectue des audits portant sur :",
    items23: ['Validité et configuration des certificats SSL/TLS', 'Enregistrements DNS et configuration de sécurité email (SPF, DKIM, DMARC)', 'En-têtes de sécurité HTTP (CSP, HSTS, X-Frame-Options, etc.)', 'Performances de chargement (Core Web Vitals)', 'Score de sécurité global sur 100 avec recommandations'],
    note23Strong: 'Limitation importante : ',
    note23: "AeviaSecurity réalise des analyses non-intrusives de données publiques. Le service ne constitue pas un test d'intrusion (pentest) et ne garantit pas l'absence de vulnérabilité. Les résultats sont fournis à titre informatif et ne sauraient engager la responsabilité d'Aevia en cas de faille non détectée.",
  },
  s3: {
    heading: "3. Création de compte et conditions d'accès",
    lead: "L'accès aux services d'Aevia nécessite la création d'un compte. En créant un compte, le Client s'engage à :",
    items: ['Fournir des informations exactes, complètes et à jour', 'Maintenir la confidentialité de ses identifiants de connexion', 'Notifier immédiatement Aevia de tout accès non autorisé à son compte', "Ne pas créer plus d'un compte par entité juridique sans accord préalable", "Être âgé d'au moins 18 ans ou représenter légalement une personne morale"],
    tail: "Le Client est seul responsable des activités réalisées depuis son compte. Aevia ne saurait être tenu responsable des dommages résultant d'une utilisation non autorisée du compte du Client.",
  },
  s4: {
    heading: '4. Tarifs et conditions de paiement',
    h41: '4.1 Grilles tarifaires',
    inboxTitle: 'Aevia Inbox — Abonnement mensuel',
    inboxCols: { a: 'Plan', b: 'Tarif mensuel HT', c: 'Caractéristiques principales' },
    inboxRows: [
      { a: 'Starter', b: '79 €/mois', c: '1 canal, 1 utilisateur' },
      { a: 'Growth', b: '99 €/mois', c: 'Multi-canal, 3 utilisateurs, support prioritaire' },
      { a: 'Pro', b: '199 €/mois', c: 'IA activée, 5 utilisateurs' },
      { a: 'Business', b: '399 €/mois', c: 'Volumes élevés, utilisateurs étendus' },
      { a: 'Scale', b: '999 €/mois', c: 'Canaux illimités, utilisateurs illimités, SLA' },
    ],
    inboxNote: "Tarifs indicatifs pour le mode « messages ». Frais d'installation unique de 100 € HT. Le tarif final dépend du mode choisi (messages, voix ou combiné) ; la grille interactive détaillée figure sur la page tarifs.",
    launchTitle: 'AeviaLaunch — Paiement unique',
    launchCols: { a: 'Formule', b: 'Tarif', c: 'Inclus' },
    launchRows: [
      { a: 'Landing', b: '399 €', c: 'Page unique, déploiement, domaine assisté' },
      { a: 'Essentiel', b: '599 €', c: 'Site vitrine, 5 pages, déploiement' },
      { a: 'Pro', b: '899 €', c: 'Site complet, blog, formulaires, SEO de base' },
      { a: 'Premium', b: '1 499 €', c: 'E-commerce, intégrations, SEO avancé' },
      { a: 'Maintenance', b: '20 €/mois', c: 'Mises à jour, sauvegardes, support prioritaire' },
    ],
    secTitle: 'AeviaSecurity — Scan gratuit et forfaits correctifs à la carte',
    secLead: "L'audit de sécurité en ligne est gratuit et sans inscription. Les prestations correctives sont facturées à l'acte, au forfait (paiement unique), selon le périmètre :",
    secColsFree: '',
    secCols: { a: 'Prestation', b: 'Tarif HT (forfait unique)', c: 'Objet' },
    secRows: [
      { a: 'Scan de sécurité', b: 'Gratuit', c: 'Audit DNS, SSL et en-têtes en ligne, sans compte' },
      { a: 'Correctif SSL/TLS', b: '149 €', c: 'Mise en conformité SSL/TLS' },
      { a: 'En-têtes HTTP', b: '199 €', c: 'Durcissement des en-têtes de sécurité' },
      { a: 'SPF/DKIM/DMARC (DNS)', b: '349 €', c: 'Authentification e-mail et durcissement DNS' },
      { a: 'CSP', b: '499 €', c: 'Content-Security-Policy sur mesure' },
      { a: 'Core Web Vitals', b: '790 €', c: 'Optimisation des performances' },
      { a: 'Durcissement complet', b: '1 490 – 2 490 €', c: 'Pack de durcissement complet selon périmètre' },
    ],
    h42: '4.2 Modalités de paiement',
    p42: "L'ensemble des paiements est traité par Stripe, plateforme de paiement en ligne certifiée PCI DSS niveau 1. Les modes de paiement acceptés sont les cartes bancaires (Visa, Mastercard, American Express) et les prélèvements SEPA pour les abonnements récurrents.",
    items42: ['Abonnements (Inbox, maintenance Launch) : facturation mensuelle automatique à la date anniversaire de souscription', 'Paiements uniques (AeviaLaunch, forfaits correctifs AeviaSecurity) : paiement intégral requis avant le démarrage de la prestation', "Tous les tarifs sont indiqués en euros, nets de taxe : TVA non applicable, article 293 B du CGI (aucune TVA n'est facturée ni récupérable)", "En cas d'échec de prélèvement, Aevia se réserve le droit de suspendre l'accès au service après 7 jours sans régularisation"],
    h43: '4.3 Modification des tarifs',
    p43: "Aevia se réserve le droit de modifier ses tarifs. Toute modification tarifaire sera notifiée aux clients actifs par email au moins 30 jours avant son entrée en vigueur. Le Client dispose de ce délai pour résilier son abonnement sans frais s'il refuse les nouveaux tarifs.",
  },
  s5: {
    heading: '5. Droit de rétractation et politique de remboursement',
    h51: '5.1 Droit de rétractation légal',
    p51a: "Conformément aux articles L.221-18 et suivants du Code de la consommation (applicable aux personnes physiques n'agissant pas à titre strictement professionnel), vous disposez d'un ",
    p51strong: 'délai de 14 jours',
    p51b: " à compter de la souscription pour exercer votre droit de rétractation, sans avoir à justifier de motifs.",
    p51contactA: 'Pour exercer ce droit, contactez-nous à valentinmilliand@aevia.services avec l\'objet ',
    p51contactB: '« Exercice du droit de rétractation » en précisant votre nom et la date de souscription.',
    waiverStrong: 'Renonciation au droit de rétractation : ',
    waiver: "Conformément à l'article L.221-28 du Code de la consommation, en accédant au service avant l'expiration du délai de 14 jours, vous reconnaissez avoir expressément demandé l'exécution immédiate du contrat et renoncez à votre droit de rétractation pour la partie du service déjà fournie.",
    h52: '5.2 Politique de remboursement pour les abonnements',
    p52: "Pour l'abonnement Aevia Inbox :",
    items52: ['Dans les 14 premiers jours suivant la première souscription : remboursement intégral accordé sur demande, sans justification', 'Après 14 jours : aucun remboursement partiel pour la période en cours. La résiliation prend effet à la fin de la période de facturation mensuelle en cours', 'Les périodes partielles ne donnent lieu à aucun remboursement au prorata'],
    h53: '5.3 Politique de remboursement pour AeviaLaunch et les forfaits AeviaSecurity',
    p53: 'Les prestations AeviaLaunch et les forfaits correctifs AeviaSecurity étant des prestations de services à la demande :',
    items53: ['Avant le démarrage de la prestation : remboursement intégral possible dans les 14 jours suivant le paiement, si aucun travail n\'a été entamé', 'Après démarrage : aucun remboursement n\'est possible une fois la phase de génération IA et/ou de développement commencée, la prestation étant personnalisée et non réutilisable', "Après livraison : garantie satisfait ou remboursé pendant 7 jours — remboursement intégral sur simple demande si le résultat ne convient pas ; au-delà, aucun remboursement sauf défaut de conformité majeur", 'Le forfait de maintenance mensuel (20 €/mois) peut être résilié à tout moment avec effet à la fin du mois en cours'],
  },
  s6: {
    heading: '6. Obligations et responsabilités du Client',
    lead: "Le Client s'engage à utiliser les services d'Aevia dans le respect des lois et réglementations applicables, notamment :",
    items: ["Ne pas utiliser les services à des fins illicites, frauduleuses ou contraires à l'ordre public", "Respecter les conditions d'utilisation des plateformes tierces (Meta WhatsApp Business, Instagram, Facebook Messenger) et ne transmettre des messages qu'à des contacts ayant donné leur consentement", "Respecter la législation applicable en matière de protection des données (RGPD) vis-à-vis de ses propres clients finaux dans le cadre d'Aevia Inbox", "Ne pas soumettre à AeviaSecurity des URLs ou domaines dont il n'est pas propriétaire ou qu'il n'est pas autorisé à auditer", 'Fournir des informations exactes et complètes pour la prestation AeviaLaunch et garantir disposer des droits sur les contenus transmis (textes, images, logos)', 'Ne pas tenter de contourner les limitations techniques ou de sécurité des services', "Ne pas revendre, louer ou sous-licencier l'accès aux services sans accord écrit préalable"],
    youtube: { pre: "Services d'API YouTube : la publication de vidéos depuis Aevia Inbox utilise les Services d'API YouTube. En connectant une chaîne YouTube à Aevia, le Client accepte d'être lié par les ", label: "Conditions d'utilisation de YouTube", mid: " (https://www.youtube.com/t/terms). Les données traitées par Google à cette occasion relèvent des ", privacyLabel: "Règles de confidentialité de Google", post: "." },
  },
  s7: {
    heading: '7. Utilisations interdites',
    lead: "Il est formellement interdit d'utiliser les services d'Aevia pour :",
    items: ['Envoyer des messages non sollicités (spam) ou du contenu à caractère publicitaire sans consentement', 'Diffuser des contenus illicites, haineux, discriminatoires, violents ou pornographiques', 'Harceler, menacer ou porter atteinte à la dignité de toute personne', 'Collecter des données personnelles sans base légale valide', "Effectuer des tests d'intrusion, du scraping ou des attaques de type DoS/DDoS (y compris via AeviaSecurity sur des cibles non autorisées)", "Contourner les mesures de sécurité, décompiler ou faire de l'ingénierie inverse des services", 'Utiliser les services dans des secteurs réglementés (médical, juridique, financier) sans se conformer aux réglementations sectorielles applicables', "Usurper l'identité d'Aevia ou de tiers"],
    note: "Aevia se réserve le droit de suspendre immédiatement et sans préavis tout compte en violation de ces interdictions, et de signaler les comportements illicites aux autorités compétentes.",
  },
  s8: {
    heading: '8. Propriété intellectuelle',
    h81: "8.1 Droits d'Aevia",
    p81: "L'ensemble des éléments constitutifs des services Aevia (code source, interfaces, algorithmes, marques, logos, noms de domaine, bases de données) est la propriété exclusive d'Aevia ou de ses concédants de licence et est protégé par les lois relatives à la propriété intellectuelle. Toute reproduction, représentation, modification ou exploitation non autorisée est formellement interdite.",
    h82: '8.2 Contenus du Client',
    p82: "Le Client conserve l'intégralité de ses droits de propriété intellectuelle sur les contenus qu'il soumet à nos services (textes, images, données clients, noms de domaine). En soumettant ces contenus, le Client accorde à Aevia une licence non exclusive, limitée à la durée du contrat, aux seules fins d'exécution des services souscrits.",
    h83: '8.3 Propriété du site livré (AeviaLaunch)',
    p83: "À l'issue du paiement intégral de la prestation AeviaLaunch :",
    items83: ['Le contenu généré (textes, structure, visuels créés pour le projet) est transféré au Client, qui en devient l\'unique propriétaire', 'Le code source du site livré est transféré au Client avec une licence d\'utilisation permanente et exclusive pour son usage', 'Les bibliothèques open-source utilisées restent soumises à leurs licences respectives (MIT, Apache 2.0, etc.)', 'Les templates Aevia sous-jacents sont licenciés au Client pour son usage propre mais ne peuvent être revendus ni redistribués'],
  },
  s9: {
    heading: '9. Disponibilité des services',
    lead: "Aevia s'engage à maintenir une disponibilité maximale de ses services, sans garantir toutefois une disponibilité de 100%. Les services peuvent être temporairement interrompus pour :",
    items: ['Maintenance planifiée (notifiée 48h à l\'avance dans la mesure du possible)', 'Incidents techniques ou de sécurité nécessitant une intervention urgente', 'Événements de force majeure', 'Défaillances de prestataires tiers (hébergeurs, APIs Meta, Stripe)'],
    tail: "Pour le plan Business d'Aevia Inbox, un accord de niveau de service (SLA) spécifique avec engagement de disponibilité est disponible sur demande.",
  },
  s10: {
    heading: '10. Limitation de responsabilité',
    lead: "Dans les limites autorisées par la loi française, la responsabilité d'Aevia est expressément limitée comme suit :",
    cards: [
      { title: "Plafond d'indemnisation", desc: "La responsabilité totale d'Aevia au titre d'un contrat ne peut excéder le montant des sommes effectivement versées par le Client au cours des 12 derniers mois précédant l'événement dommageable." },
      { title: 'Exclusions', desc: "Aevia ne saurait être tenu responsable des dommages indirects, pertes de chiffre d'affaires, pertes de données, atteinte à l'image, perte de clientèle ou tout autre préjudice indirect, même si Aevia avait été averti de la possibilité d'un tel dommage." },
      { title: 'Tiers', desc: "Aevia n'est pas responsable des dysfonctionnements, interruptions ou modifications des APIs tierces (Meta WhatsApp, Instagram, Stripe, Anthropic) qui pourraient affecter la disponibilité ou les fonctionnalités des services." },
      { title: 'Contenu généré par IA (AeviaLaunch)', desc: "Le contenu généré automatiquement par l'IA est fourni à titre de base de travail. Le Client est seul responsable de vérifier l'exactitude, la légalité et la pertinence du contenu avant publication. Aevia n'assume aucune responsabilité pour les inexactitudes factuelles dans le contenu généré." },
      { title: "AeviaSecurity — Résultats d'audit", desc: "Les rapports d'audit sont fournis à titre informatif. Aevia ne garantit pas l'exhaustivité des vulnérabilités détectées et ne saurait être tenu responsable d'une faille non identifiée par l'audit automatisé." },
    ],
  },
  s11: {
    heading: '11. Résiliation et clôture de compte',
    h111: "11.1 Résiliation à l'initiative du Client",
    p111a: 'Le Client peut résilier son abonnement à tout moment depuis son espace de gestion ou en contactant valentinmilliand@aevia.services. La résiliation prend effet à la fin de la période de facturation mensuelle en cours. Aucun remboursement au prorata n\'est appliqué.',
    p111b: 'Après résiliation, les données du compte sont conservées pendant 6 mois pour permettre une éventuelle réactivation, puis définitivement supprimées. Le Client peut demander la suppression immédiate en contactant privacy@aevia.services.',
    h112: "11.2 Résiliation à l'initiative d'Aevia",
    p112: "Aevia peut suspendre ou résilier l'accès d'un Client dans les cas suivants :",
    items112: ["Violation des présentes CGU/CGV ou des politiques d'utilisation acceptable", 'Non-paiement persistant après mise en demeure', 'Comportement abusif, frauduleux ou illicite', "Violation des conditions d'utilisation des plateformes tierces (Meta, Stripe) entraînant une sanction à l'encontre du compte Aevia", 'Décision judiciaire ou administrative l\'imposant'],
    tail112: "En cas de résiliation pour violation grave, Aevia peut procéder sans préavis. Dans les autres cas, un préavis de 15 jours est accordé au Client pour régulariser sa situation. En cas de résiliation de la part d'Aevia pour un motif autre qu'une violation du Client, les sommes versées pour la période non consommée sont remboursées.",
  },
  s12: {
    heading: '12. Modifications des présentes conditions',
    text: "Aevia se réserve le droit de modifier les présentes CGU/CGV à tout moment. Toute modification substantielle sera notifiée par email aux Clients actifs au moins 30 jours avant son entrée en vigueur. La poursuite de l'utilisation des services après ce délai vaut acceptation des nouvelles conditions. En cas de refus, le Client peut résilier son abonnement sans frais dans le délai imparti.",
  },
  s13: {
    heading: '13. Force majeure',
    text: "Aucune partie ne pourra être tenue responsable d'un manquement à ses obligations contractuelles résultant d'un événement de force majeure au sens de l'article 1218 du Code civil français, notamment : catastrophes naturelles, grèves générales, pannes majeures d'infrastructure internet, décisions gouvernementales, pandémies, ou actes de cyberguerre à grande échelle. La partie affectée devra notifier l'autre partie dans les meilleurs délais.",
  },
  s14: {
    heading: '14. Droit applicable et juridiction compétente',
    p1a: 'Les présentes CGU/CGV sont régies exclusivement par le ',
    p1law: 'droit français',
    p2: "En cas de litige relatif à la formation, l'interprétation, l'exécution ou la résiliation des présentes conditions, les parties s'engagent à tenter une résolution amiable dans un délai de 30 jours à compter de la notification du différend.",
    p3a: "À défaut de résolution amiable, tout litige sera soumis à la compétence exclusive des ",
    p3courts: 'tribunaux français compétents',
    p3b: ' selon les règles de compétence de droit commun.',
    p4: "Pour les litiges avec des consommateurs (personnes physiques non professionnelles), et conformément à l'article L.612-1 du Code de la consommation, vous pouvez recourir gratuitement à un médiateur de la consommation. Nous contacter à valentinmilliand@aevia.services pour toute demande de médiation.",
  },
  s15: {
    heading: '15. Contact',
    title: 'Pour toute question relative aux présentes conditions :',
    emailLabel: 'Email',
    editorLabel: 'Éditeur',
    editorValue: 'Aevia WS — Valentin Milliand, SIREN 852 546 225 (RCS de Bourg-en-Bresse), France',
    privacyLabel: 'Politique de confidentialité',
    cookiesLabel: 'Politique de cookies',
  },
  disclaimer: "Ce document constitue les conditions générales d'utilisation et de vente applicables aux services Aevia. Ces conditions ont été rédigées à titre informatif et de bonne foi. Pour tout conseil juridique spécifique à votre situation, consultez un avocat qualifié en droit du numérique ou du commerce.",
};

const en: TermsContent = {
  lastUpdated: 'Last updated: 10 December 2026',
  title: 'Terms of Use and Sale',
  intro:
    'These Terms of Use and Sale govern access to and use of the services offered by Aevia, as well as the commercial relationship between Aevia and its clients. By accessing our services, you accept these terms without reservation.',
  s1: {
    heading: '1. Publisher of the services',
    entity: 'sole trader (auto-entrepreneur)',
    directorLabel: 'Publication director',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — Trade and Companies Register (RCS) of Bourg-en-Bresse',
    vatLabel: 'VAT',
    vatValue: 'VAT not applicable, art. 293 B of the French Tax Code',
    countryLabel: 'Country of establishment',
    country: 'France',
    addressLabel: 'Address',
    address: 'Registered-office address provided on request to valentinmilliand@aevia.services',
    contactLabel: 'Contact',
    siteLabel: 'Main site',
    b2b: 'Aevia publishes digital services exclusively for a professional (B2B) clientele. These Terms are concluded between Aevia and any natural or legal person acting in the course of their professional activity (hereinafter the "Client"). Consumer regulations (notably certain provisions of the French Consumer Code) may nonetheless apply if the Client is a natural person using the services for purposes that are not strictly professional.',
  },
  s2: {
    heading: '2. Description of the services',
    h21: '2.1 Aevia Inbox — multi-channel CRM',
    p21: 'Aevia Inbox (inbox.aevia.services) is a SaaS customer-relationship platform that lets businesses centralise and manage their conversations from WhatsApp, Instagram Messaging, Facebook Messenger and email in a single interface. The service includes:',
    items21: ['Unified multi-channel inbox', 'Contact management and conversation history', 'AI-assisted automated replies', 'Analytics dashboard (volumes, performance, response times)', 'Multi-user management depending on the plan'],
    note21: 'Access to the WhatsApp Business API requires prior approval from Meta. Aevia assists the Client with this process but cannot guarantee approval, which is Meta\'s exclusive decision.',
    h22: '2.2 AeviaLaunch — AI-assisted website creation',
    p22: 'AeviaLaunch (launch.aevia.services) is a professional website-creation service combining AI content generation (Claude AI) with hands-on development. The service comprises:',
    items22: ['Automatic content generation (text, structure) from the form filled in by the Client', 'Development and customisation of the site based on a chosen template', 'Deployment and publication of the deliverable site', 'Optional monthly maintenance (technical updates, support)'],
    note22Strong: 'Nature of the service: ',
    note22: 'AeviaLaunch is a two-part service — an automated (AI) creation component and a hands-on service component (development, integration, deployment). The indicative delivery time is 7 business days from receipt of the complete form and payment.',
    h23: '2.3 AeviaSecurity — automated security audit',
    p23: 'AeviaSecurity (security.aevia.services) is a platform for automated website-security analysis. The service runs audits covering:',
    items23: ['Validity and configuration of SSL/TLS certificates', 'DNS records and email security configuration (SPF, DKIM, DMARC)', 'HTTP security headers (CSP, HSTS, X-Frame-Options, etc.)', 'Loading performance (Core Web Vitals)', 'Overall security score out of 100 with recommendations'],
    note23Strong: 'Important limitation: ',
    note23: 'AeviaSecurity performs non-intrusive analyses of public data. The service is not a penetration test (pentest) and does not guarantee the absence of vulnerabilities. Results are provided for information only and cannot engage Aevia\'s liability for an undetected flaw.',
  },
  s3: {
    heading: '3. Account creation and access conditions',
    lead: 'Access to Aevia\'s services requires creating an account. By creating an account, the Client undertakes to:',
    items: ['Provide accurate, complete and up-to-date information', 'Keep their login credentials confidential', 'Immediately notify Aevia of any unauthorised access to their account', 'Not create more than one account per legal entity without prior agreement', 'Be at least 18 years old or legally represent a legal entity'],
    tail: 'The Client is solely responsible for the activities carried out from their account. Aevia cannot be held liable for damages resulting from unauthorised use of the Client\'s account.',
  },
  s4: {
    heading: '4. Prices and payment terms',
    h41: '4.1 Price lists',
    inboxTitle: 'Aevia Inbox — monthly subscription',
    inboxCols: { a: 'Plan', b: 'Monthly price excl. VAT', c: 'Main features' },
    inboxRows: [
      { a: 'Starter', b: '€79/month', c: '1 channel, 1 user' },
      { a: 'Growth', b: '€99/month', c: 'Multi-channel, 3 users, priority support' },
      { a: 'Pro', b: '€199/month', c: 'AI enabled, 5 users' },
      { a: 'Business', b: '€399/month', c: 'High volumes, extended users' },
      { a: 'Scale', b: '€999/month', c: 'Unlimited channels, unlimited users, SLA' },
    ],
    inboxNote: 'Indicative prices for the "messages" mode. One-time €100 setup fee excl. VAT. The final price depends on the chosen mode (messages, voice or combined); the detailed interactive grid is on the pricing page.',
    launchTitle: 'AeviaLaunch — one-off payment',
    launchCols: { a: 'Package', b: 'Price', c: 'Included' },
    launchRows: [
      { a: 'Essential', b: '€599', c: 'Showcase site, 5 pages, deployment' },
      { a: 'Pro', b: '€899', c: 'Full site, blog, forms, basic SEO' },
      { a: 'Business', b: '€1,499', c: 'E-commerce, integrations, advanced SEO' },
      { a: 'Maintenance', b: '€20/month', c: 'Updates, backups, priority support' },
    ],
    secTitle: 'AeviaSecurity — free scan and à-la-carte remediation packages',
    secLead: 'The online security audit is free and requires no sign-up. Remediation services are billed per job, as a package (one-off payment), depending on scope:',
    secColsFree: '',
    secCols: { a: 'Service', b: 'Price excl. VAT (one-off)', c: 'Purpose' },
    secRows: [
      { a: 'Security scan', b: 'Free', c: 'Online DNS, SSL and header audit, no account' },
      { a: 'SSL/TLS fix', b: '€149', c: 'SSL/TLS compliance' },
      { a: 'HTTP headers', b: '€199', c: 'Hardening of security headers' },
      { a: 'SPF/DKIM/DMARC (DNS)', b: '€349', c: 'Email authentication and DNS hardening' },
      { a: 'CSP', b: '€499', c: 'Custom Content-Security-Policy' },
      { a: 'Core Web Vitals', b: '€790', c: 'Performance optimisation' },
      { a: 'Full hardening', b: '€1,490–2,490', c: 'Complete hardening pack depending on scope' },
    ],
    h42: '4.2 Payment terms',
    p42: 'All payments are processed by Stripe, an online payment platform certified PCI DSS Level 1. Accepted payment methods are cards (Visa, Mastercard, American Express) and SEPA direct debit for recurring subscriptions.',
    items42: ['Subscriptions (Inbox, Launch maintenance): automatic monthly billing on the subscription anniversary date', 'One-off payments (AeviaLaunch, AeviaSecurity remediation packages): full payment required before the service starts', 'All prices are shown excluding tax. Applicable VAT is that in force at the time of billing under French regulations', 'If a direct debit fails, Aevia reserves the right to suspend access to the service after 7 days without settlement'],
    h43: '4.3 Price changes',
    p43: 'Aevia reserves the right to change its prices. Any price change will be notified to active clients by email at least 30 days before it takes effect. The Client has this period to cancel their subscription free of charge if they refuse the new prices.',
  },
  s5: {
    heading: '5. Right of withdrawal and refund policy',
    h51: '5.1 Statutory right of withdrawal',
    p51a: 'In accordance with articles L.221-18 et seq. of the French Consumer Code (applicable to natural persons not acting on a strictly professional basis), you have a ',
    p51strong: '14-day period',
    p51b: ' from subscription to exercise your right of withdrawal, without having to give reasons.',
    p51contactA: 'To exercise this right, contact us at valentinmilliand@aevia.services with the subject ',
    p51contactB: '"Exercise of the right of withdrawal", stating your name and the subscription date.',
    waiverStrong: 'Waiver of the right of withdrawal: ',
    waiver: 'In accordance with article L.221-28 of the French Consumer Code, by accessing the service before the 14-day period expires, you acknowledge that you expressly requested immediate performance of the contract and waive your right of withdrawal for the part of the service already provided.',
    h52: '5.2 Refund policy for subscriptions',
    p52: 'For the Aevia Inbox subscription:',
    items52: ['Within the first 14 days after the first subscription: full refund granted on request, without justification', 'After 14 days: no partial refund for the current period. Cancellation takes effect at the end of the current monthly billing period', 'Partial periods give rise to no pro-rata refund'],
    h53: '5.3 Refund policy for AeviaLaunch and AeviaSecurity packages',
    p53: 'As AeviaLaunch services and AeviaSecurity remediation packages are on-demand services:',
    items53: ['Before the service starts: full refund possible within 14 days of payment, if no work has begun', 'After start: no refund is possible once the AI-generation and/or development phase has begun, the service being bespoke and non-reusable', 'After delivery: no refund on services performed and delivered, except a major non-conformity (failure to meet specifications validated by both parties)', 'The monthly maintenance package (€20/month) can be cancelled at any time, effective at the end of the current month'],
  },
  s6: {
    heading: '6. Client obligations and responsibilities',
    lead: 'The Client undertakes to use Aevia\'s services in compliance with applicable laws and regulations, notably:',
    items: ['Not using the services for unlawful, fraudulent or public-order-breaching purposes', 'Complying with the terms of third-party platforms (Meta WhatsApp Business, Instagram, Facebook Messenger) and only sending messages to contacts who have given their consent', 'Complying with applicable data-protection law (GDPR) towards their own end customers within Aevia Inbox', 'Not submitting to AeviaSecurity URLs or domains they do not own or are not authorised to audit', 'Providing accurate, complete information for the AeviaLaunch service and warranting that they hold the rights to the content transmitted (text, images, logos)', 'Not attempting to circumvent the technical or security limitations of the services', 'Not reselling, renting or sublicensing access to the services without prior written agreement'],
    youtube: { pre: "YouTube API Services: video publishing from Aevia Inbox uses YouTube API Services. By connecting a YouTube channel to Aevia, the Client agrees to be bound by the ", label: "YouTube Terms of Service", mid: " (https://www.youtube.com/t/terms). The data processed by Google in this context is governed by the ", privacyLabel: "Google Privacy Policy", post: "." },
  },
  s7: {
    heading: '7. Prohibited uses',
    lead: 'It is strictly forbidden to use Aevia\'s services to:',
    items: ['Send unsolicited messages (spam) or advertising content without consent', 'Distribute unlawful, hateful, discriminatory, violent or pornographic content', 'Harass, threaten or undermine the dignity of any person', 'Collect personal data without a valid legal basis', 'Perform penetration tests, scraping or DoS/DDoS attacks (including via AeviaSecurity on unauthorised targets)', 'Circumvent security measures, decompile or reverse-engineer the services', 'Use the services in regulated sectors (medical, legal, financial) without complying with the applicable sector regulations', 'Impersonate Aevia or third parties'],
    note: 'Aevia reserves the right to immediately and without notice suspend any account in breach of these prohibitions, and to report unlawful conduct to the competent authorities.',
  },
  s8: {
    heading: '8. Intellectual property',
    h81: "8.1 Aevia's rights",
    p81: "All elements making up the Aevia services (source code, interfaces, algorithms, trademarks, logos, domain names, databases) are the exclusive property of Aevia or its licensors and are protected by intellectual-property law. Any unauthorised reproduction, representation, modification or exploitation is strictly prohibited.",
    h82: '8.2 Client content',
    p82: 'The Client retains all their intellectual-property rights in the content they submit to our services (text, images, customer data, domain names). By submitting this content, the Client grants Aevia a non-exclusive licence, limited to the term of the contract, solely for the purpose of performing the subscribed services.',
    h83: '8.3 Ownership of the delivered site (AeviaLaunch)',
    p83: 'Upon full payment for the AeviaLaunch service:',
    items83: ['The generated content (text, structure, visuals created for the project) is transferred to the Client, who becomes its sole owner', 'The source code of the delivered site is transferred to the Client with a permanent, exclusive licence to use for their own purposes', 'The open-source libraries used remain subject to their respective licences (MIT, Apache 2.0, etc.)', 'The underlying Aevia templates are licensed to the Client for their own use but may not be resold or redistributed'],
  },
  s9: {
    heading: '9. Availability of the services',
    lead: 'Aevia undertakes to keep its services as available as possible, without however guaranteeing 100% availability. The services may be temporarily interrupted for:',
    items: ['Scheduled maintenance (notified 48h in advance where possible)', 'Technical or security incidents requiring urgent intervention', 'Force majeure events', 'Failures of third-party providers (hosts, Meta APIs, Stripe)'],
    tail: 'For the Business plan of Aevia Inbox, a specific service-level agreement (SLA) with an availability commitment is available on request.',
  },
  s10: {
    heading: '10. Limitation of liability',
    lead: "Within the limits allowed by French law, Aevia's liability is expressly limited as follows:",
    cards: [
      { title: 'Compensation cap', desc: "Aevia's total liability under a contract may not exceed the amount actually paid by the Client over the 12 months preceding the damaging event." },
      { title: 'Exclusions', desc: 'Aevia cannot be held liable for indirect damages, loss of revenue, loss of data, reputational harm, loss of clientele or any other indirect loss, even if Aevia had been warned of the possibility of such damage.' },
      { title: 'Third parties', desc: 'Aevia is not responsible for malfunctions, interruptions or changes to third-party APIs (Meta WhatsApp, Instagram, Stripe, Anthropic) that could affect the availability or features of the services.' },
      { title: 'AI-generated content (AeviaLaunch)', desc: 'Content generated automatically by AI is provided as a working basis. The Client is solely responsible for checking the accuracy, legality and relevance of the content before publication. Aevia assumes no liability for factual inaccuracies in the generated content.' },
      { title: 'AeviaSecurity — audit results', desc: 'Audit reports are provided for information only. Aevia does not guarantee the completeness of detected vulnerabilities and cannot be held liable for a flaw not identified by the automated audit.' },
    ],
  },
  s11: {
    heading: '11. Termination and account closure',
    h111: '11.1 Termination by the Client',
    p111a: 'The Client may cancel their subscription at any time from their management area or by contacting valentinmilliand@aevia.services. Cancellation takes effect at the end of the current monthly billing period. No pro-rata refund applies.',
    p111b: 'After termination, account data is kept for 6 months to allow possible reactivation, then permanently deleted. The Client may request immediate deletion by contacting privacy@aevia.services.',
    h112: '11.2 Termination by Aevia',
    p112: "Aevia may suspend or terminate a Client's access in the following cases:",
    items112: ['Breach of these Terms or of the acceptable-use policies', 'Persistent non-payment after formal notice', 'Abusive, fraudulent or unlawful behaviour', 'Breach of the terms of third-party platforms (Meta, Stripe) resulting in a penalty against the Aevia account', 'A judicial or administrative decision requiring it'],
    tail112: 'In the event of termination for a serious breach, Aevia may proceed without notice. In other cases, a 15-day notice is granted to the Client to remedy the situation. Where Aevia terminates for a reason other than a Client breach, sums paid for the unused period are refunded.',
  },
  s12: {
    heading: '12. Changes to these terms',
    text: 'Aevia reserves the right to change these Terms at any time. Any substantial change will be notified by email to active Clients at least 30 days before it takes effect. Continued use of the services after this period constitutes acceptance of the new terms. If they refuse, the Client may cancel their subscription free of charge within the allotted time.',
  },
  s13: {
    heading: '13. Force majeure',
    text: 'Neither party may be held liable for a failure to meet its contractual obligations resulting from a force-majeure event within the meaning of article 1218 of the French Civil Code, notably: natural disasters, general strikes, major internet-infrastructure outages, governmental decisions, pandemics, or large-scale cyber-warfare. The affected party must notify the other party as soon as possible.',
  },
  s14: {
    heading: '14. Governing law and competent jurisdiction',
    p1a: 'These Terms are governed exclusively by ',
    p1law: 'French law',
    p2: 'In the event of a dispute relating to the formation, interpretation, performance or termination of these terms, the parties undertake to attempt an amicable resolution within 30 days of notification of the dispute.',
    p3a: 'Failing an amicable resolution, any dispute will be submitted to the exclusive jurisdiction of the ',
    p3courts: 'competent French courts',
    p3b: ' under ordinary rules of jurisdiction.',
    p4: 'For disputes with consumers (non-professional natural persons), and in accordance with article L.612-1 of the French Consumer Code, you may use a consumer mediator free of charge. Contact us at valentinmilliand@aevia.services for any mediation request.',
  },
  s15: {
    heading: '15. Contact',
    title: 'For any question regarding these terms:',
    emailLabel: 'Email',
    editorLabel: 'Publisher',
    editorValue: 'Aevia WS — Valentin Milliand, SIREN 852 546 225 (Trade and Companies Register (RCS) of Bourg-en-Bresse), France',
    privacyLabel: 'Privacy Policy',
    cookiesLabel: 'Cookie Policy',
  },
  disclaimer: 'This document constitutes the terms of use and sale applicable to the Aevia services. These terms were drafted for information and in good faith. For any legal advice specific to your situation, consult a lawyer qualified in digital or commercial law.',
};

const es: TermsContent = {
  lastUpdated: 'Última actualización: 10 de diciembre de 2026',
  title: 'Condiciones Generales de Uso y de Venta',
  intro:
    'Las presentes Condiciones Generales de Uso y de Venta regulan el acceso y el uso de los servicios ofrecidos por Aevia, así como la relación comercial entre Aevia y sus clientes. Al acceder a nuestros servicios, usted acepta sin reservas las presentes condiciones.',
  s1: {
    heading: '1. Editor de los servicios',
    entity: 'empresario individual (autónomo)',
    directorLabel: 'Director de la publicación',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — Registro Mercantil y de Sociedades (RCS) de Bourg-en-Bresse',
    vatLabel: 'IVA',
    vatValue: 'IVA no aplicable, art. 293 B del Código Tributario francés',
    countryLabel: 'País de establecimiento',
    country: 'Francia',
    addressLabel: 'Dirección',
    address: 'Dirección del domicilio social facilitada previa solicitud a valentinmilliand@aevia.services',
    contactLabel: 'Contacto',
    siteLabel: 'Sitio principal',
    b2b: 'Aevia edita servicios digitales exclusivamente para una clientela profesional (B2B). Las presentes condiciones se celebran entre Aevia y toda persona física o jurídica que actúe en el marco de su actividad profesional (en adelante, el «Cliente»). No obstante, la normativa aplicable a los consumidores (en particular ciertas disposiciones del Código de Consumo) puede aplicarse si el Cliente es una persona física que utiliza los servicios con fines no estrictamente profesionales.',
  },
  s2: {
    heading: '2. Descripción de los servicios',
    h21: '2.1 Aevia Inbox — CRM multicanal',
    p21: 'Aevia Inbox (inbox.aevia.services) es una plataforma SaaS de gestión de la relación con el cliente que permite a las empresas centralizar y gestionar sus conversaciones de WhatsApp, Instagram Messaging, Facebook Messenger y correo en una interfaz única. El servicio incluye:',
    items21: ['Bandeja de entrada unificada multicanal', 'Gestión de contactos e historial de conversaciones', 'Respuestas automatizadas asistidas por IA', 'Panel analítico (volúmenes, rendimiento, tiempos de respuesta)', 'Gestión multiusuario según el plan contratado'],
    note21: 'El acceso a la API de WhatsApp Business requiere la aprobación previa de Meta. Aevia acompaña al Cliente en este trámite pero no puede garantizar la obtención de la aprobación, que es decisión exclusiva de Meta.',
    h22: '2.2 AeviaLaunch — Creación de sitios web asistida por IA',
    p22: 'AeviaLaunch (launch.aevia.services) es un servicio de creación de sitios web profesional que combina la generación de contenido por inteligencia artificial (Claude AI) con el desarrollo artesanal. El servicio comprende:',
    items22: ['Generación automática de contenido (textos, estructura) a partir del formulario cumplimentado por el Cliente', 'Desarrollo y personalización del sitio a partir de una plantilla a elegir', 'Despliegue y publicación del sitio entregable', 'Mantenimiento mensual opcional (actualizaciones técnicas, soporte)'],
    note22Strong: 'Naturaleza de la prestación: ',
    note22: 'AeviaLaunch es una prestación de servicio en dos fases: un componente de creación automatizada (IA) y un componente de prestación artesanal (desarrollo, integración, despliegue). El plazo de entrega orientativo es de 7 días hábiles desde la recepción del formulario completo y del pago.',
    h23: '2.3 AeviaSecurity — Auditoría de seguridad automatizada',
    p23: 'AeviaSecurity (security.aevia.services) es una plataforma de análisis automatizado de la seguridad de sitios web. El servicio realiza auditorías sobre:',
    items23: ['Validez y configuración de los certificados SSL/TLS', 'Registros DNS y configuración de seguridad de correo (SPF, DKIM, DMARC)', 'Cabeceras de seguridad HTTP (CSP, HSTS, X-Frame-Options, etc.)', 'Rendimiento de carga (Core Web Vitals)', 'Puntuación de seguridad global sobre 100 con recomendaciones'],
    note23Strong: 'Limitación importante: ',
    note23: 'AeviaSecurity realiza análisis no intrusivos de datos públicos. El servicio no constituye una prueba de intrusión (pentest) y no garantiza la ausencia de vulnerabilidades. Los resultados se facilitan a título informativo y no pueden comprometer la responsabilidad de Aevia por un fallo no detectado.',
  },
  s3: {
    heading: '3. Creación de cuenta y condiciones de acceso',
    lead: 'El acceso a los servicios de Aevia requiere la creación de una cuenta. Al crear una cuenta, el Cliente se compromete a:',
    items: ['Facilitar información exacta, completa y actualizada', 'Mantener la confidencialidad de sus credenciales de acceso', 'Notificar de inmediato a Aevia cualquier acceso no autorizado a su cuenta', 'No crear más de una cuenta por entidad jurídica sin acuerdo previo', 'Tener al menos 18 años o representar legalmente a una persona jurídica'],
    tail: 'El Cliente es el único responsable de las actividades realizadas desde su cuenta. Aevia no será responsable de los daños derivados de un uso no autorizado de la cuenta del Cliente.',
  },
  s4: {
    heading: '4. Precios y condiciones de pago',
    h41: '4.1 Tarifas',
    inboxTitle: 'Aevia Inbox — Suscripción mensual',
    inboxCols: { a: 'Plan', b: 'Precio mensual sin IVA', c: 'Características principales' },
    inboxRows: [
      { a: 'Starter', b: '79 €/mes', c: '1 canal, 1 usuario' },
      { a: 'Growth', b: '99 €/mes', c: 'Multicanal, 3 usuarios, soporte prioritario' },
      { a: 'Pro', b: '199 €/mes', c: 'IA activada, 5 usuarios' },
      { a: 'Business', b: '399 €/mes', c: 'Volúmenes elevados, usuarios ampliados' },
      { a: 'Scale', b: '999 €/mes', c: 'Canales ilimitados, usuarios ilimitados, SLA' },
    ],
    inboxNote: 'Precios orientativos para el modo «mensajes». Gastos de instalación únicos de 100 € sin IVA. El precio final depende del modo elegido (mensajes, voz o combinado); la tabla interactiva detallada figura en la página de tarifas.',
    launchTitle: 'AeviaLaunch — Pago único',
    launchCols: { a: 'Fórmula', b: 'Precio sin IVA', c: 'Incluido' },
    launchRows: [
      { a: 'Esencial', b: '599 €', c: 'Sitio escaparate, 5 páginas, despliegue' },
      { a: 'Pro', b: '899 €', c: 'Sitio completo, blog, formularios, SEO básico' },
      { a: 'Business', b: '1499 €', c: 'E-commerce, integraciones, SEO avanzado' },
      { a: 'Mantenimiento', b: '20 €/mes', c: 'Actualizaciones, copias de seguridad, soporte prioritario' },
    ],
    secTitle: 'AeviaSecurity — Escaneo gratuito y paquetes correctivos a la carta',
    secLead: 'La auditoría de seguridad en línea es gratuita y sin registro. Las prestaciones correctivas se facturan por acto, como paquete (pago único), según el alcance:',
    secColsFree: '',
    secCols: { a: 'Prestación', b: 'Precio sin IVA (paquete único)', c: 'Objeto' },
    secRows: [
      { a: 'Escaneo de seguridad', b: 'Gratis', c: 'Auditoría DNS, SSL y cabeceras en línea, sin cuenta' },
      { a: 'Corrección SSL/TLS', b: '149 €', c: 'Puesta en conformidad SSL/TLS' },
      { a: 'Cabeceras HTTP', b: '199 €', c: 'Refuerzo de las cabeceras de seguridad' },
      { a: 'SPF/DKIM/DMARC (DNS)', b: '349 €', c: 'Autenticación de correo y refuerzo DNS' },
      { a: 'CSP', b: '499 €', c: 'Content-Security-Policy a medida' },
      { a: 'Core Web Vitals', b: '790 €', c: 'Optimización del rendimiento' },
      { a: 'Refuerzo completo', b: '1490 – 2490 €', c: 'Paquete de refuerzo completo según alcance' },
    ],
    h42: '4.2 Formas de pago',
    p42: 'Todos los pagos son procesados por Stripe, plataforma de pago en línea con certificación PCI DSS de nivel 1. Los métodos de pago aceptados son las tarjetas (Visa, Mastercard, American Express) y los adeudos SEPA para las suscripciones recurrentes.',
    items42: ['Suscripciones (Inbox, mantenimiento Launch): facturación mensual automática en la fecha de aniversario de la contratación', 'Pagos únicos (AeviaLaunch, paquetes correctivos AeviaSecurity): pago íntegro requerido antes del inicio de la prestación', 'Todos los precios se indican sin IVA. El IVA aplicable es el vigente en el momento de la facturación según la normativa francesa', 'En caso de fallo del adeudo, Aevia se reserva el derecho de suspender el acceso al servicio tras 7 días sin regularización'],
    h43: '4.3 Modificación de las tarifas',
    p43: 'Aevia se reserva el derecho de modificar sus tarifas. Toda modificación tarifaria se notificará a los clientes activos por correo al menos 30 días antes de su entrada en vigor. El Cliente dispone de este plazo para cancelar su suscripción sin gastos si rechaza las nuevas tarifas.',
  },
  s5: {
    heading: '5. Derecho de desistimiento y política de reembolso',
    h51: '5.1 Derecho legal de desistimiento',
    p51a: 'De conformidad con los artículos L.221-18 y siguientes del Código de Consumo francés (aplicable a las personas físicas que no actúen con carácter estrictamente profesional), dispone de un ',
    p51strong: 'plazo de 14 días',
    p51b: ' desde la contratación para ejercer su derecho de desistimiento, sin necesidad de justificar los motivos.',
    p51contactA: 'Para ejercer este derecho, contáctenos en valentinmilliand@aevia.services con el asunto ',
    p51contactB: '«Ejercicio del derecho de desistimiento», indicando su nombre y la fecha de contratación.',
    waiverStrong: 'Renuncia al derecho de desistimiento: ',
    waiver: 'De conformidad con el artículo L.221-28 del Código de Consumo francés, al acceder al servicio antes de que expire el plazo de 14 días, usted reconoce haber solicitado expresamente la ejecución inmediata del contrato y renuncia a su derecho de desistimiento respecto de la parte del servicio ya prestada.',
    h52: '5.2 Política de reembolso para las suscripciones',
    p52: 'Para la suscripción a Aevia Inbox:',
    items52: ['Dentro de los primeros 14 días tras la primera contratación: reembolso íntegro concedido previa solicitud, sin justificación', 'Después de 14 días: ningún reembolso parcial del periodo en curso. La cancelación surte efecto al final del periodo de facturación mensual en curso', 'Los periodos parciales no dan lugar a ningún reembolso a prorrata'],
    h53: '5.3 Política de reembolso para AeviaLaunch y los paquetes AeviaSecurity',
    p53: 'Al ser las prestaciones AeviaLaunch y los paquetes correctivos AeviaSecurity servicios bajo demanda:',
    items53: ['Antes del inicio de la prestación: reembolso íntegro posible dentro de los 14 días siguientes al pago, si no se ha iniciado ningún trabajo', 'Tras el inicio: no es posible ningún reembolso una vez comenzada la fase de generación por IA o de desarrollo, al ser la prestación personalizada y no reutilizable', 'Tras la entrega: ningún reembolso de las prestaciones realizadas y entregadas, salvo defecto de conformidad grave (incumplimiento de las especificaciones validadas por ambas partes)', 'El paquete de mantenimiento mensual (20 €/mes) puede cancelarse en cualquier momento con efecto al final del mes en curso'],
  },
  s6: {
    heading: '6. Obligaciones y responsabilidades del Cliente',
    lead: 'El Cliente se compromete a utilizar los servicios de Aevia respetando las leyes y normativas aplicables, en particular:',
    items: ['No utilizar los servicios con fines ilícitos, fraudulentos o contrarios al orden público', 'Respetar las condiciones de uso de las plataformas de terceros (Meta WhatsApp Business, Instagram, Facebook Messenger) y enviar mensajes únicamente a contactos que hayan dado su consentimiento', 'Respetar la legislación aplicable en materia de protección de datos (RGPD) frente a sus propios clientes finales en el marco de Aevia Inbox', 'No enviar a AeviaSecurity URL o dominios de los que no sea propietario o no esté autorizado a auditar', 'Facilitar información exacta y completa para la prestación AeviaLaunch y garantizar que dispone de los derechos sobre los contenidos transmitidos (textos, imágenes, logotipos)', 'No intentar eludir las limitaciones técnicas o de seguridad de los servicios', 'No revender, alquilar ni sublicenciar el acceso a los servicios sin acuerdo previo por escrito'],
    youtube: { pre: "Servicios de API de YouTube: la publicación de vídeos desde Aevia Inbox utiliza los Servicios de API de YouTube. Al conectar un canal de YouTube a Aevia, el Cliente acepta quedar vinculado por los ", label: "Términos del Servicio de YouTube", mid: " (https://www.youtube.com/t/terms). Los datos tratados por Google en este contexto se rigen por la ", privacyLabel: "Política de Privacidad de Google", post: "." },
  },
  s7: {
    heading: '7. Usos prohibidos',
    lead: 'Queda formalmente prohibido utilizar los servicios de Aevia para:',
    items: ['Enviar mensajes no solicitados (spam) o contenido publicitario sin consentimiento', 'Difundir contenidos ilícitos, de odio, discriminatorios, violentos o pornográficos', 'Acosar, amenazar o atentar contra la dignidad de cualquier persona', 'Recopilar datos personales sin una base legal válida', 'Realizar pruebas de intrusión, scraping o ataques de tipo DoS/DDoS (incluso mediante AeviaSecurity sobre objetivos no autorizados)', 'Eludir las medidas de seguridad, descompilar o realizar ingeniería inversa de los servicios', 'Utilizar los servicios en sectores regulados (médico, jurídico, financiero) sin cumplir la normativa sectorial aplicable', 'Suplantar la identidad de Aevia o de terceros'],
    note: 'Aevia se reserva el derecho de suspender de inmediato y sin previo aviso toda cuenta que infrinja estas prohibiciones, y de comunicar las conductas ilícitas a las autoridades competentes.',
  },
  s8: {
    heading: '8. Propiedad intelectual',
    h81: '8.1 Derechos de Aevia',
    p81: 'Todos los elementos que constituyen los servicios de Aevia (código fuente, interfaces, algoritmos, marcas, logotipos, nombres de dominio, bases de datos) son propiedad exclusiva de Aevia o de sus licenciantes y están protegidos por las leyes de propiedad intelectual. Queda formalmente prohibida toda reproducción, representación, modificación o explotación no autorizada.',
    h82: '8.2 Contenidos del Cliente',
    p82: 'El Cliente conserva la totalidad de sus derechos de propiedad intelectual sobre los contenidos que envía a nuestros servicios (textos, imágenes, datos de clientes, nombres de dominio). Al enviar estos contenidos, el Cliente concede a Aevia una licencia no exclusiva, limitada a la duración del contrato, con la única finalidad de ejecutar los servicios contratados.',
    h83: '8.3 Propiedad del sitio entregado (AeviaLaunch)',
    p83: 'Tras el pago íntegro de la prestación AeviaLaunch:',
    items83: ['El contenido generado (textos, estructura, elementos visuales creados para el proyecto) se transfiere al Cliente, que pasa a ser su único propietario', 'El código fuente del sitio entregado se transfiere al Cliente con una licencia de uso permanente y exclusiva para su uso', 'Las bibliotecas de código abierto utilizadas siguen sujetas a sus respectivas licencias (MIT, Apache 2.0, etc.)', 'Las plantillas Aevia subyacentes se licencian al Cliente para su propio uso pero no pueden revenderse ni redistribuirse'],
  },
  s9: {
    heading: '9. Disponibilidad de los servicios',
    lead: 'Aevia se compromete a mantener la máxima disponibilidad de sus servicios, sin garantizar no obstante una disponibilidad del 100 %. Los servicios pueden interrumpirse temporalmente por:',
    items: ['Mantenimiento programado (notificado con 48 h de antelación en la medida de lo posible)', 'Incidentes técnicos o de seguridad que requieran una intervención urgente', 'Casos de fuerza mayor', 'Fallos de proveedores externos (alojamiento, API de Meta, Stripe)'],
    tail: 'Para el plan Business de Aevia Inbox, existe un acuerdo de nivel de servicio (SLA) específico con compromiso de disponibilidad disponible previa solicitud.',
  },
  s10: {
    heading: '10. Limitación de responsabilidad',
    lead: 'Dentro de los límites permitidos por la ley francesa, la responsabilidad de Aevia se limita expresamente como sigue:',
    cards: [
      { title: 'Límite de indemnización', desc: 'La responsabilidad total de Aevia en virtud de un contrato no podrá superar el importe de las sumas efectivamente abonadas por el Cliente durante los 12 meses anteriores al hecho dañoso.' },
      { title: 'Exclusiones', desc: 'Aevia no será responsable de daños indirectos, pérdida de facturación, pérdida de datos, daño a la imagen, pérdida de clientela o cualquier otro perjuicio indirecto, aunque se hubiera advertido a Aevia de la posibilidad de tal daño.' },
      { title: 'Terceros', desc: 'Aevia no es responsable de los fallos, interrupciones o modificaciones de las API de terceros (Meta WhatsApp, Instagram, Stripe, Anthropic) que puedan afectar a la disponibilidad o las funcionalidades de los servicios.' },
      { title: 'Contenido generado por IA (AeviaLaunch)', desc: 'El contenido generado automáticamente por la IA se facilita como base de trabajo. El Cliente es el único responsable de verificar la exactitud, la legalidad y la pertinencia del contenido antes de su publicación. Aevia no asume ninguna responsabilidad por las inexactitudes factuales en el contenido generado.' },
      { title: 'AeviaSecurity — Resultados de auditoría', desc: 'Los informes de auditoría se facilitan a título informativo. Aevia no garantiza la exhaustividad de las vulnerabilidades detectadas y no será responsable de un fallo no identificado por la auditoría automatizada.' },
    ],
  },
  s11: {
    heading: '11. Rescisión y cierre de cuenta',
    h111: '11.1 Rescisión a iniciativa del Cliente',
    p111a: 'El Cliente puede cancelar su suscripción en cualquier momento desde su espacio de gestión o contactando con valentinmilliand@aevia.services. La cancelación surte efecto al final del periodo de facturación mensual en curso. No se aplica ningún reembolso a prorrata.',
    p111b: 'Tras la rescisión, los datos de la cuenta se conservan durante 6 meses para permitir una posible reactivación y luego se eliminan definitivamente. El Cliente puede solicitar la eliminación inmediata contactando con privacy@aevia.services.',
    h112: '11.2 Rescisión a iniciativa de Aevia',
    p112: 'Aevia puede suspender o rescindir el acceso de un Cliente en los siguientes casos:',
    items112: ['Incumplimiento de las presentes condiciones o de las políticas de uso aceptable', 'Impago persistente tras requerimiento', 'Comportamiento abusivo, fraudulento o ilícito', 'Incumplimiento de las condiciones de uso de las plataformas de terceros (Meta, Stripe) que conlleve una sanción contra la cuenta de Aevia', 'Decisión judicial o administrativa que lo imponga'],
    tail112: 'En caso de rescisión por incumplimiento grave, Aevia puede proceder sin previo aviso. En los demás casos, se concede al Cliente un preaviso de 15 días para regularizar su situación. En caso de rescisión por parte de Aevia por un motivo distinto de un incumplimiento del Cliente, se reembolsan las sumas abonadas por el periodo no consumido.',
  },
  s12: {
    heading: '12. Modificaciones de las presentes condiciones',
    text: 'Aevia se reserva el derecho de modificar las presentes condiciones en cualquier momento. Toda modificación sustancial se notificará por correo a los Clientes activos al menos 30 días antes de su entrada en vigor. La continuación del uso de los servicios tras este plazo constituye la aceptación de las nuevas condiciones. En caso de rechazo, el Cliente puede cancelar su suscripción sin gastos dentro del plazo previsto.',
  },
  s13: {
    heading: '13. Fuerza mayor',
    text: 'Ninguna de las partes será responsable del incumplimiento de sus obligaciones contractuales derivado de un caso de fuerza mayor en el sentido del artículo 1218 del Código Civil francés, en particular: catástrofes naturales, huelgas generales, fallos importantes de la infraestructura de internet, decisiones gubernamentales, pandemias o actos de ciberguerra a gran escala. La parte afectada deberá notificarlo a la otra parte lo antes posible.',
  },
  s14: {
    heading: '14. Legislación aplicable y jurisdicción competente',
    p1a: 'Las presentes condiciones se rigen exclusivamente por el ',
    p1law: 'derecho francés',
    p2: 'En caso de litigio relativo a la formación, interpretación, ejecución o rescisión de las presentes condiciones, las partes se comprometen a intentar una resolución amistosa en un plazo de 30 días desde la notificación del desacuerdo.',
    p3a: 'A falta de resolución amistosa, todo litigio se someterá a la competencia exclusiva de los ',
    p3courts: 'tribunales franceses competentes',
    p3b: ' según las reglas de competencia de derecho común.',
    p4: 'Para los litigios con consumidores (personas físicas no profesionales), y de conformidad con el artículo L.612-1 del Código de Consumo francés, puede recurrir gratuitamente a un mediador de consumo. Contáctenos en valentinmilliand@aevia.services para cualquier solicitud de mediación.',
  },
  s15: {
    heading: '15. Contacto',
    title: 'Para cualquier pregunta relativa a las presentes condiciones:',
    emailLabel: 'Correo',
    editorLabel: 'Editor',
    editorValue: 'Aevia WS — Valentin Milliand, SIREN 852 546 225 (Registro Mercantil y de Sociedades (RCS) de Bourg-en-Bresse), Francia',
    privacyLabel: 'Política de Privacidad',
    cookiesLabel: 'Política de Cookies',
  },
  disclaimer: 'Este documento constituye las condiciones generales de uso y de venta aplicables a los servicios de Aevia. Estas condiciones se han redactado con carácter informativo y de buena fe. Para cualquier asesoramiento jurídico específico sobre su situación, consulte a un abogado cualificado en derecho digital o mercantil.',
};

const de: TermsContent = {
  lastUpdated: 'Zuletzt aktualisiert: 10. Dezember 2026',
  title: 'Allgemeine Nutzungs- und Verkaufsbedingungen',
  intro:
    'Diese Allgemeinen Nutzungs- und Verkaufsbedingungen regeln den Zugang zu und die Nutzung der von Aevia angebotenen Dienste sowie die Geschäftsbeziehung zwischen Aevia und seinen Kunden. Mit dem Zugriff auf unsere Dienste akzeptieren Sie diese Bedingungen vorbehaltlos.',
  s1: {
    heading: '1. Anbieter der Dienste',
    entity: 'Einzelunternehmer (Kleinunternehmer)',
    directorLabel: 'Verantwortlich für die Veröffentlichung',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — Handels- und Gesellschaftsregister (RCS) Bourg-en-Bresse',
    vatLabel: 'USt',
    vatValue: 'USt nicht anwendbar, Art. 293 B des französischen Steuergesetzbuchs',
    countryLabel: 'Land der Niederlassung',
    country: 'Frankreich',
    addressLabel: 'Adresse',
    address: 'Anschrift des Firmensitzes auf Anfrage unter valentinmilliand@aevia.services',
    contactLabel: 'Kontakt',
    siteLabel: 'Hauptwebsite',
    b2b: 'Aevia bietet digitale Dienste ausschließlich für eine gewerbliche Kundschaft (B2B) an. Diese Bedingungen werden zwischen Aevia und jeder natürlichen oder juristischen Person geschlossen, die im Rahmen ihrer gewerblichen Tätigkeit handelt (nachfolgend „Kunde"). Verbraucherschutzvorschriften (insbesondere bestimmte Bestimmungen des französischen Verbrauchergesetzbuchs) können dennoch gelten, wenn der Kunde eine natürliche Person ist, die die Dienste zu nicht ausschließlich gewerblichen Zwecken nutzt.',
  },
  s2: {
    heading: '2. Beschreibung der Dienste',
    h21: '2.1 Aevia Inbox — Multichannel-CRM',
    p21: 'Aevia Inbox (inbox.aevia.services) ist eine SaaS-Plattform für das Kundenbeziehungsmanagement, mit der Unternehmen ihre Konversationen aus WhatsApp, Instagram Messaging, Facebook Messenger und E-Mail in einer einzigen Oberfläche bündeln und verwalten können. Der Dienst umfasst:',
    items21: ['Einheitlicher Multichannel-Posteingang', 'Kontaktverwaltung und Konversationsverlauf', 'KI-gestützte automatische Antworten', 'Analyse-Dashboard (Volumen, Leistung, Antwortzeiten)', 'Mehrbenutzerverwaltung je nach gebuchtem Tarif'],
    note21: 'Der Zugang zur WhatsApp Business API erfordert die vorherige Genehmigung von Meta. Aevia begleitet den Kunden bei diesem Vorgang, kann die Genehmigung jedoch nicht garantieren, da diese allein Meta obliegt.',
    h22: '2.2 AeviaLaunch — KI-gestützte Website-Erstellung',
    p22: 'AeviaLaunch (launch.aevia.services) ist ein professioneller Website-Erstellungsdienst, der KI-Inhaltsgenerierung (Claude AI) mit handwerklicher Entwicklung verbindet. Der Dienst umfasst:',
    items22: ['Automatische Inhaltsgenerierung (Texte, Struktur) aus dem vom Kunden ausgefüllten Formular', 'Entwicklung und Anpassung der Website auf Grundlage einer wählbaren Vorlage', 'Bereitstellung und Veröffentlichung der lieferbaren Website', 'Optionale monatliche Wartung (technische Updates, Support)'],
    note22Strong: 'Art der Leistung: ',
    note22: 'AeviaLaunch ist eine zweiteilige Dienstleistung — eine automatisierte (KI-)Erstellungskomponente und eine handwerkliche Leistungskomponente (Entwicklung, Integration, Bereitstellung). Die Richtlieferzeit beträgt 7 Werktage ab Eingang des vollständigen Formulars und der Zahlung.',
    h23: '2.3 AeviaSecurity — Automatisiertes Sicherheitsaudit',
    p23: 'AeviaSecurity (security.aevia.services) ist eine Plattform zur automatisierten Analyse der Website-Sicherheit. Der Dienst führt Audits durch zu:',
    items23: ['Gültigkeit und Konfiguration der SSL/TLS-Zertifikate', 'DNS-Einträge und E-Mail-Sicherheitskonfiguration (SPF, DKIM, DMARC)', 'HTTP-Sicherheitsheader (CSP, HSTS, X-Frame-Options usw.)', 'Ladeleistung (Core Web Vitals)', 'Gesamtsicherheitsbewertung von 100 mit Empfehlungen'],
    note23Strong: 'Wichtige Einschränkung: ',
    note23: 'AeviaSecurity führt nicht-invasive Analysen öffentlicher Daten durch. Der Dienst ist kein Penetrationstest (Pentest) und garantiert nicht die Abwesenheit von Schwachstellen. Die Ergebnisse werden nur zu Informationszwecken bereitgestellt und können keine Haftung von Aevia für einen nicht erkannten Fehler begründen.',
  },
  s3: {
    heading: '3. Kontoerstellung und Zugangsbedingungen',
    lead: 'Der Zugang zu den Diensten von Aevia erfordert die Erstellung eines Kontos. Mit der Erstellung eines Kontos verpflichtet sich der Kunde,',
    items: ['genaue, vollständige und aktuelle Angaben zu machen', 'die Vertraulichkeit seiner Zugangsdaten zu wahren', 'Aevia unverzüglich über jeden unbefugten Zugriff auf sein Konto zu informieren', 'ohne vorherige Vereinbarung nicht mehr als ein Konto pro juristischer Person zu erstellen', 'mindestens 18 Jahre alt zu sein oder eine juristische Person rechtlich zu vertreten'],
    tail: 'Der Kunde ist allein für die von seinem Konto aus durchgeführten Aktivitäten verantwortlich. Aevia haftet nicht für Schäden, die aus einer unbefugten Nutzung des Kundenkontos entstehen.',
  },
  s4: {
    heading: '4. Preise und Zahlungsbedingungen',
    h41: '4.1 Preislisten',
    inboxTitle: 'Aevia Inbox — Monatsabonnement',
    inboxCols: { a: 'Tarif', b: 'Monatspreis zzgl. MwSt.', c: 'Hauptmerkmale' },
    inboxRows: [
      { a: 'Starter', b: '79 €/Monat', c: '1 Kanal, 1 Benutzer' },
      { a: 'Growth', b: '99 €/Monat', c: 'Multichannel, 3 Benutzer, Priority-Support' },
      { a: 'Pro', b: '199 €/Monat', c: 'KI aktiviert, 5 Benutzer' },
      { a: 'Business', b: '399 €/Monat', c: 'Hohe Volumen, erweiterte Benutzer' },
      { a: 'Scale', b: '999 €/Monat', c: 'Unbegrenzte Kanäle, unbegrenzte Benutzer, SLA' },
    ],
    inboxNote: 'Richtpreise für den Modus „Nachrichten". Einmalige Einrichtungsgebühr von 100 € zzgl. MwSt. Der Endpreis hängt vom gewählten Modus ab (Nachrichten, Sprache oder kombiniert); die detaillierte interaktive Tabelle finden Sie auf der Preisseite.',
    launchTitle: 'AeviaLaunch — Einmalzahlung',
    launchCols: { a: 'Paket', b: 'Preis zzgl. MwSt.', c: 'Inklusive' },
    launchRows: [
      { a: 'Essential', b: '599 €', c: 'Schaufenster-Website, 5 Seiten, Bereitstellung' },
      { a: 'Pro', b: '899 €', c: 'Vollständige Website, Blog, Formulare, Basis-SEO' },
      { a: 'Business', b: '1.499 €', c: 'E-Commerce, Integrationen, erweitertes SEO' },
      { a: 'Wartung', b: '20 €/Monat', c: 'Updates, Backups, Priority-Support' },
    ],
    secTitle: 'AeviaSecurity — Kostenloser Scan und À-la-carte-Behebungspakete',
    secLead: 'Das Online-Sicherheitsaudit ist kostenlos und ohne Registrierung. Behebungsleistungen werden pro Auftrag als Paket (Einmalzahlung) je nach Umfang berechnet:',
    secColsFree: '',
    secCols: { a: 'Leistung', b: 'Preis zzgl. MwSt. (Einmalpaket)', c: 'Gegenstand' },
    secRows: [
      { a: 'Sicherheitsscan', b: 'Kostenlos', c: 'DNS-, SSL- und Header-Audit online, ohne Konto' },
      { a: 'SSL/TLS-Behebung', b: '149 €', c: 'SSL/TLS-Konformität' },
      { a: 'HTTP-Header', b: '199 €', c: 'Härtung der Sicherheitsheader' },
      { a: 'SPF/DKIM/DMARC (DNS)', b: '349 €', c: 'E-Mail-Authentifizierung und DNS-Härtung' },
      { a: 'CSP', b: '499 €', c: 'Maßgeschneiderte Content-Security-Policy' },
      { a: 'Core Web Vitals', b: '790 €', c: 'Leistungsoptimierung' },
      { a: 'Vollständige Härtung', b: '1.490 – 2.490 €', c: 'Vollständiges Härtungspaket je nach Umfang' },
    ],
    h42: '4.2 Zahlungsmodalitäten',
    p42: 'Alle Zahlungen werden von Stripe abgewickelt, einer nach PCI DSS Level 1 zertifizierten Online-Zahlungsplattform. Akzeptierte Zahlungsmittel sind Kreditkarten (Visa, Mastercard, American Express) und SEPA-Lastschriften für wiederkehrende Abonnements.',
    items42: ['Abonnements (Inbox, Launch-Wartung): automatische monatliche Abrechnung am Jahrestag der Buchung', 'Einmalzahlungen (AeviaLaunch, AeviaSecurity-Behebungspakete): vollständige Zahlung vor Leistungsbeginn erforderlich', 'Alle Preise verstehen sich zzgl. MwSt. Die anwendbare MwSt. ist die zum Zeitpunkt der Rechnungsstellung nach französischem Recht geltende', 'Bei einer fehlgeschlagenen Lastschrift behält sich Aevia das Recht vor, den Zugang zum Dienst nach 7 Tagen ohne Ausgleich zu sperren'],
    h43: '4.3 Preisänderungen',
    p43: 'Aevia behält sich das Recht vor, seine Preise zu ändern. Jede Preisänderung wird aktiven Kunden mindestens 30 Tage vor ihrem Inkrafttreten per E-Mail mitgeteilt. Der Kunde hat innerhalb dieser Frist die Möglichkeit, sein Abonnement kostenlos zu kündigen, wenn er die neuen Preise ablehnt.',
  },
  s5: {
    heading: '5. Widerrufsrecht und Rückerstattungsrichtlinie',
    h51: '5.1 Gesetzliches Widerrufsrecht',
    p51a: 'Gemäß den Artikeln L.221-18 ff. des französischen Verbrauchergesetzbuchs (anwendbar auf natürliche Personen, die nicht ausschließlich gewerblich handeln) haben Sie eine ',
    p51strong: 'Frist von 14 Tagen',
    p51b: ' ab der Buchung, um Ihr Widerrufsrecht ohne Angabe von Gründen auszuüben.',
    p51contactA: 'Um dieses Recht auszuüben, kontaktieren Sie uns unter valentinmilliand@aevia.services mit dem Betreff ',
    p51contactB: '„Ausübung des Widerrufsrechts" unter Angabe Ihres Namens und des Buchungsdatums.',
    waiverStrong: 'Verzicht auf das Widerrufsrecht: ',
    waiver: 'Gemäß Artikel L.221-28 des französischen Verbrauchergesetzbuchs erkennen Sie mit dem Zugriff auf den Dienst vor Ablauf der 14-Tage-Frist an, die sofortige Vertragsausführung ausdrücklich verlangt zu haben, und verzichten für den bereits erbrachten Teil des Dienstes auf Ihr Widerrufsrecht.',
    h52: '5.2 Rückerstattungsrichtlinie für Abonnements',
    p52: 'Für das Aevia-Inbox-Abonnement:',
    items52: ['Innerhalb der ersten 14 Tage nach der ersten Buchung: vollständige Rückerstattung auf Anfrage, ohne Begründung', 'Nach 14 Tagen: keine anteilige Rückerstattung für den laufenden Zeitraum. Die Kündigung wird zum Ende des laufenden monatlichen Abrechnungszeitraums wirksam', 'Teilzeiträume führen zu keiner anteiligen Rückerstattung'],
    h53: '5.3 Rückerstattungsrichtlinie für AeviaLaunch und die AeviaSecurity-Pakete',
    p53: 'Da die AeviaLaunch-Leistungen und die AeviaSecurity-Behebungspakete Dienstleistungen auf Abruf sind:',
    items53: ['Vor Leistungsbeginn: vollständige Rückerstattung innerhalb von 14 Tagen nach der Zahlung möglich, sofern noch keine Arbeit begonnen wurde', 'Nach Beginn: keine Rückerstattung möglich, sobald die KI-Generierungs- und/oder Entwicklungsphase begonnen hat, da die Leistung maßgeschneidert und nicht wiederverwendbar ist', 'Nach Lieferung: keine Rückerstattung für erbrachte und gelieferte Leistungen, außer bei erheblicher Mangelhaftigkeit (Nichteinhaltung der von beiden Parteien validierten Spezifikationen)', 'Das monatliche Wartungspaket (20 €/Monat) kann jederzeit mit Wirkung zum Monatsende gekündigt werden'],
  },
  s6: {
    heading: '6. Pflichten und Verantwortlichkeiten des Kunden',
    lead: 'Der Kunde verpflichtet sich, die Dienste von Aevia unter Einhaltung der geltenden Gesetze und Vorschriften zu nutzen, insbesondere:',
    items: ['die Dienste nicht für rechtswidrige, betrügerische oder die öffentliche Ordnung verletzende Zwecke zu nutzen', 'die Nutzungsbedingungen der Drittplattformen (Meta WhatsApp Business, Instagram, Facebook Messenger) einzuhalten und Nachrichten nur an Kontakte zu senden, die ihre Einwilligung erteilt haben', 'die geltenden Datenschutzvorschriften (DSGVO) gegenüber seinen eigenen Endkunden im Rahmen von Aevia Inbox einzuhalten', 'AeviaSecurity keine URLs oder Domains zu übermitteln, deren Eigentümer er nicht ist oder zu deren Audit er nicht berechtigt ist', 'genaue und vollständige Angaben für die AeviaLaunch-Leistung zu machen und zu gewährleisten, dass er über die Rechte an den übermittelten Inhalten verfügt (Texte, Bilder, Logos)', 'nicht zu versuchen, die technischen oder Sicherheitsbeschränkungen der Dienste zu umgehen', 'den Zugang zu den Diensten nicht ohne vorherige schriftliche Vereinbarung weiterzuverkaufen, zu vermieten oder unterzulizenzieren'],
    youtube: { pre: "YouTube-API-Dienste: Die Veröffentlichung von Videos aus Aevia Inbox nutzt die YouTube-API-Dienste. Mit dem Verbinden eines YouTube-Kanals mit Aevia erklärt sich der Kunde mit den ", label: "YouTube-Nutzungsbedingungen", mid: " (https://www.youtube.com/t/terms) einverstanden. Für die von Google in diesem Zusammenhang verarbeiteten Daten gilt die ", privacyLabel: "Datenschutzerklärung von Google", post: "." },
  },
  s7: {
    heading: '7. Verbotene Nutzungen',
    lead: 'Es ist ausdrücklich untersagt, die Dienste von Aevia zu nutzen, um:',
    items: ['unerwünschte Nachrichten (Spam) oder Werbeinhalte ohne Einwilligung zu senden', 'rechtswidrige, hasserfüllte, diskriminierende, gewalttätige oder pornografische Inhalte zu verbreiten', 'Personen zu belästigen, zu bedrohen oder ihre Würde zu verletzen', 'personenbezogene Daten ohne gültige Rechtsgrundlage zu erheben', 'Penetrationstests, Scraping oder DoS/DDoS-Angriffe durchzuführen (auch über AeviaSecurity auf nicht autorisierte Ziele)', 'Sicherheitsmaßnahmen zu umgehen, die Dienste zu dekompilieren oder zurückzuentwickeln', 'die Dienste in regulierten Bereichen (Medizin, Recht, Finanzen) ohne Einhaltung der geltenden Branchenvorschriften zu nutzen', 'sich als Aevia oder Dritte auszugeben'],
    note: 'Aevia behält sich das Recht vor, jedes Konto, das gegen diese Verbote verstößt, sofort und ohne Vorankündigung zu sperren und rechtswidriges Verhalten den zuständigen Behörden zu melden.',
  },
  s8: {
    heading: '8. Geistiges Eigentum',
    h81: '8.1 Rechte von Aevia',
    p81: 'Alle Bestandteile der Aevia-Dienste (Quellcode, Oberflächen, Algorithmen, Marken, Logos, Domainnamen, Datenbanken) sind ausschließliches Eigentum von Aevia oder seiner Lizenzgeber und durch das Recht des geistigen Eigentums geschützt. Jede unbefugte Vervielfältigung, Darstellung, Änderung oder Verwertung ist ausdrücklich untersagt.',
    h82: '8.2 Inhalte des Kunden',
    p82: 'Der Kunde behält sämtliche Rechte des geistigen Eigentums an den Inhalten, die er an unsere Dienste übermittelt (Texte, Bilder, Kundendaten, Domainnamen). Mit der Übermittlung dieser Inhalte gewährt der Kunde Aevia eine nicht-exklusive, auf die Vertragslaufzeit beschränkte Lizenz, allein zum Zweck der Erbringung der gebuchten Dienste.',
    h83: '8.3 Eigentum an der gelieferten Website (AeviaLaunch)',
    p83: 'Nach vollständiger Zahlung der AeviaLaunch-Leistung:',
    items83: ['werden die generierten Inhalte (Texte, Struktur, für das Projekt erstellte visuelle Elemente) an den Kunden übertragen, der ihr alleiniger Eigentümer wird', 'wird der Quellcode der gelieferten Website mit einer dauerhaften, ausschließlichen Nutzungslizenz für seinen Gebrauch an den Kunden übertragen', 'unterliegen die verwendeten Open-Source-Bibliotheken weiterhin ihren jeweiligen Lizenzen (MIT, Apache 2.0 usw.)', 'werden die zugrunde liegenden Aevia-Vorlagen dem Kunden zur eigenen Nutzung lizenziert, dürfen jedoch nicht weiterverkauft oder weitergegeben werden'],
  },
  s9: {
    heading: '9. Verfügbarkeit der Dienste',
    lead: 'Aevia verpflichtet sich, eine maximale Verfügbarkeit seiner Dienste aufrechtzuerhalten, garantiert jedoch keine 100%ige Verfügbarkeit. Die Dienste können vorübergehend unterbrochen werden für:',
    items: ['geplante Wartung (nach Möglichkeit 48 Stunden im Voraus angekündigt)', 'technische oder Sicherheitsvorfälle, die einen dringenden Eingriff erfordern', 'Ereignisse höherer Gewalt', 'Ausfälle von Drittanbietern (Hoster, Meta-APIs, Stripe)'],
    tail: 'Für den Business-Tarif von Aevia Inbox ist auf Anfrage eine spezielle Dienstgütevereinbarung (SLA) mit Verfügbarkeitszusage erhältlich.',
  },
  s10: {
    heading: '10. Haftungsbeschränkung',
    lead: 'Im gesetzlich nach französischem Recht zulässigen Rahmen ist die Haftung von Aevia ausdrücklich wie folgt beschränkt:',
    cards: [
      { title: 'Entschädigungsobergrenze', desc: 'Die Gesamthaftung von Aevia aus einem Vertrag darf den Betrag der vom Kunden in den 12 Monaten vor dem schädigenden Ereignis tatsächlich gezahlten Beträge nicht überschreiten.' },
      { title: 'Ausschlüsse', desc: 'Aevia haftet nicht für indirekte Schäden, Umsatzeinbußen, Datenverluste, Imageschäden, Kundenverluste oder sonstige Folgeschäden, selbst wenn Aevia auf die Möglichkeit eines solchen Schadens hingewiesen wurde.' },
      { title: 'Dritte', desc: 'Aevia haftet nicht für Fehlfunktionen, Unterbrechungen oder Änderungen der Drittanbieter-APIs (Meta WhatsApp, Instagram, Stripe, Anthropic), die die Verfügbarkeit oder die Funktionen der Dienste beeinträchtigen könnten.' },
      { title: 'KI-generierte Inhalte (AeviaLaunch)', desc: 'Automatisch von der KI generierte Inhalte werden als Arbeitsgrundlage bereitgestellt. Der Kunde ist allein dafür verantwortlich, die Richtigkeit, Rechtmäßigkeit und Relevanz der Inhalte vor der Veröffentlichung zu prüfen. Aevia übernimmt keine Haftung für sachliche Ungenauigkeiten in den generierten Inhalten.' },
      { title: 'AeviaSecurity — Auditergebnisse', desc: 'Auditberichte werden nur zu Informationszwecken bereitgestellt. Aevia garantiert nicht die Vollständigkeit der erkannten Schwachstellen und haftet nicht für einen vom automatisierten Audit nicht erkannten Fehler.' },
    ],
  },
  s11: {
    heading: '11. Kündigung und Kontoschließung',
    h111: '11.1 Kündigung durch den Kunden',
    p111a: 'Der Kunde kann sein Abonnement jederzeit über seinen Verwaltungsbereich oder durch Kontaktaufnahme unter valentinmilliand@aevia.services kündigen. Die Kündigung wird zum Ende des laufenden monatlichen Abrechnungszeitraums wirksam. Es erfolgt keine anteilige Rückerstattung.',
    p111b: 'Nach der Kündigung werden die Kontodaten 6 Monate lang aufbewahrt, um eine mögliche Reaktivierung zu ermöglichen, und dann endgültig gelöscht. Der Kunde kann die sofortige Löschung durch Kontaktaufnahme unter privacy@aevia.services beantragen.',
    h112: '11.2 Kündigung durch Aevia',
    p112: 'Aevia kann den Zugang eines Kunden in folgenden Fällen sperren oder kündigen:',
    items112: ['Verstoß gegen diese Bedingungen oder gegen die Richtlinien zur akzeptablen Nutzung', 'anhaltende Nichtzahlung nach Mahnung', 'missbräuchliches, betrügerisches oder rechtswidriges Verhalten', 'Verstoß gegen die Nutzungsbedingungen der Drittplattformen (Meta, Stripe), der zu einer Sanktion gegen das Aevia-Konto führt', 'eine dies vorschreibende gerichtliche oder behördliche Entscheidung'],
    tail112: 'Im Falle einer Kündigung wegen eines schweren Verstoßes kann Aevia ohne Vorankündigung vorgehen. In den anderen Fällen wird dem Kunden eine Frist von 15 Tagen gewährt, um seine Situation zu bereinigen. Kündigt Aevia aus einem anderen Grund als einem Verstoß des Kunden, werden die für den nicht genutzten Zeitraum gezahlten Beträge erstattet.',
  },
  s12: {
    heading: '12. Änderungen dieser Bedingungen',
    text: 'Aevia behält sich das Recht vor, diese Bedingungen jederzeit zu ändern. Jede wesentliche Änderung wird aktiven Kunden mindestens 30 Tage vor ihrem Inkrafttreten per E-Mail mitgeteilt. Die weitere Nutzung der Dienste nach dieser Frist gilt als Annahme der neuen Bedingungen. Im Falle einer Ablehnung kann der Kunde sein Abonnement innerhalb der gesetzten Frist kostenlos kündigen.',
  },
  s13: {
    heading: '13. Höhere Gewalt',
    text: 'Keine Partei haftet für die Nichterfüllung ihrer vertraglichen Pflichten infolge eines Ereignisses höherer Gewalt im Sinne des Artikels 1218 des französischen Zivilgesetzbuchs, insbesondere: Naturkatastrophen, Generalstreiks, größere Ausfälle der Internet-Infrastruktur, staatliche Entscheidungen, Pandemien oder groß angelegte Cyber-Kriegshandlungen. Die betroffene Partei muss die andere Partei so schnell wie möglich benachrichtigen.',
  },
  s14: {
    heading: '14. Anwendbares Recht und zuständige Gerichtsbarkeit',
    p1a: 'Diese Bedingungen unterliegen ausschließlich dem ',
    p1law: 'französischen Recht',
    p2: 'Im Falle einer Streitigkeit über die Entstehung, Auslegung, Erfüllung oder Beendigung dieser Bedingungen verpflichten sich die Parteien, innerhalb von 30 Tagen nach Mitteilung der Streitigkeit eine gütliche Einigung zu versuchen.',
    p3a: 'Kommt keine gütliche Einigung zustande, wird jede Streitigkeit der ausschließlichen Zuständigkeit der ',
    p3courts: 'zuständigen französischen Gerichte',
    p3b: ' nach den allgemeinen Zuständigkeitsregeln unterworfen.',
    p4: 'Bei Streitigkeiten mit Verbrauchern (nicht gewerblichen natürlichen Personen) können Sie gemäß Artikel L.612-1 des französischen Verbrauchergesetzbuchs kostenlos einen Verbrauchermediator anrufen. Kontaktieren Sie uns unter valentinmilliand@aevia.services für jede Mediationsanfrage.',
  },
  s15: {
    heading: '15. Kontakt',
    title: 'Bei allen Fragen zu diesen Bedingungen:',
    emailLabel: 'E-Mail',
    editorLabel: 'Anbieter',
    editorValue: 'Aevia WS — Valentin Milliand, SIREN 852 546 225 (Handels- und Gesellschaftsregister (RCS) Bourg-en-Bresse), Frankreich',
    privacyLabel: 'Datenschutzerklärung',
    cookiesLabel: 'Cookie-Richtlinie',
  },
  disclaimer: 'Dieses Dokument stellt die für die Aevia-Dienste geltenden Nutzungs- und Verkaufsbedingungen dar. Diese Bedingungen wurden zu Informationszwecken und nach bestem Wissen erstellt. Für eine auf Ihre Situation zugeschnittene Rechtsberatung wenden Sie sich an einen im Digital- oder Handelsrecht qualifizierten Anwalt.',
};

const pt: TermsContent = {
  lastUpdated: 'Última atualização: 10 de dezembro de 2026',
  title: 'Condições Gerais de Utilização e de Venda',
  intro:
    'As presentes Condições Gerais de Utilização e de Venda regem o acesso e a utilização dos serviços propostos pela Aevia, bem como a relação comercial entre a Aevia e os seus clientes. Ao aceder aos nossos serviços, aceita sem reservas as presentes condições.',
  s1: {
    heading: '1. Editor dos serviços',
    entity: 'empresário em nome individual (autónomo)',
    directorLabel: 'Diretor de publicação',
    sirenLabel: 'SIREN',
    sirenValue: '852 546 225 — Registo do Comércio e das Sociedades (RCS) de Bourg-en-Bresse',
    vatLabel: 'IVA',
    vatValue: 'IVA não aplicável, art. 293.º B do Código Fiscal francês',
    countryLabel: 'País de estabelecimento',
    country: 'França',
    addressLabel: 'Endereço',
    address: 'Endereço da sede social fornecido mediante pedido para valentinmilliand@aevia.services',
    contactLabel: 'Contacto',
    siteLabel: 'Site principal',
    b2b: 'A Aevia edita serviços digitais exclusivamente destinados a uma clientela profissional (B2B). As presentes condições são celebradas entre a Aevia e qualquer pessoa singular ou coletiva que atue no âmbito da sua atividade profissional (doravante o «Cliente»). A regulamentação aplicável aos consumidores (nomeadamente certas disposições do Código do Consumo) pode, contudo, aplicar-se se o Cliente for uma pessoa singular que utiliza os serviços para fins não estritamente profissionais.',
  },
  s2: {
    heading: '2. Descrição dos serviços',
    h21: '2.1 Aevia Inbox — CRM multicanal',
    p21: 'A Aevia Inbox (inbox.aevia.services) é uma plataforma SaaS de gestão da relação com o cliente que permite às empresas centralizar e gerir as suas conversas provenientes do WhatsApp, Instagram Messaging, Facebook Messenger e e-mail numa interface única. O serviço inclui:',
    items21: ['Caixa de entrada unificada multicanal', 'Gestão de contactos e histórico de conversas', 'Respostas automatizadas assistidas por IA', 'Painel analítico (volumes, desempenho, tempos de resposta)', 'Gestão multiutilizador consoante o plano contratado'],
    note21: 'O acesso à API do WhatsApp Business requer a aprovação prévia da Meta. A Aevia acompanha o Cliente neste processo mas não pode garantir a obtenção da aprovação, que é decisão exclusiva da Meta.',
    h22: '2.2 AeviaLaunch — Criação de sites assistida por IA',
    p22: 'A AeviaLaunch (launch.aevia.services) é um serviço de criação de sites profissional que combina a geração de conteúdo por inteligência artificial (Claude AI) com o desenvolvimento artesanal. O serviço inclui:',
    items22: ['Geração automática de conteúdo (textos, estrutura) a partir do formulário preenchido pelo Cliente', 'Desenvolvimento e personalização do site com base num modelo à escolha', 'Implementação e publicação do site entregável', 'Manutenção mensal opcional (atualizações técnicas, suporte)'],
    note22Strong: 'Natureza da prestação: ',
    note22: 'A AeviaLaunch é uma prestação de serviço em duas fases — um componente de criação automatizada (IA) e um componente de prestação artesanal (desenvolvimento, integração, implementação). O prazo de entrega indicativo é de 7 dias úteis a contar da receção do formulário completo e do pagamento.',
    h23: '2.3 AeviaSecurity — Auditoria de segurança automatizada',
    p23: 'A AeviaSecurity (security.aevia.services) é uma plataforma de análise automatizada da segurança de sites. O serviço efetua auditorias sobre:',
    items23: ['Validade e configuração dos certificados SSL/TLS', 'Registos DNS e configuração de segurança de e-mail (SPF, DKIM, DMARC)', 'Cabeçalhos de segurança HTTP (CSP, HSTS, X-Frame-Options, etc.)', 'Desempenho de carregamento (Core Web Vitals)', 'Pontuação de segurança global em 100 com recomendações'],
    note23Strong: 'Limitação importante: ',
    note23: 'A AeviaSecurity realiza análises não intrusivas de dados públicos. O serviço não constitui um teste de intrusão (pentest) e não garante a ausência de vulnerabilidades. Os resultados são fornecidos a título informativo e não podem responsabilizar a Aevia por uma falha não detetada.',
  },
  s3: {
    heading: '3. Criação de conta e condições de acesso',
    lead: 'O acesso aos serviços da Aevia requer a criação de uma conta. Ao criar uma conta, o Cliente compromete-se a:',
    items: ['Fornecer informações exatas, completas e atualizadas', 'Manter a confidencialidade das suas credenciais de acesso', 'Notificar imediatamente a Aevia de qualquer acesso não autorizado à sua conta', 'Não criar mais do que uma conta por entidade jurídica sem acordo prévio', 'Ter pelo menos 18 anos ou representar legalmente uma pessoa coletiva'],
    tail: 'O Cliente é o único responsável pelas atividades realizadas a partir da sua conta. A Aevia não pode ser responsabilizada por danos resultantes de uma utilização não autorizada da conta do Cliente.',
  },
  s4: {
    heading: '4. Preços e condições de pagamento',
    h41: '4.1 Tabelas de preços',
    inboxTitle: 'Aevia Inbox — Assinatura mensal',
    inboxCols: { a: 'Plano', b: 'Preço mensal sem IVA', c: 'Características principais' },
    inboxRows: [
      { a: 'Starter', b: '79 €/mês', c: '1 canal, 1 utilizador' },
      { a: 'Growth', b: '99 €/mês', c: 'Multicanal, 3 utilizadores, suporte prioritário' },
      { a: 'Pro', b: '199 €/mês', c: 'IA ativada, 5 utilizadores' },
      { a: 'Business', b: '399 €/mês', c: 'Volumes elevados, utilizadores alargados' },
      { a: 'Scale', b: '999 €/mês', c: 'Canais ilimitados, utilizadores ilimitados, SLA' },
    ],
    inboxNote: 'Preços indicativos para o modo «mensagens». Taxa de instalação única de 100 € sem IVA. O preço final depende do modo escolhido (mensagens, voz ou combinado); a tabela interativa detalhada consta da página de preços.',
    launchTitle: 'AeviaLaunch — Pagamento único',
    launchCols: { a: 'Fórmula', b: 'Preço sem IVA', c: 'Incluído' },
    launchRows: [
      { a: 'Essencial', b: '599 €', c: 'Site montra, 5 páginas, implementação' },
      { a: 'Pro', b: '899 €', c: 'Site completo, blogue, formulários, SEO básico' },
      { a: 'Business', b: '1499 €', c: 'E-commerce, integrações, SEO avançado' },
      { a: 'Manutenção', b: '20 €/mês', c: 'Atualizações, cópias de segurança, suporte prioritário' },
    ],
    secTitle: 'AeviaSecurity — Verificação gratuita e pacotes corretivos à la carte',
    secLead: 'A auditoria de segurança online é gratuita e sem registo. As prestações corretivas são faturadas por ato, como pacote (pagamento único), consoante o âmbito:',
    secColsFree: '',
    secCols: { a: 'Prestação', b: 'Preço sem IVA (pacote único)', c: 'Objeto' },
    secRows: [
      { a: 'Verificação de segurança', b: 'Gratuito', c: 'Auditoria DNS, SSL e cabeçalhos online, sem conta' },
      { a: 'Correção SSL/TLS', b: '149 €', c: 'Conformidade SSL/TLS' },
      { a: 'Cabeçalhos HTTP', b: '199 €', c: 'Reforço dos cabeçalhos de segurança' },
      { a: 'SPF/DKIM/DMARC (DNS)', b: '349 €', c: 'Autenticação de e-mail e reforço DNS' },
      { a: 'CSP', b: '499 €', c: 'Content-Security-Policy à medida' },
      { a: 'Core Web Vitals', b: '790 €', c: 'Otimização do desempenho' },
      { a: 'Reforço completo', b: '1490 – 2490 €', c: 'Pacote de reforço completo consoante o âmbito' },
    ],
    h42: '4.2 Modalidades de pagamento',
    p42: 'Todos os pagamentos são processados pela Stripe, plataforma de pagamento online com certificação PCI DSS de nível 1. Os meios de pagamento aceites são os cartões (Visa, Mastercard, American Express) e os débitos SEPA para as assinaturas recorrentes.',
    items42: ['Assinaturas (Inbox, manutenção Launch): faturação mensal automática na data de aniversário da subscrição', 'Pagamentos únicos (AeviaLaunch, pacotes corretivos AeviaSecurity): pagamento integral exigido antes do início da prestação', 'Todos os preços são indicados sem IVA. O IVA aplicável é o em vigor no momento da faturação segundo a regulamentação francesa', 'Em caso de falha do débito, a Aevia reserva-se o direito de suspender o acesso ao serviço após 7 dias sem regularização'],
    h43: '4.3 Alteração dos preços',
    p43: 'A Aevia reserva-se o direito de alterar os seus preços. Qualquer alteração de preço será notificada aos clientes ativos por e-mail com pelo menos 30 dias de antecedência em relação à sua entrada em vigor. O Cliente dispõe deste prazo para cancelar a sua assinatura sem custos se recusar os novos preços.',
  },
  s5: {
    heading: '5. Direito de retratação e política de reembolso',
    h51: '5.1 Direito legal de retratação',
    p51a: 'Em conformidade com os artigos L.221-18 e seguintes do Código do Consumo francês (aplicável às pessoas singulares que não atuem a título estritamente profissional), dispõe de um ',
    p51strong: 'prazo de 14 dias',
    p51b: ' a contar da subscrição para exercer o seu direito de retratação, sem necessidade de justificar os motivos.',
    p51contactA: 'Para exercer este direito, contacte-nos em valentinmilliand@aevia.services com o assunto ',
    p51contactB: '«Exercício do direito de retratação», indicando o seu nome e a data de subscrição.',
    waiverStrong: 'Renúncia ao direito de retratação: ',
    waiver: 'Em conformidade com o artigo L.221-28 do Código do Consumo francês, ao aceder ao serviço antes do termo do prazo de 14 dias, reconhece ter solicitado expressamente a execução imediata do contrato e renuncia ao seu direito de retratação relativamente à parte do serviço já prestada.',
    h52: '5.2 Política de reembolso para as assinaturas',
    p52: 'Para a assinatura Aevia Inbox:',
    items52: ['Nos primeiros 14 dias após a primeira subscrição: reembolso integral concedido mediante pedido, sem justificação', 'Após 14 dias: nenhum reembolso parcial do período em curso. O cancelamento produz efeitos no final do período de faturação mensal em curso', 'Os períodos parciais não dão lugar a qualquer reembolso proporcional'],
    h53: '5.3 Política de reembolso para a AeviaLaunch e os pacotes AeviaSecurity',
    p53: 'Sendo as prestações AeviaLaunch e os pacotes corretivos AeviaSecurity serviços a pedido:',
    items53: ['Antes do início da prestação: reembolso integral possível nos 14 dias seguintes ao pagamento, se nenhum trabalho tiver sido iniciado', 'Após o início: nenhum reembolso é possível uma vez iniciada a fase de geração por IA e/ou de desenvolvimento, sendo a prestação personalizada e não reutilizável', 'Após a entrega: nenhum reembolso das prestações realizadas e entregues, salvo defeito de conformidade grave (incumprimento das especificações validadas por ambas as partes)', 'O pacote de manutenção mensal (20 €/mês) pode ser cancelado a qualquer momento com efeito no final do mês em curso'],
  },
  s6: {
    heading: '6. Obrigações e responsabilidades do Cliente',
    lead: 'O Cliente compromete-se a utilizar os serviços da Aevia respeitando as leis e regulamentos aplicáveis, nomeadamente:',
    items: ['Não utilizar os serviços para fins ilícitos, fraudulentos ou contrários à ordem pública', 'Respeitar as condições de utilização das plataformas de terceiros (Meta WhatsApp Business, Instagram, Facebook Messenger) e enviar mensagens apenas a contactos que tenham dado o seu consentimento', 'Respeitar a legislação aplicável em matéria de proteção de dados (RGPD) perante os seus próprios clientes finais no âmbito da Aevia Inbox', 'Não submeter à AeviaSecurity URL ou domínios de que não seja proprietário ou que não esteja autorizado a auditar', 'Fornecer informações exatas e completas para a prestação AeviaLaunch e garantir que dispõe dos direitos sobre os conteúdos transmitidos (textos, imagens, logótipos)', 'Não tentar contornar as limitações técnicas ou de segurança dos serviços', 'Não revender, alugar ou sublicenciar o acesso aos serviços sem acordo prévio por escrito'],
    youtube: { pre: "Serviços de API do YouTube: a publicação de vídeos a partir do Aevia Inbox utiliza os Serviços de API do YouTube. Ao ligar um canal do YouTube à Aevia, o Cliente aceita ficar vinculado aos ", label: "Termos de Utilização do YouTube", mid: " (https://www.youtube.com/t/terms). Os dados tratados pelo Google neste contexto regem-se pela ", privacyLabel: "Política de Privacidade do Google", post: "." },
  },
  s7: {
    heading: '7. Utilizações proibidas',
    lead: 'É formalmente proibido utilizar os serviços da Aevia para:',
    items: ['Enviar mensagens não solicitadas (spam) ou conteúdo publicitário sem consentimento', 'Difundir conteúdos ilícitos, de ódio, discriminatórios, violentos ou pornográficos', 'Assediar, ameaçar ou atentar contra a dignidade de qualquer pessoa', 'Recolher dados pessoais sem uma base legal válida', 'Efetuar testes de intrusão, scraping ou ataques do tipo DoS/DDoS (incluindo através da AeviaSecurity sobre alvos não autorizados)', 'Contornar as medidas de segurança, descompilar ou fazer engenharia inversa dos serviços', 'Utilizar os serviços em setores regulamentados (médico, jurídico, financeiro) sem cumprir a regulamentação setorial aplicável', 'Usurpar a identidade da Aevia ou de terceiros'],
    note: 'A Aevia reserva-se o direito de suspender imediatamente e sem aviso prévio qualquer conta que infrinja estas proibições, e de comunicar os comportamentos ilícitos às autoridades competentes.',
  },
  s8: {
    heading: '8. Propriedade intelectual',
    h81: '8.1 Direitos da Aevia',
    p81: 'Todos os elementos que constituem os serviços da Aevia (código-fonte, interfaces, algoritmos, marcas, logótipos, nomes de domínio, bases de dados) são propriedade exclusiva da Aevia ou dos seus licenciantes e estão protegidos pelas leis relativas à propriedade intelectual. Qualquer reprodução, representação, modificação ou exploração não autorizada é formalmente proibida.',
    h82: '8.2 Conteúdos do Cliente',
    p82: 'O Cliente conserva a totalidade dos seus direitos de propriedade intelectual sobre os conteúdos que submete aos nossos serviços (textos, imagens, dados de clientes, nomes de domínio). Ao submeter estes conteúdos, o Cliente concede à Aevia uma licença não exclusiva, limitada à duração do contrato, com a única finalidade de execução dos serviços contratados.',
    h83: '8.3 Propriedade do site entregue (AeviaLaunch)',
    p83: 'Após o pagamento integral da prestação AeviaLaunch:',
    items83: ['O conteúdo gerado (textos, estrutura, elementos visuais criados para o projeto) é transferido para o Cliente, que se torna o seu único proprietário', 'O código-fonte do site entregue é transferido para o Cliente com uma licença de utilização permanente e exclusiva para o seu uso', 'As bibliotecas de código aberto utilizadas continuam sujeitas às respetivas licenças (MIT, Apache 2.0, etc.)', 'Os modelos Aevia subjacentes são licenciados ao Cliente para o seu próprio uso mas não podem ser revendidos nem redistribuídos'],
  },
  s9: {
    heading: '9. Disponibilidade dos serviços',
    lead: 'A Aevia compromete-se a manter a máxima disponibilidade dos seus serviços, sem garantir contudo uma disponibilidade de 100 %. Os serviços podem ser temporariamente interrompidos por:',
    items: ['Manutenção programada (notificada com 48 h de antecedência na medida do possível)', 'Incidentes técnicos ou de segurança que exijam uma intervenção urgente', 'Casos de força maior', 'Falhas de prestadores terceiros (alojamento, API da Meta, Stripe)'],
    tail: 'Para o plano Business da Aevia Inbox, está disponível mediante pedido um acordo de nível de serviço (SLA) específico com compromisso de disponibilidade.',
  },
  s10: {
    heading: '10. Limitação de responsabilidade',
    lead: 'Dentro dos limites permitidos pela lei francesa, a responsabilidade da Aevia é expressamente limitada da seguinte forma:',
    cards: [
      { title: 'Limite de indemnização', desc: 'A responsabilidade total da Aevia ao abrigo de um contrato não pode exceder o montante das quantias efetivamente pagas pelo Cliente durante os 12 meses anteriores ao facto danoso.' },
      { title: 'Exclusões', desc: 'A Aevia não pode ser responsabilizada por danos indiretos, perdas de faturação, perdas de dados, danos de imagem, perda de clientela ou qualquer outro prejuízo indireto, mesmo que a Aevia tenha sido avisada da possibilidade de tal dano.' },
      { title: 'Terceiros', desc: 'A Aevia não é responsável pelas falhas, interrupções ou alterações das API de terceiros (Meta WhatsApp, Instagram, Stripe, Anthropic) que possam afetar a disponibilidade ou as funcionalidades dos serviços.' },
      { title: 'Conteúdo gerado por IA (AeviaLaunch)', desc: 'O conteúdo gerado automaticamente pela IA é fornecido como base de trabalho. O Cliente é o único responsável por verificar a exatidão, a legalidade e a pertinência do conteúdo antes da publicação. A Aevia não assume qualquer responsabilidade pelas inexatidões factuais no conteúdo gerado.' },
      { title: 'AeviaSecurity — Resultados de auditoria', desc: 'Os relatórios de auditoria são fornecidos a título informativo. A Aevia não garante a exaustividade das vulnerabilidades detetadas e não pode ser responsabilizada por uma falha não identificada pela auditoria automatizada.' },
    ],
  },
  s11: {
    heading: '11. Rescisão e encerramento de conta',
    h111: '11.1 Rescisão por iniciativa do Cliente',
    p111a: 'O Cliente pode cancelar a sua assinatura a qualquer momento a partir do seu espaço de gestão ou contactando valentinmilliand@aevia.services. O cancelamento produz efeitos no final do período de faturação mensal em curso. Não se aplica qualquer reembolso proporcional.',
    p111b: 'Após a rescisão, os dados da conta são conservados durante 6 meses para permitir uma eventual reativação e depois definitivamente eliminados. O Cliente pode solicitar a eliminação imediata contactando privacy@aevia.services.',
    h112: '11.2 Rescisão por iniciativa da Aevia',
    p112: 'A Aevia pode suspender ou rescindir o acesso de um Cliente nos seguintes casos:',
    items112: ['Violação das presentes condições ou das políticas de utilização aceitável', 'Falta de pagamento persistente após interpelação', 'Comportamento abusivo, fraudulento ou ilícito', 'Violação das condições de utilização das plataformas de terceiros (Meta, Stripe) que implique uma sanção contra a conta Aevia', 'Decisão judicial ou administrativa que o imponha'],
    tail112: 'Em caso de rescisão por violação grave, a Aevia pode proceder sem aviso prévio. Nos restantes casos, é concedido ao Cliente um pré-aviso de 15 dias para regularizar a sua situação. Em caso de rescisão por parte da Aevia por motivo diferente de uma violação do Cliente, as quantias pagas pelo período não consumido são reembolsadas.',
  },
  s12: {
    heading: '12. Alterações às presentes condições',
    text: 'A Aevia reserva-se o direito de alterar as presentes condições a qualquer momento. Qualquer alteração substancial será notificada por e-mail aos Clientes ativos com pelo menos 30 dias de antecedência em relação à sua entrada em vigor. A continuação da utilização dos serviços após este prazo constitui a aceitação das novas condições. Em caso de recusa, o Cliente pode cancelar a sua assinatura sem custos dentro do prazo previsto.',
  },
  s13: {
    heading: '13. Força maior',
    text: 'Nenhuma das partes pode ser responsabilizada pelo incumprimento das suas obrigações contratuais resultante de um caso de força maior na aceção do artigo 1218.º do Código Civil francês, nomeadamente: catástrofes naturais, greves gerais, falhas importantes da infraestrutura da internet, decisões governamentais, pandemias ou atos de ciberguerra em grande escala. A parte afetada deve notificar a outra parte o mais rapidamente possível.',
  },
  s14: {
    heading: '14. Lei aplicável e jurisdição competente',
    p1a: 'As presentes condições são regidas exclusivamente pela ',
    p1law: 'lei francesa',
    p2: 'Em caso de litígio relativo à formação, interpretação, execução ou rescisão das presentes condições, as partes comprometem-se a tentar uma resolução amigável no prazo de 30 dias a contar da notificação do diferendo.',
    p3a: 'Na falta de resolução amigável, qualquer litígio será submetido à competência exclusiva dos ',
    p3courts: 'tribunais franceses competentes',
    p3b: ' segundo as regras de competência de direito comum.',
    p4: 'Para os litígios com consumidores (pessoas singulares não profissionais), e em conformidade com o artigo L.612-1 do Código do Consumo francês, pode recorrer gratuitamente a um mediador de consumo. Contacte-nos em valentinmilliand@aevia.services para qualquer pedido de mediação.',
  },
  s15: {
    heading: '15. Contacto',
    title: 'Para qualquer questão relativa às presentes condições:',
    emailLabel: 'E-mail',
    editorLabel: 'Editor',
    editorValue: 'Aevia WS — Valentin Milliand, SIREN 852 546 225 (Registo do Comércio e das Sociedades (RCS) de Bourg-en-Bresse), França',
    privacyLabel: 'Política de Privacidade',
    cookiesLabel: 'Política de Cookies',
  },
  disclaimer: 'Este documento constitui as condições gerais de utilização e de venda aplicáveis aos serviços da Aevia. Estas condições foram redigidas a título informativo e de boa-fé. Para qualquer aconselhamento jurídico específico da sua situação, consulte um advogado qualificado em direito digital ou comercial.',
};

export const TERMS_CONTENT: Record<string, TermsContent> = { fr, en, es, de, pt };
