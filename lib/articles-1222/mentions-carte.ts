import type { BlogPost } from "../blog-posts";

/*
  Article du 22/12/2026 — requête visée : « mentions obligatoires carte
  restaurant » (saisie semi-automatique Google du 22/12 : « mention
  obligatoire menu restaurant », « mentions légales carte restaurant »,
  « mentions légales menu restaurant », « affichage obligatoire restaurant »,
  « obligations affichage restaurant »). Aucun volume connu : aucun n'est écrit.

  RÉSERVÉ AU FRANÇAIS (réglementation française) : pas de champ `i18n`, slug
  inscrit dans SEULEMENT_EN_FRANCAIS de lib/blog-posts.ts.

  Sources officielles relues le 22/12/2026 (chaque fait de l'article en vient) :
  - entreprendre.service-public.gouv.fr/vosdroits/F22387 (« Réglementation
    dans un bar ou un restaurant », vérifié le 18/02/2025) : menu et carte du
    jour affichés dehors pendant le service, au minimum dès 11h30 et 18h ;
    « boisson comprise / non comprise » ; horaires des menus servis à
    certaines heures ; nom exact des plats (exemple du bloc de foie gras) ;
    origine de toutes les viandes (volailles, bœuf, porc, mouton) sur le menu
    ou en affichette, viande hachée comprise, crue OU achetée cuite ;
    « origine UE / hors UE » admis seulement pour les viandes cuites ou déjà
    cuisinées ; 1 500 € (personne physique) / 7 500 € (personne morale) ;
    ces règles valent sur place, à emporter, en livraison et « sur tout type
    de communication aux consommateurs : à distance ou sur place » ; allergènes
    sur le menu ou un cahier à disposition ; carte des vins : contenance,
    quantité en centilitres, provenance (AOP/IGP/UE), prix TTC service
    compris ; eau potable gratuite à afficher, servie fraîche ou tempérée ;
    pancarte du type de licence ; liste des produits dont le prix doit être
    visible de l'extérieur et en terrasse (café, demi, bière bouteille, jus,
    soda, eau minérale, anisé, plat du jour, sandwich), lettres de 1,5 cm ;
    « prix service compris » ; affiche ivresse publique / mineurs ; alcool à
    un mineur = 7 500 € et 1 an d'interdiction d'exploiter la licence ;
    signalétique « espace sans tabac » (3 panneaux, 21 × 30 cm).
  - economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-
    obligations-des-professionnels (« Écrit le 10/02/2025 ») — le site
    renvoie 403 aux robots : lu via la copie de web.archive.org du 11/11/2026 :
    cartes et menus identiques dedans et dehors ; 11h30 / 18h00 ; prix de cinq
    vins ou de cinq boissons couramment servies (arrêté du 27 mars 1987) ;
    prix taxes et service compris, mention « Prix service compris » ; boisson
    comprise ou non sur les menus ; « le professionnel ne peut pas utiliser
    uniquement un QR code » pour ces affichages ; prix du couvert mentionné
    sur menus et cartes s'il est facturé ; menu à tarif réduit à certaines
    heures : horaire exact sur la carte et dehors ; carafe d'eau gratuite.
  - entreprendre.service-public.gouv.fr/actualites/A18108 (05/03/2025) :
    décret n° 2025-141 du 13/02/2025, en vigueur depuis le 19/02/2025, non
    limité dans le temps, reprend un décret dont l'application a pris fin le
    29/02/2024 ; mentions « Origine : », « Né et élevé : … et abattu : » (bœuf),
    « Elevé : … et abattu : » (porc, mouton, volaille).
  - entreprendre.service-public.gouv.fr/actualites/A17206 (11/03/2024) :
    décret n° 2024-171 du 4/03/2024, depuis le 7/03/2024 : origine des viandes
    utilisées comme ingrédients (saucisses, nuggets, steaks hachés), mêmes
    mentions, information donnée avant la commande, 1 500 € / 7 500 € max.
  - entreprendre.service-public.gouv.fr/vosdroits/F32192 (vérifié le
    23/10/2025) : 14 allergènes de l'annexe II du règlement (UE) n° 1169/2011,
    information écrite (ardoise, cahier, menu…), « le consommateur ne doit pas
    avoir à chercher l'information ni à la demander », nommer l'allergène
    précisément, pas de code (« E 322 ») ; Code de la consommation R412-12 à
    R412-16. Décret n° 2015-447 du 17/04/2015 : numéro et objet confirmés par
    FAOLEX (faolex.fao.org, reproduction du JO) — Légifrance renvoie 403.
  - entreprendre.service-public.gouv.fr/vosdroits/F32212 (vérifié le
    12/12/2025) : « fait maison » = cuisiné sur place à partir de produits
    bruts ; produits préfabriqués admis (liste) ; logo en face de chaque plat,
    ou à un endroit unique si toute la carte est faite maison ; aucune
    autorisation préalable ; abus = pratique commerciale trompeuse, 2 ans et
    300 000 € ; arrêté du 11/07/2014 ; Code de la consommation L122-19 à
    L122-21 et D122-1 à D122-3.
  - entreprendre.service-public.gouv.fr/vosdroits/F22379 (vérifié le
    27/11/2025) : petite licence restaurant / licence restaurant.
  - entreprendre.service-public.gouv.fr/vosdroits/F22929 (vérifié le
    04/08/2023) : refus de carte ou montant minimal permis s'il est affiché ;
    à défaut 3 000 € (EI) / 15 000 € (société).
  - www.service-public.gouv.fr/particuliers/vosdroits/F21059 (vérifié le
    08/07/2026) : un restaurant n'est pas obligé d'accepter les
    titres-restaurant. AUCUNE obligation légale d'afficher leur acceptation
    trouvée sur une page officielle : l'article n'en invente pas.
  - entreprendre.service-public.gouv.fr/vosdroits/F37351 (vérifié le
    13/10/2026) : mentions légales d'un site professionnel = loi n° 2004-575
    (LCEN), article 1-1 (l'article 6 vise aujourd'hui les intermédiaires) ;
    375 000 € (société) / 75 000 € (entreprise individuelle).

  Ce qui n'est PAS écrit, faute de source officielle lue : le taux de service
  « entre parenthèses » ; un montant d'amende pour l'affichage des prix
  lui-même ; une obligation d'afficher les titres-restaurant ; la règle
  allergènes propre à la vente à emporter.

  Faits Aevia : grille du brief commun du 22/12/2026 (Launch Essentiel 599 €,
  Pro 899 €, 48 heures, 20 €/mois ; Inbox 79 € à 999 €/mois + 100 € ;
  « Commerce fondateur » = CGV Inbox art. 6). Page « Carte et menus » du
  modèle restaurant : launch.aevia.services/themes/restaurant (200 le 22/12).
  Aucun client, aucun résultat chiffré.
*/
export const MENTIONS_CARTE: BlogPost = {
  slug: "mentions-obligatoires-carte-restaurant",
  title: "Mentions obligatoires sur la carte d'un restaurant : le tableau complet, texte par texte",
  metaTitle: "Mentions obligatoires carte restaurant : le tableau 2026",
  metaDescription:
    "Prix, service compris, origine des viandes, allergènes, fait maison, eau : les mentions obligatoires d'une carte de restaurant, avec les textes officiels.",
  excerpt:
    "Ce que la carte d'un restaurant doit afficher en France, ce qui va en salle ou en vitrine, les textes officiels derrière chaque mention, les sanctions lues sur les pages de l'administration, puis la carte en ligne (site, QR code, plateformes) et une check-list en 10 étapes.",
  date: "2026-12-22",
  readingTime: "8 min",
  category: "Web & Marketing",
  content: `Sur la carte d'un restaurant, les mentions obligatoires sont : le prix TTC de chaque plat et de chaque boisson avec « prix service compris », « boisson comprise » ou « non comprise » sur les menus, l'origine de toutes les viandes, les allergènes par écrit, et le logo « fait maison » sur les plats qui y ont droit. En salle et à l'extérieur s'ajoutent le menu affiché dehors pendant le service, le prix de cinq vins, l'eau potable gratuite, la licence et la signalétique « espace sans tabac ».

## À retenir en 30 secondes

- **Sur la carte** : prix taxes et service compris, boisson comprise ou non, origine des viandes, allergènes écrits, nom exact des plats, « fait maison » seulement s'il est mérité.
- **Dehors** : le menu ou la carte du jour pendant tout le service, au moins dès 11h30 et 18h, plus le prix de cinq vins.
- **Un QR code seul ne suffit pas** : la DGCCRF l'écrit noir sur blanc.
- **La carte en ligne doit dire la même chose** que celle de la salle, et votre site a ses propres mentions légales.
- **Textes relus le 22 décembre 2026** sur service-public.gouv.fr et economie.gouv.fr. Cet article n'est pas un conseil juridique.

---

## Le tableau : chaque mention, ce qu'il faut écrire, où

| Mention | Ce qu'il faut écrire | Texte officiel | Où |
|---|---|---|---|
| Prix | Prix de chaque plat et de chaque boisson, taxes et service compris | [Arrêté du 27 mars 1987, fiche DGCCRF](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels) | Carte, extérieur, site |
| Service | « Prix service compris » si un service est perçu | [Fiche DGCCRF restaurants](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels) | Carte, extérieur |
| Boissons des menus | « Boisson comprise » ou « boisson non comprise » | [Service-public, bar ou restaurant](https://entreprendre.service-public.gouv.fr/vosdroits/F22387) | Menus, extérieur |
| Vins | Contenance (bouteille, pichet, verre), quantité en cl, provenance, prix TTC | [Service-public, carte des vins](https://entreprendre.service-public.gouv.fr/vosdroits/F22387) | Carte des vins |
| Origine des viandes | « Origine : France », ou « Né et élevé : … abattu : … » | [Décret n° 2002-1465 modifié](https://entreprendre.service-public.gouv.fr/actualites/A18108) | Carte ou affichette, site, livraison |
| Viandes en ingrédient | Mêmes mentions pour saucisses, nuggets, steaks hachés | [Décret n° 2024-171](https://entreprendre.service-public.gouv.fr/actualites/A17206) | Carte ou affichette |
| Allergènes | Les allergènes nommés plat par plat, par écrit | [Règlement (UE) n° 1169/2011](https://entreprendre.service-public.gouv.fr/vosdroits/F32192) | Carte, ardoise ou cahier |
| Fait maison | Mention ou logo en face des plats concernés | [Code de la consommation, L122-19](https://entreprendre.service-public.gouv.fr/vosdroits/F32212) | Carte, vitrine, site |
| Couvert | Son prix, s'il est facturé | [Fiche DGCCRF restaurants](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels) | Menus et cartes |
| Eau | Possibilité de demander de l'eau potable gratuite | [Code de l'environnement, L541-15-10](https://entreprendre.service-public.gouv.fr/vosdroits/F22387) | En salle |
| Licence | Pancarte du type de licence | [Service-public, licences](https://entreprendre.service-public.gouv.fr/vosdroits/F22379) | En salle |
| Tabac | Panneaux « espace sans tabac » | [Code de la santé publique, R3512-2 et suivants](https://entreprendre.service-public.gouv.fr/vosdroits/F22387) | Entrée et salle |
| Paiement | Carte refusée, ou montant minimal | [Service-public, moyens de paiement](https://entreprendre.service-public.gouv.fr/vosdroits/F22929) | Caisse |

## Sur la carte : ce qui se joue plat par plat

### Prix, service et boissons

Le prix affiché est le prix payé : taxes et service compris. Si votre établissement perçoit un service, la mention « Prix service compris » doit figurer, et chaque menu dit si la boisson est comprise ou non, d'après [la fiche de la DGCCRF](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels). La même fiche ajoute deux pièges fréquents : un couvert facturé doit avoir son prix sur la carte, et un menu à prix réduit servi seulement à certaines heures doit annoncer l'horaire exact.

La carte des vins peut être un document à part ou le verso du menu. Elle indique la contenance servie (bouteille, pichet ou verre), la quantité en centilitres, la provenance et le prix TTC, service compris, selon [service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F22387). Le millésime, le cépage ou les médailles restent facultatifs.

Le nom des plats compte aussi : il doit être exact et correspondre à la facture du fournisseur. L'exemple officiel est parlant : un bloc de foie gras ne s'appelle pas « foie gras » sur la carte.

### Origine des viandes

Depuis le 19 février 2025, le [décret n° 2025-141](https://entreprendre.service-public.gouv.fr/actualites/A18108) impose l'origine du bœuf, du porc, du mouton et de la volaille, sans limite de durée. Il reprend un dispositif de 2022 qui avait pris fin le 29 février 2024 : si vous aviez retiré la mention entre-temps, remettez-la.

- **Même pays pour la naissance, l'élevage et l'abattage** : « Origine : France » (ou le pays concerné).
- **Bœuf, pays différents** : « Né et élevé : (pays) et abattu : (pays) ».
- **Porc, mouton, volaille, pays différents** : « Elevé : (pays) et abattu : (pays) ».
- **Viande achetée déjà cuite ou cuisinée** dont vous ignorez le pays : « origine UE » ou « origine hors UE » est admis, et seulement dans ce cas ([service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F22387)).

Depuis le 7 mars 2024, le [décret n° 2024-171](https://entreprendre.service-public.gouv.fr/actualites/A17206) étend la règle aux viandes utilisées comme ingrédients : saucisses, nuggets, steaks hachés. L'information se donne avant la commande, de façon visible et lisible.

### Allergènes

Les 14 allergènes de l'annexe II du règlement (UE) n° 1169/2011 (gluten, crustacés, œufs, poissons, arachides, soja, lait, fruits à coque, céleri, moutarde, sésame, sulfites, lupin, mollusques) se signalent par écrit pour chaque plat non préemballé, en application du décret n° 2015-447 du 17 avril 2015 et des articles R412-12 à R412-16 du Code de la consommation. [Service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F32192) est clair : le client ne doit avoir ni à chercher l'information ni à la demander, il faut nommer l'allergène (« moutarde », pas « allergènes »), et un code comme « E 322 » ne suffit pas. La forme est libre : menu, ardoise, cahier à disposition. Une réponse orale du serveur, seule, n'en est pas une.

Si un agent IA répond à vos clients, il ne doit jamais improviser sur ce point : voir [notre article sur l'agent IA et les allergènes](/fr/blog/agent-ia-restaurant-allergenes).

### « Fait maison »

Personne ne vous délivre la mention : vous l'apposez vous-même, mais seulement sur un plat cuisiné sur place à partir de produits bruts. Certains produits transformés restent admis (pain, fromages, pâtes, charcuteries hors terrines et pâtés…). Si quelques plats seulement sont faits maison, le logo va en face de chacun ; si toute la carte l'est, un seul logo suffit ([service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F32212)).

## En salle et à l'extérieur

Le menu et la carte du jour s'affichent dehors pendant toute la durée du service, et au moins à partir de 11h30 pour le déjeuner et de 18h pour le dîner. On y ajoute le prix de cinq vins, ou de cinq boissons couramment servies si vous ne servez pas de vin, d'après [la fiche de la DGCCRF](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels). À l'intérieur, la carte et les menus doivent être identiques à ceux de la vitrine.

Si vous servez au comptoir ou en terrasse, [service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F22387) liste les prix à rendre visibles de l'extérieur, en lettres d'au moins 1,5 cm : café, demi pression, bière en bouteille, jus de fruit, soda, eau minérale, apéritif anisé (avec leur contenance), plat du jour et sandwich.

Le reste ne se met pas sur la carte, mais en salle :

- **L'eau potable gratuite** : un affichage dit qu'on peut la demander, fraîche ou tempérée.
- **La licence** : une pancarte en indique le type (petite licence restaurant ou licence restaurant pour la plupart des restaurants, voir [service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F22379)).
- **L'affiche sur l'ivresse publique et la protection des mineurs**, si vous servez de l'alcool.
- **Les panneaux « espace sans tabac »**, qui remplacent l'ancien « interdiction de fumer ».
- **Les moyens de paiement** : vous pouvez refuser la carte ou fixer un minimum, à condition de l'afficher. Accepter les titres-restaurant n'est pas obligatoire ([service-public](https://www.service-public.gouv.fr/particuliers/vosdroits/F21059)).

## Les sanctions, montants officiels

- **Origine des viandes** : jusqu'à 1 500 € pour une personne physique, 7 500 € pour une société ([service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F22387)).
- **« Fait maison » usurpé** : c'est une pratique commerciale trompeuse, jusqu'à 2 ans de prison et 300 000 € d'amende ([service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F32212)).
- **Refus de carte bancaire non affiché** : 3 000 € pour un entrepreneur individuel, 15 000 € pour une société ([service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F22929)).
- **Alcool servi à un mineur** : 7 500 € et 1 an d'interdiction d'exploiter la licence ([service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F22387)).

## La carte en ligne : site, QR code, plateformes

Une carte en ligne ne remplace pas l'affichage. La DGCCRF précise que, pour ces affichages obligatoires, le restaurateur ne peut pas se contenter d'un QR code ([fiche DGCCRF](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/restaurants-droits-et-obligations-des-professionnels)). Le QR code reste utile en complément : comment en créer un sans abonnement, c'est dans [notre guide du menu QR code gratuit](/fr/blog/menu-restaurant-qr-code-gratuit).

L'inverse est vrai aussi : l'origine des viandes s'impose « sur tout type de communication aux consommateurs : à distance ou sur place », vente à emporter et livraison comprises ([service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F22387)). Votre site, votre fiche sur une plateforme de livraison et votre ardoise doivent donc donner les mêmes prix, la même origine et les mêmes allergènes. Le défaut classique : une carte PDF photographiée en mars, toujours en ligne en décembre.

### Le site a ses propres mentions légales

Un site de restaurant est un site professionnel. Il affiche le nom de l'entreprise, sa forme juridique, ses coordonnées, son numéro RCS ou RNE, sa TVA s'il y a lieu, et le nom et les coordonnées de l'hébergeur. C'est l'article 1-1 de la loi n° 2004-575 (LCEN) ; l'article 6 de cette loi vise aujourd'hui les hébergeurs et autres intermédiaires. Le manquement coûte jusqu'à 75 000 € pour une entreprise individuelle et 375 000 € pour une société ([service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351)). Un formulaire de réservation collecte en plus des données personnelles : voir [nos obligations RGPD pour un site](/fr/blog/rgpd-site-web-obligations-2026).

## Ce qu'Aevia peut faire pour votre carte en ligne

- **Un site Aevia Launch Essentiel à 599 €**, en paiement unique : site vitrine complet, SEO local, formulaire, SSL, en ligne sous 48 heures. La carte y est du texte, pas une photo : elle se lit sur téléphone, se corrige plat par plat, et Google la lit.
- **Launch Pro à 899 €** ajoute les demandes de réservation en ligne, plusieurs pages ou un blog et GA4. Les demandes arrivent dans Aevia Inbox et par e-mail. L'hébergement et la maintenance coûtent ensuite 20 € par mois, sans engagement. Ce que coûte un site de restaurant, toutes options, est détaillé dans [notre article sur le prix d'un site de restaurant](/fr/blog/prix-site-internet-restaurant), et la grille complète sur [la page des tarifs Launch](https://launch.aevia.services/pricing).
- **Un agent IA qui répond aux clients** sur WhatsApp, Instagram, Messenger, par e-mail ou au téléphone, avec Aevia Inbox (de 79 € à 999 € par mois, plus 100 € de mise en service). Il répond sur les allergènes à partir de votre liste écrite, et passe la main à l'équipe s'il ne la trouve pas. Voir [la page réservation restaurant](https://inbox.aevia.services/fr/solutions/reservation-restaurant).
- **L'offre « Commerce fondateur »** : avec un abonnement Aevia Inbox, garantie portée à 30 jours et un avantage au choix, la mise en service offerte (100 €) ou un site Launch de niveau Essentiel offert (sans réservation en ligne), livré une fois la garantie écoulée. 10 places par ville et par secteur, non cumulable, non convertible : [les conditions de l'offre](/fr/founder-offer).

Pour voir à quoi ressemble une carte en ligne propre, avec sa section « Carte et menus » : [découvrez le modèle restaurant d'Aevia Launch](https://launch.aevia.services/themes/restaurant).

## La check-list en 10 étapes

1. Relisez chaque prix : taxes et service compris, identique dehors, dedans et en ligne.
2. Ajoutez « Prix service compris » si un service est perçu, et « boisson comprise » ou « non comprise » sur chaque menu.
3. Vérifiez le nom de chaque plat contre la facture du fournisseur.
4. Écrivez l'origine de chaque viande, ingrédients compris, avec la bonne formule par espèce.
5. Dressez le tableau des 14 allergènes plat par plat, et mettez-le à disposition par écrit.
6. Retirez « fait maison » de tout plat qui ne remplit pas les critères.
7. Complétez la carte des vins : contenance, centilitres, provenance, prix TTC.
8. Affichez dehors le menu ou la carte du jour dès 11h30 et 18h, avec cinq vins.
9. Vérifiez la salle : eau gratuite, licence, mineurs, espace sans tabac, moyens de paiement.
10. Mettez votre carte en ligne à jour le même jour que l'ardoise, et contrôlez les mentions légales du site.

Textes relus le 22 décembre 2026 sur les pages officielles citées. Les règles changent : en cas de doute, la DDPP de votre département ou un avocat tranchera. Cet article informe, il ne constitue pas un conseil juridique.`,
  faq: [
    {
      q: "Quelles sont les mentions obligatoires sur la carte d'un restaurant ?",
      a: "Le prix TTC de chaque plat et boisson avec « prix service compris », « boisson comprise » ou « non comprise » sur les menus, l'origine des viandes, les allergènes par écrit, et le logo « fait maison » seulement sur les plats qui y ont droit.",
    },
    {
      q: "Un menu en QR code suffit-il ?",
      a: "Non. La DGCCRF précise que le restaurateur ne peut pas utiliser uniquement un QR code pour les affichages obligatoires : le QR code complète la carte papier et l'affichage extérieur, il ne les remplace pas.",
    },
    {
      q: "Faut-il indiquer l'origine du porc et de la volaille ?",
      a: "Oui. Depuis le 19 février 2025, le décret n° 2025-141 impose l'origine du bœuf, du porc, du mouton et de la volaille, et depuis le 7 mars 2024 celle des viandes utilisées comme ingrédients.",
    },
    {
      q: "Les allergènes peuvent-ils être donnés à l'oral ?",
      a: "Pas seulement. L'information doit être écrite et accessible sans que le client ait à la demander : sur le menu, une ardoise ou un cahier à disposition.",
    },
    {
      q: "Combien coûte une erreur sur l'origine des viandes ?",
      a: "Jusqu'à 1 500 € pour une personne physique et 7 500 € pour une société, selon service-public.gouv.fr.",
    },
    {
      q: "Mon site de restaurant doit-il avoir des mentions légales ?",
      a: "Oui : identité de l'entreprise, coordonnées, numéro RCS ou RNE, TVA s'il y a lieu et hébergeur, au titre de l'article 1-1 de la loi n° 2004-575. Le manquement coûte jusqu'à 75 000 € pour une entreprise individuelle et 375 000 € pour une société.",
    },
    {
      q: "Combien coûte un site de restaurant chez Aevia ?",
      a: "Aevia Launch Essentiel coûte 599 € et Launch Pro, avec les demandes de réservation en ligne, 899 €, en paiement unique, puis 20 € par mois d'hébergement et de maintenance, sans engagement.",
    },
  ],
};
