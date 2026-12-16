/*
  Page « Amazon & Mercado Libre » (13/12/2026), lue par les revues
  d'application d'Amazon et de Mercado Libre. Elle ne doit dire que ce que
  le module fait (skybot-inbox, branche marketplace/2026-12-13) :
  - statut « en préparation, soumission aux plateformes à venir » (arbitrage
    du 14/12/2026 : rien n'est soumis), jamais « disponible » ni « en cours de
    validation » ;
  - aucun prix ;
  - réclamations et remboursements = une personne, l'IA ne rembourse jamais ;
  - Amazon : aucune donnée personnelle d'acheteur, aucune réponse automatique ;
  - liens vers la politique de confidentialité et les conditions.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const M = await import("../lib/marketplaces.ts");
const { LANGUES_OFFRE } = await import("../lib/offre-fondateur.ts");
const lire = (chemin) => readFileSync(new URL(`../${chemin}`, import.meta.url), "utf8");

const MOTS = {
  fr: { statut: /en préparation — soumission aux plateformes à venir/i, rembourse: /ne rembourse jamais/i, pii: /sans aucune donnée personnelle/i, auto: /pas de réponse automatique pour Amazon/i, defaut: /désactivé par défaut/i },
  en: { statut: /in preparation — submission to the platforms to come/i, rembourse: /never refunds/i, pii: /no personal data/i, auto: /no automatic replies for Amazon/i, defaut: /off by default/i },
  es: { statut: /en preparación — envío a las plataformas próximamente/i, rembourse: /nunca reembolsa/i, pii: /sin ningún dato personal/i, auto: /no ofrece respuestas automáticas para Amazon/i, defaut: /desactivado por defecto/i },
  de: { statut: /in Vorbereitung — Einreichung bei den Plattformen folgt/i, rembourse: /erstattet nie/i, pii: /ohne personenbezogene Daten/i, auto: /keine automatischen Antworten/i, defaut: /standardmäßig aus/i },
  pt: { statut: /em preparação — envio às plataformas em breve/i, rembourse: /nunca reembolsa/i, pii: /sem nenhum dado pessoal/i, auto: /não oferece resposta automática para a Amazon/i, defaut: /vem desativado/i },
};

for (const l of LANGUES_OFFRE) {
  test(`${l} : statut, garde-fous et données dits tels que le module les applique`, () => {
    const t = M.TEXTES_MARKETPLACES[l];
    const tout = JSON.stringify(t);
    for (const [nom, motif] of Object.entries(MOTS[l])) assert.match(tout, motif, `${l} : ${nom}`);
    // Jamais « disponible » ni un prix.
    assert.doesNotMatch(tout, /disponible|available|verfügbar|disponível/i, `${l} : annonce une disponibilité`);
    // Rien n'est soumis : ni « en cours de validation » ni « en revue ».
    assert.doesNotMatch(tout, /en cours de validation|pending validation|being reviewed|en revisión|en proceso de validación|geprüft|em análise|em validação/i, `${l} : prétend une soumission`);
    assert.ok(t.titreMeta.length <= 60, `${l} : titre ${t.titreMeta.length} car.`);
    assert.ok(t.descriptionMeta.length <= 155, `${l} : description ${t.descriptionMeta.length} car.`);
    assert.doesNotMatch(tout, /€|\$|\bUSD\b|\bEUR\b|\/mois|\/month|\/mes|\/Monat|\/mês/, `${l} : prix`);
    assert.equal(t.ml.length, 4);
    assert.equal(t.amazon.length, 4);
  });
}

test("même structure et mêmes nombres dans les cinq langues", () => {
  const nombres = (v) => (JSON.stringify(v).match(/\d+/g) ?? []).sort();
  const ref = nombres(M.TEXTES_MARKETPLACES.fr);
  for (const l of LANGUES_OFFRE) assert.deepEqual(nombres(M.TEXTES_MARKETPLACES[l]), ref, l);
});

test("JSON-LD sobre : page et service, aucune offre ni prix", () => {
  for (const l of LANGUES_OFFRE) {
    const g = M.jsonLdMarketplaces(l)["@graph"];
    assert.deepEqual(g.map((n) => n["@type"]).sort(), ["Service", "WebPage"]);
    const s = JSON.stringify(g);
    assert.doesNotMatch(s, /"Offer"|price|"offers"/i);
    assert.equal(g.find((n) => n["@type"] === "WebPage").url, `https://aevia.services/${l}/amazon-mercado-libre`);
  }
});

test("la page est un composant serveur avec canonique, hreflang, JSON-LD et liens légaux", () => {
  const page = lire("app/[locale]/amazon-mercado-libre/page.tsx");
  assert.doesNotMatch(page, /^"use client"/m);
  assert.match(page, /canonical: urlMarketplaces\(locale\)/);
  assert.match(page, /application\/ld\+json/);
  assert.match(page, /urlConfidentialiteMarketplaces\(locale\)/);
  assert.match(page, /urlCgvInbox\(locale\)/);
  assert.equal(M.urlConfidentialiteMarketplaces("fr"), "https://aevia.services/fr/legal/privacy#amazon-mercado-libre");
});

test("plan de site et llms mènent à la page", () => {
  assert.match(lire("app/sitemap.ts"), /urlMarketplaces\(locale\)/);
  assert.match(lire("app/llms.txt/route.ts"), /sectionMarketplacesLlms\(\)/);
  assert.match(lire("app/llms-full.txt/route.ts"), /sectionMarketplacesLlms\(\)/);
  const llms = M.sectionMarketplacesLlms();
  assert.match(llms, /en préparation/);
  assert.doesNotMatch(llms, /en cours de validation/);
  assert.match(llms, /ne rembourse jamais/);
  assert.doesNotMatch(llms, /disponible/i);
});
