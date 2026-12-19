export type VehicleCategory = 'Sedan' | 'SUV' | 'Luxury' | 'Economy' | 'Premium'

export type Transmission = 'Automatic' | 'Manual'

export interface Vehicle {
  /** URL-friendly identifier, used for /vehicules/:slug */
  slug: string
  brand: string
  model: string
  year: number
  category: VehicleCategory
  transmission: Transmission
  seats: number
  /** Fuel type — left undefined when it is not confirmed. */
  fuel?: string
  description: string
  /** Optional highlight list — the section is only rendered when provided. */
  features?: string[]
  /** First image is used as the cover photo. Paths are relative to /public. */
  images: string[]
  featured: boolean
}
