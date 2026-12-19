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
    <section className="border-t border-slate-900/10 bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <SectionTitle eyebrow="Vous aimerez aussi" title="Véhicules similaires" />
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {similar.map((item) => (
            <VehicleCard key={item.slug} vehicle={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
