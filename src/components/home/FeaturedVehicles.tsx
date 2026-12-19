import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { VehicleCard } from '@/components/vehicles/VehicleCard'
import { getFeaturedVehicles } from '@/lib/vehicles'

export function FeaturedVehicles() {
  const vehicles = getFeaturedVehicles(4)

  return (
    <section className="section bg-mist">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            eyebrow="Véhicules vedettes"
            title="Les modèles les plus demandés de notre flotte"
            description="Une sélection de nos voitures les plus demandées. Chaque véhicule peut être réservé directement sur WhatsApp."
          />
          <Button to="/vehicules" variant="outline" className="w-fit shrink-0">
            Voir tous les véhicules
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {vehicles.map((vehicle, index) => (
            <Reveal key={vehicle.slug} delay={index * 0.06} className="h-full">
              <VehicleCard vehicle={vehicle} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
