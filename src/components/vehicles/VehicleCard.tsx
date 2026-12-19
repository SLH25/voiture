import { ArrowRight, MessageCircle, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '@/config/site'
import { CATEGORY_LABELS, TRANSMISSION_LABELS } from '@/data/vehicles'
import { getVehicleWhatsAppUrl } from '@/lib/booking'
import type { Vehicle } from '@/types/vehicle'
import { cn } from '@/utils/cn'

export type VehicleCardAspect = 'photo' | 'wide' | 'tall' | 'lead'

interface VehicleCardProps {
  vehicle: Vehicle
  /** Hide the category label when the list is already filtered by category. */
  showCategory?: boolean
  /** Image ratio preset — the home showcase uses tall/lead cards. */
  aspect?: VehicleCardAspect
  /** "lead" enlarges the title for the flagship card of the showcase. */
  size?: 'default' | 'lead'
}

const aspectClasses: Record<VehicleCardAspect, string> = {
  photo: 'aspect-[3/2]',
  wide: 'aspect-[3/2] lg:aspect-[16/9]',
  tall: 'aspect-[3/2] lg:aspect-[4/5]',
  lead: 'aspect-[3/2] lg:aspect-[16/10]',
}

export function VehicleCard({
  vehicle,
  showCategory = true,
  aspect = 'photo',
  size = 'default',
}: VehicleCardProps) {
  const name = `${vehicle.brand} ${vehicle.model}`
  const title = `${name} ${vehicle.year}`
  const detailUrl = `/vehicules/${vehicle.slug}`
  const lead = size === 'lead'

  return (
    <article className="group flex h-full flex-col">
      <Link
        to={detailUrl}
        aria-label={`Voir les détails de ${title}`}
        className={cn('relative block overflow-hidden bg-navy-950', aspectClasses[aspect])}
      >
        <img
          src={vehicle.images[0]}
          alt={`${title} — location de voiture ${CATEGORY_LABELS[vehicle.category]}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-midnight/5 to-midnight/30 transition-opacity duration-500"
        />
        <span className="absolute inset-x-4 top-4 flex items-start justify-between gap-2 sm:inset-x-5 sm:top-5">
          {showCategory ? (
            <span className="eyebrow text-[10px] text-white">
              {CATEGORY_LABELS[vehicle.category]}
            </span>
          ) : (
            <span />
          )}
          <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-white/80">
            {vehicle.year}
          </span>
        </span>
        {vehicle.featured ? (
          <span className="eyebrow absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-[10px] text-gold-300 sm:bottom-5 sm:left-5">
            <Star aria-hidden="true" className="h-3 w-3 fill-gold-400 text-gold-400" />
            Vedette
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow text-[10px] text-slate-400">{vehicle.brand}</p>
            <h3
              className={cn(
                'mt-2 font-display font-bold leading-tight tracking-tight text-carbon',
                lead ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl',
              )}
            >
              <Link to={detailUrl} className="transition-colors duration-300 hover:text-gold-700">
                {name}
              </Link>
            </h3>
          </div>
          <a
            href={getVehicleWhatsAppUrl(vehicle)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Demander ${title} sur WhatsApp`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-slate-900/15 text-carbon transition-colors duration-300 hover:border-gold-500 hover:bg-gold-500 hover:text-midnight"
          >
            <MessageCircle aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>

        <p className="mt-3 text-sm text-slate-500">
          {TRANSMISSION_LABELS[vehicle.transmission]}
          <span aria-hidden="true" className="mx-2 text-slate-300">
            ·
          </span>
          {vehicle.seats} places
        </p>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-900/10 pt-4">
          <div>
            <p className="eyebrow text-[10px] text-slate-400">Prix</p>
            <p className="mt-1 text-sm font-semibold text-carbon">{site.priceLabel}</p>
          </div>
          <Link
            to={detailUrl}
            className="inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-carbon transition-colors hover:text-gold-700"
          >
            Découvrir le véhicule
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  )
}
