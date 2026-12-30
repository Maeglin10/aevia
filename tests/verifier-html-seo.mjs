/*
  Le HTML vraiment servi, pour chaque URL du plan de site (audit du 23/12/2026).

    HUB_URL=http://localhost:3110 node --experimental-strip-types --no-warnings \
      tests/verifier-html-seo.mjs

  Image de partage présente et réelle (PNG 1200 × 630), aucun *.vercel.app,
  fondateur #founder, Organization dans la langue, longueurs, x-default,
  questions FAQPage visibles, page liée depuis une autre, redirections.
*/
import "./charger-ts.mjs";
const BASE = process.env.HUB_URL ?? "http://localhost:3110";
const PROD = "https://aevia.services";
const { TEXTES_ORGANISATION } = await import("../lib/organisation-textes.ts");

let erreurs = 0;
const echec = (url, msg) => { erreurs++; console.log(`✗ ${url} : ${msg}`); };
const decoder = (s) => s.replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const meta = (h, cle) => h.match(new RegExp(`<meta (?:property|name)="${cle}" content="([^"]*)"`))?.[1];

const plan = await (await fetch(`${BASE}/sitemap.xml`)).text();
const blocs = plan.split("<url>").slice(1);
const urls = blocs.map((b) => b.match(/<loc>([^<]+)/)[1]);
for (const [i, b] of blocs.entries()) if (!b.includes('hreflang="x-default"')) echec(urls[i], "plan de site sans x-default");

const images = new Set();
const lies = new Set();
for (const url of urls) {
  const r = await fetch(url.replace(PROD, BASE), { redirect: "manual" });
  if (r.status !== 200) { echec(url, `HTTP ${r.status}`); continue; }
  const html = await r.text();
  const langue = url.split("/")[3];
  for (const cle of ["og:image", "twitter:image"]) {
    const img = meta(html, cle);
    if (img?.startsWith(`${PROD}/og/${langue}`)) images.add(img);
    else echec(url, `${cle} = ${img}`);
  }
  if (meta(html, "twitter:title") !== meta(html, "og:title")) echec(url, `twitter:title = ${meta(html, "twitter:title")}`);
  if (html.includes("vercel.app")) echec(url, "contient vercel.app");
  if (!html.includes('hrefLang="x-default"')) echec(url, "HTML sans x-default");
  const titre = decoder(html.match(/<title>([^<]*)/)?.[1] ?? "");
  const description = decoder(meta(html, "description") ?? "");
  if (!titre || titre.length > 70) echec(url, `titre de ${titre.length}`);
  if (!description || description.length > 170) echec(url, `description de ${description.length}`);

  const jsonld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const noeuds = jsonld.flatMap((j) => j["@graph"] ?? [j]);
  const org = noeuds.find((n) => n["@type"] === "Organization");
  if (org?.founder?.["@id"] !== `${PROD}/#founder` || org.founder.name !== "Valentin Milliand") echec(url, "pas de #founder");
  if (org?.slogan !== TEXTES_ORGANISATION[langue].slogan) echec(url, `slogan ${org?.slogan}`);

  // Le texte comme un navigateur le lit : un <script> ouvert avale la suite.
  const texte = decoder(html.replace(/<script\b[\s\S]*?(<\/script>|$)/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
  for (const faq of noeuds.filter((n) => n["@type"] === "FAQPage"))
    for (const q of faq.mainEntity)
      if (!texte.includes(q.name.replace(/\s+/g, " "))) echec(url, `question invisible « ${q.name} »`);
  for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*|https:\/\/aevia\.services[^"#?]*)/g)) {
    const cible = m[1].startsWith("/") ? PROD + m[1] : m[1];
    if (cible !== url) lies.add(cible);
  }
}
for (const url of urls) if (!lies.has(url)) echec(url, "aucun lien entrant");
for (const img of images) {
  const r = await fetch(img.replace(PROD, BASE));
  const b = Buffer.from(await r.arrayBuffer());
  if (r.status !== 200 || r.headers.get("content-type") !== "image/png" || b.toString("latin1", 1, 4) !== "PNG" || b.readUInt32BE(16) !== 1200 || b.readUInt32BE(20) !== 630)
    echec(img, `image invalide (${r.status}, ${b.length} octets)`);
}

for (const [chemin, langue, statut, cible] of [
  ["/", "fr", 307, "/fr"], ["/", "de-DE,de;q=0.9", 307, "/de"], ["/", "it", 307, "/fr"],
  ["/it", "it", 307, "/fr"], ["/it", "it,en;q=0.8", 307, "/en"], ["/it/contact", "it", 307, "/fr/contact"],
  ["/pt-br", "fr", 308, "/pt"], ["/vs/intercom", "fr", 307, "/fr/vs/intercom"], ["/og.png", "fr", 308, "/og/fr.png"],
]) {
  const r = await fetch(BASE + chemin, { redirect: "manual", headers: { "accept-language": langue } });
  const vers = new URL(r.headers.get("location") ?? "/absente", BASE).pathname;
  if (r.status !== statut || vers !== cible) echec(chemin, `${langue} : ${r.status} ${vers}, attendu ${statut} ${cible}`);
}
const inconnue = await fetch(`${BASE}/og/fr/blog/inexistant.png`);
if (inconnue.status !== 404) echec("/og/fr/blog/inexistant.png", `HTTP ${inconnue.status}`);

console.log(`${urls.length} pages, ${images.size} images, ${erreurs} erreur(s)`);
process.exit(erreurs ? 1 : 0);
