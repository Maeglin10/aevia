import { readFile } from "node:fs/promises";
import path from "node:path";
import React, { type CSSProperties, type ReactNode } from "react";
import { ImageResponse } from "next/og.js";
import { HAUTEUR_OG, LARGEUR_OG, TEXTES_OG, type LangueOg } from "./og-image";

/*
  Dessin des images de partage : le fond, les deux polices et les couleurs du
  hub (app/globals.css) ; un filet par produit, comme sur l'accueil.
  `createElement` plutôt que JSX : les tests (node --test) importent ce fichier
  et vérifient les octets du PNG rendu.
*/
// Import par défaut : Node ne lit pas les exports nommés de React (CommonJS).
const h = React.createElement;
const FILETS = ["#ef4444", "#9e398d", "#10b981"];

const boite = (style: CSSProperties, ...enfants: ReactNode[]) =>
  h("div", { style: { display: "flex", ...style } }, ...enfants);

let ressources: Promise<{ titre: Buffer; texte: Buffer; logo: string }> | undefined;
function charger() {
  ressources ??= Promise.all([
    readFile(path.join(process.cwd(), "assets/og/SpaceGrotesk.ttf")),
    readFile(path.join(process.cwd(), "assets/og/HankenGrotesk.ttf")),
    readFile(path.join(process.cwd(), "public/brand/aevia-isotype.png")),
  ]).then(([titre, texte, logo]) => ({
    titre,
    texte,
    logo: `data:image/png;base64,${logo.toString("base64")}`,
  }));
  return ressources;
}

/** Corps du titre selon sa longueur : le plus long titre d'article (127) tient en quatre lignes. */
export const corpsTitre = (titre: string) =>
  titre.length <= 60 ? 76 : titre.length <= 90 ? 62 : 52;

export async function rendreImageOg(langue: LangueOg, titre: string, rubrique?: string) {
  const { titre: policeTitre, texte: policeTexte, logo } = await charger();
  return new ImageResponse(
    boite(
      {
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#09090b",
        backgroundImage: "radial-gradient(circle at 92% 0%, rgba(220,38,38,0.32) 0%, rgba(9,9,11,0) 55%)",
        color: "#fafafa",
        fontFamily: "Hanken Grotesk",
      },
      boite(
        { alignItems: "center", justifyContent: "space-between" },
        boite(
          { alignItems: "center" },
          h("img", { src: logo, width: 65, height: 64, alt: "" }),
          boite({ marginLeft: 18, fontFamily: "Space Grotesk", fontSize: 42 }, "Aevia"),
        ),
        rubrique ? boite({ fontSize: 26, color: "#fca5a5" }, rubrique) : null,
      ),
      boite(
        { fontFamily: "Space Grotesk", fontSize: corpsTitre(titre), lineHeight: 1.12, letterSpacing: "-0.02em", maxWidth: 1040 },
        titre,
      ),
      boite(
        { justifyContent: "space-between", alignItems: "flex-end", fontSize: 24, color: "#d4d4d8" },
        boite(
          {},
          ...TEXTES_OG[langue].services.map((service, i) =>
            boite({ borderTop: `4px solid ${FILETS[i]}`, paddingTop: 14, marginRight: 32 }, service),
          ),
        ),
        boite({ color: "#a1a1aa" }, "aevia.services"),
      ),
    ),
    {
      width: LARGEUR_OG,
      height: HAUTEUR_OG,
      fonts: [
        { name: "Space Grotesk", data: policeTitre, weight: 700, style: "normal" },
        { name: "Hanken Grotesk", data: policeTexte, weight: 500, style: "normal" },
      ],
    },
  );
}
