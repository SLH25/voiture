import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { VehicleCard } from '@/components/vehicles/VehicleCard'
import { getShowcaseVehicles } from '@/lib/vehicles'

export function FeaturedVehicles() {
  const showcase = getShowcaseVehicles(4)

  if (!showcase) {
    return null
  }

  const { lead, secondary } = showcase
  const [firstSecondary, secondSecondary, thirdSecondary] = secondary

  return (
    <section className="section overflow-hidden bg-ivory">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            index="02"
            eyebrow="Notre collection"
            title="Les modèles les plus demandés de notre flotte"
            description="Une sélection de nos voitures les plus demandées. Chaque véhicule peut être réservé directement sur WhatsApp."
          />
          <Button to="/vehicules" variant="outline" className="w-fit shrink-0">
            Voir tous les véhicules
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 lg:mt-20 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <VehicleCard vehicle={lead} aspect="lead" size="lead" />
          </Reveal>

          {firstSecondary ? (
            <Reveal delay={0.08} className="lg:col-span-5 lg:pt-20">
              <VehicleCard vehicle={firstSecondary} aspect="photo" />
            </Reveal>
          ) : null}

          {secondSecondary ? (
            <Reveal delay={0.05} className="lg:col-span-4 lg:col-start-2 lg:mt-6">
              <VehicleCard vehicle={secondSecondary} aspect="tall" />
            </Reveal>
          ) : null}

          {thirdSecondary ? (
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:mt-24">
              <VehicleCard vehicle={thirdSecondary} aspect="wide" />
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  )
}
