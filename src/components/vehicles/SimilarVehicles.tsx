import { SectionTitle } from '@/components/ui/SectionTitle'
import { VehicleCard } from '@/components/vehicles/VehicleCard'
import { getSimilarVehicles } from '@/lib/vehicles'
import type { Vehicle } from '@/types/vehicle'

interface SimilarVehiclesProps {
  vehicle: Vehicle
}

export function SimilarVehicles({ vehicle }: SimilarVehiclesProps) {
  const similar = getSimilarVehicles(vehicle, 3)

  if (similar.length === 0) {
    return null
  }

  return (
    <section className="border-t border-slate-100 bg-mist py-16 sm:py-20">
      <div className="container-page">
        <SectionTitle eyebrow="Vous aimerez aussi" title="Véhicules similaires" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((item) => (
            <VehicleCard key={item.slug} vehicle={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
