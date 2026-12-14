import type { BlogFaqItem } from "./blog-posts";

/*
  FAQPage = seulement des questions VISIBLES (2e revue Fable, 14/12/2026).

  La page affiche `post.faq` sous l'article, SAUF quand le texte a déjà sa
  propre section « Questions fréquentes » : elle n'affiche alors que celle du
  texte. Le JSON-LD, lui, balisait toujours `post.faq` entier — environ 75
  articles annonçaient à Google des questions absentes de la page, ce que ses
  consignes interdisent. Règle unique, lue par la page ET le JSON-LD : on ne
  balise que ce que le lecteur voit.
*/

/** L'article porte déjà ses questions-réponses dans son texte. */
export function contientSectionFaq(content: string): boolean {
  return /^#{2,3}\s+.*(questions fréquentes|faq|frequently asked|preguntas frecuentes|häufige fragen|perguntas frequentes)/im.test(content);
}

const normaliser = (s: string) =>
  s
    .toLowerCase()
    .replace(/[*_`#>]/g, "")
    .replace(/[’‘]/g, "'")
    .replace(/[\s  ]+/g, " ")
    .trim();

/** Les questions de `faq` réellement affichées sur la page de l'article. */
export function questionsFaqVisibles(content: string, faq: BlogFaqItem[] | undefined): BlogFaqItem[] {
  if (!faq || faq.length === 0) return [];
  if (!contientSectionFaq(content)) return faq; // affichées sous l'article
  const texte = normaliser(content);
  return faq.filter((item) => texte.includes(normaliser(item.q)));
}
