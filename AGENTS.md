# Acre Rénovation — contexte projet

Refonte du site d'une entreprise de rénovation en Gironde.
Dépôt : `victormaza/acre-renovation` (compte perso, **pas** l'organisation Artishoc).
Domaine cible : `acre-renovation.fr`

**Qui intervient** : depuis octobre 2026, Victor (développeur d'origine) ne travaille
plus sur le site. Thomas, gérant d'Acre, le fait évoluer seul avec Claude Code. Il
n'est pas développeur : il valide les faits métier (prestations, prix, partenaires),
le code et Prismic restent à la charge de l'assistant. Ce fichier est donc la seule
mémoire technique du projet — le tenir à jour à chaque évolution.

---

## Stack

| Couche | Choix |
|---|---|
| Front | Astro, génération statique |
| CSS | CSS moderne, pas de framework lourd |
| CMS | Prismic — plan gratuit, **1 utilisateur**, accès partagé avec le client |
| Modélisation | UI Prismic + sync JSON en Git par script (`types:pull` / `types:push`) |
| Hébergement | Cloudflare Workers Static Assets + une route à la demande |
| Envoi d'emails | Brevo (API HTTP transactionnelle) |
| Ancien hébergeur | LWS — conservé pour le domaine et les emails uniquement |

### Pourquoi ces choix

- **Prismic plutôt que Sveltia CMS** : évite d'imposer un compte GitHub au client, et fournit une médiathèque + un CDN d'images natif. Le site repose sur un gros volume de photos avant/après, que l'on ne veut pas versionner dans le dépôt.
- **Prismic plutôt que Strapi** : pas de serveur Node ni de base de données à maintenir, pas de stockage S3/R2 à câbler, pas de migration de version majeure à subir.
- **Contentful et Strapi Cloud écartés** : coût récurrent disproportionné pour un site vitrine de TPE.
- **Prismic est français** : interface et support en FR, ce qui compte pour ce client.

---

## État actuel

- [x] Projet Prismic créé — dépôt **`3u0gsum3`**, et non `acre-renovation` : c'est le sous-domaine de l'API de contenu *et* la valeur de l'en-tête `repository`. Créé depuis un starter, donc livré avec des types et slices anglais à nettoyer.
- [x] Projet Astro initialisé en local
- [x] Dépôt Git poussé sur GitHub
- [x] Cloudflare Workers connecté au dépôt
- [x] Sauvegarde des URLs de l'ancien site récupérée (crawl)
- [x] Home issue de Claude Design intégrée, fusionnée sur `main` et déployée sur l'URL `.workers.dev`
- [x] Client Prismic et synchro du schéma câblés
- [x] Chaîne Prismic → build → HTML validée de bout en bout sur le slice `hero`
- [x] Les 8 slices de la home modélisés, poussés et branchés — `index.astro` ne contient plus aucun contenu
- [x] Les 8 sections de la home saisies dans le document `homepage`
- [x] Types repeatable `expertise`, `realisation`, `guide` créés — les slices de listing pointent vers les documents au lieu de les recopier
- [x] Configurateur de devis `/devis` intégré, branché sur `/api/devis` et Brevo
- [x] Slice `avis` créée — avis Google recopiés à la main dans Prismic
- [x] Webhook de rebuild branché — publier dans Prismic déclenche un build Cloudflare
- [ ] **Créer le compte Brevo, valider `contact@acre-sas.fr` comme expéditeur et poser `BREVO_API_KEY`** — sans ça, `/devis` affiche « le formulaire n'est pas encore configuré »
- [x] Adresses email confirmées : `contact@acre-sas.fr` en expéditeur *et* en destinataire
- [ ] Saisir les premiers documents `expertise`, `realisation` et `guide` : les trois sections de la home sont masquées tant qu'ils n'existent pas
- [ ] Saisir les avis dans la slice `avis` et l'ajouter à la home : la section est masquée tant qu'aucun avis n'est saisi
- [x] Gabarit `/expertises/:uid` intégré — 5 nouvelles slices, page `[uid].astro`, schéma poussé
- [x] Menu et pied de page dérivés des expertises publiées — plus de lien mort possible
- [ ] Saisir les sections des 5 documents `expertise` : la page est vide tant que sa slice zone l'est, et le menu ne cite que les expertises publiées
- [ ] Renseigner `nav_label` sur chaque expertise — sans lui le menu reprend le titre complet, trop long
- [x] Expertise **Extension & surélévation** écrite par `scripts/maj-extension-surelevation.mjs`, créée le 6 octobre 2026 (id `asUM_REAACkAXndS`, UID `extension-surelevation`), publiée avec ses photos ; deux réalisations rattachées (échoppe à Talence, véranda à Andernos)
- [x] `meta_title` / `meta_description` de la rénovation globale et textes alternatifs des photos de l'extension et de ses deux réalisations : écrits en brouillon le 8 octobre 2026 par la Migration API
- [ ] **Publier la Migration Release** du 8 octobre (rénovation globale, extension, réalisations Talence et Andernos) — elle porte aussi, depuis le 12 octobre, l'accueil avec `rating_count` passé de 8 à 10
- [x] Données structurées : entreprise et site sur toutes les pages, fil d'ariane, service sur les pages expertise, FAQ — **sans adresse postale**, voir « Données structurées »
- [x] Page listing `/realisations` — toutes les réalisations publiées, mêmes cartes que l'accueil
- [x] **`npm run types:push`** — le single `page_realisations` et le cadrage paysage de la photo de réalisation sont en place chez Prismic
- [ ] Recadrer les photos des réalisations déjà saisies : leur recadrage enregistré est encore le portrait, rogné haut et bas à l'affichage
- [x] Visionneuse : la carte de réalisation agrandit sa photo au lieu de mener à une page par chantier
- [x] Plusieurs photos par réalisation — champ `gallery`, poussé chez Prismic ; la visionneuse les déroule à la suite de la couverture
- [x] Gabarit de page de texte — un seul, partagé par `/guides/:uid` et le type `page` (entreprise, mentions légales…)
- [ ] Saisir le texte des guides : `Texte` est un champ neuf, les guides publiés n'ont pour l'instant que leur chapô
- [x] Page entreprise importée depuis `acre-renovation.fr/a-propos/` et publiée — menu câblé dessus par UID
- [ ] Publier dans Prismic le changement d'UID `entreprise-provisoire` → `entreprise` : tant qu'il est en brouillon, le menu retombe sur l'ancre `/#entreprise`
- [x] Redirections 301 des pages de l'ancien site encore visitées (`/nos-realisations/`, `/a-propos/`, `/contact/`, `/nos-services/`…) dans `public/_redirects`
- [ ] Type repeatable `page_ville`
- [ ] Locale `en-us` à supprimer — bloquée par le document `homepage` en `en-us`
- [ ] Plan de redirections 301 — restent `/faq/` et les pages de démo du thème WordPress, en 404 pour l'instant

### Configuration Cloudflare

Build command : `npm run build`
Deploy command : `npx wrangler deploy`
Builds sur branches non-production : activés (donne les previews de PR)

⚠️ **Constaté le 15 décembre 2026 : une branche non-production part en production.**
Les branches `landing-renovation-globale` et `seo-donnees-structurees` sont devenues
la version active d'`acre-renovation.fr` dès leur envoi sur GitHub (onglet
Deployments, « Active deployment »). Le réglage « Non-production branch deploy
command » devrait valoir `npx wrangler versions upload` (aperçu sans mise en
production) ; il n'est visible qu'avec un accès complet au compte Cloudflare.
**Tant qu'il n'est pas corrigé, ne pousser aucune branche qui ne doive pas être en
ligne.**

**Le site n'est plus purement statique depuis l'ouverture du formulaire de devis.**
`src/pages/api/devis.ts` est la seule route rendue à la demande (`prerender = false`) ;
toutes les pages restent prérendues et servies en assets. D'où `@astrojs/cloudflare`
dans `astro.config.mjs`.

Conséquence sur le déploiement : **on ne déploie plus avec le `wrangler.jsonc` de la
racine**, mais avec celui que l'adapter en dérive au build, dans `dist/server/`.
C'est lui qui porte `main`, le binding `ASSETS` et le bon `assets.directory`.
`npm run deploy` enchaîne les deux.

Le `-c dist/server/wrangler.json` du script npm est une **ceinture, pas une
nécessité** : l'adapter écrit aussi `.wrangler/deploy/config.json`, un fichier de
redirection que `wrangler deploy` lit tout seul. D'où la commande courte côté
Cloudflare, vérifiée dans le log de build du 6 août 2026 :

```
Using redirected Wrangler configuration.
 - Configuration being used: "dist/server/wrangler.json"
 - Original user's configuration: "wrangler.jsonc"
 - Deploy configuration file: ".wrangler/deploy/config.json"
```

Ne pas « corriger » le dashboard pour y remettre le `-c` en croyant réparer
quelque chose : les deux formes déploient le même Worker, route `/api/devis`
comprise.

Ne pas ajouter de clé `main` dans le `wrangler.jsonc` de la racine : le plugin Vite
de Cloudflare cherche à la résoudre au démarrage du build, avant que `dist/` existe,
et le build échoue.

Deux réglages de l'adapter méritent d'être connus, tous deux là pour éviter que
Cloudflare provisionne des ressources dont le site ne se sert pas :

- `imageService: 'passthrough'` — aucune image ne passe par `astro:assets`, elles
  viennent toutes du CDN Prismic via `Photo.astro`. Sans ça, un binding Cloudflare
  Images est réclamé.
- `session: { driver: sessionDrivers.null() }` — la route de devis est un POST sans
  état. Sans ça, un namespace KV est créé au déploiement pour rien.

### URLs sans slash final

`trailingSlash: 'never'` côté Astro et `html_handling: 'drop-trailing-slash'` côté
assets Cloudflare. Les deux doivent rester d'accord : c'est la forme que produit
déjà la table de routes Prismic, et celle que viseront les redirections 301.

**Le domaine est branché** : `acre-renovation.fr` sert le Worker (constaté le 21 septembre 2026). Les anciennes URL WordPress arrivent donc chez nous — d'où les 301 de `public/_redirects`.

---

## Prochaine étape immédiate

Intégrer la home produite par Claude Design, **découpée en composants**.

Ce découpage n'est pas cosmétique : il définit le schéma de slices Prismic. Chaque section visuelle devient un composant qui **reçoit son contenu en props**, même si les valeurs sont codées en dur dans `index.astro` pour l'instant. Le jour où Prismic est branché, seule la source des props change ; le markup n'est pas retouché.

Découpage réalisé, dérivé du handoff Claude Design de l'accueil (retiré du dépôt
une fois l'intégration faite — le code livré fait foi) :

```
src/
  layouts/Base.astro          ← <head>, SEO, Header, Footer, StickyCta
  components/
    Header.astro              ← nav + dropdown + burger
    Hero.astro                → futur slice
    Reassurance.astro         → futur slice
    Expertises.astro          → futur slice
    Realisations.astro        → futur slice
    ZoneIntervention.astro    → futur slice
    Methode.astro             → futur slice
    Guides.astro              → futur slice
    CtaFinal.astro            → futur slice
    Footer.astro
    StickyCta.astro
    SectionHead.astro         ← eyebrow + H2 + lien, mutualisé
    Photo.astro               ← emplacement image, futur <PrismicImage>
  data/settings.ts            ← nav, footer, CTA — futur single `settings`
  styles/global.css           ← tokens, reset, boutons, conteneur
  pages/index.astro           ← contenus en dur + assemblage
```

Le reste du CSS reste scoped dans chaque `.astro`.

Il n'y a **pas** de section témoignages dans le design livré, contrairement à ce qui était supposé au départ.

**Critère de fin d'étape** : la home est en ligne sur l'URL Cloudflare, fidèle au rendu Claude Design, entièrement pilotée par props. On ne lance Slice Machine qu'après — la liste des slices est alors dérivée du design réel, pas devinée.

### Écarts assumés par rapport au handoff

- Le handoff mentionne « Astro + Sveltia CMS sur Cloudflare Pages » : c'est l'ancienne cible technique, à ignorer. Prismic + Workers font foi.
- **Polices self-hostées** via `@fontsource-variable` plutôt que le `<link>` Google Fonts du prototype : évite la requête tierce (RGPD) et le retard de rendu.
- **Barre CTA collante et dropdown** en CSS (media query, `aria-expanded`) plutôt qu'en JS `matchMedia` : pas de flash au chargement sur un site statique. Le JS restant ne sert qu'au burger et à l'état ARIA.
- **Logo** : `public/logo-acre.webp`, dans l'en-tête, le pied de page et le tunnel de
  devis. Il vient du JPG WordPress de l'ancien site, dont le fond blanc a été détouré
  (remplissage depuis les quatre coins, puis rognage) et réencodé en WebP sans perte —
  24 Ko pour 560 × 272. Le logotype texte « ACRE. » qui tenait la place a disparu.
  ⚠️ C'est un bitmap : « rénovation » n'est plus lisible en dessous de ~40 px de haut,
  d'où les tailles retenues (48 px en-tête, 52 px pied de page, 44 px tunnel). À
  remplacer par un SVG le jour où le client le fournit.
- **Menu mobile** : le prototype n'en fournissait pas, le handoff demandait « un burger accessible ». Implémenté au plus sobre, avec les sous-liens expertises dépliables.
- **Pas de carte dans « Zone d'intervention »** : le handoff y plaçait un schéma SVG
  décoratif, dessiné à la main et sans rapport avec la liste de villes affichée à côté.
  Retiré à la demande du client — la section est passée en une seule colonne, bornée à
  720 px. Le SVG reste dans l'historique Git si l'on veut le reprendre.
- **Téléphone dans l'en-tête** (`phoneCta` de `settings.ts`), ajouté à la demande
  du client, absent du design : le numéro en clair précédé d'une icône, dans un
  lien `tel:`, pas un second bouton plein — le devis reste l'action principale.
  D'abord caché derrière « Nous appeler », il est affiché depuis septembre 2026 à
  la demande du client : sur ordinateur, le lien `tel:` ne mène souvent à rien et
  le visiteur doit pouvoir lire le numéro. Sur mobile, le lien remplace le bouton
  devis (reporté dans la barre collante) à côté du burger. Là où la barre manque
  de place — 861 à 959 px, où le menu occupe encore la ligne, et sous 360 px, où
  le numéro pousserait le burger hors de l'écran — il ne montre que l'icône, le
  numéro restant lisible par les lecteurs d'écran. ⚠️ Le menu s'allonge à chaque
  expertise publiée : revérifier le débordement vers 960 px quand le déroulant
  « Nos expertises » apparaîtra.
- **Clics sur le téléphone suivis** : un écouteur délégué dans `Base.astro`, via
  `acreTrack` (voir « Suivi des conversions »), envoie l'événement `clic_telephone` pour tout lien `tel:` du site.
  Pour le compter comme conversion, le marquer « événement clé » dans GA4 puis
  l'importer dans Google Ads — rien à faire côté code.
- **Entonnoir du devis suivi** : `DevisForm.astro` envoie `devis_etape_1` à
  `devis_etape_5` (paramètre `etape`) quand chaque étape s'affiche, une seule fois
  par session (`sessionStorage`) — le Retour ne recompte pas. **Envoyés depuis
  `acre-renovation.fr` seulement** : rien en local ni sur les previews. Indépendant
  de la conversion portée par l'URL `/devis/merci`. Ordre des étapes depuis
  octobre 2026 : projet, bien, localisation, **coordonnées, puis budget** — les
  coordonnées passent avant pour garder le contact de qui renonce au budget, et
  budget comme échéance sont facultatifs pour la même raison.
- **Ligne de réassurance** sous les boutons des bandeaux d'ouverture (`hero` et
  `expertise_hero`, donc accueil et toutes les pages expertise) : étoiles, note
  Google, décennale, ancienneté. Elle vit dans `heroProof` de `settings.ts`, pas
  dans Prismic ; **le nombre d'avis est à mettre à jour à la main**. Texte simple,
  sans `AggregateRating` (voir la section avis).
- Ponctuation française : espaces insécables avant `? :` et entre nombre et unité. Sans ça, « Un projet en tête ? » coupait avant le point d'interrogation.

---

## Suivi des conversions

Mis en place en décembre 2026, avec l'agence qui gère Google Ads (Jade, Rémi
Bailly). Trois fichiers : `src/data/suivi.ts` (identifiants), `Base.astro`
(consentement, GTM, `window.acreTrack`) et `DevisForm.astro` (événements du
devis).

- **Bandeau cookies : tarteaucitron.js**, servi par le site. Le paquet npm est
  copié dans `public/tarteaucitron/` par `scripts/copy-tarteaucitron.mjs`, lancé
  en `predev` et `prebuild` ; ce dossier n'est pas versionné. Version épinglée
  dans `package.json`. Pas d'icône flottante (elle chevaucherait la barre CTA
  mobile) : le lien « Gestion des cookies » du pied de page (`#tarteaucitron`)
  rouvre le panneau.
- **Consent Mode v2** : tout est refusé par défaut, dans le premier script du
  `<head>`. Le bandeau met à jour les quatre signaux (`analytics_storage`,
  `ad_storage`, `ad_user_data`, `ad_personalization`) via ses services `gcm*`.
  L'ordre des scripts compte : refus par défaut, bandeau, puis balises.
- **GTM ou repli GA4** : si `suivi.gtmId` est rempli, GTM est chargé et porte
  GA4 et Google Ads ; s'il est vide, l'ancienne balise GA4 directe est
  conservée. Fusionner sans identifiant GTM ne perd donc pas la mesure.
- **`window.acreTrack(nom, params, done)`** est le seul point d'émission des
  événements : `dataLayer.push` avec GTM, `gtag('event')` sans. Ne pas appeler
  `gtag` ou `dataLayer` directement ailleurs.
- **`acreTrack.enabled`** : vrai sur `acre-renovation.fr`, ou sous l'aperçu GTM
  (`gtm_debug` dans l'URL). Les previews et le local ne comptent rien.
- **`devis_envoye` est la conversion** : émise seulement quand `/api/devis`
  répond 200, avant de naviguer vers `/devis/merci`. Paramètres `type_projet`,
  `type_bien`, `budget`, `hors_zone`, et `user_data` (email, téléphone au format
  +33) pour les conversions avancées. `user_data` n'est jamais transmis sans GTM,
  et dans GTM il ne doit alimenter que la balise Google Ads, jamais GA4.
  Le chargement de `/devis/merci` reste mesuré en page vue, mais ne doit plus
  être l'action de conversion principale dans Google Ads une fois
  `devis_envoye` en place.
- ⚠️ Pot de miel et délai minimal répondent aussi 200 : un robot qui exécute le
  JS déclencherait `devis_envoye`. Même limite qu'avant avec `/devis/merci`.

## Données structurées

Ajoutées en décembre 2026, en JSON-LD. Tout passe par `src/components/JsonLd.astro`,
qui ajoute le `@context` et échappe `<` (un texte Prismic contenant `</script>`
casserait sinon la page).

| Balisage | Où | Source |
|---|---|---|
| `Organization` + `WebSite` | Toutes les pages, via `Base.astro` | `src/data/entreprise.ts` |
| `BreadcrumbList` | Toute page qui pose `Breadcrumb.astro` | Les mêmes `items` que le fil affiché |
| `Service` | `/expertises/:uid` | Titre et `meta_description` du document |
| `FAQPage` | Toute page qui affiche `Faq.astro` | Les mêmes questions et réponses, mot pour mot |

- **Une seule entité, référencée par `@id`** (`https://acre-renovation.fr/#entreprise`).
  Le service et le site y renvoient au lieu de la redécrire : c'est ce qui relie
  toutes les pages à la même entreprise pour Google et les moteurs d'IA.
- **Pas d'adresse, donc pas de type local** : l'adresse des Quinconces est une
  domiciliation. Les types `LocalBusiness` (dont `GeneralContractor`) exigent une
  adresse chez Google et seraient signalés en erreur : l'entreprise est donc une
  `Organization` avec `areaServed`. Ne pas repasser en type local sans adresse
  réelle où l'on reçoit des clients. Le local se joue sur la fiche Google.
- **La zone vient de la liste du pied de page** (`footer.zones` de `settings.ts`),
  plus la Gironde. Changer une ville dans le pied de page change le balisage.
- **Pas d'`AggregateRating`** : voir la section avis.
- **`FAQPage`** n'est plus affiché en résultat enrichi par Google pour un site
  d'entreprise depuis 2023 ; il est gardé parce qu'il décrit fidèlement la page et
  qu'il est lu par les moteurs d'IA. Une seule FAQ par page.
- Point à ajouter quand on l'aura : l'URL de la fiche Google en `sameAs` dans
  `entreprise.ts`.

## Contraintes de contenu

Faits métier validés par le gérant. Ils s'imposent à tout texte rédigé : pages
expertise, guides, annonces, données structurées.

- **Acre n'est pas certifiée RGE.** Pas d'éligibilité à MaPrimeRénov', à l'éco-PTZ,
  aux CEE ni à la TVA à 5,5 %. Ne jamais laisser entendre le contraire ; si le sujet
  est abordé, le présenter comme une information neutre en précisant que ces
  dispositifs exigent une entreprise RGE.
- **TVA** : l'argument est la TVA à 10 % (logement achevé depuis plus de 2 ans) — mais
  **pas pour l'extension ni la surélévation** : des travaux qui augmentent la surface
  de plancher de plus de 10 % sont taxés à 20 %, comme du neuf. La page extension
  n'en parle volontairement pas.
- **L'adresse du 16 place des Quinconces est une domiciliation** : aucun client n'y
  est reçu. Elle ne doit apparaître ni sur le site ni dans les données structurées,
  qui ne déclarent que la zone d'intervention. Côté fiche Google, l'adresse est à
  masquer (fiche de zone desservie).
- **Architectes partenaires** : Acre monte les dossiers de déclaration préalable et de
  permis de construire, avec des architectes partenaires au-delà de 150 m². Ne jamais
  les nommer.
- **Extension et surélévation** : en maçonnerie traditionnelle ou en ossature bois,
  les deux. Fourchette de prix assumée : 1 800 à 3 500 € le m² (HT ou TTC non précisé
  par le gérant — à demander avant de l'écrire ailleurs).
- **Avis Google** : 5/5 sur 10 avis au 12 octobre 2026 (`heroProof` de `settings.ts`
  et champ `rating_count` de la slice `avis` de l'accueil — les deux sont à tenir
  d'accord).

## SEO — volumes de recherche et choix de pages

Relevés dans le Planificateur de mots clés Google Ads, ciblage **Gironde**, le
6 octobre 2026 (recherches par mois) :

| Requête | Gironde | France |
|---|---|---|
| extension maison | 1 900 | 33 100 |
| agrandissement maison | 170 | 3 600 |
| surélévation maison | 140 | 1 600 |
| extension maison bordeaux · extension ossature bois | 30 | 70 · 1 300 |
| surélévation maison bordeaux · rehausse maison · extension maison prix m2 · surélévation échoppe bordeaux | 20 | — |
| extension maison + Pessac, Mérignac, Talence, Andernos, Lanton, Arcachon | ~10 | — |

**Décision : pas de page par ville**, pour l'extension comme pour la rénovation (même
constat sur 16 communes côté Ads). Le volume local est porté par les requêtes
génériques, que Google localise de lui-même ; les villes sont citées dans le texte des
pages expertise. À rouvrir si la Search Console fait remonter des requêtes « + ville »
avec des impressions réelles.

Les leviers prioritaires sont la page expertise, la fiche Google (catégories, services,
zone desservie) puis des guides sur les questions à volume national (prix au m²,
ossature bois, permis).

La **Search Console** existe (propriété de domaine `acre-renovation.fr`), avec des
données depuis le 15 septembre 2026 seulement.

## Modèle de contenu

### Slice Machine ne supporte pas Astro

Vérifié en juillet 2026 : les adaptateurs Slice Machine n'existent que pour Next, Nuxt et SvelteKit. `@slicemachine/adapter-astro` et `@prismicio/astro` n'existent pas sur npm. La demande d'intégration Astro est ouverte côté communauté Prismic, sans réponse.

**Conséquence** : on modélise dans l'interface web de Prismic, puis on rapatrie le JSON dans le dépôt.

```bash
npm run types:pull   # Prismic → Git, après modélisation dans l'UI
npm run types:push   # Git → Prismic, après édition du JSON à la main
```

> **Règle** : le JSON de `customtypes/` et `src/slices/` reste la source de vérité versionnée. Toute modélisation faite dans l'UI doit être suivie d'un `types:pull` et d'un commit, sinon le dépôt ment. C'est la discipline qui remplace la garantie que donnait Slice Machine.

Le script est dans `scripts/prismic-types.mjs` et s'appuie sur `@prismicio/custom-types-client`. Il demande `PRISMIC_CUSTOM_TYPES_TOKEN` dans `.env` (voir `.env.example`) ; ce jeton ne sert qu'à la synchro du schéma, pas au build.

L'arborescence des fichiers suit quand même la convention Slice Machine (`customtypes/<id>/index.json`, `src/slices/<id>/model.json`) : si un adaptateur Astro sort un jour, la reprise est immédiate.

### Slices de listing — le contenu vient des documents

Les slices `expertises`, `realisations` et `guides` ne stockent **aucun contenu de carte**. Elles gardent leur surtitre, leur titre, leur lien « voir tout », et une liste de **Content Relationship** vers les documents à afficher. Le client crée une fiche une seule fois : titre, photo et extrait de la home suivent la fiche, sans recopie ni désynchronisation.

Le repli est le mode par défaut : **liste vide = les derniers documents publiés** (4 réalisations, 3 guides, toutes les expertises par ordre de création). Publier une réalisation suffit donc à la faire apparaître ; la sélection manuelle ne sert qu'à forcer un ordre ou une vitrine précise.

La mécanique tient dans `resolvePicks()` (`src/prismicio.ts`), appelée par les trois adaptateurs.

Deux comportements à connaître :

- **Une section sans document ne s'affiche pas du tout** — plutôt qu'un titre suivi d'une grille vide, qui passait inaperçu au build comme en relecture.
- Pour `expertises`, **la première de la liste occupe la grande carte**. Réordonner dans Prismic change donc la mise en avant et renumérote les cartes. L'ancre reste dérivée du titre via `slugify()`, parce que c'est elle que vise le menu déroulant de `src/data/settings.ts` — pas l'UID.

### Avis Google — recopiés, pas synchronisés

La slice `avis` porte les avis eux-mêmes : auteur, note (Select 5→1), texte, date,
plus une note globale et un lien vers la fiche Google. **Aucun appel à Google.**

C'est un choix, pas un renoncement provisoire. Les trois voies automatiques ont
été écartées en août 2026 :

- **Places API (New)** — renvoie **5 avis maximum**, triés par *pertinence*, sans
  paramètre de tri ni pagination : la demande est ouverte chez Google depuis 2015.
  « Les derniers avis » n'est donc pas réalisable par cette voie. Le champ `reviews`
  bascule en outre l'appel dans le SKU *Place Details Enterprise + Atmosphere*
  (~40 $/1000, 1 000 appels gratuits par mois) et suppose un compte Google Cloud
  avec carte bancaire.
- **Business Profile API** — donne tous les avis, vraiment chronologiques, et
  gratuitement, mais exige un OAuth sur la fiche du client, une demande de quota
  validée par Google et un refresh token à maintenir.
- **Widgets tiers** (Elfsight, Trustindex) — du JS tiers qui appelle Google au
  chargement, à rebours du choix de polices self-hostées pour le RGPD.

Les CGU Maps demandent par ailleurs que les avis servis par l'API soient affichés
avec attribution Google et non entreposés (plafond de cache : 30 jours), ce qui
cadre mal avec un HTML statique figé au build.

À rouvrir si le volume d'avis rend la recopie pénible — la Business Profile API
est alors la bonne porte, pas la Places API.

⚠️ **Ne pas ajouter de balisage `AggregateRating` sur ces avis.** Google traite le
balisage d'avis auto-déclarés sur sa propre entité comme du contenu auto-promotionnel
et ne l'affiche pas en résultat enrichi ; le risque d'action manuelle est réel.

**Types repeatable** — `realisation`, `guide`, `expertise`, `page` (créés), `page_ville` (à venir)

### Écrire du contenu par l'API — pièges de la Migration API

`@prismicio/client` sait créer des documents (`createWriteClient`, `createMigration`),
avec le `PRISMIC_WRITE_TOKEN` du `.env`. C'est ce qui a servi à importer la page
« À propos » de l'ancien site. Quatre choses à savoir avant de s'en resservir :

- **La création se fait en deux temps** : un POST crée le document *vide* et rend
  son id, un PUT le remplit. Un champ refusé au PUT laisse donc un document vide
  derrière lui — et c'est arrivé, sur un gras dans un champ qui n'autorise que du
  texte simple.
- **L'API n'expose que POST et PUT.** Pas de GET, pas de DELETE : un document
  créé dont on a perdu l'id est irrécupérable par l'API. Il n'apparaît pas non
  plus dans les refs du dépôt, donc l'API de contenu ne le voit pas davantage.
  **Toujours logger l'id rendu par le POST.**
- **Un UID perdu reste pris.** Le document fantôme ci-dessus occupe `entreprise`
  sans être visible dans l'interface : l'API refuse aussi bien de recréer cet
  UID que de le donner à un autre document. Seul le support Prismic peut nettoyer.
- **Le service est instable** (bêta) : 504 et 500 en rafale pendant l'import, puis
  retour à la normale. Un timeout sur le POST peut avoir créé le document quand
  même — d'où des UID pris par des documents qu'on n'a jamais vus.

⚠️ Conséquence pratique : valider le contenu sur un document jetable avant de
viser l'UID définitif, ou saisir à la main dans l'interface pour une page unique.

Deux scripts de contenu existent, un par expertise : `maj-renovation-globale.mjs`
(mise à jour seule) et `maj-extension-surelevation.mjs`, qui crée le document s'il
n'est pas publié et le met à jour sinon. Ce dernier reprend la slice `reassurance`
de la rénovation globale telle quelle, conserve les photos déjà saisies dans
Prismic, et logge les événements de la migration (l'id créé y figure). ⚠️ Une fois
le texte retouché dans l'interface, ne plus relancer le script : il écraserait les
corrections.
**Types single** — `homepage`, `page_realisations` (créés), `contact`, `settings` (coordonnées, nav, footer, valeurs SEO par défaut)

Points de structure :

- Champ **UID** sur chaque type repeatable : c'est lui qui pilote les routes Astro.
- Liens `realisation → expertise` (**créé**) et `realisation → page_ville` (à venir) en **Content Relationship**, pas en texte libre. Permet les listings croisés (« nos réalisations à Libourne », « nos chantiers d'isolation ») sans ressaisie ni faute de frappe côté client. C'est `realisation → expertise` qui alimente la section « Réalisations liées » des pages expertise.
- **Avant/après** : un champ **Group** répétable contenant deux images + une légende. Le client ajoute autant de paires qu'il veut, et la section reste optionnelle.

---

## Intégration Prismic dans Astro

- `src/prismicio.ts` : `createClient` + config `routes` mappant type et UID vers les chemins d'URL. **`createClient` est asynchrone** : l'API de contenu n'annonce un type qu'à partir de son premier document et rejette toute la table de routes si l'un des types cités lui est inconnu — déclarer `realisation` avant la première réalisation publiée faisait échouer jusqu'à la requête de la home. La table est donc filtrée à la volée contre les types réellement présents, et chaque route s'active d'elle-même quand le contenu arrive.
- Génération statique classique : `getStaticPaths()` alimenté par `client.getAllByType('realisation')`.
- **Slice zone** : pas de `<SliceZone>` officiel pour Astro, `src/components/SliceZone.astro` le remplace. Une slice publiée mais pas encore codée est ignorée plutôt que de casser le build.
- **Adaptateurs de slices** : `src/slices/<id>/index.astro` traduit les champs Prismic en props du composant correspondant de `src/components/`. Le markup n'est jamais touché par Prismic — c'est ce qui rend le découpage en props utile.
- **Images** : `@prismicio/client` expose `asImageWidthSrcSet`, qui produit `src` + `srcset` avec les paramètres imgix du CDN Prismic (`auto=format,compress`, `width=`). Tout passe par `src/components/Photo.astro`, seul fichier du site qui sait d'où vient une image. C'est le mécanisme qui règle le problème du volume de photos.
- **Contexte de page** : `<SliceZone context={…}>` transmet à chaque slice ce qu'elle ne peut pas déduire de son propre contenu. Une seule chose y transite pour l'instant — l'ID de l'expertise courante, dont la slice `realisations` a besoin (voir plus bas). Typé par `SliceContext` dans `src/types.ts`.

---

## Gabarit de page expertise

Dérivé du handoff Claude Design de l'expertise, retiré du dépôt après
intégration comme les précédents. **Un seul gabarit sert les 5 pages de
service** : la page n'est qu'une slice zone, et c'est le contenu saisi qui
décide de sa longueur.

```
src/pages/expertises/[uid].astro   ← getStaticPaths + fil d'ariane + slice zone
src/components/
  Breadcrumb.astro                 ← fil d'ariane, hors slice zone
  ExpertiseHero.astro              ← texte + photo côte à côte
  Intro.astro
  Prestation.astro
  PointsAttention.astro
  Faq.astro
```

Slices posables sur le type `expertise` : `expertise_hero`, `intro`,
`prestation`, `methode`, `points_attention`, `realisations`, `faq`,
`reassurance`, `cta_final`. Les quatre dernières sont celles de l'accueil,
reprises telles quelles.

**Aucune section n'est obligatoire dans le code.** Le caractère optionnel de
la méthode, des points d'attention et de la FAQ n'est pas un drapeau : la
section n'existe que si sa slice est posée, et l'adaptateur la masque en plus
si sa liste est vide. La version « réduite » du handoff n'est donc pas un mode,
juste une page où l'on a posé moins de slices.

Trois points qui ne se devinent pas à la lecture :

- **`expertise_hero` est distinct du `hero` de l'accueil**, qui déroule sa photo
  en pleine largeur sous le titre. Les deux portent un `<h1>` : ne jamais poser
  les deux sur la même page. Le champ **Ampleur** (`Standard` / `Ample`) est le
  seul réglage de taille — il agrandit titre et photo pour la rénovation
  globale, sans changer le markup.
- **La méthode a une variation `dark`**, en négatif sur `--ink`. C'est la
  rupture de rythme des pages expertise, qui déroulent sinon un fond clair
  continu. L'accueil garde la variation par défaut, et c'est elle seule qui
  porte l'ancre `#entreprise`.
- **`realisations` se filtre toute seule sur la page expertise.** Le champ
  `expertise` du type `realisation` (Content Relationship) est ce qui rattache
  un chantier à un métier ; le repli automatique de la slice ne pioche alors
  que là-dedans, via le `context` de la slice zone. Une sélection manuelle
  reste souveraine, filtre ou pas. Le champ **Nombre affiché** règle la taille
  du repli, 4 par défaut.

⚠️ **Ce filtrage se fait en mémoire, pas dans la requête** — et ce n'est pas
un raccourci. `filter.at('my.realisation.expertise', …)` a fait échouer le
build Cloudflare avec « unexpected field » : **l'index de requête de Prismic
n'apprend un champ qu'à la première publication qui le renseigne**. Tant
qu'aucune réalisation n'était rattachée, le champ n'existait pas pour l'API,
alors même qu'il était bien au schéma. C'est le même piège que la table de
routes, un cran plus bas : là le type, ici le champ. `resolvePicks` prend donc
un prédicat `match` appliqué après la requête, et le `limit` s'applique après
le filtrage — sinon il rognerait avant, et renverrait moins que demandé.

Ne pas « optimiser » en repassant à un filtre de requête : ça remarche tant
qu'un document porte le champ, et ça casse le jour où l'on repart d'un contenu
vide. À l'échelle du site, filtrer quelques dizaines de documents en mémoire ne
coûte rien.

⚠️ **Rattacher chaque réalisation à son expertise** est ce qui fait vivre la
section « Réalisations liées ». Sans ce champ rempli, la section reste vide sur
toutes les pages expertise — et ne s'affiche donc pas du tout.

### Séparateurs de grille : halo plutôt que fond

`Reassurance` et `Prestation` dessinent leurs filets 1px avec un
`box-shadow: 0 0 0 1px` sur chaque cellule, qui déborde dans le `gap`. Colorer
le fond de la grille est plus court et c'est ce que faisait `Reassurance`, mais
ce fond réapparaît en aplat dès que la dernière ligne est incomplète — le
nombre de colonnes venant d'un `auto-fit`, le cas est la règle et non
l'exception. Le halo qui dépasse au pourtour est rogné par l'`overflow` du
conteneur.

### Navigation — les expertises viennent de Prismic

`src/data/settings.ts` listait les cinq expertises en dur, en ancres de
l'accueil (`#extension-surelevation`…). Deux défauts, découverts l'un après
l'autre :

- depuis une page expertise, un `#ancre` nu ne mène nulle part — corrigé en
  préfixant par `/` ;
- **quatre de ces cinq ancres ne menaient nulle part non plus sur l'accueil.**
  La grille des expertises est peuplée par les documents publiés : une seule
  expertise écrite, une seule ancre rendue. Le menu promettait quatre sections
  qui n'existaient dans aucune page.

`src/navigation.ts` assemble donc menu et pied de page au build : les entrées
« expertises » sont dérivées des documents publiés, les autres restent dans
`settings.ts`. Une expertise publiée entre d'elle-même au menu, et aucune
entrée ne peut plus pointer vers une page absente.

- **La première expertise occupe une entrée de premier niveau, les suivantes le
  déroulant** — même hiérarchie que la grille de l'accueil, où la première
  prend la grande carte. Avec une seule expertise publiée, il n'y a pas de
  déroulant, et la colonne « Expertises » du pied de page disparaîtrait s'il
  n'y en avait aucune.
- **Champ `nav_label`** sur le type `expertise` : le titre complet
  (« Rénovation globale de maison & d'appartement ») est trop long pour une
  barre de navigation. Facultatif — sans lui on retombe sur le titre, ce qui
  est correct mais laid. À remplir sur chaque expertise.
- L'ordre suit l'ancienneté de publication, comme le repli de la grille.
  ⚠️ Si le client ordonne les expertises à la main dans la slice de l'accueil,
  **le menu ne suit pas** : il n'a pas accès à cette sélection. À reprendre le
  jour où l'ordre du menu doit être piloté, sans doute via le single `settings`.

**Les entrées qui visent une page simple le font par UID, pas par chemin.**
`navRest` porte un champ `page` — l'UID d'un document `page` — et
`resolvePages()` y substitue l'URL du document publié. Le chemin dépend de
l'UID, que le client peut changer dans Prismic ; une entrée figée pointerait
alors vers une page absente. Tant que la page n'est pas publiée, l'entrée
garde son `href` de repli, une ancre de l'accueil.

C'est ce qui a servi à câbler « Entreprise » : la page a d'abord été publiée
sous un UID provisoire, et le menu s'aligne tout seul dès que l'UID définitif
est publié — sans retoucher au code.

Les liens des zones d'intervention gardent `#` tant que leur page n'existe pas.
**Mentions légales et politique de confidentialité** sont écrites dans le code
depuis décembre 2026 (`src/pages/mentions-legales.astro`,
`src/pages/politique-de-confidentialite.astro`, gabarit `TextPage`), pas dans
Prismic : textes juridiques stables. ⚠️ La politique de confidentialité décrit les
champs du devis et les prestataires (Brevo, Cloudflare, Google) : la reprendre si
l'un d'eux change. Ne pas créer de document `page` avec ces UID : la route
statique l'emporte, il resterait invisible. ⚠️ Le pied de page, lui, n'est pas encore
passé par `resolvePages()` : sa colonne « Entreprise » cite toujours l'ancre
`/#entreprise` sous le libellé « Notre méthode ».

⚠️ `Base.astro` interroge donc Prismic pour toute page non-`bare`. Le tunnel de
devis y échappe (`bare`), et n'a pas besoin de l'API pour se rendre.

---

## Page Réalisations

`/realisations` déroule **toutes** les réalisations publiées, là où la section
de l'accueil n'en montre que les dernières. C'est la seule différence : la
carte, la grille et son comportement responsive sont littéralement les mêmes
objets.

```
src/pages/realisations.astro     ← fil d'ariane + en-tête + grille + slice zone
src/components/
  PageHeader.astro               ← surtitre + <h1> + chapô, pendant de SectionHead
  RealisationGrid.astro          ← la grille de cartes, partagée
  Realisations.astro             ← section d'accueil = SectionHead + RealisationGrid
customtypes/page_realisations/   ← single de réglage, facultatif
```

- **La grille est dans le code de la page, pas dans une slice.** Une page de
  listing dont le listing dépendrait d'une slice à poser serait vide au premier
  chargement — c'est le défaut déjà constaté sur les pages expertise. La slice
  zone du single ne sert qu'aux sections *ajoutées sous* la grille
  (`reassurance`, `zone_intervention`, `avis`, `cta_final`). La slice
  `realisations` n'y est volontairement pas proposée : elle ferait doublon.
- **Le single `page_realisations` est facultatif**, contrairement à `homepage`
  dont l'absence fait échouer le build à dessein. Tant qu'il n'est pas publié,
  la page se rend avec ses libellés par défaut (« Réalisations » / « Nos
  réalisations », sans chapô), via `getOptionalSingle()`.

  ⚠️ **`hasType()` ne protège pas d'un single vide.** L'API annonce un type dès
  qu'il est *défini* dans le dépôt — donc dès le `types:push` —, et non à partir
  de son premier document : la garde répond « le type existe ? », pas « il a du
  contenu ? ». Pousser le schéma de `page_realisations` sans le remplir a donc
  fait échouer le build de `/realisations` sur un `getSingle` qui lève
  « No documents were returned ». D'où `getOptionalSingle()` dans
  `src/prismicio.ts`, qui interroge par liste et rend `null` sur zéro résultat.
  Tout single de réglage à venir (`settings`, `contact`) passe par là ;
  `homepage` reste sur `getSingle`, son absence devant casser le build.
- **Aucun repli, aucune sélection manuelle** : pas de `resolvePicks()` ici. Un
  choix manuel sur une page qui promet l'exhaustivité masquerait le reste du
  catalogue sans que personne s'en aperçoive. L'ordre reste celui de la grille
  de l'accueil, du plus récent au plus ancien.
- **Le menu et le pied de page pointent désormais sur `/realisations`** et non
  plus sur l'ancre `/#realisations`. La page existe indépendamment de Prismic,
  donc le lien ne peut pas mourir — ce que l'ancre, elle, faisait dès que la
  section de l'accueil se masquait faute de réalisation publiée. Le lien
  « voir tout » de la slice de l'accueil, lui, est du contenu : c'est au client
  de le saisir.
- Sans aucune réalisation publiée, la page affiche une phrase d'attente plutôt
  qu'une grille vide. C'est le seul texte en dur de la page, et il est
  transitoire par nature.

### Pas de page par chantier — une visionneuse

Les cartes menaient à `/realisations/:uid`, un gabarit jamais écrit : depuis
l'accueil comme depuis la page listing, le clic tombait en 404. Plutôt que
d'écrire la page, on a retiré la destination : **une réalisation, c'est des
photos et deux lignes de légende**, pas un article. Le clic les agrandit donc
dans `src/components/Lightbox.astro`.

- **La route `realisation` a disparu de la table de `prismicio.ts`.** Sans
  elle, `document.url` reste nul et aucun lien ne peut renaître vers une page
  absente. `RealisationCard` n'a plus de `href` non plus.
- **Le déclencheur reste un vrai lien**, vers le fichier image en pleine
  taille : sans JavaScript le clic ouvre la photo, « ouvrir dans un nouvel
  onglet » garde son sens, et le clic modifié (⌘, Ctrl, ⇧) n'est pas
  intercepté. Même principe que le tunnel de devis, qui replie un formulaire
  qui marche déjà.
- Le `<dialog>` natif apporte Échap, le piège à focus et la restitution du
  focus. Un seul exemplaire par page sert toutes les grilles ; la galerie
  parcourue aux flèches est celle du conteneur `[data-lightbox-gallery]`
  cliqué.
- ⚠️ **L'événement `close` du `<dialog>` n'est pas fiable** — Chrome 152 ne
  l'a pas émis lors de l'intégration, laissant le défilement de la page
  bloqué. Le verrou se cale donc sur `dialog.open`, à la réception de `close`
  *et* de `toggle`.
- ⚠️ Fermer au clic sur le fond ne peut pas se réduire à `event.target ===
  dialog` : la figure occupe toute la colonne centrale de la grille. C'est ce
  qui se voit — photo, légende, boutons — qui ne ferme pas.

Rien n'empêche d'écrire un jour une vraie page par chantier ; il faudra alors
remettre la route et rendre son `href` à la carte.

### Plusieurs photos par chantier

Le champ Group **`gallery`** du type `realisation` (photo + légende) porte les
vues qui viennent après la couverture. La carte n'en montre toujours qu'une —
la couverture, seule cadrée en 4/3 ; les autres n'existent que dans la
visionneuse, et un badge « N photos » signale qu'elles sont là.

- **Les photos supplémentaires sont posées en `<a hidden>` à côté de la carte**,
  dans l'ordre de saisie. La visionneuse balaie les déclencheurs de la grille
  sans rien savoir de ce découpage : elle déroule donc les photos du chantier
  ouvert, puis enchaîne sur le chantier suivant. Aucune ligne de
  `Lightbox.astro` n'a bougé pour ça.
- **Le champ image de `gallery` est sans contrainte**, contrairement à la
  couverture : une photo n'est jamais rognée dans la visionneuse
  (`object-fit: contain`), donc rien n'oblige au paysage. Un chantier peut
  ainsi porter des verticales.
- **La légende d'une photo est facultative** : sans elle, la ligne reprend
  « ville — précision », comme la couverture.
- Une ligne de groupe sans fichier est jetée au rendu — elle ouvrirait une
  visionneuse vide.

### Format des visuels de chantier

La carte de réalisation est passée du portrait au **paysage (4/3)**, comme les
cartes d'expertise. Deux conséquences qui ne sont pas dans le code :

- la contrainte du champ image du type `realisation` suit (1200 × 900), donc
  **`npm run types:push` est nécessaire** pour que Prismic propose le bon cadre
  de recadrage ;
- les photos déjà saisies gardent leur **recadrage portrait enregistré**
  (paramètre `rect` de l'URL imgix), que `object-fit: cover` rogne ensuite haut
  et bas. Elles sont à recadrer une par une dans Prismic ; le remplacement du
  fichier n'est pas nécessaire, seul le cadre l'est.

## Gabarit de page de texte

Un seul gabarit sert **les guides et les pages simples** — entreprise, mentions
légales, politique de confidentialité. Ce sont les mêmes pages : un titre, un
texte, et rien d'autre à inventer. Ce qui change d'un type à l'autre, c'est la
provenance des champs, donc le fichier de page ; pas la mise en forme.

```
src/layouts/TextPage.astro       ← fil d'ariane + en-tête + texte + slice zone
src/components/
  PageHeader.astro               ← surtitre, <h1>, sous-titre, chapô
  Prose.astro                    ← le corps de texte, seul HTML venu du contenu
src/pages/guides/[uid].astro     ← type `guide`
src/pages/[uid].astro            ← type `page`, à la racine
customtypes/page/                ← type repeatable des pages simples
```

- **Le texte est rendu dans la page, pas dans une slice.** Une page de texte
  dont le texte dépendrait d'une slice à poser serait vide à la création —
  le défaut déjà constaté sur les pages expertise. La slice zone ne sert
  qu'aux sections ajoutées *sous* le texte.
- **Le champ Texte n'autorise que les titres de niveau 2 et 3.** Le `<h1>`
  appartient à l'en-tête de page ; rien dans l'éditeur ne doit permettre d'en
  poser un second. C'est réglé au modèle (`multi:` du champ), pas par un
  serializer : `asHTML()` reste celui de `@prismicio/client`, sans réglage.
- **Les styles de `Prose` passent tous par `:global()`.** Le HTML injecté par
  `set:html` n'a pas l'attribut de portée d'Astro — même contrainte que les
  puces du récapitulatif du tunnel de devis.
- **La largeur de lecture est portée par le texte, pas par le conteneur.**
  Avec `container--narrow`, le bloc se centrait et son bord gauche décrochait
  de celui du titre : deux blocs d'un même bloc éditorial doivent partager
  leur bord. D'où un `.container` normal et un `max-width` en `ch`.
- **Le chapô d'un guide est son extrait.** Le client saisit une phrase une
  seule fois : elle ouvre la page et sert de texte à la carte de l'accueil.
  Le type `page`, lui, a son propre champ `lead` — il n'a pas de carte.
- La route Astro des pages simples est à la racine (`/entreprise`). Les routes
  statiques du site l'emportent sur `/[uid]` : un UID qui reprendrait `devis`
  ou `realisations` resterait sans effet.
- ⚠️ **Le menu pointe encore sur l'ancre `/#entreprise`.** Le jour où la page
  est publiée, c'est `src/data/settings.ts` qu'il faut reprendre — le menu ne
  dérive de Prismic que pour les expertises.

## Formulaire de devis

Dérivé du handoff Claude Design du devis, lui aussi retiré du dépôt après
intégration. Cinq étapes plus un écran de
confirmation, sur `/devis`, hors du gabarit du site : ni navigation, ni pied de
page, ni barre CTA — d'où le drapeau `bare` de `Base.astro` et le composant
`FunnelHeader.astro`, qui ne laisse qu'une seule sortie.

```
src/
  pages/devis.astro           ← coquille 680px + FunnelHeader
  pages/devis/merci.astro     ← confirmation, URL de conversion Google Ads
  pages/api/devis.ts          ← seule route `prerender = false`, envoi Brevo
  components/DevisForm.astro  ← markup, styles et logique des 5 étapes
  components/FunnelHeader.astro
  data/devis.ts               ← options, zone d'intervention, textes
```

### Un vrai formulaire, replié par le JavaScript

Le markup rendu est **un seul `<form>` contenant les cinq étapes**, qui sait poster
tout seul vers `/api/devis`. Le script se contente de le replier en parcours guidé :
il masque les étapes, révèle la progression et les boutons « Continuer », et
remplace l'envoi natif par un `fetch`.

Tout l'affichage conditionnel passe donc par l'attribut `hidden` **posé dans le
markup**, pas ajouté par le script : rien ne scintille au chargement, et aucun
bouton n'est mort si le script ne part pas. Sans JavaScript, les cinq étapes
s'affichent à la suite et l'envoi natif atterrit sur `/devis/merci`.

Deux pièges rencontrés, tous deux invisibles au build :

- **`[hidden]` perd contre `display`.** Presque chaque bloc masquable reçoit un
  `display` dans la feuille du composant, qui l'emporte sur la règle par défaut
  du navigateur. D'où le `[hidden] { display: none !important }` en tête des
  styles — sans lui, les éléments « masqués » restent à l'écran.
- **Les éléments créés en JS échappent au CSS scopé d'Astro.** Les puces du
  récapitulatif n'ont pas l'attribut de portée ajouté au markup rendu : leur règle
  doit passer par `:global()`.

### Les options sont des radios, pas des boutons

Le prototype pilotait la sélection en JS. Ici chaque option est un
`<input type="radio">` masqué dans son `<label>` : navigation aux flèches,
groupement annoncé et envoi sans JS viennent gratuitement, et l'état sélectionné
tient dans `:has(input:checked)` sans une ligne de script.

### Règles de validation

Volontairement peu exigeantes — chaque champ obligatoire de plus est un abandon de
plus. **Prénom, puis un email valide *ou* un téléphone valide, plus le
consentement.** Rien d'autre n'est requis, description comprise. Les mêmes règles
sont réappliquées côté serveur.

Le message « hors zone » de l'étape 3 est **informatif et ne bloque jamais l'envoi** :
il invite à envoyer quand même. La zone est décrite dans `data/devis.ts`
(`inZoneCities`, `inZonePostalPrefixes`) et sert aussi à marquer la demande
« hors zone habituelle » dans l'email, pour le tri côté client.

### Ce que le serveur fait de la demande

`src/pages/api/devis.ts` répond selon le canal : JSON pour le `fetch` du
configurateur, redirection 303 vers `/devis/merci` pour l'envoi natif.

**Les deux canaux finissent sur `/devis/merci`** : le configurateur y navigue
dès que le `fetch` répond 200. C'est l'URL de conversion de Google Ads — il n'y a
plus d'écran de confirmation affiché en place, qui laissait l'URL sur `/devis`.
Le prénom n'est pas passé en paramètre : pas de donnée personnelle dans une URL
lue par gtag. ⚠️ Pot de miel et délai minimal répondent aussi 200, donc mènent
aussi à `/devis/merci` — un robot qui exécute le JS compterait une conversion.

- Les listes de `data/devis.ts` servent de **référentiel** : une valeur de choix
  qui n'en vient pas est jetée, pas relayée dans la boîte du client.
- **Pot de miel** (`societe`) et **délai minimal de remplissage** (3 s) : les deux
  répondent 200 sans rien envoyer, pour ne rien apprendre à l'émetteur.
- Le `replyTo` de l'email porte l'adresse du prospect : répondre depuis la boîte
  du client tombe directement chez lui.
- La protection CSRF d'Astro (`security.checkOrigin`) rejette les POST de
  formulaire sans en-tête `Origin` — attendu, mais à savoir si l'on teste au curl.

### Configuration Brevo

Trois variables, lues à l'exécution dans l'environnement du Worker via `astro:env` :

| Variable | Où | Rôle |
|---|---|---|
| `BREVO_API_KEY` | `wrangler secret put` | Clé de l'API transactionnelle |
| `DEVIS_TO_EMAIL` | `vars` de `wrangler.jsonc` | Boîte qui reçoit les demandes |
| `DEVIS_FROM_EMAIL` | `vars` de `wrangler.jsonc` | Expéditeur, **validé côté Brevo** |

**Les deux adresses valent `contact@acre-sas.fr`** : le client ne veut qu'une seule
adresse sur ce parcours. L'email part donc de la boîte qui le reçoit. Sans effet
sur la réponse au prospect, le `replyTo` portant son adresse à lui.

En local, les trois viennent de `.env` (voir `.env.example`). Tant que la clé
manque, la route répond 500 avec un message explicite plutôt que de planter.

⚠️ L'expéditeur est sur **`acre-sas.fr`**, pas sur `acre-renovation.fr` : c'est ce
domaine-là qu'il faut authentifier chez Brevo (SPF/DKIM), et son DNS peut être
ailleurs que chez LWS. Les enregistrements peuvent être posés dès maintenant sans
toucher au site en ligne.

### Photos écartées en v1

Le handoff prévoit un dépôt de fichiers (8 fichiers, 10 Mo chacun). Retiré :
80 Mo ne passent dans aucun email, et le stockage intermédiaire (R2, rétention,
accès aux photos de clients) coûtait plus que ce que la v1 devait porter. À
rouvrir si le client réclame les plans en pièce jointe.

### Webhook de rebuild

Branché le 6 août 2026. Publier dans Prismic déclenche un build Cloudflare, sans
intervention.

| Bout | Où | Nom |
|---|---|---|
| Deploy Hook | Cloudflare → Worker `acre-renovation` → Settings → Builds → Deploy Hooks | `prismic-publication`, branche `main` |
| Webhook | Prismic → Settings → Webhooks | `Rebuild Cloudflare (main)` |

Les Deploy Hooks n'existaient que pour Pages jusqu'en avril 2026 ; Workers Builds
les a depuis. Le hook est lié à **une branche**, d'où le nom : un hook pour `main`,
et rien d'autre à brancher tant qu'il n'y a qu'une cible de production.

⚠️ **L'URL du hook est un secret** — qui l'a peut déclencher des builds. Elle n'est
donc pas dans le dépôt : elle se relit dans le dashboard Cloudflare, et se révoque
en supprimant le hook.

**Seuls les deux déclencheurs `Documents` sont cochés** côté Prismic (publication et
dépublication). Les déclencheurs `Releases` et `Tags` sont décochés à dessein : ils
ne changent rien au HTML rendu et consommeraient du quota de build — 3 000 minutes
par mois sur le plan gratuit — pour reconstruire à l'identique. Publier une release
publie ses documents, donc le cas reste couvert.

Limites à connaître : 10 builds/minute par Worker, 100/minute par compte. Sans
objet à ce rythme de publication, mais c'est le plafond qui tomberait le jour d'une
reprise de contenu en masse.

Pour tester sans publier : bouton **Trigger it** de la ligne du webhook, puis
onglet **Logs** de Prismic (on attend `200`) et l'historique des builds côté
Cloudflare.

### Previews — écartées pour l'instant

Prismic propose des aperçus de brouillons, mais cela suppose une route rendue à la demande, qu'un site 100 % statique n'a pas.

**Décision : on part sans preview.** Workflow « je publie, je regarde, je corrige ».

⚠️ **Le motif d'origine ne tient plus.** On écartait les previews parce qu'elles
supposaient un adapter Cloudflare et une route rendue à la demande, que le site
n'avait pas. Le formulaire de devis a apporté les deux. Il ne reste qu'à écrire la
route de preview et à la marquer `prerender = false` — l'infrastructure est déjà là.

À rouvrir si le client vit mal l'absence d'aperçu : c'est le motif d'insatisfaction
le plus fréquent chez un utilisateur non technique, et le coût vient de tomber.

---

## Garde-fous

### Compte Prismic partagé

Le plan gratuit est limité à 1 utilisateur, donc l'identifiant est partagé avec le client. Conséquences assumées : aucune traçabilité des modifications, aucune révocation sélective, et perte d'accès si le client change le mot de passe. Acceptable à cette échelle, à condition que ce soit documenté. Le passage au premier palier payant (~10-15 €/mois) règle le problème le jour où ça frotte.

### Sauvegarde du contenu

Le contenu sort de Git — c'est le prix payé pour Prismic. À compenser par un script qui interroge l'API Prismic, dump le JSON de tous les documents et le commite dans le dépôt, planifié une fois par semaine en GitHub Action. Environ 30 minutes de travail.

---

## Migration et redirections

Il n'y avait **pas de Search Console** sur l'ancien site, d'où le crawl préalable. Elle existe depuis septembre 2026 pour le nouveau.

Sources d'URLs consolidées : crawl direct, `/sitemap.xml` s'il existe, et l'API CDX de Wayback Machine pour récupérer les URLs historiquement indexées mais plus liées depuis la navigation :

```
http://web.archive.org/cdx/search/cdx?url=acre-renovation.fr*&output=text&fl=original&collapse=urlkey
```

Le mapping `ancienne_url ; nouvelle_url` alimente `public/_redirects`.

**Créer `public/_redirects` dès le premier commit, même vide**, pour qu'il ne soit pas oublié au moment de la bascule. Workers Static Assets lit `_redirects` et `_headers` depuis `dist/` avec les mêmes règles que Cloudflare Pages, code `301` inclus.

Chaque règle y figure **avec et sans slash final** : l'ancien site servait `/a-propos/`, et sans la variante sans slash le visiteur ferait un saut 308 vers `/a-propos` avant de tomber en 404. Les deux formes redirigent en un seul saut, vérifié sous `wrangler dev`.

---

## Points ouverts

- Arborescence cible définitive du site (conditionne les custom types)
- Contenu des pages villes : quelles villes, quel niveau de spécificité par page
- Date de bascule DNS et fenêtre de recouvrement avec l'ancien site