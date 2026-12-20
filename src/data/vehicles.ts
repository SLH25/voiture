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
    slug: 'toyota-corolla-2020',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2020,
    category: 'Economy',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Une berline raffinée à l’habitacle silencieux et à l’espace généreux pour les passagers comme pour les bagages. La Camry est un excellent choix pour les déplacements professionnels, les transferts aéroport et les longs trajets confortables.',
    images: [
      '/images/vehicles/corolla4.jpeg',
      '/images/vehicles/corolla3.jpeg',
      '/images/vehicles/corolla.jpg',
    ],
    featured: true,
  },
  {
    slug: 'exeed-lx-2026',
    brand: 'EXEED',
    model: 'LX',
    year: 2026,
    category: 'Premium',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Un SUV tout-terrain à châssis-échelle, conçu pour les routes exigeantes et les longs périples. Avec une position de conduite dominante et un espace généreux, le Land Cruiser Prado est prêt pour les sorties dans le désert, les routes de montagne et les voyages en groupe.',
    images: [
      '/images/vehicles/Exceed-lx1.jpeg',
      '/images/vehicles/Exceed-lx2.jpeg',
      '/images/vehicles/Exceed-lx3.jpg',
    ],
    featured: true,
  },
  {
    slug: 'lexus-rx350-2020',
    brand: 'Lexus',
    model: 'RX 350',
    year: 2020,
    category: 'Premium',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Une berline raffinée à l’habitacle silencieux et à l’espace généreux pour les passagers comme pour les bagages. La Camry est un excellent choix pour les déplacements professionnels, les transferts aéroport et les longs trajets confortables.',
    images: [
      '/images/vehicles/Lexus-rx350.jpeg',
      '/images/vehicles/Lexus-rx3502.jpeg',
      '/images/vehicles/Lexus-rx3503.jpg',
    ],
    featured: true,
  },
  {
    slug: 'toyota-prado-2025',
    brand: 'Toyota',
    model: 'Prado',
    year: 2025,
    category: 'SUV',
    transmission: 'Automatic',
    seats: 7,
    description:
      'Un SUV polyvalent à la position de conduite surélevée, avec beaucoup de place pour les passagers et les bagages. Le RAV4 se sent à l’aise en ville comme pour les escapades du week-end.',
    images: [
      '/images/vehicles/Prado-2025.jpeg',
      '/images/vehicles/prado-2025.jpeg',
      '/images/vehicles/Prado-2025.jpeg',
    ],
    featured: true,
  },
  {
    slug: 'toyota-rav4-2025',
    brand: 'Toyota',
    model: 'RAV4',
    year: 2025,
    category: 'SUV',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Une Mercedes-Benz qui associe un design élégant, un habitacle haut de gamme et un comportement routier raffiné. La Classe C est un choix naturel pour les mariages, les déplacements professionnels et les grandes occasions.',
    images: [
      '/images/vehicles/Rav4-2025.jpeg',
      '/images/vehicles/Rav4-20252.jpeg',
      '/images/vehicles/Rav4-2025.jpeg',
    ],
    featured: true,
  },
  {
    slug: 'mercedes-vanne-2021',
    brand: 'mercedes',
    model: 'Vanne',
    year: 2021,
    category: 'Luxury',
    transmission: 'Automatic',
    seats: 5,
    description:
      'Un SUV de luxe compact à la silhouette distinctive et à l’intérieur premium. Le Range Rover Evoque allie style et confort dans un format qui reste facile à conduire en ville.',
    images: [
      '/images/vehicles/Vanne-Mercedes-salon.jpeg',
      '/images/vehicles/Vanne-Mercedes-salon2.jpeg',
      '/images/vehicles/Vanne-Mercedes-salon.jpeg',
    ],
    featured: true,
  },

  
]
