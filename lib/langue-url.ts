/*
  Adresses qui commencent par une langue que le hub ne sert pas (23/12/2026).

  /it répondait 307 vers /fr/it, une 404 : next-intl prend « it » pour une
  page. Le préfixe est retiré, puis next-intl choisit la langue du visiteur
  comme pour toute adresse sans préfixe. Une variante régionale d'une langue
  servie (/pt-br, /en-US) mène à cette langue.
*/
const ISO_639_1 = new Set(
  ("aa ab af ak am an ar as av ay az ba be bg bh bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu " +
    "fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky " +
    "la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw " +
    "sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu").split(" "),
);

/** `langue` : la langue servie que l'adresse désigne ; null si c'est au visiteur de décider. */
export function corrigerPrefixeLangue(
  pathname: string,
  servies: readonly string[],
): { langue: string | null; reste: string } | null {
  const m = /^\/([a-z]{2})(?:[-_](?:[a-z]{2}|419))?(?=\/|$)/i.exec(pathname);
  if (!m) return null;
  const langue = m[1].toLowerCase();
  if (!ISO_639_1.has(langue)) return null; // /vs/… est une page, pas une langue
  const servie = servies.includes(langue);
  if (servie && m[0].length === 3) return null; // préfixe déjà juste
  return { langue: servie ? langue : null, reste: pathname.slice(m[0].length) || "/" };
}
