/*
  Revue Fable finale (16/12/2026) des comparatifs :
  - le sous-titre du tableau ne cite que des sources que la note de sources
    cite aussi (un seul domaine Zendesk : zendesk.fr) ;
  - les jugements sans source sont présentés comme tels (« selon notre
    lecture » / « in our reading ») ;
  - Trengo : la mise en service de 100 € est dite à côté des 79 €, et la
    date du relevé est celle du dernier relevé des prix (15/12).
*/
import "./charger-ts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";

const { VS_PAGES } = await import("../lib/vs-content.ts");
const page = (slug) => VS_PAGES.find((e) => e.slug === slug);

test("chaque domaine cité par le sous-titre figure dans la note de sources", () => {
  for (const e of VS_PAGES) {
    for (const [l, c] of Object.entries(e.copy)) {
      const domaines = c.tableSubtitle.match(/[a-z0-9-]+\.(?:com|fr|io)(?:\/[a-z0-9/-]*)?/g) ?? [];
      for (const d of domaines) assert.ok(c.sourcesNote.includes(d), `${e.slug}/${l} : ${d} absent des sources`);
    }
  }
  const tout = JSON.stringify(page("zendesk").copy);
  assert.doesNotMatch(tout, /zendesk\.com/);
});

test("les jugements sans source sont annoncés comme notre lecture", () => {
  const ligne = (slug, l) => page(slug).copy[l].tableRows.find((r) => /Complexit|Setup complexity/.test(r.label)).competitor;
  for (const slug of ["intercom", "zendesk", "manychat"]) {
    assert.match(ligne(slug, "fr"), /^Selon notre lecture/);
    assert.match(ligne(slug, "en"), /^In our reading/);
  }
  assert.match(page("hubspot").copy.fr.pricingNote, /^Selon notre lecture/);
  assert.match(page("hubspot").copy.en.pricingNote, /^In our reading/);
});

test("Trengo : 100 € de mise en service cités et relevé daté du 15/12", () => {
  const t = page("trengo").copy;
  assert.ok(t.fr.chooseAeviaPoints.some((p) => /79 €\/mois \(plus 100 € de mise en service unique\)/.test(p)));
  assert.ok(t.en.chooseAeviaPoints.some((p) => /€79\/month \(plus a one-time €100 setup fee\)/.test(p)));
  assert.equal(t.fr.prixVerifiesLe, "2026-12-15");
  assert.equal(t.en.prixVerifiesLe, "2026-12-15");
});
