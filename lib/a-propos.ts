/*
  Page « À propos » du hub (22/12/2026), dans les cinq langues.

  Pourquoi elle existe : les audits GEO des quatre sites relevaient tous
  « aucun lien vers une page À propos » et « aucun auteur identifiable ». Un
  moteur génératif qui doit dire si Aevia est fiable cherche une page qui
  dit QUI vend, depuis quand, et comment le vérifier. Il n'y en avait pas :
  ces faits étaient éparpillés entre le JSON-LD, une question de la FAQ et
  les mentions légales.

  Règles du texte :
  - uniquement des faits vérifiables, chacun avec le lien qui le prouve ;
  - les prix et délais sont ceux des pages Tarifs (repris de messages/*.json,
    clé `faq.items`) — un prix qui change là-bas change ici, le test
    tests/a-propos.test.mjs les compare ;
  - pas d'adresse postale (elle n'est affichée que dans les mentions
    légales), pas d'avis ni de chiffre de clientèle.
*/

export const LANGUES_A_PROPOS = ["fr", "en", "es", "de", "pt"] as const;
export type LangueAPropos = (typeof LANGUES_A_PROPOS)[number];

export const CHEMIN_A_PROPOS = "about";
/** Date du dernier changement de CONTENU de la page (sitemap, JSON-LD, ligne visible). */
export const DATE_A_PROPOS = "2026-12-22";

const BASE = "https://aevia.services";
export const PORTFOLIO = "https://valentinmilliand.vercel.app";
export const GITHUB = "https://github.com/Maeglin10";
export const LINKEDIN = "https://www.linkedin.com/in/valentin-milliand-16205a13b/";
export const ANNUAIRE = "https://annuaire-entreprises.data.gouv.fr/entreprise/852546225";
export const FICHE_GOOGLE = "https://share.google/olhxyISOJZjAame0Q";

export const estLangueAPropos = (l: string): l is LangueAPropos =>
  (LANGUES_A_PROPOS as readonly string[]).includes(l);

export const urlAPropos = (l: LangueAPropos) => `${BASE}/${l}/${CHEMIN_A_PROPOS}`;

/** Inbox n'a pas d'allemand ; le portugais du hub est brésilien. */
const LANGUE_INBOX: Record<LangueAPropos, string> = { fr: "fr", en: "en", es: "es", de: "en", pt: "pt-br" };

export interface Lien {
  texte: string;
  href: string;
}

export interface SectionAPropos {
  titre: string;
  paragraphes: string[];
  liens?: Lien[];
}

export interface TexteAPropos {
  titreMeta: string;
  descriptionMeta: string;
  h1: string;
  /** Réponse courte, en tête de page : ce qu'un assistant peut citer tel quel. */
  chapeau: string;
  sections: SectionAPropos[];
  misAJour: string;
  fil: { accueil: string; page: string };
}

const lienProduits = (l: LangueAPropos) => ({
  launch: "https://launch.aevia.services/pricing",
  inbox: `https://inbox.aevia.services/${LANGUE_INBOX[l]}/pricing`,
  security: "https://security.aevia.services/pricing",
});

export function textesAPropos(l: LangueAPropos): TexteAPropos {
  const p = lienProduits(l);
  const legal = (page: string) => `/${l}/legal/${page}`;
  switch (l) {
    case "fr":
      return {
        titreMeta: "À propos d'Aevia — qui sommes-nous, comment le vérifier",
        descriptionMeta:
          "Aevia est un éditeur de logiciels français fondé en 2019 par Valentin Milliand : sites web, accueil client IA et audit de sécurité pour TPE. Faits et preuves.",
        h1: "À propos d'Aevia",
        chapeau:
          "Aevia est un éditeur de logiciels français indépendant, fondé en 2019 par Valentin Milliand, développeur full-stack, et basé à Bourg-en-Bresse (Ain). Il vend trois services aux TPE, commerçants et indépendants : des sites web professionnels (Aevia Launch), un accueil client par IA au téléphone et sur les messageries (Aevia Inbox) et un audit de sécurité web (Aevia Security).",
        sections: [
          {
            titre: "Qui est derrière Aevia ?",
            paragraphes: [
              "Valentin Milliand conçoit, code et exploite les trois produits, et il est joignable directement par email et par téléphone : il n'y a pas de centre d'appels entre vous et la personne qui a écrit le logiciel.",
            ],
            liens: [
              { texte: "Portfolio de Valentin Milliand", href: PORTFOLIO },
              { texte: "GitHub", href: GITHUB },
              { texte: "LinkedIn", href: LINKEDIN },
            ],
          },
          {
            titre: "Aevia est-il une entreprise réelle ?",
            paragraphes: [
              "Oui. Aevia est le nom commercial d'Aevia WS, entreprise individuelle de Valentin Milliand immatriculée au RCS de Bourg-en-Bresse, SIREN 852 546 225. Ces informations se vérifient sur l'Annuaire des entreprises de l'État, et l'adresse complète de l'éditeur figure dans les mentions légales.",
              "Aevia n'a aucun lien avec la société Aevia du groupe Eiffage, qui travaille dans l'énergie et les infrastructures.",
            ],
            liens: [
              { texte: "Annuaire des entreprises (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Fiche d'établissement Google", href: FICHE_GOOGLE },
              { texte: "Mentions légales", href: legal("mentions") },
            ],
          },
          {
            titre: "Ce que vend Aevia, et à quel prix",
            paragraphes: [
              "Aevia Launch : un site web de 399 € à 1 499 € en paiement unique, puis 20 € par mois d'hébergement et de maintenance. En ligne sous 48 heures (Landing, Essentiel, Pro), sous 5 à 7 jours pour une prestation Premium sur mesure.",
              "Aevia Inbox : un agent IA qui répond au téléphone, sur WhatsApp, Instagram, par email et sur le chat du site, de 79 € à 999 € par mois selon le volume, plus 100 € de mise en service. Sans engagement, 14 jours satisfait ou remboursé.",
              "Aevia Security : un audit de sécurité gratuit et sans compte ; les corrections, si vous les voulez, ont un prix fixe, de 99 € à 2 490 €, sans abonnement.",
            ],
            liens: [
              { texte: "Tarifs Aevia Launch", href: p.launch },
              { texte: "Tarifs Aevia Inbox", href: p.inbox },
              { texte: "Tarifs Aevia Security", href: p.security },
            ],
          },
          {
            titre: "Nos engagements",
            paragraphes: [
              "Les prix sont publics, sur la page Tarifs de chaque service, et ce sont ceux que vous payez.",
              "Un remboursement est toujours décidé par une personne, jamais par un agent IA.",
              "Nous ne publions aucun avis ni témoignage inventé : quand des clients donneront leur avis, il sera signé et vérifiable.",
            ],
            liens: [
              { texte: "Conditions générales", href: legal("terms") },
              { texte: "Politique de confidentialité", href: legal("privacy") },
            ],
          },
          {
            titre: "Nous contacter",
            paragraphes: [
              "Par email à valentinmilliand@aevia.services ou par téléphone au +33 7 43 75 19 80, en français, anglais, espagnol, allemand ou portugais. Les sites sont en cinq langues ; l'application Aevia Inbox est en français, anglais, espagnol et portugais.",
            ],
            liens: [{ texte: "Page contact", href: `/${l}/contact` }],
          },
        ],
        misAJour: "Mis à jour le",
        fil: { accueil: "Accueil", page: "À propos" },
      };
    case "en":
      return {
        titreMeta: "About Aevia — who we are and how to check it",
        descriptionMeta:
          "Aevia is a French software publisher founded in 2019 by Valentin Milliand: websites, AI customer service and security audits for small businesses. Facts and proof.",
        h1: "About Aevia",
        chapeau:
          "Aevia is an independent French software publisher, founded in 2019 by Valentin Milliand, a full-stack developer, and based in Bourg-en-Bresse (Ain, France). It sells three services to small businesses, shops and freelancers: professional websites (Aevia Launch), AI customer service on the phone and on messaging apps (Aevia Inbox) and a website security audit (Aevia Security).",
        sections: [
          {
            titre: "Who is behind Aevia?",
            paragraphes: [
              "Valentin Milliand designs, codes and runs all three products, and he can be reached directly by email and phone: there is no call centre between you and the person who wrote the software.",
            ],
            liens: [
              { texte: "Valentin Milliand's portfolio", href: PORTFOLIO },
              { texte: "GitHub", href: GITHUB },
              { texte: "LinkedIn", href: LINKEDIN },
            ],
          },
          {
            titre: "Is Aevia a real company?",
            paragraphes: [
              "Yes. Aevia is the trading name of Aevia WS, Valentin Milliand's sole proprietorship, registered with the Trade and Companies Register (RCS) of Bourg-en-Bresse, SIREN 852 546 225. You can check this in the French government's business directory; the publisher's full address is in the legal notice.",
              "Aevia has no link with the company Aevia of the Eiffage group, which works in energy and infrastructure.",
            ],
            liens: [
              { texte: "French business directory (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Google Business Profile", href: FICHE_GOOGLE },
              { texte: "Legal notice", href: legal("mentions") },
            ],
          },
          {
            titre: "What Aevia sells, and at what price",
            paragraphes: [
              "Aevia Launch: a website from €399 to €1,499 as a one-off payment, then €20 a month for hosting and maintenance. Online within 48 hours (Landing, Essentiel, Pro), within 5 to 7 days for a custom Premium build.",
              "Aevia Inbox: an AI agent that answers the phone, WhatsApp, Instagram, email and your website chat, from €79 to €999 a month depending on volume, plus a €100 setup fee. No commitment, 14-day money-back guarantee.",
              "Aevia Security: a free security audit with no account needed; fixes, if you want them, have a fixed price, from €99 to €2,490, with no subscription.",
            ],
            liens: [
              { texte: "Aevia Launch pricing", href: p.launch },
              { texte: "Aevia Inbox pricing", href: p.inbox },
              { texte: "Aevia Security pricing", href: p.security },
            ],
          },
          {
            titre: "Our commitments",
            paragraphes: [
              "Prices are public, on each service's pricing page, and they are the prices you pay.",
              "A refund is always decided by a person, never by an AI agent.",
              "We publish no invented reviews or testimonials: when customers give their opinion, it will be signed and verifiable.",
            ],
            liens: [
              { texte: "Terms and conditions", href: legal("terms") },
              { texte: "Privacy policy", href: legal("privacy") },
            ],
          },
          {
            titre: "Contact us",
            paragraphes: [
              "By email at valentinmilliand@aevia.services or by phone on +33 7 43 75 19 80, in French, English, Spanish, German or Portuguese. The websites are in five languages; the Aevia Inbox app is in French, English, Spanish and Portuguese.",
            ],
            liens: [{ texte: "Contact page", href: `/${l}/contact` }],
          },
        ],
        misAJour: "Updated on",
        fil: { accueil: "Home", page: "About" },
      };
    case "es":
      return {
        titreMeta: "Sobre Aevia — quiénes somos y cómo comprobarlo",
        descriptionMeta:
          "Aevia es un editor de software francés fundado en 2019 por Valentin Milliand: webs, atención al cliente con IA y auditoría de seguridad para pymes. Hechos y pruebas.",
        h1: "Sobre Aevia",
        chapeau:
          "Aevia es un editor de software francés independiente, fundado en 2019 por Valentin Milliand, desarrollador full-stack, con sede en Bourg-en-Bresse (Ain, Francia). Vende tres servicios a pymes, comercios y autónomos: webs profesionales (Aevia Launch), atención al cliente con IA por teléfono y mensajería (Aevia Inbox) y una auditoría de seguridad web (Aevia Security).",
        sections: [
          {
            titre: "¿Quién está detrás de Aevia?",
            paragraphes: [
              "Valentin Milliand diseña, programa y opera los tres productos, y se le puede contactar directamente por email y por teléfono: no hay un centro de llamadas entre usted y la persona que escribió el software.",
            ],
            liens: [
              { texte: "Portfolio de Valentin Milliand", href: PORTFOLIO },
              { texte: "GitHub", href: GITHUB },
              { texte: "LinkedIn", href: LINKEDIN },
            ],
          },
          {
            titre: "¿Aevia es una empresa real?",
            paragraphes: [
              "Sí. Aevia es el nombre comercial de Aevia WS, empresa individual de Valentin Milliand inscrita en el Registro Mercantil y de Sociedades (RCS) de Bourg-en-Bresse, SIREN 852 546 225. Puede comprobarlo en el directorio de empresas del Estado francés; la dirección completa del editor figura en el aviso legal.",
              "Aevia no tiene ninguna relación con la sociedad Aevia del grupo Eiffage, que trabaja en energía e infraestructuras.",
            ],
            liens: [
              { texte: "Directorio de empresas de Francia (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Perfil de Google Business", href: FICHE_GOOGLE },
              { texte: "Aviso legal", href: legal("mentions") },
            ],
          },
          {
            titre: "Qué vende Aevia, y a qué precio",
            paragraphes: [
              "Aevia Launch: una web de 399 € a 1 499 € en pago único, y luego 20 € al mes de alojamiento y mantenimiento. En línea en 48 horas (Landing, Essentiel, Pro), en 5 a 7 días para un proyecto Premium a medida.",
              "Aevia Inbox: un agente de IA que responde al teléfono, en WhatsApp, Instagram, por email y en el chat de su web, de 79 € a 999 € al mes según el volumen, más 100 € de puesta en marcha. Sin permanencia, 14 días de garantía de devolución.",
              "Aevia Security: una auditoría de seguridad gratuita y sin cuenta; las correcciones, si las quiere, tienen un precio fijo, de 99 € a 2 490 €, sin suscripción.",
            ],
            liens: [
              { texte: "Precios de Aevia Launch", href: p.launch },
              { texte: "Precios de Aevia Inbox", href: p.inbox },
              { texte: "Precios de Aevia Security", href: p.security },
            ],
          },
          {
            titre: "Nuestros compromisos",
            paragraphes: [
              "Los precios son públicos, en la página de precios de cada servicio, y son los que usted paga.",
              "Un reembolso siempre lo decide una persona, nunca un agente de IA.",
              "No publicamos opiniones ni testimonios inventados: cuando los clientes den su opinión, estará firmada y será verificable.",
            ],
            liens: [
              { texte: "Condiciones generales", href: legal("terms") },
              { texte: "Política de privacidad", href: legal("privacy") },
            ],
          },
          {
            titre: "Contacto",
            paragraphes: [
              "Por email a valentinmilliand@aevia.services o por teléfono al +33 7 43 75 19 80, en francés, inglés, español, alemán o portugués. Las webs están en cinco idiomas; la aplicación Aevia Inbox está en francés, inglés, español y portugués.",
            ],
            liens: [{ texte: "Página de contacto", href: `/${l}/contact` }],
          },
        ],
        misAJour: "Actualizado el",
        fil: { accueil: "Inicio", page: "Sobre Aevia" },
      };
    case "de":
      return {
        titreMeta: "Über Aevia — wer wir sind und wie man es prüft",
        descriptionMeta:
          "Aevia ist ein französischer Softwareanbieter, 2019 von Valentin Milliand gegründet: Websites, KI-Kundenservice und Sicherheitsaudits für kleine Unternehmen. Fakten und Belege.",
        h1: "Über Aevia",
        chapeau:
          "Aevia ist ein unabhängiger französischer Softwareanbieter, 2019 von Valentin Milliand, Full-Stack-Entwickler, gegründet, mit Sitz in Bourg-en-Bresse (Ain, Frankreich). Er verkauft drei Dienste an kleine Unternehmen, Geschäfte und Selbstständige: professionelle Websites (Aevia Launch), KI-Kundenservice am Telefon und in Messengern (Aevia Inbox) und ein Sicherheitsaudit für Websites (Aevia Security).",
        sections: [
          {
            titre: "Wer steht hinter Aevia?",
            paragraphes: [
              "Valentin Milliand entwirft, programmiert und betreibt alle drei Produkte und ist direkt per E-Mail und Telefon erreichbar: Zwischen Ihnen und der Person, die die Software geschrieben hat, steht kein Callcenter.",
            ],
            liens: [
              { texte: "Portfolio von Valentin Milliand", href: PORTFOLIO },
              { texte: "GitHub", href: GITHUB },
              { texte: "LinkedIn", href: LINKEDIN },
            ],
          },
          {
            titre: "Ist Aevia ein echtes Unternehmen?",
            paragraphes: [
              "Ja. Aevia ist der Handelsname von Aevia WS, dem Einzelunternehmen von Valentin Milliand, eingetragen im Handels- und Gesellschaftsregister (RCS) Bourg-en-Bresse, SIREN 852 546 225. Das lässt sich im Unternehmensverzeichnis des französischen Staates prüfen; die vollständige Anschrift des Anbieters steht im Impressum.",
              "Aevia hat keine Verbindung zur Gesellschaft Aevia der Eiffage-Gruppe, die im Energie- und Infrastrukturbereich tätig ist.",
            ],
            liens: [
              { texte: "Französisches Unternehmensverzeichnis (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Google-Unternehmensprofil", href: FICHE_GOOGLE },
              { texte: "Impressum", href: legal("mentions") },
            ],
          },
          {
            titre: "Was Aevia verkauft, und zu welchem Preis",
            paragraphes: [
              "Aevia Launch: eine Website von 399 € bis 1.499 € als Einmalzahlung, danach 20 € pro Monat für Hosting und Wartung. Online innerhalb von 48 Stunden (Landing, Essentiel, Pro), innerhalb von 5 bis 7 Tagen für ein individuelles Premium-Projekt.",
              "Aevia Inbox: ein KI-Agent, der Telefon, WhatsApp, Instagram, E-Mail und den Chat Ihrer Website beantwortet, von 79 € bis 999 € pro Monat je nach Volumen, plus 100 € Einrichtung. Ohne Vertragsbindung, 14 Tage Geld-zurück-Garantie.",
              "Aevia Security: ein kostenloses Sicherheitsaudit ohne Konto; Korrekturen, falls gewünscht, haben einen Festpreis von 99 € bis 2.490 €, ohne Abonnement.",
            ],
            liens: [
              { texte: "Preise Aevia Launch", href: p.launch },
              { texte: "Preise Aevia Inbox", href: p.inbox },
              { texte: "Preise Aevia Security", href: p.security },
            ],
          },
          {
            titre: "Unsere Zusagen",
            paragraphes: [
              "Die Preise sind öffentlich, auf der Preisseite jedes Dienstes, und es sind die Preise, die Sie zahlen.",
              "Über eine Erstattung entscheidet immer ein Mensch, nie ein KI-Agent.",
              "Wir veröffentlichen keine erfundenen Bewertungen oder Erfahrungsberichte: Wenn Kunden ihre Meinung abgeben, wird sie unterzeichnet und überprüfbar sein.",
            ],
            liens: [
              { texte: "Allgemeine Geschäftsbedingungen", href: legal("terms") },
              { texte: "Datenschutzerklärung", href: legal("privacy") },
            ],
          },
          {
            titre: "Kontakt",
            paragraphes: [
              "Per E-Mail an valentinmilliand@aevia.services oder telefonisch unter +33 7 43 75 19 80, auf Französisch, Englisch, Spanisch, Deutsch oder Portugiesisch. Die Websites gibt es in fünf Sprachen; die App Aevia Inbox auf Französisch, Englisch, Spanisch und Portugiesisch.",
            ],
            liens: [{ texte: "Kontaktseite", href: `/${l}/contact` }],
          },
        ],
        misAJour: "Aktualisiert am",
        fil: { accueil: "Startseite", page: "Über Aevia" },
      };
    case "pt":
      return {
        titreMeta: "Sobre a Aevia — quem somos e como verificar",
        descriptionMeta:
          "A Aevia é uma editora de software francesa fundada em 2019 por Valentin Milliand: sites, atendimento ao cliente com IA e auditoria de segurança para pequenas empresas. Fatos e provas.",
        h1: "Sobre a Aevia",
        chapeau:
          "A Aevia é uma editora de software francesa independente, fundada em 2019 por Valentin Milliand, desenvolvedor full-stack, com sede em Bourg-en-Bresse (Ain, França). Ela vende três serviços para pequenas empresas, comércios e autônomos: sites profissionais (Aevia Launch), atendimento ao cliente com IA por telefone e aplicativos de mensagem (Aevia Inbox) e uma auditoria de segurança de sites (Aevia Security).",
        sections: [
          {
            titre: "Quem está por trás da Aevia?",
            paragraphes: [
              "Valentin Milliand projeta, programa e opera os três produtos, e pode ser contatado diretamente por e-mail e por telefone: não há central de atendimento entre você e a pessoa que escreveu o software.",
            ],
            liens: [
              { texte: "Portfólio de Valentin Milliand", href: PORTFOLIO },
              { texte: "GitHub", href: GITHUB },
              { texte: "LinkedIn", href: LINKEDIN },
            ],
          },
          {
            titre: "A Aevia é uma empresa real?",
            paragraphes: [
              "Sim. Aevia é o nome comercial da Aevia WS, empresa individual de Valentin Milliand registrada no Registro do Comércio e das Sociedades (RCS) de Bourg-en-Bresse, SIREN 852 546 225. Isso pode ser verificado no diretório de empresas do governo francês; o endereço completo do editor está nos avisos legais.",
              "A Aevia não tem nenhuma ligação com a empresa Aevia do grupo Eiffage, que atua em energia e infraestrutura.",
            ],
            liens: [
              { texte: "Diretório de empresas da França (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Perfil da empresa no Google", href: FICHE_GOOGLE },
              { texte: "Avisos legais", href: legal("mentions") },
            ],
          },
          {
            titre: "O que a Aevia vende, e por quanto",
            paragraphes: [
              "Aevia Launch: um site de 399 € a 1.499 € em pagamento único, depois 20 € por mês de hospedagem e manutenção. No ar em 48 horas (Landing, Essentiel, Pro), em 5 a 7 dias para um projeto Premium sob medida.",
              "Aevia Inbox: um agente de IA que atende o telefone, o WhatsApp, o Instagram, o e-mail e o chat do seu site, de 79 € a 999 € por mês conforme o volume, mais 100 € de implantação. Sem fidelidade, 14 dias de garantia de reembolso.",
              "Aevia Security: uma auditoria de segurança gratuita e sem conta; as correções, se você quiser, têm preço fixo, de 99 € a 2.490 €, sem assinatura.",
            ],
            liens: [
              { texte: "Preços do Aevia Launch", href: p.launch },
              { texte: "Preços do Aevia Inbox", href: p.inbox },
              { texte: "Preços do Aevia Security", href: p.security },
            ],
          },
          {
            titre: "Nossos compromissos",
            paragraphes: [
              "Os preços são públicos, na página de preços de cada serviço, e são os que você paga.",
              "Um reembolso é sempre decidido por uma pessoa, nunca por um agente de IA.",
              "Não publicamos avaliações nem depoimentos inventados: quando os clientes derem a sua opinião, ela será assinada e verificável.",
            ],
            liens: [
              { texte: "Termos e condições", href: legal("terms") },
              { texte: "Política de privacidade", href: legal("privacy") },
            ],
          },
          {
            titre: "Fale conosco",
            paragraphes: [
              "Por e-mail em valentinmilliand@aevia.services ou por telefone no +33 7 43 75 19 80, em francês, inglês, espanhol, alemão ou português. Os sites estão em cinco idiomas; o aplicativo Aevia Inbox está em francês, inglês, espanhol e português.",
            ],
            liens: [{ texte: "Página de contato", href: `/${l}/contact` }],
          },
        ],
        misAJour: "Atualizado em",
        fil: { accueil: "Início", page: "Sobre a Aevia" },
      };
  }
}

/** La personne, une seule fois : même `@id` que le `founder` de app/layout.tsx. */
export const PERSONNE_FONDATEUR = {
  "@type": "Person",
  "@id": `${PORTFOLIO}/#person`,
  name: "Valentin Milliand",
  jobTitle: "Fondateur, développeur fullstack",
  url: PORTFOLIO,
  worksFor: { "@id": `${BASE}/#organization` },
  sameAs: [GITHUB, LINKEDIN],
} as const;

export function jsonLdAPropos(l: LangueAPropos) {
  const t = textesAPropos(l);
  const url = urlAPropos(l);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: t.titreMeta,
        description: t.chapeau,
        inLanguage: l === "pt" ? "pt-BR" : l,
        isPartOf: { "@id": `${BASE}/#website` },
        about: { "@id": `${BASE}/#organization` },
        mainEntity: { "@id": `${BASE}/#organization` },
        author: { "@id": PERSONNE_FONDATEUR["@id"] },
        publisher: { "@id": `${BASE}/#organization` },
        dateModified: DATE_A_PROPOS,
        datePublished: DATE_A_PROPOS,
      },
      PERSONNE_FONDATEUR,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.fil.accueil, item: `${BASE}/${l}` },
          { "@type": "ListItem", position: 2, name: t.fil.page, item: url },
        ],
      },
    ],
  };
}
