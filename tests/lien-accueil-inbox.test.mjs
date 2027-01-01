/*
  La requête de marque « Aevia Inbox » (01/01/2027).

  Valentin a cherché « Aevia Inbox » : YouTube en tête, aucune page du site dans
  les six premières pages. Search Console : la racine inbox.aevia.services est
  « inconnue de Google », l'accueil /fr n'a pas été relu depuis le 05/09, et
  aucune page d'origine ne lui est connue. Tous les liens du hub visaient la
  racine, qui répond 307, et le texte du lien ne disait jamais « Aevia Inbox ».

  Règle : le hub lie l'accueil d'Inbox dans la langue du lecteur, jamais la
  racine, et chaque page porte un lien dont le texte est le nom du produit.
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = fileURLToPath(new URL("..", import.meta.url));
const lire = (f) => readFileSync(join(RACINE, f), "utf8");
const { accueilInbox, liensProduitsPied } = await import("../lib/besoins.ts");
const { formaterLigne } = await import("../lib/blog-format.ts");
const { BLOG_POSTS, LANGUES_BLOG, localizePost, localesForPost } = await import("../lib/blog-posts.ts");

const ATTENDU = { fr: "fr", en: "en", es: "es", de: "en", pt: "pt-br" };
const RACINE_NUE = /https:\/\/inbox\.aevia\.services\/?(?![\w/#.-])/;

test("accueil d'Inbox : la langue du lecteur, l'anglais pour l'allemand", () => {
  for (const [l, cible] of Object.entries(ATTENDU)) {
    assert.equal(accueilInbox(l), `https://inbox.aevia.services/${cible}`);
  }
  assert.equal(accueilInbox("it"), "https://inbox.aevia.services/en");
});

test("pied de page : chaque page du hub lie l'accueil d'Inbox avec le nom du produit", () => {
  for (const l of LANGUES_BLOG) {
    const lien = liensProduitsPied(l).find((x) => x.href === accueilInbox(l));
    assert.ok(lien, l);
    assert.equal(JSON.parse(lire(`messages/${l}.json`)).footer[lien.cle], "Aevia Inbox", l);
  }
});

test("accueil : le bouton de la carte nomme le produit", () => {
  for (const l of LANGUES_BLOG) {
    assert.match(lire(`messages/${l}.json`), /"inbox_cta": "[^"]*Aevia Inbox[^"]*"/, l);
  }
});

test("articles : aucun lien rendu ne vise la racine d'Inbox, dans aucune langue", () => {
  let vus = 0;
  for (const post of BLOG_POSTS) {
    for (const l of localesForPost(post)) {
      for (const ligne of localizePost(post, l).content.split("\n")) {
        if (/\]\(https:\/\/inbox\.aevia\.services\/?\)/.test(ligne)) vus++;
        const html = formaterLigne(ligne, l);
        for (const [, href] of html.matchAll(/href="([^"]+)"/g)) assert.doesNotMatch(href, RACINE_NUE, `${post.slug} ${l}`);
      }
    }
  }
  assert.ok(vus > 10, "le corpus contient encore des liens vers la racine : c'est le rendu qui les corrige");
  assert.match(
    formaterLigne("[Aevia Inbox](https://inbox.aevia.services) et [tarifs](https://inbox.aevia.services/fr/pricing)", "pt"),
    /href="https:\/\/inbox\.aevia\.services\/pt-br".*href="https:\/\/inbox\.aevia\.services\/fr\/pricing"/,
  );
});

test("gabarits : aucun href ni url écrit vers la racine d'Inbox", () => {
  const fichiers = ["app", "components"].flatMap((d) =>
    readdirSync(join(RACINE, d), { recursive: true }).filter((f) => /\.tsx?$/.test(f)).map((f) => join(d, f)),
  );
  for (const f of fichiers) {
    assert.doesNotMatch(lire(f), /(?:href|url)[:=]\s*\{?["'`]https:\/\/inbox\.aevia\.services\/?["'`]/, f);
  }
  assert.match(lire("app/layout.tsx"), /'https:\/\/www\.youtube\.com\/@aeviaservices'/);
});
