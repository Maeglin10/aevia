/*
  Ce que donne l'audit de sécurité SANS compte (23/12/2026) : une note sur 100
  et les principaux problèmes. Le rapport complet, ses recommandations et son
  PDF demandent un compte gratuit (API Security : GET /audit/:id/pdf derrière
  AeviaAuthGuard). Le hub promettait encore tout sans compte, cinq langues.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const lire = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const { BLOG_POSTS, localesForPost, localizePost } = await import("../lib/blog-posts.ts");
const COMPTE = { fr: /compte gratuit/, en: /free account/, es: /cuenta gratuita/, de: /kostenlose[mns] Konto/, pt: /conta gratuita/ };
const PRINCIPAUX = { fr: /principaux problèmes/, en: /main issues/, es: /principales problemas/, de: /wichtigsten gefundenen Probleme/, pt: /principais problemas/ };
const INTERDITS =
  /liste des corrections|Les corrections à faire|rapport PDF à télécharger|un rapport clair|list of fixes|fixes to make|downloadable PDF|a clear report|lista de correcciones|correcciones a hacer|PDF descargable|un informe claro|Liste der Korrekturen|nötigen Korrekturen|PDF-Bericht zum|verständlichen Bericht|lista de correções|correções a fazer|PDF para baixar|um relatório claro/i;
const COMPLET = /\bPDF\b|rapport complet|full report|informe completo|vollständigen? Bericht|relatório completo|recommandations?|recommendations?|recomendaciones|Empfehlungen|recomendações/i;

for (const l of ["fr", "en", "es", "de", "pt"]) {
  test(`${l} : l'accueil dit la note et les principaux problèmes, le reste avec un compte`, () => {
    const brut = lire(`messages/${l}.json`);
    assert.doesNotMatch(brut, INTERDITS);
    const m = JSON.parse(brut);
    const faq = m.faq.items.find((x) => /HSTS/.test(x.a)).a;
    const { security_desc, security_f2, security_f3 } = m.products;
    for (const t of [security_desc, faq]) assert.match(t, PRINCIPAUX[l], t);
    for (const phrase of [security_f2, security_f3, ...`${security_desc} ${faq}`.split(/(?<=\.)\s/)]) {
      if (COMPLET.test(phrase)) assert.match(phrase, COMPTE[l], phrase);
    }
  });
}

test("llms.txt, llms-full.txt et la documentation : rapport IA et PDF avec un compte", () => {
  for (const f of ["app/llms.txt/route.ts", "app/llms-full.txt/route.ts"]) {
    const t = lire(f);
    assert.doesNotMatch(t, /rapport rédigé par IA \(Claude/, f);
    assert.match(t, /Avec un compte gratuit : le rapport complet,? rédigé par IA/, f);
  }
  const doc = lire("app/[locale]/docs/security/page.tsx").replace(/\s+/g, " ");
  assert.match(doc, /Avec un compte gratuit, le rapport complet ajoute/);
  assert.match(doc, /Avec un compte gratuit, une fois l&apos;audit terminé/);
});

test("articles : les recommandations d'Aevia Security sont liées au compte", () => {
  let vus = 0;
  for (const p of BLOG_POSTS) {
    for (const l of localesForPost(p)) {
      for (const ligne of localizePost(p, l).content.split("\n")) {
        if (/Aevia Security/.test(ligne) && /recommandations concrètes|concrete recommendations|recomendaciones concretas|konkrete Empfehlungen|recomendações concretas/i.test(ligne)) {
          vus++;
          assert.match(ligne, COMPTE[l], `${p.slug}/${l}`);
        }
      }
    }
  }
  assert.ok(vus >= 5);
});

/*
  Vérifié dans le code de Security le 23/12/2026 : note sur 100 (jamais A+ à
  F), aucun abonnement, DKIM non contrôlé, rapport lié au compte (GET
  /audit/:id derrière AeviaAuthGuard, filtré par userId), sondes sans IA.
*/
test("documentation Security : forfaits sans abonnement, rapport privé", () => {
  const doc = lire("app/[locale]/docs/security/page.tsx").replace(/\s+/g, " ");
  assert.doesNotMatch(doc, /abonnements? mensuels?|surveillance récurrente|URL partageable|\bCVE\b/);
  assert.match(doc, /Il n&apos;y a pas d&apos;abonnement/);
  assert.match(doc, /security\.aevia\.services\/pricing/);
});

test("article Marseille : seulement ce que Security donne", () => {
  const p = BLOG_POSTS.find((x) => x.slug === "audit-securite-site-web-marseille-ia");
  const tout = JSON.stringify([p.title, p.excerpt, localizePost(p, "fr").content, p.faq ?? []]) + lire("lib/blog-faq-ajouts.ts");
  assert.doesNotMatch(tout, /A\+ à F|propulsé par l'IA|réalisé par l'IA|l'IA simule|plans? d'action étape|60 secondes avec l'IA/);
  assert.match(p.content, /note sur 100/);
  assert.match(p.content, /Avec un compte gratuit, vous obtenez le rapport complet, rédigé par IA/);
});

test("tester-securite : sans inscription, la note et les principaux problèmes ; le rapport avec un compte", () => {
  const p = BLOG_POSTS.find((x) => x.slug === "tester-securite-site-web-gratuit");
  const COURT = { fr: /principaux problèmes/, en: /main issues/, es: /principales problemas/, de: /wichtigsten? Probleme/, pt: /principais problemas/ };
  const SANS = /sans inscription|no sign-up|sin registro|ohne Registrierung|sem cadastro/;
  for (const l of ["fr", "en", "es", "de", "pt"]) {
    const lignes = localizePost(p, l).content.split("\n");
    const promesses = lignes.filter((x) => SANS.test(x) && (/security\.aevia/.test(x) || /^\| .*(Audit|audit|Auditor)/.test(x)));
    assert.ok(promesses.length >= 2, l);
    for (const x of promesses) assert.match(x, COURT[l], `${l} : ${x}`);
    const outil = lignes.find((x) => x.startsWith("| [Aevia Security]"));
    assert.match(outil, COMPTE[l]);
    assert.match(outil, COURT[l]);
  }
});

test("articles : Aevia Security ne contrôle pas DKIM", () => {
  for (const p of BLOG_POSTS) {
    for (const l of localesForPost(p)) {
      assert.doesNotMatch(localizePost(p, l).content, /\*\*Aevia Security\*\*[^\n]*SPF, DKIM/, `${p.slug}/${l}`);
    }
  }
  assert.doesNotMatch(lire("lib/decouverte-ia.ts"), /DNS \(SPF, DKIM/);
});

// Le code cherche le DOMAINE dans les fuites publiées (HIBP `breaches?Domain=`),
// pas les comptes. « Réponse à une fuite d'identifiants » reste : c'est le nom d'un forfait.
test("articles : l'audit gratuit cherche le domaine dans des fuites connues, pas des identifiants", () => {
  const FUITE = { fr: /domaine apparaît|présence de votre domaine/, en: /domain appears in known data breaches/, es: /dominio aparece en filtraciones de datos conocidas/, de: /Domain in bekannten Datenlecks auftaucht/, pt: /domínio aparece em vazamentos de dados conhecidos/ };
  const AUDIT = /^- \*\*[^*]*(audit|auditor)[^*]*\*\*/i;
  const IDENTIFIANTS = /fuites d'identifiants|leaked credentials|credential leaks|filtraciones de credenciales|geleakte Zugangsdaten|Zugangsdaten-Lecks|vazamentos de credenciais/;
  for (const slug of ["site-pirate-que-faire", "site-non-securise-que-faire", "mails-arrivent-dans-les-spams"]) {
    const p = BLOG_POSTS.find((x) => x.slug === slug);
    for (const l of ["fr", "en", "es", "de", "pt"]) {
      const lignes = localizePost(p, l).content.split("\n").filter((x) => AUDIT.test(x));
      assert.ok(lignes.some((x) => FUITE[l].test(x)), `${slug}/${l}`);
      for (const x of lignes) assert.doesNotMatch(x, IDENTIFIANTS, `${slug}/${l}`);
    }
  }
});

test("fichiers pour les IA : un audit et des forfaits, pas de surveillance", () => {
  for (const f of ["app/llms.txt/route.ts", "app/llms-full.txt/route.ts", "lib/decouverte-ia.ts"]) {
    assert.doesNotMatch(lire(f), /surveillance de sécurité/i, f);
    assert.match(lire(f), /corrections au forfait/, f);
  }
});
