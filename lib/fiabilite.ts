/*
  Page « Aevia est-il fiable ? / Is Aevia legit? » (28/12/2026), cinq langues.

  C'est la question qu'on pose à un moteur ou à une IA avant d'acheter à une
  jeune entreprise. L'accueil y répond en une phrase ; cette page donne le
  détail, chaque réponse avec le lien qui la prouve.

  Règles du texte :
  - uniquement ce que le site affirme déjà ailleurs (mentions légales, CGV,
    politique de confidentialité, tarifs) ou ce qu'un registre public confirme ;
  - pas d'adresse postale (mentions légales seulement), pas de note, pas de
    nombre de clients ; l'absence d'avis est dite telle quelle ;
  - Aevia Inbox : 14 jours d'essai gratuit dès l'inscription (page Tarifs ;
    `trialEndsAt` dans src/auth/auth.service.ts d'Inbox), PUIS 14 jours pour
    être remboursé après le premier paiement, et 100 € de mise en service.
    Ne pas écrire « sans carte bancaire » : rien ne le garantit.
*/
import { ANNUAIRE, FICHE_GOOGLE, LANGUE_INBOX, LANGUES_A_PROPOS, type LangueAPropos, type Lien } from "./a-propos";
import { CHEMIN_FIABILITE } from "./fiabilite-court";
import { TRUSTPILOT } from "./avis-trustpilot";
import { FICHES_ANNUAIRES } from "./fiches-annuaires";
import { FONDATEUR_ID } from "./fondateur";

export const LANGUES_FIABILITE = LANGUES_A_PROPOS;
export type LangueFiabilite = LangueAPropos;

/** Date du dernier changement de CONTENU (plan de site, JSON-LD, ligne visible). */
export const DATE_FIABILITE = "2026-12-28";

const BASE = "https://aevia.services";
export const urlFiabilite = (l: LangueFiabilite) => `${BASE}/${l}/${CHEMIN_FIABILITE}`;

export interface QuestionFiabilite {
  q: string;
  r: string;
  liens?: Lien[];
}

export interface TexteFiabilite {
  titreMeta: string;
  descriptionMeta: string;
  h1: string;
  chapeau: string;
  questions: QuestionFiabilite[];
  misAJour: string;
  fil: { accueil: string; page: string };
}

const fichesVisibles = (): Lien[] => [
  { texte: "Trustpilot", href: TRUSTPILOT },
  ...FICHES_ANNUAIRES.filter((f) => f.visible).map((f) => ({ texte: f.nom, href: f.url })),
];

export function textesFiabilite(l: LangueFiabilite): TexteFiabilite {
  const legal = (page: string) => `/${l}/legal/${page}`;
  const contact = `/${l}/contact`;
  const apropos = `/${l}/about`;
  const tarifsInbox = `https://inbox.aevia.services/${LANGUE_INBOX[l]}/pricing`;
  switch (l) {
    case "fr":
      return {
        titreMeta: "Aevia est-il fiable ? Les faits à vérifier",
        descriptionMeta:
          "SIREN, hébergement des données, RGPD, paiement par Stripe, remboursement : ce qu'on peut vérifier sur Aevia avant d'acheter, avec les liens.",
        h1: "Aevia est-il fiable ?",
        chapeau:
          "Aevia est une entreprise française immatriculée (SIREN 852 546 225), créée en 2019 et dirigée par son fondateur, Valentin Milliand. Ses prix et ses conditions sont publics, les paiements passent par Stripe et les données d'Aevia Inbox sont stockées dans l'Union européenne. Chaque point ci-dessous renvoie à une source que vous pouvez ouvrir.",
        questions: [
          {
            q: "Aevia est-elle une entreprise réelle ?",
            r: "Oui. Aevia est le nom commercial d'Aevia WS, entreprise individuelle de Valentin Milliand, immatriculée au RCS de Bourg-en-Bresse sous le SIREN 852 546 225. L'Annuaire des entreprises de l'État affiche ces informations, et les mentions légales donnent le SIRET et l'adresse complète.",
            liens: [
              { texte: "Annuaire des entreprises (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Mentions légales", href: legal("mentions") },
            ],
          },
          {
            q: "Est-ce la même société que l'Aevia d'Eiffage ?",
            r: "Non. Le groupe Eiffage a une filiale du même nom, qui travaille dans l'énergie et les infrastructures. Il n'y a aucun lien entre les deux. Notre site est aevia.services.",
            liens: [{ texte: "À propos d'Aevia", href: apropos }],
          },
          {
            q: "Où sont hébergées mes données ?",
            r: "La base de données d'Aevia Inbox (comptes, conversations, contacts) est à Francfort, en Allemagne, et les serveurs applicatifs sont à Amsterdam, aux Pays-Bas. Certains sous-traitants, dont des fournisseurs d'IA, sont établis aux États-Unis : ces transferts sont encadrés par les clauses contractuelles types de la Commission européenne. La liste complète est dans la politique de confidentialité.",
            liens: [{ texte: "Politique de confidentialité", href: legal("privacy") }],
          },
          {
            q: "Comment Aevia applique-t-elle le RGPD ?",
            r: "La politique de confidentialité nomme chaque sous-traitant et ce qu'il reçoit. Les entreprises clientes peuvent demander un accord de traitement des données (DPA), et toute personne peut demander l'accès à ses données ou leur suppression, à privacy@aevia.services. La mesure d'audience ne démarre qu'après votre accord.",
            liens: [
              { texte: "Politique de confidentialité", href: legal("privacy") },
              { texte: "Politique de cookies", href: legal("cookies") },
            ],
          },
          {
            q: "Le paiement est-il sécurisé ?",
            r: "Les paiements par carte sont traités par Stripe, certifié PCI DSS niveau 1. Aevia ne voit pas et ne stocke pas votre numéro de carte : nous ne gardons que la référence de la transaction et le montant.",
            liens: [{ texte: "Politique de confidentialité", href: legal("privacy") }],
          },
          {
            q: "Y a-t-il un essai gratuit ?",
            r: "Oui. Aevia Inbox s'essaie gratuitement pendant 14 jours dès l'inscription. Ensuite, l'abonnement est sans engagement, avec 100 € de mise en service à régler une seule fois. Pour un premier abonnement, vous avez encore 14 jours après le premier paiement pour demander le remboursement par email, sans vous justifier. Aevia Launch montre un aperçu gratuit du site avant tout paiement, et l'audit d'Aevia Security est gratuit.",
            liens: [
              { texte: "Tarifs Aevia Inbox", href: tarifsInbox },
              { texte: "Conditions générales", href: legal("terms") },
            ],
          },
          {
            q: "Où trouver des avis sur Aevia ?",
            r: "Il n'y a pas encore d'avis de clients à lire, et nous préférons le dire plutôt que d'en inventer. Aevia a une fiche d'établissement Google et des fiches sur plusieurs annuaires de logiciels, où un client peut laisser le sien. Aucune note n'est affichée sur ce site.",
            liens: [{ texte: "Fiche d'établissement Google", href: FICHE_GOOGLE }, ...fichesVisibles()],
          },
          {
            q: "Que se passe-t-il en cas de problème ?",
            r: "Vous écrivez ou vous appelez le fondateur, dont l'email et le téléphone sont sur la page contact. Un remboursement est toujours décidé par une personne, jamais par un agent IA. L'abonnement Aevia Inbox se résilie à tout moment et s'arrête à la fin de la période de facturation en cours.",
            liens: [
              { texte: "Page contact", href: contact },
              { texte: "Conditions générales", href: legal("terms") },
            ],
          },
        ],
        misAJour: "Mis à jour le",
        fil: { accueil: "Accueil", page: "Aevia est-il fiable ?" },
      };
    case "en":
      return {
        titreMeta: "Is Aevia legit? The facts you can check",
        descriptionMeta:
          "Company registration, data hosting, GDPR, Stripe payments, refunds: what you can check about Aevia before you buy, with the links.",
        h1: "Is Aevia legit?",
        chapeau:
          "Aevia is a registered French business (SIREN 852 546 225), created in 2019 and run by its founder, Valentin Milliand. Its prices and terms are public, payments go through Stripe, and Aevia Inbox data is stored in the European Union. Every point below links to a source you can open.",
        questions: [
          {
            q: "Is Aevia a real company?",
            r: "Yes. Aevia is the trading name of Aevia WS, Valentin Milliand's sole proprietorship, registered with the Bourg-en-Bresse Trade and Companies Register under SIREN 852 546 225. The French government's business directory shows this record, and the legal notice gives the SIRET number and the full address.",
            liens: [
              { texte: "French business directory (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Legal notice", href: legal("mentions") },
            ],
          },
          {
            q: "Is it the same company as Eiffage's Aevia?",
            r: "No. The Eiffage group has a subsidiary with the same name, which works in energy and infrastructure. The two are not linked. Our website is aevia.services.",
            liens: [{ texte: "About Aevia", href: apropos }],
          },
          {
            q: "Where is my data hosted?",
            r: "The Aevia Inbox database (accounts, conversations, contacts) is in Frankfurt, Germany, and the application servers are in Amsterdam, the Netherlands. Some processors, including AI providers, are established in the United States: those transfers are covered by the European Commission's standard contractual clauses. The full list is in the privacy policy.",
            liens: [{ texte: "Privacy policy", href: legal("privacy") }],
          },
          {
            q: "How does Aevia apply the GDPR?",
            r: "The privacy policy names every processor and what it receives. Business customers can ask for a data processing agreement (DPA), and anyone can ask to access or delete their data, at privacy@aevia.services. Audience measurement starts only after you agree.",
            liens: [
              { texte: "Privacy policy", href: legal("privacy") },
              { texte: "Cookie policy", href: legal("cookies") },
            ],
          },
          {
            q: "Is payment secure?",
            r: "Card payments are processed by Stripe, which is PCI DSS Level 1 certified. Aevia does not see or store your card number: we only keep the transaction reference and the amount.",
            liens: [{ texte: "Privacy policy", href: legal("privacy") }],
          },
          {
            q: "Is there a free trial?",
            r: "Yes. Aevia Inbox has a 14-day free trial from sign-up. After that, the subscription has no commitment, with a one-off €100 setup fee. On a first subscription, you also have 14 days after the first payment to ask for a refund by email, with no questions asked. Aevia Launch shows a free preview of the website before any payment, and the Aevia Security audit is free.",
            liens: [
              { texte: "Aevia Inbox pricing", href: tarifsInbox },
              { texte: "Terms and conditions", href: legal("terms") },
            ],
          },
          {
            q: "Where can I find Aevia reviews?",
            r: "There are no customer reviews to read yet, and we would rather say so than invent them. Aevia has a Google Business Profile and listings on several software directories, where a customer can leave one. No rating is shown on this website.",
            liens: [{ texte: "Google Business Profile", href: FICHE_GOOGLE }, ...fichesVisibles()],
          },
          {
            q: "What happens if something goes wrong?",
            r: "You write to or call the founder, whose email and phone number are on the contact page. A refund is always decided by a person, never by an AI agent. The Aevia Inbox subscription can be cancelled at any time and stops at the end of the current billing period.",
            liens: [
              { texte: "Contact page", href: contact },
              { texte: "Terms and conditions", href: legal("terms") },
            ],
          },
        ],
        misAJour: "Updated on",
        fil: { accueil: "Home", page: "Is Aevia legit?" },
      };
    case "es":
      return {
        titreMeta: "¿Es fiable Aevia? Los datos que puede comprobar",
        descriptionMeta:
          "Registro de la empresa, alojamiento de datos, RGPD, pagos con Stripe, reembolsos: lo que puede comprobar sobre Aevia antes de comprar.",
        h1: "¿Es fiable Aevia?",
        chapeau:
          "Aevia es una empresa francesa registrada (SIREN 852 546 225), creada en 2019 y dirigida por su fundador, Valentin Milliand. Sus precios y condiciones son públicos, los pagos pasan por Stripe y los datos de Aevia Inbox se guardan en la Unión Europea. Cada punto enlaza a una fuente que puede abrir.",
        questions: [
          {
            q: "¿Aevia es una empresa real?",
            r: "Sí. Aevia es el nombre comercial de Aevia WS, empresa individual de Valentin Milliand, inscrita en el Registro Mercantil y de Sociedades de Bourg-en-Bresse con el SIREN 852 546 225. El directorio de empresas del Estado francés muestra estos datos, y el aviso legal indica el SIRET y la dirección completa.",
            liens: [
              { texte: "Directorio de empresas de Francia (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Aviso legal", href: legal("mentions") },
            ],
          },
          {
            q: "¿Es la misma empresa que la Aevia de Eiffage?",
            r: "No. El grupo Eiffage tiene una filial con el mismo nombre, que trabaja en energía e infraestructuras. No hay ninguna relación entre las dos. Nuestro sitio es aevia.services.",
            liens: [{ texte: "Sobre Aevia", href: apropos }],
          },
          {
            q: "¿Dónde se alojan mis datos?",
            r: "La base de datos de Aevia Inbox (cuentas, conversaciones, contactos) está en Fráncfort, Alemania, y los servidores de la aplicación están en Ámsterdam, Países Bajos. Algunos encargados del tratamiento, entre ellos proveedores de IA, están establecidos en Estados Unidos: esas transferencias se rigen por las cláusulas contractuales tipo de la Comisión Europea. La lista completa está en la política de privacidad.",
            liens: [{ texte: "Política de privacidad", href: legal("privacy") }],
          },
          {
            q: "¿Cómo aplica Aevia el RGPD?",
            r: "La política de privacidad nombra a cada encargado del tratamiento y lo que recibe. Las empresas clientes pueden pedir un acuerdo de tratamiento de datos (DPA), y cualquier persona puede pedir el acceso a sus datos o su supresión en privacy@aevia.services. La medición de audiencia solo empieza después de su consentimiento.",
            liens: [
              { texte: "Política de privacidad", href: legal("privacy") },
              { texte: "Política de cookies", href: legal("cookies") },
            ],
          },
          {
            q: "¿El pago es seguro?",
            r: "Los pagos con tarjeta los procesa Stripe, con certificación PCI DSS de nivel 1. Aevia no ve ni guarda su número de tarjeta: solo conservamos la referencia de la transacción y el importe.",
            liens: [{ texte: "Política de privacidad", href: legal("privacy") }],
          },
          {
            q: "¿Hay una prueba gratuita?",
            r: "Sí. Aevia Inbox se prueba gratis durante 14 días desde el registro. Después, la suscripción es sin permanencia, con 100 € de puesta en marcha que se pagan una sola vez. En una primera suscripción, tiene además 14 días desde el primer pago para pedir el reembolso por email, sin justificarse. Aevia Launch muestra una vista previa gratuita de la web antes de cualquier pago, y la auditoría de Aevia Security es gratuita.",
            liens: [
              { texte: "Precios de Aevia Inbox", href: tarifsInbox },
              { texte: "Condiciones generales", href: legal("terms") },
            ],
          },
          {
            q: "¿Dónde encontrar opiniones sobre Aevia?",
            r: "Todavía no hay opiniones de clientes que leer, y preferimos decirlo antes que inventarlas. Aevia tiene un perfil de Google Business y fichas en varios directorios de software, donde un cliente puede dejar la suya. En este sitio no se muestra ninguna nota.",
            liens: [{ texte: "Perfil de Google Business", href: FICHE_GOOGLE }, ...fichesVisibles()],
          },
          {
            q: "¿Qué pasa si hay un problema?",
            r: "Usted escribe o llama al fundador, cuyo email y teléfono están en la página de contacto. Un reembolso siempre lo decide una persona, nunca un agente de IA. La suscripción de Aevia Inbox se cancela en cualquier momento y termina al final del periodo de facturación en curso.",
            liens: [
              { texte: "Página de contacto", href: contact },
              { texte: "Condiciones generales", href: legal("terms") },
            ],
          },
        ],
        misAJour: "Actualizado el",
        fil: { accueil: "Inicio", page: "¿Es fiable Aevia?" },
      };
    case "de":
      return {
        titreMeta: "Ist Aevia seriös? Die Fakten zum Nachprüfen",
        descriptionMeta:
          "Registereintrag, Datenhosting, DSGVO, Zahlung über Stripe, Erstattung: was Sie vor dem Kauf über Aevia nachprüfen können, mit Links.",
        h1: "Ist Aevia seriös?",
        chapeau:
          "Aevia ist ein eingetragenes französisches Unternehmen (SIREN 852 546 225), 2019 gegründet und von seinem Gründer Valentin Milliand geführt. Preise und Bedingungen sind öffentlich, Zahlungen laufen über Stripe, und die Daten von Aevia Inbox liegen in der Europäischen Union. Jeder Punkt verweist auf eine Quelle, die Sie öffnen können.",
        questions: [
          {
            q: "Ist Aevia ein echtes Unternehmen?",
            r: "Ja. Aevia ist der Handelsname von Aevia WS, dem Einzelunternehmen von Valentin Milliand, eingetragen im Handels- und Gesellschaftsregister Bourg-en-Bresse unter der SIREN 852 546 225. Das Unternehmensverzeichnis des französischen Staates zeigt diesen Eintrag, und das Impressum nennt die SIRET-Nummer und die vollständige Anschrift.",
            liens: [
              { texte: "Französisches Unternehmensverzeichnis (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Impressum", href: legal("mentions") },
            ],
          },
          {
            q: "Ist es dieselbe Firma wie die Aevia von Eiffage?",
            r: "Nein. Die Eiffage-Gruppe hat eine gleichnamige Tochtergesellschaft, die im Energie- und Infrastrukturbereich tätig ist. Zwischen beiden besteht keine Verbindung. Unsere Website ist aevia.services.",
            liens: [{ texte: "Über Aevia", href: apropos }],
          },
          {
            q: "Wo werden meine Daten gehostet?",
            r: "Die Datenbank von Aevia Inbox (Konten, Unterhaltungen, Kontakte) liegt in Frankfurt, Deutschland, die Anwendungsserver stehen in Amsterdam, Niederlande. Einige Auftragsverarbeiter, darunter KI-Anbieter, sind in den USA ansässig: Diese Übermittlungen sind durch die Standardvertragsklauseln der Europäischen Kommission abgesichert. Die vollständige Liste steht in der Datenschutzerklärung.",
            liens: [{ texte: "Datenschutzerklärung", href: legal("privacy") }],
          },
          {
            q: "Wie setzt Aevia die DSGVO um?",
            r: "Die Datenschutzerklärung nennt jeden Auftragsverarbeiter und was er erhält. Geschäftskunden können einen Auftragsverarbeitungsvertrag (DPA) anfordern, und jede Person kann unter privacy@aevia.services Auskunft über ihre Daten oder deren Löschung verlangen. Die Reichweitenmessung beginnt erst nach Ihrer Zustimmung.",
            liens: [
              { texte: "Datenschutzerklärung", href: legal("privacy") },
              { texte: "Cookie-Richtlinie", href: legal("cookies") },
            ],
          },
          {
            q: "Ist die Zahlung sicher?",
            r: "Kartenzahlungen werden von Stripe verarbeitet, zertifiziert nach PCI DSS Level 1. Aevia sieht und speichert Ihre Kartennummer nicht: Wir bewahren nur die Transaktionsreferenz und den Betrag auf.",
            liens: [{ texte: "Datenschutzerklärung", href: legal("privacy") }],
          },
          {
            q: "Gibt es eine kostenlose Testphase?",
            r: "Ja. Aevia Inbox lässt sich ab der Anmeldung 14 Tage kostenlos testen. Danach ist das Abonnement ohne Vertragsbindung, mit einer einmaligen Einrichtungsgebühr von 100 €. Beim ersten Abonnement haben Sie zusätzlich 14 Tage nach der ersten Zahlung, um per E-Mail und ohne Begründung die Erstattung zu verlangen. Aevia Launch zeigt vor jeder Zahlung eine kostenlose Vorschau der Website, und das Audit von Aevia Security ist kostenlos.",
            liens: [
              { texte: "Preise Aevia Inbox", href: tarifsInbox },
              { texte: "Allgemeine Geschäftsbedingungen", href: legal("terms") },
            ],
          },
          {
            q: "Wo finde ich Bewertungen zu Aevia?",
            r: "Es gibt noch keine Kundenbewertungen zu lesen, und das sagen wir lieber, als welche zu erfinden. Aevia hat ein Google-Unternehmensprofil und Einträge in mehreren Softwareverzeichnissen, wo Kunden eine Bewertung hinterlassen können. Auf dieser Website wird keine Note angezeigt.",
            liens: [{ texte: "Google-Unternehmensprofil", href: FICHE_GOOGLE }, ...fichesVisibles()],
          },
          {
            q: "Was passiert, wenn es ein Problem gibt?",
            r: "Sie schreiben dem Gründer oder rufen ihn an; E-Mail und Telefonnummer stehen auf der Kontaktseite. Über eine Erstattung entscheidet immer ein Mensch, nie ein KI-Agent. Das Abonnement von Aevia Inbox ist jederzeit kündbar und endet zum Ende des laufenden Abrechnungszeitraums.",
            liens: [
              { texte: "Kontaktseite", href: contact },
              { texte: "Allgemeine Geschäftsbedingungen", href: legal("terms") },
            ],
          },
        ],
        misAJour: "Aktualisiert am",
        fil: { accueil: "Startseite", page: "Ist Aevia seriös?" },
      };
    case "pt":
      return {
        titreMeta: "A Aevia é confiável? Os fatos para verificar",
        descriptionMeta:
          "Registro da empresa, hospedagem dos dados, RGPD, pagamento pela Stripe, reembolso: o que você pode verificar sobre a Aevia antes de comprar.",
        h1: "A Aevia é confiável?",
        chapeau:
          "A Aevia é uma empresa francesa registrada (SIREN 852 546 225), criada em 2019 e dirigida por seu fundador, Valentin Milliand. Seus preços e termos são públicos, os pagamentos passam pela Stripe e os dados do Aevia Inbox ficam na União Europeia. Cada ponto abaixo leva a uma fonte que você pode abrir.",
        questions: [
          {
            q: "A Aevia é uma empresa real?",
            r: "Sim. Aevia é o nome comercial da Aevia WS, empresa individual de Valentin Milliand, registrada no Registro do Comércio e das Sociedades de Bourg-en-Bresse com o SIREN 852 546 225. O diretório de empresas do governo francês mostra esse registro, e os avisos legais trazem o SIRET e o endereço completo.",
            liens: [
              { texte: "Diretório de empresas da França (data.gouv.fr)", href: ANNUAIRE },
              { texte: "Avisos legais", href: legal("mentions") },
            ],
          },
          {
            q: "É a mesma empresa que a Aevia da Eiffage?",
            r: "Não. O grupo Eiffage tem uma subsidiária com o mesmo nome, que atua em energia e infraestrutura. Não há nenhuma ligação entre as duas. Nosso site é aevia.services.",
            liens: [{ texte: "Sobre a Aevia", href: apropos }],
          },
          {
            q: "Onde ficam hospedados os meus dados?",
            r: "O banco de dados do Aevia Inbox (contas, conversas, contatos) fica em Frankfurt, na Alemanha, e os servidores do aplicativo ficam em Amsterdã, nos Países Baixos. Alguns operadores, entre eles fornecedores de IA, estão estabelecidos nos Estados Unidos: essas transferências seguem as cláusulas contratuais padrão da Comissão Europeia. A lista completa está na política de privacidade.",
            liens: [{ texte: "Política de privacidade", href: legal("privacy") }],
          },
          {
            q: "Como a Aevia aplica o RGPD?",
            r: "A política de privacidade nomeia cada operador e o que ele recebe. As empresas clientes podem pedir um acordo de tratamento de dados (DPA), e qualquer pessoa pode pedir acesso aos seus dados ou a exclusão deles em privacy@aevia.services. A medição de audiência só começa depois do seu consentimento.",
            liens: [
              { texte: "Política de privacidade", href: legal("privacy") },
              { texte: "Política de cookies", href: legal("cookies") },
            ],
          },
          {
            q: "O pagamento é seguro?",
            r: "Os pagamentos com cartão são processados pela Stripe, certificada PCI DSS nível 1. A Aevia não vê nem armazena o número do seu cartão: guardamos apenas a referência da transação e o valor.",
            liens: [{ texte: "Política de privacidade", href: legal("privacy") }],
          },
          {
            q: "Há um teste grátis?",
            r: "Sim. O Aevia Inbox tem 14 dias de teste grátis a partir do cadastro. Depois, a assinatura é sem fidelidade, com 100 € de implantação pagos uma única vez. Na primeira assinatura, você ainda tem 14 dias após o primeiro pagamento para pedir o reembolso por e-mail, sem se justificar. O Aevia Launch mostra uma prévia gratuita do site antes de qualquer pagamento, e a auditoria do Aevia Security é gratuita.",
            liens: [
              { texte: "Preços do Aevia Inbox", href: tarifsInbox },
              { texte: "Termos e condições", href: legal("terms") },
            ],
          },
          {
            q: "Onde encontrar avaliações da Aevia?",
            r: "Ainda não há avaliações de clientes para ler, e preferimos dizer isso a inventá-las. A Aevia tem um perfil da empresa no Google e fichas em vários diretórios de software, onde um cliente pode deixar a sua. Nenhuma nota é exibida neste site.",
            liens: [{ texte: "Perfil da empresa no Google", href: FICHE_GOOGLE }, ...fichesVisibles()],
          },
          {
            q: "O que acontece se houver um problema?",
            r: "Você escreve ou liga para o fundador, cujo e-mail e telefone estão na página de contato. Um reembolso é sempre decidido por uma pessoa, nunca por um agente de IA. A assinatura do Aevia Inbox pode ser cancelada a qualquer momento e termina no fim do período de cobrança em curso.",
            liens: [
              { texte: "Página de contato", href: contact },
              { texte: "Termos e condições", href: legal("terms") },
            ],
          },
        ],
        misAJour: "Atualizado em",
        fil: { accueil: "Início", page: "A Aevia é confiável?" },
      };
  }
}

/** FAQPage et fil d'Ariane, tirés du texte affiché : ils ne peuvent pas diverger. */
export function jsonLdFiabilite(l: LangueFiabilite) {
  const t = textesFiabilite(l);
  const url = urlFiabilite(l);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${url}#webpage`,
        url,
        name: t.h1,
        description: t.chapeau,
        inLanguage: l === "pt" ? "pt-BR" : l,
        isPartOf: { "@id": `${BASE}/#website` },
        about: { "@id": `${BASE}/#organization` },
        author: { "@id": FONDATEUR_ID },
        publisher: { "@id": `${BASE}/#organization` },
        datePublished: DATE_FIABILITE,
        dateModified: DATE_FIABILITE,
        mainEntity: t.questions.map((x) => ({
          "@type": "Question",
          name: x.q,
          acceptedAnswer: { "@type": "Answer", text: x.r },
        })),
      },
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
