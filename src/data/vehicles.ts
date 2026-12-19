import type { Transmission, Vehicle, VehicleCategory } from '@/types/vehicle'

export const VEHICLE_CATEGORIES: VehicleCategory[] = ['Sedan', 'SUV', 'Luxury', 'Economy', 'Premium']

/**
 * French display labels.
 *
 * The stored union values (Sedan, SUV, Luxury, …) stay ASCII and stable so URLs
 * (`?categorie=SUV`), data files and future API payloads never need renaming —
 * only the labels shown to visitors are translated.
 */
export const CATEGORY_LABELS: Record<VehicleCategory, string> = {
  Sedan: 'Berline',
  SUV: 'SUV',
  Luxury: 'Luxe',
  Economy: 'Économique',
  Premium: 'Premium',
}

/** Plural form used by the footer category links. */
export const CATEGORY_PLURAL_LABELS: Record<VehicleCategory, string> = {
  Sedan: 'Berlines',
  SUV: 'SUV',
  Luxury: 'Luxe',
  Economy: 'Économiques',
  Premium: 'Premium',
}

export const TRANSMISSION_LABELS: Record<Transmission, string> = {
  Automatic: 'Automatique',
  Manual: 'Manuelle',
}

/**
 * Demo fleet.
 *
 * - Vehicle names and years reflect the real fleet shared by the owner.
 * - Specs (transmission, seats) and photos are placeholders: replace them with
 *   verified information and real photos before publishing.
 * - Prices are never displayed: every vehicle shows "Prix sur demande" and the
 *   rental conditions are confirmed on WhatsApp.
 */
export const vehicles: Vehicle[] = [
  {
    slug: 'toyota-camry-2023',
    brand: 'Toyota',
    model: 'Camry',
    year: 2023,
    category: 'Premium',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Une berline raffinée à l’habitacle silencieux et à l’espace généreux pour les passagers comme pour les bagages. La Camry est un excellent choix pour les déplacements professionnels, les transferts aéroport et les longs trajets confortables.',
    images: [
      '/images/vehicles/camry-1.jpg',
      '/images/vehicles/camry-2.jpg',
      '/images/vehicles/camry-3.jpg',
    ],
    featured: true,
  },
  {
    slug: 'toyota-rav4-2021',
    brand: 'Toyota',
    model: 'RAV4',
    year: 2021,
    category: 'SUV',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Un SUV polyvalent à la position de conduite surélevée, avec beaucoup de place pour les passagers et les bagages. Le RAV4 se sent à l’aise en ville comme pour les escapades du week-end.',
    images: [
      '/images/vehicles/rav4-1.jpg',
      '/images/vehicles/rav4-2.jpg',
      '/images/vehicles/rav4-3.jpg',
    ],
    featured: true,
  },
  {
    slug: 'mercedes-benz-c-class-2022',
    brand: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2022,
    category: 'Luxury',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Une Mercedes-Benz qui associe un design élégant, un habitacle haut de gamme et un comportement routier raffiné. La Classe C est un choix naturel pour les mariages, les déplacements professionnels et les grandes occasions.',
    images: [
      '/images/vehicles/c-class-1.jpg',
      '/images/vehicles/c-class-2.jpg',
      '/images/vehicles/c-class-3.jpg',
    ],
    featured: true,
  },
  {
    slug: 'range-rover-evoque-2021',
    brand: 'Range Rover',
    model: 'Evoque',
    year: 2021,
    category: 'Luxury',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Un SUV de luxe compact à la silhouette distinctive et à l’intérieur premium. Le Range Rover Evoque allie style et confort dans un format qui reste facile à conduire en ville.',
    images: [
      '/images/vehicles/evoque-1.jpg',
      '/images/vehicles/evoque-2.jpg',
      '/images/vehicles/evoque-3.jpg',
    ],
    featured: true,
  },
  {
    slug: 'toyota-corolla-2022',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2022,
    category: 'Sedan',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Une berline fiable et agréable à conduire, idéale pour les courses du quotidien, les trajets en ville et les longues distances. La Corolla associe un habitacle confortable à un gabarit pratique : un choix sûr pour les familles comme pour les voyageurs d’affaires.',
    images: [
      '/images/vehicles/corolla-1.jpg',
      '/images/vehicles/corolla-2.jpg',
      '/images/vehicles/corolla-3.jpg',
    ],
    featured: false,
  },
  {
    slug: 'hyundai-elantra-2021',
    brand: 'Hyundai',
    model: 'Elantra',
    year: 2021,
    category: 'Economy',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Une berline compacte et moderne, au design affirmé et au format idéal en ville. Facile à garer et économique à l’usage, l’Elantra est une option maligne pour la mobilité au quotidien.',
    images: [
      '/images/vehicles/elantra-1.jpg',
      '/images/vehicles/elantra-2.jpg',
      '/images/vehicles/elantra-3.jpg',
    ],
    featured: false,
  },
  {
    slug: 'suzuki-dzire-2020',
    brand: 'Suzuki',
    model: 'Dzire',
    year: 2020,
    category: 'Economy',
    transmission: 'Manual',
    seats: 5,
    description:
      'Une berline compacte et sobre en carburant, à boîte manuelle, avec un habitacle étonnamment spacieux pour sa taille. Un choix pratique et économique pour la ville et les courts trajets.',
    images: [
      '/images/vehicles/dzire-1.jpg',
      '/images/vehicles/dzire-2.jpg',
      '/images/vehicles/dzire-3.jpg',
    ],
    featured: false,
  },
  {
    slug: 'hyundai-tucson-2021',
    brand: 'Hyundai',
    model: 'Tucson',
    year: 2021,
    category: 'SUV',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Un SUV crossover élégant qui équilibre confort, espace et maniabilité. Avec un coffre généreux et un roulement doux, le Tucson convient parfaitement aux familles et aux longs trajets sur la route.',
    images: [
      '/images/vehicles/tucson-1.jpg',
      '/images/vehicles/tucson-2.jpg',
      '/images/vehicles/tucson-3.jpg',
    ],
    featured: false,
  },
  {
    slug: 'kia-sportage-2022',
    brand: 'Kia',
    model: 'Sportage',
    year: 2022,
    category: 'SUV',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Un SUV moderne et affirmé, à l’habitacle spacieux et à l’assise assurée sur la route. Le Sportage est un excellent polyvalent pour les voyages en famille, les vacances et les usages professionnels.',
    images: [
      '/images/vehicles/sportage-1.jpg',
      '/images/vehicles/sportage-2.jpg',
      '/images/vehicles/sportage-3.jpg',
    ],
    featured: false,
  },
  {
    slug: 'toyota-land-cruiser-prado-2022',
    brand: 'Toyota',
    model: 'Land Cruiser Prado',
    year: 2022,
    category: 'Premium',
    transmission: 'Automatic',
    seats: 7,
    description:
      'Un SUV tout-terrain à châssis-échelle, conçu pour les routes exigeantes et les longs périples. Avec une position de conduite dominante et un espace généreux, le Land Cruiser Prado est prêt pour les sorties dans le désert, les routes de montagne et les voyages en groupe.',
    images: [
      '/images/vehicles/prado-1.jpg',
      '/images/vehicles/prado-2.jpg',
      '/images/vehicles/prado-3.jpg',
    ],
    featured: false,
  },
]
