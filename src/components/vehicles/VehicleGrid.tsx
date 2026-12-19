import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { VehicleCard } from '@/components/vehicles/VehicleCard'
import { getGeneralWhatsAppUrl } from '@/lib/booking'
import type { Vehicle } from '@/types/vehicle'

interface VehicleGridProps {
  vehicles: Vehicle[]
  onReset?: () => void
}

export function VehicleGrid({ vehicles, onReset }: VehicleGridProps) {
  if (vehicles.length === 0) {
    return (
      <div className="border border-dashed border-slate-900/20 px-6 py-16 text-center sm:py-20">
        <p
          aria-hidden="true"
          className="text-outline font-display text-6xl font-extrabold leading-none"
        >
          0
        </p>
        <h3 className="mt-6 font-display text-2xl font-bold text-carbon sm:text-3xl">
          Aucun véhicule ne correspond à votre recherche
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
          Essayez une autre catégorie ou un autre mot-clé. Vous ne trouvez pas la voiture qu’il vous
          faut ? Demandez-nous directement sur WhatsApp et nous vous dirons ce qui est disponible.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {onReset ? (
            <Button variant="outline" onClick={onReset}>
              <RotateCcw aria-hidden="true" className="h-4 w-4" />
              Réinitialiser les filtres
            </Button>
          ) : null}
          <WhatsAppButton href={getGeneralWhatsAppUrl('un véhicule en particulier')}>
            Demander sur WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.slug} vehicle={vehicle} />
      ))}
    </div>
  )
}
