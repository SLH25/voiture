import { CalendarHeart, KeyRound, Plane, ShieldCheck, type LucideIcon } from 'lucide-react'

export interface Service {
  /** Stable identifier (used as React key). */
  id: string
  title: string
  description: string
  /** Short highlight lines displayed under the description. */
  points: string[]
  icon: LucideIcon
  /** Injected in the pre-filled WhatsApp message for this service. */
  topic: string
}

/**
 * The services offered by SABR MOBILITY.
 *
 * Shared by the home page section and the About page; each card opens a
 * WhatsApp message pre-filled with the matching `topic`.
 */
export const services: Service[] = [
  {
    id: 'location',
    title: 'Location de véhicules',
    description:
      'Berlines, SUV, voitures économiques, premium ou de luxe : une voiture pour chaque trajet, réservée directement sur WhatsApp.',
    points: ['Cinq catégories, de l’économique au luxe', 'Tarif et conditions confirmés sur WhatsApp'],
    icon: KeyRound,
    topic: 'la location d’un véhicule',
  },
  {
    id: 'navettes-aeroport',
    title: 'Navettes aéroport ↔ domicile',
    description:
      'Nous assurons vos transferts entre l’aéroport et votre domicile, à l’arrivée comme au départ.',
    points: ['Aéroport → domicile', 'Domicile → aéroport'],
    icon: Plane,
    topic: 'une navette entre l’aéroport et mon domicile',
  },
  {
    id: 'deplacements-officiels',
    title: 'Déplacements d’autorités et de personnalités',
    description:
      'Des voitures haut de gamme pour les déplacements officiels et privés, avec sécurité et escorte.',
    points: ['Véhicules haut de gamme', 'Sécurité et escorte'],
    icon: ShieldCheck,
    topic: 'un déplacement d’autorité ou de personnalité, avec sécurité et escorte',
  },
  {
    id: 'evenements',
    title: 'Location pour événements',
    description:
      'Une voiture à la hauteur de votre événement : mariages, cérémonies et événements professionnels.',
    points: ['Mariages et cérémonies', 'Événements privés et professionnels'],
    icon: CalendarHeart,
    topic: 'une location de véhicule pour un événement',
  },
]
