/*
  Lot du 31/12/2026 (lib/articles-1231/) : quatre guides d'achat pour Aevia
  Inbox. La parité entre langues est vérifiée par langues-articles.test.mjs.

  Ce test échoue si :
  - un guide manque, change de date, ou n'existe plus dans les cinq langues ;
  - un guide ne mène plus à la page Tarifs d'Inbox et à une page solution, ou
    pointe vers un article inexistant ;
  - un guide n'est plus relié aux autres guides du lot ;
  - une source officielle citée disparaît, ou un titre dépasse 60 / 155 ;
  - le comparatif cesse de dire que nous sommes juge et partie, ou tait nos
    limites (aucun avis public) ;
  - une syntaxe que le rendu du blog ne connaît pas (« > ») revient ;
  - le plan de site oublie un guide ;
  - l'accueil ne met plus en avant le guide d'entrée du lot ;
  - un FAIT clé change : agents vocaux des concurrents tus (publicité
    comparative trompeuse), prix différents de lib/vs-content.ts (la grille
    qui recopie la page Tarifs d'Inbox), limite de formule non appliquée par
    le produit (rappels), coexistence application + API niée, facturation
    « à la conversation », libellés de l'aide WhatsApp inexacts.

    npm test
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { BLOG_POSTS, localizePost, localesForPost } = await import("../lib/blog-posts.ts");
const { default: sitemap } = await import("../app/sitemap.ts");
const { VS_PAGES } = await import("../lib/vs-content.ts");

const SOURCES = {
  "meta-business-agent-whatsapp": [
    "https://faq.whatsapp.com/2112106596314330",
    "https://faq.whatsapp.com/1153795669452207",
    "https://faq.whatsapp.com/1326310392254030",
    "https://faq.whatsapp.com/291930066973116",
    "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    "https://developers.facebook.com/documentation/meta-business-agent/overview",
  ],
  "automatiser-whatsapp-business": [
    "https://faq.whatsapp.com/5957850900902049",
    "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
  ],
  "prise-rendez-vous-whatsapp": ["https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview"],
  "alternatives-trengo-respond-io": [
    "https://rates.trengo.com/",
    "https://help.trengo.com/article/how-to-configure-and-set-up-an-ai-agent-for-voice",
    "https://respond.io/pricing",
    "https://trengo.com/pricing",
    "https://crisp.chat/fr/pricing/",
    "https://www.eesel.ai/pricing",
  ],
};
const LOT = Object.keys(SOURCES);
const LANGUES = ["de", "en", "es", "fr", "pt"];
const INBOX = { fr: "fr", en: "en", es: "es", de: "en", pt: "pt-br" };
const slugs = new Set(BLOG_POSTS.map((p) => p.slug));
const urls = new Set(sitemap().map((e) => e.url));

for (const slug of LOT) {
  const p = BLOG_POSTS.find((x) => x.slug === slug);
  test(`${slug} : existe, daté du 31/12/2026, en cinq langues`, () => {
    assert.ok(p);
    assert.equal(p.date, "2026-12-31");
    assert.deepEqual([...localesForPost(p)].sort(), LANGUES);
  });

  for (const l of LANGUES) {
    test(`${slug} (${l}) : liens, sources, méta, FAQ, plan de site`, () => {
      const a = localizePost(p, l);
      const liens = [...a.content.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
      assert.ok(liens.includes(`https://inbox.aevia.services/${INBOX[l]}/pricing`), "page Tarifs");
      if (slug !== "alternatives-trengo-respond-io")
        assert.ok(liens.some((x) => x.startsWith(`https://inbox.aevia.services/${INBOX[l]}/solutions/`)), "page solution");
      for (const x of liens.filter((x) => x.startsWith("/"))) {
        assert.ok(x.startsWith(`/${l}/blog/`), x);
        assert.ok(slugs.has(x.split("/")[3]), x);
      }
      assert.ok(liens.some((x) => LOT.some((s) => s !== slug && x === `/${l}/blog/${s}`)), "lien vers le lot");
      for (const s of SOURCES[slug]) assert.ok(liens.includes(s), s);
      assert.ok((a.metaTitle ?? a.title).length <= 60, `titre ${a.metaTitle.length}`);
      assert.ok((a.metaDescription ?? a.excerpt).length <= 155, `description ${a.metaDescription.length}`);
      assert.ok(a.faq.length >= 4);
      // Le rendu du blog ne connaît pas les citations « > » : elles sortiraient en texte brut.
      assert.doesNotMatch(a.content, /^> /m, "citation non rendue");
      assert.ok(urls.has(`https://aevia.services/${l}/blog/${slug}`));
    });
  }

  test(`${slug} : aucun texte interdit`, () => {
    assert.doesNotMatch(JSON.stringify(p), /aevia\.io|\b01000\b|Bourg-en-Bresse/);
  });
}

test("le comparatif dit qui l'écrit et ce qui nous manque", () => {
  const p = BLOG_POSTS.find((x) => x.slug === "alternatives-trengo-respond-io");
  const aveux = {
    fr: ["Nous éditons Aevia Inbox", "pas encore d'avis de clients"],
    en: ["We make Aevia Inbox", "do not have public customer reviews yet"],
    es: ["Nosotros hacemos Aevia Inbox", "aún no tenemos opiniones"],
    de: ["ist unser Produkt", "noch keine öffentlichen Kundenbewertungen"],
    pt: ["Nós fazemos o Aevia Inbox", "ainda não temos avaliações"],
  };
  for (const [l, phrases] of Object.entries(aveux))
    for (const x of phrases) assert.ok(localizePost(p, l).content.includes(x), `${l} : ${x}`);
});

test("l'accueil met en avant le guide d'entrée du lot", () => {
  const accueil = readFileSync(new URL("../app/[locale]/page.tsx", import.meta.url), "utf8");
  const debut = accueil.indexOf("const SLUGS_EN_AVANT = [");
  const premier = accueil.slice(debut).match(/^\s+"([a-z0-9-]+)",$/m)[1];
  assert.equal(premier, "meta-business-agent-whatsapp");
});

/* ── Faits ─────────────────────────────────────────────────────────────── */
const texte = (slug, l) => {
  const a = localizePost(BLOG_POSTS.find((x) => x.slug === slug), l);
  return { contenu: a.content, faq: a.faq.map((f) => f.a).join("\n"), tout: a.content + "\n" + a.faq.map((f) => f.a).join("\n") };
};
const ligne = (contenu, debut) => contenu.split("\n").find((x) => x.startsWith(`| [${debut}]`)) ?? "";
const montants = (lignes) => lignes.flatMap((x) => [...`${x.price} ${x.note}`.matchAll(/(\d+) [$€]/g)].map((m) => m[1]));
const vs = (slug) => VS_PAGES.find((x) => x.slug === slug).copy.fr;
const contient = (t, n) => new RegExp(`(?<![\\d.,])${n}(?![\\d]|[.,]\\d)`).test(t);
const AGENT_VOCAL = { fr: /agent vocal IA/, en: /AI voice agent/, es: /agente de voz con IA/, de: /KI-Sprachagent/, pt: /agente de voz com IA/ };

for (const l of LANGUES) {
  test(`comparatif (${l}) : les agents vocaux de respond.io et Trengo sont dits partout`, () => {
    const { contenu, faq } = texte("alternatives-trengo-respond-io", l);
    const respond = ligne(contenu, "respond.io");
    const trengo = ligne(contenu, "Trengo");
    assert.match(respond, AGENT_VOCAL[l]);
    assert.match(respond, /Advanced/);
    assert.match(trengo, AGENT_VOCAL[l]);
    assert.match(trengo, /0[.,]25/);
    assert.match(trengo, /0[.,]40/);
    assert.match(ligne(contenu, "Crisp").split("|")[5], /95/, "Crisp : appels dès 95 $");
    // L'introduction ne présente jamais Aevia comme le seul à décrocher.
    const intro = contenu.split("\n")[0];
    for (const nom of ["respond.io", "Trengo", "Aevia Inbox"]) assert.ok(intro.split(/[.:] /).some((x) => x.includes(nom)), nom);
    assert.match(intro, /respond\.io, Trengo (et|and|y|und|e) Aevia Inbox/);
    const reponse = faq.split("\n").find((x) => AGENT_VOCAL[l].test(x)) ?? "";
    for (const nom of ["respond.io", "Advanced", "Trengo", "Aevia Inbox"]) assert.ok(reponse.includes(nom), `FAQ : ${nom}`);
  });

  test(`comparatif (${l}) : prix identiques à lib/vs-content.ts`, () => {
    const { contenu } = texte("alternatives-trengo-respond-io", l);
    const respond = ligne(contenu, "respond.io");
    for (const n of montants(vs("respond-io").pricingCompetitor)) assert.ok(contient(respond, n), `respond.io ${n}`);
    const base = vs("trengo").pricingCompetitor.filter((x) => x.plan === "Base");
    assert.equal(base.length, 1);
    for (const n of montants(base)) assert.ok(contient(ligne(contenu, "Trengo"), n), `Trengo ${n}`);
  });

  test(`guides (${l}) : premier prix d'Aevia lu dans la grille, limite de 3 canaux, aucun autre palier inventé`, () => {
    const premier = vs("trengo").pricingAevia[0];
    const prix = premier.price.match(/\d+/)[0];
    for (const slug of LOT) assert.ok(contient(texte(slug, l).contenu, prix), `${slug} : ${prix}`);
    const { contenu } = texte("alternatives-trengo-respond-io", l);
    assert.ok(contient(ligne(contenu, "Aevia Inbox"), prix));
    assert.match(contenu, /2[. \u00a0\u202f,]000 [^.]*200/, "2 000 messages ou 200 minutes");
    for (const slug of ["alternatives-trengo-respond-io", "automatiser-whatsapp-business"])
      assert.match(texte(slug, l).contenu, /\b3 (canaux|messaging channels|canales|Nachrichtenkanäle|canais)/, slug);
    // Le code des rappels n'applique aucune limite de formule : ne pas en vendre une.
    assert.doesNotMatch(texte("prise-rendez-vous-whatsapp", l).tout, /\b199\b|\bPro\b/);
  });

  test(`application ou API (${l}) : coexistence dite, facturation au message, sources Meta`, () => {
    const { contenu, faq } = texte("whatsapp-business-api-ou-application-difference", l);
    assert.match(contenu, /coexist|Koexistenz/i);
    assert.match(faq, /coexist|Koexistenz/i);
    assert.ok(contenu.includes("whatsapp/embedded-signup/onboarding-business-app-users/"));
    assert.ok(contenu.includes("whatsapp/pricing"));
    assert.match(ligneTable(contenu, 1), /1[. \u00a0\u202f,]000/);
    assert.doesNotMatch(
      contenu + faq,
      /ne peut pas être sur les deux|cannot be on both|no puede estar en las dos|kann nicht auf beiden|não pode estar nos dois|Facturé à la conversation|Billed per conversation|Facturada por conversación|Abrechnung pro Unterhaltung|Cobrado por conversa,/,
    );
  });
}

/** n-ième ligne de données du premier tableau. */
function ligneTable(contenu, n) {
  return contenu.split("\n").filter((x) => x.startsWith("|"))[n + 1] ?? "";
}

test("Meta Business Agent : libellés exacts de l'aide WhatsApp (relus dans chaque langue le 01/01/2027)", () => {
  const libelles = {
    fr: ["Paramètres de réponse", "Mettre en pause les réponses de l'IA", "Déconnecter et supprimer mon IA"],
    en: ["Response settings", "Disconnect AI", "Pause AI replies", "Disconnect and delete my AI"],
    es: ["Ajustes de respuesta", "Desconectar IA", "Pausar respuestas de la IA", "Desconectar y eliminar mi IA"],
    de: ["Antwort-Einstellungen", "Verbindung zu KI aufheben", "KI-Antworten anhalten", "Meine KI trennen und löschen", "Zustimmen"],
    pt: ["Configurações de resposta", "Desconectar IA", "Pausar respostas da IA", "Desconectar e apagar a IA"],
  };
  for (const [l, L] of Object.entries(libelles))
    for (const x of L) assert.ok(texte("meta-business-agent-whatsapp", l).contenu.includes(`**${x}**`), `${l} : ${x}`);
});
