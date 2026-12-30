# Documentation — Aevia Hub

Index de la doc du dépôt. Le Hub est la **vitrine** de la suite Aevia (voir le [README racine](../README.md)).

## Doc vivante (à jour, à lire en premier)

| Fichier | Contenu |
|---|---|
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Comment le Hub tient debout : rôle du dépôt, routage i18n, grilles tarifaires canoniques, mode portfolio, consentement cookies, déploiement, garde-fous. |
| [`GLOSSARY.md`](GLOSSARY.md) | Vocabulaire : Hub vs produits, les 3 grilles canoniques, SIREN, mode portfolio, désambiguïsation « Aevia » (Eiffage), domaine. |

## Config d'agent (hors doc humaine — laissée telle quelle)

- [`../.claude/CLAUDE.md`](../.claude/CLAUDE.md) — doc opérationnelle pour agents (deploy, i18n, règles métier, protocole de session).
- [`../.claude/HISTORY.md`](../.claude/HISTORY.md) — journal de session append-only.
- [`../AGENTS.md`](../AGENTS.md) — garde-fou Next 16 (« ce n'est pas le Next.js que tu connais »).

## Gabarit

- [`audit/PROMPT_AUDIT.md`](audit/PROMPT_AUDIT.md) — gabarit **unique** d'audit produit/qualité (fusion des 2 anciens prompts).

## Documentation temporaire — [`temporaire/`](temporaire/)

Audits, plans et comptes rendus, nommés `AAAA-MM-JJ-<sujet>.md`, retirés au bout de 30 jours
(l'historique git les garde). Ce qui doit survivre va d'abord dans la doc vivante. Règle et
commande : [`../.claude/CLAUDE.md`](../.claude/CLAUDE.md).
