# SABR MOBILITY — Site de location de voitures premium

Site vitrine **entièrement en français** (textes, messages WhatsApp préremplis et URL) pour **SABR MOBILITY** — *Location • Gestion • Transport*.

Les visiteurs parcourent la flotte, ouvrent un véhicule et contactent l’équipe **directement sur WhatsApp** : pas de back-end, pas de compte, pas de paiement, pas de formulaire de contact. Chaque appel à l’action ouvre `wa.me` avec un message prérempli encodé dans l’URL.

Le site présente aussi les autres services de la marque, au-delà de la location classique : **navettes aéroport ↔ domicile**, **déplacements d’autorités et de personnalités avec sécurité et escorte** et **location de véhicules pour événements** (voir [Gérer les services](#gérer-les-services)).

## Points clés

- **React 19 + Vite 8 + TypeScript 7**, configuration stricte (`verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnusedLocals`).
- **Tailwind CSS 3.4** : identité premium éditoriale — Midnight Navy `#0A1530` (`midnight` / `navy-950`), Royal Blue `#17377E` (`royal` / `navy-800`), Champagne Gold `#D5A83D` (`champagne` / `gold-500`), Ivoire `#F6F5F1` (`ivory` / `mist`) et Carbone `#181818` (`carbon`). Typos **Manrope** (display : titres, boutons, navigation) + **Inter** (corps de texte). Coins carrés, filets fins, or utilisé avec parcimonie.
- **Navbar transparente sur le hero** (dégradé Midnight en haut de page) puis **`bg-midnight/90 backdrop-blur-md`** dès 24 px de défilement ; soulignement champagne sur le lien actif ; tiroir mobile plein écran `bg-midnight` avec liens numérotés.
- **Vrai logo de marque** : `public/logo/logo-trim.png` (recadré depuis `public/logo/logo.png`), voir la section [Identité visuelle](#identité-visuelle-et-ressources).
- **React Router 7** avec routes françaises et transitions de page animées (Framer Motion 15, `MotionConfig reducedMotion="user"`).
- **Icônes Lucide**, helper de classes `clsx` + `tailwind-merge`.
- **Responsive** (vérifié en 375 / 768 / 1024 / 1440 px) et accessible : lien d’évitement « Aller au contenu », anneaux de focus visibles, libellés ARIA en français, galerie navigable au clavier, compteur de résultats en `aria-live`.
- **Images locales optimisées** (~5 Mo au total pour 36 photos, aucun hotlink externe, chargement différé sous la ligne de flottaison).

## Routes

| Route | Page | Notes |
| --- | --- | --- |
| `/` | Accueil | Hero cinématique, bandeau de chiffres, collage « L’expérience SABR MOBILITY », collection asymétrique (4 véhicules vedettes), « Nos services » (location, navettes aéroport, déplacements officiels avec escorte, événements), « Pourquoi SABR MOBILITY », processus en 3 étapes, témoignages d’exemple, bandeau CTA |
| `/vehicules` | Véhicules | Onglets texte par catégorie (soulignement champagne, barre collante sur desktop) et recherche synchronisés avec l’URL : `?categorie=SUV`, `?q=camry` |
| `/vehicules/:slug` | Fiche véhicule | En-tête Midnight avec galerie (fondu/zoom, compteur 01 — 03, flèches, vignettes, clavier ← →), caractéristiques, conditions de location, encart WhatsApp Midnight collant, véhicules similaires |
| `/a-propos` | À propos | Piliers de la marque (Location / Gestion / Transport), « Nos services », aperçu de la flotte par catégorie |
| `/contact` | Contact | Cartes WhatsApp & téléphone, checklist de message, FAQ (`<details>`) dont « Proposez-vous d’autres services que la location ? » |
| `*` | 404 | Affichée aussi pour un slug de véhicule inconnu |

> Les anciennes URL anglaises (`/fleet`, `/about`) ne sont pas redirigées : elles affichent la page 404.

## Stack technique

| Outil | Version |
| --- | --- |
| React / React DOM | 19.3.x |
| Vite | 8.4.x |
| TypeScript | 7.0.x |
| Tailwind CSS | 3.4.x |
| React Router DOM | 7.18.x |
| Framer Motion | 15.x |
| Lucide React | 1.94.x |
| clsx / tailwind-merge | 2.1.x / 3.7.x |

## Démarrage

Prérequis : Node.js 20.19+ (développé sur Node 24) et npm.

```bash
cd frontend
npm install
npm run dev        # serveur de développement local (http://localhost:5173)
npm run lint       # oxlint
npm run build      # tsc -b && vite build  -> dist/
npm run preview    # sert le build de production localement (http://localhost:4173)
```

## Configuration

### 1. Numéro WhatsApp

Le numéro est centralisé dans `src/config/site.ts` :

```ts
const whatsappNumber = normalizeWhatsAppNumber(import.meta.env.VITE_WHATSAPP_NUMBER)
```

- Valeur de repli (utilisée si aucune variable d’environnement n’est définie) : **657066834** (`src/utils/whatsapp.ts` → `FALLBACK_NUMBER`).
- Pour la changer sans toucher au code, copiez `.env.example` en `.env` et définissez :

```dotenv
VITE_WHATSAPP_NUMBER=657066834
```

- Format : **chiffres uniquement**, sans `+` ni espaces. Le numéro actuel est un numéro **local, utilisé tel quel** (sans indicatif pays) : il s’affiche `657066834`, les boutons WhatsApp ouvrent `wa.me/657066834` et les appels utilisent `tel:657066834`.
- Si vous ajoutez un jour l’indicatif pays (`971552616213`), rien d’autre à changer : les numéros de 10 chiffres ou plus sont traités comme internationaux — affichage `+971 55 261 6213` et `tel:+971552616213` générés automatiquement.

### 2. Messages WhatsApp (en français)

Toute la construction des liens tient dans deux petits fichiers :

- `src/utils/whatsapp.ts` — `normalizeWhatsAppNumber`, `formatWhatsAppDisplay`, `buildTelHref`, `buildWhatsAppUrl`, `buildVehicleEnquiryMessage`, `buildGeneralEnquiryMessage`.
- `src/lib/booking.ts` — `getVehicleWhatsAppUrl(vehicle)` et `getGeneralWhatsAppUrl(topic)`, utilisés par tous les boutons. La catégorie technique du véhicule (`SUV`, `Sedan`…) y est convertie en libellé français (`CATEGORY_LABELS`) avant d’être insérée dans le message.

Message de demande pour un véhicule (bouton de carte, encart de la fiche, encart collant) :

```text
Bonjour SABR MOBILITY,
Je suis intéressé(e) par la location du véhicule suivant :
Véhicule : {marque} {modèle}
Année : {année}
Catégorie : {libellé français de la catégorie}
Pourriez-vous m’indiquer le prix de location, la disponibilité et les conditions de location ?
Merci.
```

Message générique (navbar, hero, pied de page, bandeaux CTA, bouton flottant mobile, 404) :

```text
Bonjour SABR MOBILITY,
Je souhaite obtenir plus d’informations sur votre service de location de voitures.
Pourriez-vous m’indiquer les véhicules disponibles, les prix et les conditions de location ?
Merci.
```

Message générique avec sujet (utilisé par les bandeaux CTA et la page « Pourquoi SABR MOBILITY ») :

```text
Bonjour SABR MOBILITY,
Je souhaite obtenir plus d’informations concernant : {sujet}.
Pourriez-vous m’aider ?
Merci.
```

Sujets employés dans le site : `la location d’une voiture`, `le choix d’un véhicule`, `un véhicule en particulier`, `SABR MOBILITY`, ainsi que, pour les services (`src/data/services.ts`) : `la location d’un véhicule`, `une navette entre l’aéroport et mon domicile`, `un déplacement d’autorité ou de personnalité, avec sécurité et escorte`, `une location de véhicule pour un événement`.

Chaque lien WhatsApp utilise `target="_blank"` et `rel="noopener noreferrer"`.

## Gérer la flotte

Tout le contenu des véhicules vit dans **`src/data/vehicles.ts`** (tableau `vehicles`) et est lu via **`src/lib/vehicles.ts`** (`getVehicles`, `getFeaturedVehicles`, `getShowcaseVehicles`, `getVehicleBySlug`, `getSimilarVehicles`, `getCategoryCounts`). `getShowcaseVehicles` classe les véhicules vedettes pour la collection asymétrique de l’accueil : un véhicule « lead » (un modèle Luxe en priorité) et les autres en second rideau. Pour brancher une API REST plus tard, remplacez le corps de ces fonctions par des appels `fetch` — les noms et les formes restent identiques.

```ts
export interface Vehicle {
  slug: string              // id d'URL, utilisé par /vehicules/:slug (minuscules, tirets)
  brand: string
  model: string
  year: number
  category: 'Sedan' | 'SUV' | 'Luxury' | 'Economy' | 'Premium'
  transmission: 'Automatic' | 'Manual'
  seats: number
  fuel?: string             // optionnel — la caractéristique n'est affichée que si définie
  description: string
  features?: string[]       // optionnel — le bloc « Points forts » n'est rendu que s'il est fourni
  images: string[]          // chemins relatifs à /public, première image = photo de couverture
  featured: boolean         // true -> affiché dans la rangée « Véhicules vedettes » de l'accueil (max 4)
}
```

### Libellés français des catégories

Les valeurs stockées (`Sedan`, `SUV`, `Luxury`, `Economy`, `Premium` et `Automatic`, `Manual`) restent **stables, en ASCII et sans accents** : elles servent d’identifiants dans les URL (`?categorie=SUV`), les données et un futur appel d’API. Seul l’affichage est traduit, via des tables de correspondance dans `src/data/vehicles.ts` :

| Valeur stockée | `CATEGORY_LABELS` (affichage) | `CATEGORY_PLURAL_LABELS` (pied de page) |
| --- | --- | --- |
| `Sedan` | Berline | Berlines |
| `SUV` | SUV | SUV |
| `Luxury` | Luxe | Luxe |
| `Economy` | Économique | Économiques |
| `Premium` | Premium | Premium |

`TRANSMISSION_LABELS` fait de même pour `Automatic` → **Automatique** et `Manual` → **Manuelle**.

La recherche de `src/lib/vehicles.ts` indexe à la fois la valeur technique et le libellé français, en normalisant les accents (`normalize('NFD')`) : `?q=economique` comme `?q=Économique` trouvent donc les mêmes véhicules.

Étapes pour ajouter ou modifier un véhicule :

1. Ajoutez les photos dans `public/images/vehicles/` (recommandé : 3 photos par véhicule, ~1200×800, JPEG < 200 Ko ; la première sert de couverture).
2. Ajoutez une entrée dans `vehicles` (`src/data/vehicles.ts`) avec un `slug` unique.
3. Passez `featured: true` sur quatre véhicules au maximum.
4. Les catégories sont listées dans `VEHICLE_CATEGORIES` (même fichier) ; filtres, liens du pied de page et page À propos se mettent à jour automatiquement. Pour créer une nouvelle catégorie, ajoutez sa valeur au type `VehicleCategory` (`src/types/vehicle.ts`), à `VEHICLE_CATEGORIES`, aux deux tables de libellés et à `getCategoryCounts`.

> Aucun prix n’est stocké : chaque carte et chaque fiche affiche **« Prix sur demande »** (`site.priceLabel`), et les conditions de location sont confirmées sur WhatsApp. L’ancien prix de vente de la Corolla n’est volontairement utilisé nulle part.

## Gérer les services

Les quatre services de SABR MOBILITY vivent dans **`src/data/services.ts`** (tableau `services`, typé par `Service`) et sont rendus par **`src/components/services/ServiceList.tsx`**, réutilisé par la section « Nos services » de l’accueil (`src/components/home/Services.tsx`) et par la page À propos. Le pied de page reprend la liste des titres.

```ts
export interface Service {
  id: string        // identifiant stable (clé React)
  title: string     // titre affiché (carte, page À propos, pied de page)
  description: string
  points: string[]  // lignes à tiret champagne sous la description
  icon: LucideIcon  // icône Lucide (KeyRound, Plane, ShieldCheck, CalendarHeart…)
  topic: string     // sujet inséré dans le message WhatsApp prérempli
}
```

| `id` | Service | Sujet WhatsApp (`topic`) |
| --- | --- | --- |
| `location` | Location de véhicules | `la location d’un véhicule` |
| `navettes-aeroport` | Navettes aéroport ↔ domicile | `une navette entre l’aéroport et mon domicile` |
| `deplacements-officiels` | Déplacements d’autorités et de personnalités | `un déplacement d’autorité ou de personnalité, avec sécurité et escorte` |
| `evenements` | Location pour événements | `une location de véhicule pour un événement` |

Chaque carte ouvre `getGeneralWhatsAppUrl(service.topic)` (« Bonjour SABR MOBILITY, je souhaite obtenir plus d’informations concernant : {sujet}. Pourriez-vous m’aider ? »). Pour ajouter un service, ajoutez une entrée dans `services` (icône Lucide importée en tête de fichier) : la grille, la numérotation `01–04` et le pied de page suivent automatiquement. La description du site (`src/config/site.ts`), les métas de `index.html`, la FAQ et le bandeau CTA de la page Contact mentionnent les services — pensez à les ajuster si l’offre change.

## Coordonnées, réseaux sociaux et avis

- **`src/config/site.ts`** → `contact.email`, `contact.address`, `contact.hours` valent `null` et `social` vaut `[]`. Le pied de page et la page Contact masquent les valeurs vides et affichent à la place une courte note « bientôt disponible ». Remplissez-les et l’interface les affiche automatiquement (e-mail → `mailto:`, réseaux → boutons externes).
- **Témoignages** (`src/components/home/Testimonials.tsx`) : ce sont des **contenus d’exemple** — la section porte un badge « Contenu d’exemple » et un avertissement explicite. Remplacez les trois entrées par de vrais avis vérifiés (ou supprimez la section de `src/pages/Home.tsx`).

## Identité visuelle et ressources

- **Couleurs / ombres / polices** — `tailwind.config.js` :
  - `navy` (`navy-950` = Midnight `#0A1530`, `navy-800` = Royal `#17377E`) et `gold` (`gold-500` = Champagne `#D5A83D`) reconstruits autour de la nouvelle identité ; alias sémantiques `midnight`, `royal`, `champagne`, `ivory` (`#F6F5F1`), `carbon` (`#181818`) ; `mist` reste un alias de `ivory`.
  - `fontFamily.display` (Manrope) pour tous les titres (`h1–h6`), boutons, navigation et sur-titres ; `fontFamily.sans` (Inter) pour le corps de texte.
  - Ombres `shadow-card`, `shadow-card-hover`, `shadow-nav`, `shadow-gold` adoucies en teinte Midnight.
- **Styles de base et utilitaires** — `src/index.css` : `.container-page` (`max-w-[90rem]`, gouttières 20 → 64 px), `.section` (`py-20` → `py-36`), `.eyebrow` (petit label Manrope majuscule très espacé), `.display-hero` (majuscules condensées, `line-height: 0.92`), `.display-title`, `.text-outline` / `.text-outline-gold` (chiffres en contour), `.no-scrollbar` ; anneau de focus et `::selection` en champagne.
- **Polices** — Manrope (300–800) + Inter (400–700) chargées depuis Google Fonts dans `index.html`.
- **Logo** — `public/logo/` :

  | Fichier | Dimensions | Usage |
  | --- | --- | --- |
  | `logo.png` | 1254 × 1254, fond transparent | Fichier source d’origine fourni par le propriétaire — non affiché tel quel dans l’interface |
  | `logo-trim.png` | 446 × 200, fond transparent | Lockup recadré (emblème + SABR + MOBILITY + slogan « Location • Gestion • Transport ») — utilisé par `Logo.tsx` dans la navbar et par le pied de page |
  | `favicon.png` | 64 × 64 | Favicon : carré Midnight arrondi (`#0A1530`) avec emblème / SABR / MOBILITY |
  | `apple-touch-icon.png` | 180 × 180 | Icône iOS, carré Midnight plein (iOS applique lui-même ses coins arrondis) |

- Les dérivés ont été générés avec `System.Drawing` (PowerShell) : dans le PNG source, l’artwork utile occupe `x 100–1157`, `y 496–956` — bande emblème `y 496–662`, « SABR » `y 672–810`, « MOBILITY » `y 837–903`, slogan `y 932–956`. Le recadrage ajoute 12 px de marge autour de cette boîte, puis met à l’échelle 446 × 200 ; les icônes ré-empilent les trois bandes (emblème, SABR, MOBILITY) à leurs positions horizontales d’origine sur un fond `#0A1530` (recoloré depuis l’ancien `#061438`).
- `src/components/ui/Logo.tsx` est volontairement minimal : un `<img src="/logo/logo-trim.png" width={446} height={200} alt="SABR MOBILITY">` dans un lien vers `/`. L’artwork est or + argent/blanc : il est prévu pour la **navbar** (transparente sur le hero, Midnight au défilement) et le **pied de page Midnight** — ne pas le poser sur un fond clair.
- **Navbar** (`src/components/layout/Navbar.tsx`) : transparente sur le hero avec dégradé Midnight, puis `bg-midnight/90 backdrop-blur-md` + bordure `border-white/10` dès 24 px de défilement ; liens en Manrope 12 px majuscules, soulignement champagne sur l’actif ; tiroir mobile plein écran (`fixed inset-0 bg-midnight`) avec fermeture Échap et verrouillage du défilement. Les pages intérieures (`PageHero`) et le hero gardent leurs marges hautes prévues pour une barre de 72 px (mobile) / 80 px (desktop).
- **Animations** — `src/utils/motion.ts` (`heroLine`, `heroStagger`, `heroFade`, `imageReveal`, `pageFade`, `easeOutExpo`, `easeOutSoft`) et `src/components/ui/ParallaxImage.tsx` (parallaxe liée au défilement, désactivée via `useReducedMotion`).

## SEO et déploiement

- `index.html` déclare `lang="fr"`, le titre et la description par défaut, les balises Open Graph (`og:locale` = `fr_FR`) et Twitter, `theme-color`, le favicon PNG, l’`apple-touch-icon` et le preconnect Inter.
- Chaque page met à jour `document.title` et la méta description via `usePageMeta` (`src/hooks/usePageMeta.ts`).
- `og:image` utilise le chemin relatif `/images/site/hero.jpg`. Une fois le domaine de production connu, remplacez-le par une URL absolue (`https://votre-domaine.com/images/site/hero.jpg`), de même pour `twitter:image`.
- Le site est une SPA : l’hébergeur doit réécrire tout chemin inconnu vers `/index.html` pour que `/vehicules/toyota-camry-2023` fonctionne aussi après un rechargement forcé.
  - Netlify : ajoutez un fichier `_redirects` dans `public/` contenant `/* /index.html 200`.
  - Vercel : ajoutez la réécriture `{ "source": "/(.*)", "destination": "/index.html" }`.
  - Nginx : `try_files $uri $uri/ /index.html;`.
- Sortie de build : `npm run build` → `dist/` (fichiers statiques + `images/` + `logo/`). Build actuel : `index.html` 2,34 Ko (gzip 0,84 Ko), CSS 39,45 Ko (gzip 7,80 Ko) et JS 536,28 Ko (gzip 168,91 Ko, React + Router + Framer Motion + Lucide inclus).

## Crédits photos

Toutes les photos sont stockées localement dans `public/images/` et proviennent de banques d’images sous licence libre (aucune attribution requise) :

- **Pexels** — <https://www.pexels.com/license/> (usage commercial gratuit)
- **StockSnap.io** — CC0

| Fichier | Source |
| --- | --- |
| `site/hero.jpg` | Pexels #120049 |
| `site/contact-phone.jpg` | Pexels #799443 |
| `site/cta-bg.jpg` | StockSnap `road-highway_3WOXQHTXAF` |
| `site/about-1.jpg` | StockSnap `mercedes-benz_E8D86D6252` |
| `site/about-2.jpg` | StockSnap `vehicle-car_GZV7WBFIP9` |
| `site/why-interior.jpg` | StockSnap `car-vehicle_W4O67D61NA` |
| `vehicles/camry-1..3.jpg` | Pexels #244206, #244211, #244205 |
| `vehicles/rav4-1..3.jpg` | StockSnap `car-travel_NXWN1KQYOZ`, `car-lot_WAKBRTUI8V` ; Pexels #1638459 |
| `vehicles/c-class-1..3.jpg` | Pexels #193991, #193996, #193997 |
| `vehicles/evoque-1..3.jpg` | Pexels #116675, #116677, #116678 |
| `vehicles/corolla-1..3.jpg` | Pexels #3786091, #3786092 ; StockSnap `car-black_UHHHIZ6UGO` |
| `vehicles/elantra-1..3.jpg` | Pexels #6894433, #6894420, #6894421 |
| `vehicles/dzire-1..3.jpg` | Pexels #170811, #170813, #892522 |
| `vehicles/tucson-1..3.jpg` | Pexels #1149139, #1149137, #1149140 |
| `vehicles/sportage-1..3.jpg` | Pexels #1149138, #1149142, #1149130 |
| `vehicles/prado-1..3.jpg` | StockSnap `parked-car_SO9NFKOQ9W` ; Pexels #1149143, #1149144 |

**Important :** ces photos sont des **visuels provisoires** — elles montrent le bon gabarit et la bonne catégorie, mais pas toujours le modèle exact. Remplacez-les par de vraies photos de chaque véhicule avant la mise en ligne, en conservant les mêmes noms de fichiers (ou en mettant à jour le tableau `images` dans `src/data/vehicles.ts`). La fiche véhicule l’indique d’ailleurs : « Photos illustratives — le véhicule exact peut légèrement différer. »

## Ce qui reste à fournir par le propriétaire

| Élément | Où le mettre à jour |
| --- | --- |
| Vraies photos de chaque véhicule (extérieur / intérieur) | `public/images/vehicles/` + `src/data/vehicles.ts` |
| Caractéristiques vérifiées par véhicule (boîte, places, carburant, année) — les valeurs actuelles sont des exemples | `src/data/vehicles.ts` |
| Adresse e-mail, adresse / localisation GPS, horaires d’ouverture | `src/config/site.ts` → `contact` |
| Profils réseaux sociaux (Instagram, Facebook…) | `src/config/site.ts` → `social` |
| Vrais avis clients, ou suppression de la section témoignages | `src/components/home/Testimonials.tsx` |
| Détail des conditions de location (caution, kilométrage, documents, livraison) s’ils doivent être publics | `src/pages/VehicleDetails.tsx` (`conditions`) |
| Domaine de production | `index.html` (`og:image`, `twitter:image`) |
| Logo en meilleure résolution (facultatif — le PNG 1254 px fourni suffit pour l’instant) | `public/logo/logo.png`, puis régénérer `logo-trim.png` / `favicon.png` / `apple-touch-icon.png` |

## Structure du projet

```text
frontend/
├─ public/
│  ├─ images/site/…            # hero, à propos, fond de CTA, visuel contact
│  ├─ images/vehicles/…        # 3 photos par véhicule (10 véhicules)
│  └─ logo/…                   # logo.png (source), logo-trim.png, favicon.png, apple-touch-icon.png
├─ src/
│  ├─ App.tsx                  # Router + routes (/vehicules, /a-propos…) + MotionConfig
│  ├─ main.tsx, index.css, vite-env.d.ts
│  ├─ config/site.ts           # marque, numéro WhatsApp, navigation, placeholders contact/réseaux
│  ├─ data/vehicles.ts         # flotte de démonstration (10 véhicules, 5 catégories) + libellés français
│  ├─ data/services.ts         # les quatre services (location, navettes aéroport, déplacements officiels, événements)
│  ├─ lib/
│  │  ├─ vehicles.ts           # couche d'accès aux données (filtres, recherche, similaires, compteurs)
│  │  └─ booking.ts            # constructeurs d'URL WhatsApp
│  ├─ utils/                   # cn, whatsapp (numéro + modèles de messages), presets de motion
│  ├─ hooks/                   # usePageMeta, useScrolled, useLockBodyScroll
│  ├─ types/vehicle.ts
│  ├─ components/
│  │  ├─ ui/                   # Button, Badge, SectionTitle, Reveal, ParallaxImage, WhatsAppButton, PageHero, Logo
│  │  ├─ layout/               # Navbar, Footer, Layout, ScrollToTop
│  │  ├─ home/                 # Hero, StatsStrip, Experience, FeaturedVehicles, Services, WhyChooseUs, HowItWorks, CTASection, Testimonials
│  │  ├─ services/             # ServiceList (grille des services, partagée accueil / À propos)
│  │  └─ vehicles/             # VehicleCard, VehicleFilters, VehicleGrid, VehicleGallery, EnquiryCard, SimilarVehicles
│  └─ pages/                   # Home, Fleet, VehicleDetails, About, Contact, NotFound
├─ .env.example, tailwind.config.js, vite.config.ts, tsconfig*.json
└─ README.md
```

## Limites (par conception)

- Aucun back-end, base de données, authentification, paiement ni envoi de formulaire — WhatsApp est le seul canal de réservation.
- Aucun outil d’analytics, bandeau cookies ou pixel de suivi n’est installé.
- Site entièrement en français ; le slogan *Location • Gestion • Transport* est conservé tel quel comme élément de marque. Les commentaires du code restent en anglais.
- Les témoignages sont clairement signalés comme contenus d’exemple tant que de vrais avis ne sont pas fournis.
- Certaines caractéristiques de démonstration et la plupart des photos sont provisoires et doivent être remplacées par des informations vérifiées.
- Les anciennes routes anglaises (`/fleet`, `/about`) ne sont pas redirigées et affichent la page 404.
