/*
  Formulaire de contact (23/12/2026) : il partait du domaine de test de Resend
  vers une adresse Gmail personnelle, et un refus de Resend répondait quand
  même « envoyé ». Garde sur la source de la route.
*/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const source = readFileSync(
  fileURLToPath(new URL("../app/api/contact/route.ts", import.meta.url)),
  "utf8",
);

test("expéditeur sur le domaine vérifié, jamais le domaine de test de Resend", () => {
  assert.doesNotMatch(source, /resend\.dev/);
  assert.match(source, /from:\s*"[^"]*<[^>]+@aevia\.services>"/);
});

test("destinataire = boîte de l'entreprise, jamais une adresse personnelle", () => {
  assert.doesNotMatch(source, /@(gmail|hotmail|outlook|yahoo|icloud)\./i);
  assert.match(source, /to:\s*"[^"]+@aevia\.services"/);
});

test("un refus de Resend n'est pas annoncé comme un envoi réussi", () => {
  assert.match(source, /const\s*\{\s*error:\s*(\w+)\s*\}\s*=\s*await resend\.emails\.send/);
  const nom = source.match(/const\s*\{\s*error:\s*(\w+)\s*\}/)[1];
  assert.match(source, new RegExp(`if\\s*\\(${nom}\\)\\s*\\{[^}]*return NextResponse\\.json\\(\\{\\s*error:[^}]*\\},\\s*\\{\\s*status:\\s*50\\d`));
});
