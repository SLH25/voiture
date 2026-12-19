import { CATEGORY_LABELS, VEHICLE_CATEGORIES, vehicles } from '@/data/vehicles'
import type { Vehicle, VehicleCategory } from '@/types/vehicle'

export type CategoryFilter = VehicleCategory | 'All'

export interface VehicleQuery {
  category?: CategoryFilter
  search?: string
}

/**
 * Data-access layer for the fleet.
 *
 * Everything is synchronous today because data lives in `src/data/vehicles.ts`.
 * To move to a REST API later, replace the bodies with fetch calls and let the
 * pages `await` them — the function names and shapes stay the same.
 */

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

export function isVehicleCategory(value: string | null | undefined): value is VehicleCategory {
  return typeof value === 'string' && (VEHICLE_CATEGORIES as readonly string[]).includes(value)
}

export function getVehicles(query: VehicleQuery = {}): Vehicle[] {
  const category: CategoryFilter = query.category ?? 'All'
  const term = normalize(query.search ?? '')

  return vehicles.filter((vehicle) => {
    if (category !== 'All' && vehicle.category !== category) {
      return false
    }
    if (!term) {
      return true
    }
    const haystack = normalize(
      `${vehicle.brand} ${vehicle.model} ${vehicle.year} ${vehicle.category} ${CATEGORY_LABELS[vehicle.category]} ${vehicle.slug}`,
    )
    return haystack.includes(term)
  })
}

export function getFeaturedVehicles(limit = 4): Vehicle[] {
  return vehicles.filter((vehicle) => vehicle.featured).slice(0, limit)
}

export interface ShowcaseVehicles {
  lead: Vehicle
  secondary: Vehicle[]
}

/**
 * Featured vehicles arranged for the asymmetric home showcase:
 * one lead vehicle (a Luxury model when available) and the remaining picks.
 */
export function getShowcaseVehicles(limit = 4): ShowcaseVehicles | null {
  const featured = getFeaturedVehicles(limit)
  if (featured.length === 0) {
    return null
  }
  const lead = featured.find((vehicle) => vehicle.category === 'Luxury') ?? featured[0]
  return { lead, secondary: featured.filter((vehicle) => vehicle.slug !== lead.slug) }
}

export function getVehicleBySlug(slug: string | undefined): Vehicle | null {
  if (!slug) {
    return null
  }
  return vehicles.find((vehicle) => vehicle.slug === slug) ?? null
}

export function getSimilarVehicles(vehicle: Vehicle, limit = 3): Vehicle[] {
  const others = vehicles.filter((candidate) => candidate.slug !== vehicle.slug)
  const sameCategory = others.filter((candidate) => candidate.category === vehicle.category)
  const differentCategory = others.filter((candidate) => candidate.category !== vehicle.category)
  return [...sameCategory, ...differentCategory].slice(0, limit)
}

export function getCategoryCounts(): Record<VehicleCategory, number> {
  const counts: Record<VehicleCategory, number> = {
    Sedan: 0,
    SUV: 0,
    Luxury: 0,
    Economy: 0,
    Premium: 0,
  }
  for (const vehicle of vehicles) {
    counts[vehicle.category] += 1
  }
  return counts
}

export function getFleetSize(): number {
  return vehicles.length
}
