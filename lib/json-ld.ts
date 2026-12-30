/**
 * Sérialise un JSON-LD destiné à une balise <script>.
 *
 * `JSON.stringify` laisse passer `</script>` : un titre d'article ou une
 * réponse de FAQ qui cite une balise fermerait le script et avalerait la suite
 * de la page. `\u003c` est le même caractère pour un lecteur JSON.
 */
export function serialiserJsonLd(donnees: unknown): string {
  return JSON.stringify(donnees).replace(/</g, "\\u003c");
}
