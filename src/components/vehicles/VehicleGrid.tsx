import { RotateCcw, SearchX } from 'lucide-react'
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
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-mist text-navy-700 shadow-card">
          <SearchX aria-hidden="true" className="h-8 w-8" />
        </span>
        <h3 className="mt-5 text-xl font-bold text-navy-900">
          Aucun véhicule ne correspond à votre recherche
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Essayez une autre catégorie ou un autre mot-clé. Vous ne trouvez pas la voiture qu’il vous
          faut ? Demandez-nous directement sur WhatsApp et nous vous dirons ce qui est disponible.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.slug} vehicle={vehicle} />
      ))}
    </div>
  )
}
