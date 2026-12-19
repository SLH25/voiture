import { ArrowRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { CATEGORY_LABELS, TRANSMISSION_LABELS } from '@/data/vehicles'
import { getVehicleWhatsAppUrl } from '@/lib/booking'
import type { Vehicle } from '@/types/vehicle'

interface VehicleCardProps {
  vehicle: Vehicle
  /** Hide the category badge when the list is already filtered by category. */
  showCategory?: boolean
}

export function VehicleCard({ vehicle, showCategory = true }: VehicleCardProps) {
  const name = `${vehicle.brand} ${vehicle.model}`
  const title = `${name} ${vehicle.year}`
  const detailUrl = `/vehicules/${vehicle.slug}`

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <Link
        to={detailUrl}
        aria-label={`Voir les détails de ${title}`}
        className="relative block aspect-[4/3] overflow-hidden bg-navy-100"
      >
        <img
          src={vehicle.images[0]}
          alt={`${title} — location de voiture ${CATEGORY_LABELS[vehicle.category]}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/5 to-transparent"
        />

        <span className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          {showCategory ? <Badge>{CATEGORY_LABELS[vehicle.category]}</Badge> : <span />}
          {vehicle.featured ? (
            <Badge variant="glass">
              <Star aria-hidden="true" className="h-3 w-3 fill-gold-400 text-gold-400" />
              Vedette
            </Badge>
          ) : null}
        </span>

        <span className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
            {vehicle.brand}
          </span>
          <span className="text-xs font-semibold text-white/90">{vehicle.year}</span>
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold text-navy-900 sm:text-xl">
          <Link to={detailUrl} className="transition-colors hover:text-navy-700">
            {name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          {TRANSMISSION_LABELS[vehicle.transmission]} · {vehicle.seats} places
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Prix
              </p>
              <p className="text-sm font-bold text-navy-900">{site.priceLabel}</p>
            </div>
            <WhatsAppButton
              href={getVehicleWhatsAppUrl(vehicle)}
              size="sm"
              ariaLabel={`En savoir plus sur ${title} sur WhatsApp`}
            >
              Demander
            </WhatsAppButton>
          </div>

          <Link
            to={detailUrl}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 transition-colors hover:text-gold-700"
          >
            Voir les détails
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  )
}
