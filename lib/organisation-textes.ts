/*
  Les phrases du JSON-LD Organization, dans la langue de la page (23/12/2026).
  Elles étaient en français sur /en, /es, /de et /pt : une IA qui répond en
  anglais citait un slogan français. Le français est inchangé ; les slogans
  reprennent le titre de l'accueil (`hero.title1` + `hero.title2`).
*/
export interface TextesOrganisation {
  description: string;
  disambiguatingDescription: string;
  slogan: string;
  knowsAbout: string[];
  /** Domaines du nœud ProfessionalService. */
  activite: string[];
}

export const TEXTES_ORGANISATION: Record<string, TextesOrganisation> = {
  fr: {
    description:
      "Plateforme tout-en-un pour TPE, PME et indépendants : site web professionnel, service client par IA (téléphone, WhatsApp, Instagram, email) disponible 24h/24, et audit de sécurité web. Basée à Bourg-en-Bresse (Ain), France.",
    disambiguatingDescription:
      "Aevia (Aevia WS) est un éditeur de logiciels français indépendant fondé en 2019 à Bourg-en-Bresse par Valentin Milliand, spécialisé dans les sites web, l'accueil téléphonique par IA et l'audit de sécurité pour TPE et PME. Sans lien avec la société Aevia du groupe Eiffage, qui exerce dans l'énergie et les infrastructures.",
    slogan: "Trouvez des clients en ligne, et ne les ratez plus.",
    knowsAbout: [
      "Standard téléphonique IA",
      "Agent vocal IA",
      "Prise de réservation automatique par téléphone",
      "Prise de rendez-vous automatique",
      "Service client par IA",
      "Inbox unifiée WhatsApp Instagram email",
      "Création de site web professionnel",
      "Audit de sécurité web",
      "Automatisation de la relation client pour TPE et PME",
    ],
    activite: [
      "Création de site web professionnel",
      "Standard téléphonique par intelligence artificielle",
      "Inbox unifiée WhatsApp Instagram Messenger email",
      "Audit de sécurité de domaine",
    ],
  },
  en: {
    description:
      "All-in-one platform for small businesses and independents: professional website, AI customer service (phone, WhatsApp, Instagram, email) available around the clock, and web security audit. Based in Bourg-en-Bresse (Ain), France.",
    disambiguatingDescription:
      "Aevia (Aevia WS) is an independent French software company founded in 2019 in Bourg-en-Bresse by Valentin Milliand, specialising in websites, AI phone answering and security audits for small businesses. Not affiliated with the Aevia company of the Eiffage group, which works in energy and infrastructure.",
    slogan: "Find customers online, and never miss one again.",
    knowsAbout: [
      "AI phone answering",
      "AI voice agent",
      "Automated phone reservations",
      "Automated appointment booking",
      "AI customer service",
      "Unified inbox for WhatsApp, Instagram and email",
      "Professional website creation",
      "Web security audit",
      "Customer service automation for small businesses",
    ],
    activite: [
      "Professional website creation",
      "AI phone answering",
      "Unified inbox for WhatsApp, Instagram, Messenger and email",
      "Domain security audit",
    ],
  },
  es: {
    description:
      "Plataforma todo en uno para pymes y autónomos: sitio web profesional, atención al cliente con IA (teléfono, WhatsApp, Instagram, email) disponible las 24 horas y auditoría de seguridad web. Con sede en Bourg-en-Bresse (Ain), Francia.",
    disambiguatingDescription:
      "Aevia (Aevia WS) es un editor de software francés independiente fundado en 2019 en Bourg-en-Bresse por Valentin Milliand, especializado en sitios web, atención telefónica con IA y auditoría de seguridad para pymes. Sin relación con la empresa Aevia del grupo Eiffage, que trabaja en energía e infraestructuras.",
    slogan: "Consigue clientes en internet, y no vuelvas a perder ninguno.",
    knowsAbout: [
      "Centralita telefónica con IA",
      "Agente de voz con IA",
      "Reservas automáticas por teléfono",
      "Reserva automática de citas",
      "Atención al cliente con IA",
      "Bandeja unificada de WhatsApp, Instagram y email",
      "Creación de sitios web profesionales",
      "Auditoría de seguridad web",
      "Automatización de la atención al cliente para pymes",
    ],
    activite: [
      "Creación de sitios web profesionales",
      "Centralita telefónica con inteligencia artificial",
      "Bandeja unificada de WhatsApp, Instagram, Messenger y email",
      "Auditoría de seguridad de dominios",
    ],
  },
  de: {
    description:
      "Komplettplattform für kleine Unternehmen und Selbstständige: professionelle Website, KI-Kundenservice (Telefon, WhatsApp, Instagram, E-Mail) rund um die Uhr und Web-Sicherheitsaudit. Sitz in Bourg-en-Bresse (Ain), Frankreich.",
    disambiguatingDescription:
      "Aevia (Aevia WS) ist ein unabhängiger französischer Softwarehersteller, 2019 in Bourg-en-Bresse von Valentin Milliand gegründet und spezialisiert auf Websites, KI-Telefonannahme und Sicherheitsaudits für kleine Unternehmen. Keine Verbindung zum Unternehmen Aevia der Eiffage-Gruppe, das in Energie und Infrastruktur tätig ist.",
    slogan: "Kunden online finden, und keinen mehr verpassen.",
    knowsAbout: [
      "KI-Telefonzentrale",
      "KI-Sprachagent",
      "Automatische Reservierungen per Telefon",
      "Automatische Terminvereinbarung",
      "KI-Kundenservice",
      "Gemeinsames Postfach für WhatsApp, Instagram und E-Mail",
      "Erstellung professioneller Websites",
      "Web-Sicherheitsaudit",
      "Automatisierung des Kundenservice für kleine Unternehmen",
    ],
    activite: [
      "Erstellung professioneller Websites",
      "KI-Telefonzentrale",
      "Gemeinsames Postfach für WhatsApp, Instagram, Messenger und E-Mail",
      "Sicherheitsaudit für Domains",
    ],
  },
  pt: {
    description:
      "Plataforma completa para pequenas empresas e autônomos: site profissional, atendimento ao cliente com IA (telefone, WhatsApp, Instagram, e-mail) disponível 24 horas por dia e auditoria de segurança web. Com sede em Bourg-en-Bresse (Ain), França.",
    disambiguatingDescription:
      "A Aevia (Aevia WS) é uma empresa francesa independente de software fundada em 2019 em Bourg-en-Bresse por Valentin Milliand, especializada em sites, atendimento telefônico com IA e auditoria de segurança para pequenas empresas. Sem relação com a empresa Aevia do grupo Eiffage, que atua em energia e infraestrutura.",
    slogan: "Encontre clientes na internet, e não perca mais nenhum.",
    knowsAbout: [
      "Central telefônica com IA",
      "Agente de voz com IA",
      "Reservas automáticas por telefone",
      "Agendamento automático",
      "Atendimento ao cliente com IA",
      "Caixa de entrada unificada para WhatsApp, Instagram e e-mail",
      "Criação de sites profissionais",
      "Auditoria de segurança web",
      "Automação do atendimento para pequenas empresas",
    ],
    activite: [
      "Criação de sites profissionais",
      "Central telefônica com inteligência artificial",
      "Caixa de entrada unificada para WhatsApp, Instagram, Messenger e e-mail",
      "Auditoria de segurança de domínio",
    ],
  },
};

export const textesOrganisation = (langue: string) => TEXTES_ORGANISATION[langue] ?? TEXTES_ORGANISATION.fr;
