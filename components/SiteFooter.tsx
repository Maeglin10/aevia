"use client";

import { liensProduitsPied } from "@/lib/besoins";
import { LIEN_PIED_OFFRE } from "@/lib/offre-fondateur-lien";
import { LIEN_TRUSTPILOT, TRUSTPILOT } from "@/lib/avis-trustpilot";
import { LIBELLE_COMPARATIFS, LIEN_MARKETPLACES, liensComparatifs } from "@/lib/comparatifs-court";
import { LIEN_PIED_A_PROPOS } from "@/lib/a-propos-court";
import { LIBELLE_LANGUES, liensLangues } from "@/lib/liens-langues";
import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { PHOTOS_HEROS, pagePhoto } from "@/lib/photos-heros";
import { LinkedinIcon } from "@/components/LinkedinIcon";
import { GithubIcon } from "@/components/GithubIcon";

/**
 * Shared site footer. Rendered from the locale layout so the legal links
 * (privacy / terms / cookies / mentions) and the cookie-consent reopen control
 * are permanently reachable from EVERY page — the LCEN requires permanent,
 * direct access to the legal notices, which a homepage-only footer did not meet.
 *
 * ## Pourquoi `flex-wrap` partout, et pourquoi c'est le vrai correctif
 *
 * Les trois rangées étaient en `flex` SANS `flex-wrap`. Sept éléments et
 * `gap-6` sur un écran de 390 px débordent du conteneur des deux côtés à la
 * fois : signalé le 05/10, le « T » de Template coupé à gauche et l'icône
 * GitHub coupée à droite. Un `flex` qui ne peut pas revenir à la ligne ne
 * rétrécit pas, il sort du cadre — et comme le parent est centré, il sort
 * symétriquement.
 *
 * Tout ce qui est une liste de liens revient donc à la ligne. C'est ce qui
 * garantit que rien ne sera JAMAIS coupé, quelle que soit la largeur ou la
 * longueur des traductions — l'allemand est systématiquement plus long que le
 * français, et c'est lui qui casse les mises en page calées au pixel.
 *
 * ## Les trois liens produit pointent vers les pages PROFONDES
 *
 * Et pas vers les accueils, même si les libellés sont courts. Mesuré dans
 * Search Console le 02/09 : sur 38 impressions en 90 jours, 36 vont à
 * aevia.services. C'est le seul domaine que Google connaisse, et il ne pointait
 * que vers les accueils des produits — jamais vers les pages publiées, qui
 * n'avaient donc aucun lien entrant depuis l'endroit qui compte. Ces liens sont
 * sur chaque page du Hub : ils servent la découverte, puis font circuler
 * l'autorité vers des pages neuves qui n'en ont aucune.
 *
 * ## « Politique de cookies » et « Gérer les cookies » ne sont pas un doublon
 *
 * Le premier est la PAGE qui dit quels cookies existent et pourquoi ; le second
 * est le CONTRÔLE qui rouvre la bannière pour retirer son consentement. Le RGPD
 * exige les deux, et ils s'appelaient tous les deux « Cookies », ce qui donnait
 * l'impression d'une répétition. Renommés pour que la différence se lise.
 */
/**
 * ## Les liens internes portent la langue
 *
 * `/blog` et `/legal/*` étaient écrits sans préfixe : sur chacune des pages du
 * Hub, cinq liens répondaient 307 vers `/fr/...` (relevé en production le
 * 12/11). Un robot qui suit le pied de page de `/en` atterrissait sur le blog
 * FRANÇAIS, et chaque lien coûtait un saut de redirection. Ils pointent
 * désormais directement vers la version de la langue courante.
 *
 * Même chose pour la page « solutions » d'Inbox, figée sur `/fr` : Inbox sert
 * fr, en, es et pt ; son `/de` redirige vers `/en`, donc l'allemand y va
 * directement.
 *
 * ## Le nom du fondateur mène à la page À propos
 *
 * Il menait à son portfolio sur *.vercel.app (300 pages) : plus aucun lien vers
 * un hôte vercel.app depuis le 23/12. Voir lib/fondateur.ts.
 */
/*
  20/11 : la page Inbox dans la langue du lecteur — le portugais du hub est
  BRÉSILIEN et va vers /pt-br — et les guides de Security, qui existent
  désormais sous /<langue>/guides. Même table que l'accueil (lib/besoins.ts).
*/
export function SiteFooter() {
  const f = useTranslations("footer");
  const langue = useLocale();
  const chemin = usePathname() ?? `/${langue}`;
  const produits = liensProduitsPied(langue).map(({ href, cle }) => ({ href, texte: f(cle) }));

  const juridique = [
    { href: `/${langue}/legal/privacy`, texte: f("privacy") },
    { href: `/${langue}/legal/terms`, texte: f("terms") },
    { href: `/${langue}/legal/cookies`, texte: f("cookiesPolicy") },
    { href: `/${langue}/legal/mentions`, texte: f("mentions") },
  ];

  const comparatifs = liensComparatifs(langue);

  return (
    <footer className="border-t border-zinc-800 px-5 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 sm:gap-6">
        {/* Marque et réseaux — la seule rangée qui tient sur une ligne partout. */}
        <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-sm text-zinc-400">
            <span className="font-semibold text-white">Aevia</span>
            <span className="mx-1.5 text-zinc-400">·</span>
            {f("tagline")}
          </p>
          <div className="flex items-center gap-4 text-zinc-400">
            <Link href={`/${langue}/blog`} className="text-sm transition-colors hover:text-white">
              {f("blog")}
            </Link>
            <Link href={`/${langue}/contact`} className="text-sm transition-colors hover:text-white">
              {f("contact")}
            </Link>
            {/* 22/12 : qui vend, depuis quand, comment le vérifier (lib/a-propos.ts). */}
            <Link href={`/${langue}/about`} className="text-sm transition-colors hover:text-white">
              {LIEN_PIED_A_PROPOS[langue] ?? LIEN_PIED_A_PROPOS.fr}
            </Link>
            {/* 13/12 : l'offre Commerce fondateur, liée depuis chaque page. */}
            <Link
              href={`/${LIEN_PIED_OFFRE[langue] ? langue : "fr"}/founder-offer`}
              className="text-sm transition-colors hover:text-white"
            >
              {LIEN_PIED_OFFRE[langue] ?? LIEN_PIED_OFFRE.fr}
            </Link>
            <a
              href="https://www.linkedin.com/in/valentin-milliand-16205a13b/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Maeglin10"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/*
          Produits puis juridique, dans un seul bloc qui revient à la ligne.

          Les deux familles sont séparées par un point médian plutôt que par un
          intertitre : un libellé « Ressources » prenait une ligne entière pour
          dire ce que les liens disent déjà, et sur un téléphone chaque ligne
          compte. Le séparateur disparaît sous `sm`, où les liens se répartissent
          déjà sur plusieurs lignes et où il n'aurait plus rien à séparer.
        */}
        <div className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-zinc-800/60 pt-5 text-xs text-zinc-400">
          {produits.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener"
              className="transition-colors hover:text-white"
            >
              {l.texte}
            </a>
          ))}

          <Link href={`/${langue}/${LIEN_MARKETPLACES.chemin}`} className="transition-colors hover:text-white">
            {LIEN_MARKETPLACES.texte}
          </Link>

          {/* 01/01/2027 : les quatre pages de documentation ne se liaient
              qu'entre elles. En français seulement : ailleurs, `noindex`. */}
          {langue === "fr" && (
            <Link href="/fr/docs" className="transition-colors hover:text-white">
              Documentation des produits
            </Link>
          )}

          <span aria-hidden className="hidden text-zinc-700 sm:inline">
            ·
          </span>

          {juridique.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-white">
              {l.texte}
            </Link>
          ))}

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("aevia-consent-reopen"))}
            className="cursor-pointer transition-colors hover:text-white"
          >
            {f("manageCookies")}
          </button>
        </div>

        {/* Comparatifs : en français et en anglais, les deux langues où ils existent. */}
        {comparatifs.length > 0 && (
          <nav
            aria-label={LIBELLE_COMPARATIFS[langue]}
            className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-400"
          >
            <span>{LIBELLE_COMPARATIFS[langue]}</span>
            {comparatifs.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-white">
                {l.texte}
              </Link>
            ))}
          </nav>
        )}

        {/* De vrais liens : le sélecteur du haut est un bouton, qu'un robot ne
            suit pas (lib/liens-langues.ts). */}
        <nav
          aria-label={LIBELLE_LANGUES[langue]}
          className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-400"
        >
          <span>{LIBELLE_LANGUES[langue]}</span>
          {liensLangues(chemin, langue).map((l) => (
            <Link
              key={l.code}
              href={l.href}
              hrefLang={l.code}
              lang={l.code}
              prefetch={false}
              className="transition-colors hover:text-white"
            >
              {l.libelle}
            </Link>
          ))}
        </nav>

        <p className="text-center text-xs text-zinc-400">
          {f("copyright")} ·{" "}
          <Link href={`/${langue}/about`} className="transition-colors hover:text-white">
            Valentin Milliand
          </Link>
          {" · "}
          <a href={TRUSTPILOT} target="_blank" rel="noopener" className="transition-colors hover:text-white">
            {LIEN_TRUSTPILOT[langue] ?? LIEN_TRUSTPILOT.fr}
          </a>
        </p>

        {/*
          Les crédits des photos du héros de l'accueil, ici plutôt que sous le
          héros (demande de Valentin, 14/11). La licence Unsplash ne les exige
          pas ; on les donne quand même. Même liste que le héros
          (lib/photos-heros.ts) : impossible d'en oublier un.
        */}
        <p className="text-center text-xs text-zinc-400 text-pretty">
          {f("photos")}{" "}
          {PHOTOS_HEROS.map((photo, i) => (
            <Fragment key={photo.id}>
              {i > 0 && ", "}
              <a href={pagePhoto(photo.id)} target="_blank" rel="noopener" className="underline-offset-2 transition-colors hover:text-white hover:underline">
                {photo.auteur}
              </a>
            </Fragment>
          ))}
          {" — "}
          <a href="https://unsplash.com" target="_blank" rel="noopener" className="underline-offset-2 transition-colors hover:text-white hover:underline">
            Unsplash
          </a>
        </p>
      </div>
    </footer>
  );
}
