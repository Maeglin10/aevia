/*
  Mise en forme d'une ligne d'article (liens, gras, code), injectée en HTML.

  23/12/2026 : le texte n'était pas échappé. L'article sur la vitesse cite
  `<script>` et `<img>` : le navigateur ouvrait un VRAI <script>, et toute la
  suite de l'article, questions fréquentes comprises, disparaissait de la page
  dans les cinq langues. On échappe d'abord, on met en forme ensuite.
*/
import { accueilInbox } from "./besoins";

/* La racine d'Inbox écrite dans un article : elle répond 307, on pointe l'accueil de la langue. */
const RACINE_INBOX = /\]\(https:\/\/inbox\.aevia\.services\/?\)/g;
const LIEN = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s"]+)\)/g;

export function formaterLigne(texte: string, langue: string): string {
  return texte
    .replace(RACINE_INBOX, `](${accueilInbox(langue)})`)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(LIEN, '<a href="$2" class="text-red-300 underline underline-offset-2 hover:text-red-200">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/`(.+?)`/g, '<code class="px-1.5 py-0.5 rounded bg-zinc-800 text-red-300 text-[0.875em] font-mono">$1</code>');
}
