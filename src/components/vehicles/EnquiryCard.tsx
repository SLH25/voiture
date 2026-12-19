import { CircleCheck, Phone } from 'lucide-react'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { getVehicleWhatsAppUrl } from '@/lib/booking'
import type { Vehicle } from '@/types/vehicle'

interface EnquiryCardProps {
  vehicle: Vehicle
}

const confirmedOnWhatsApp = [
  'Le prix de location pour vos dates',
  'La disponibilité du véhicule',
  'Les documents à fournir et la caution',
  'Les conditions de livraison, de retour et de kilométrage',
]

export function EnquiryCard({ vehicle }: EnquiryCardProps) {
  const title = `${vehicle.brand} ${vehicle.model} ${vehicle.year}`

  return (
    <aside className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-card-hover sm:p-7 lg:sticky lg:top-28">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Prix</p>
      <p className="mt-1 text-3xl font-extrabold tracking-tight text-navy-900">
        {site.priceLabel}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Le tarif exact dépend de vos dates et de la durée de location. Envoyez-nous un message
        WhatsApp et nous confirmerons tout pour le véhicule {title}.
      </p>

      <WhatsAppButton href={getVehicleWhatsAppUrl(vehicle)} size="lg" className="mt-6 w-full">
        Se renseigner sur WhatsApp
      </WhatsAppButton>

      <a
        href={site.whatsapp.tel}
        className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-navy-100 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-50"
      >
        <Phone aria-hidden="true" className="h-4 w-4" />
        {site.whatsapp.display}
      </a>

      <div className="mt-7 border-t border-slate-100 pt-6">
        <h2 className="text-sm font-bold text-navy-900">Ce que nous confirmons sur WhatsApp</h2>
        <ul className="mt-4 space-y-3">
          {confirmedOnWhatsApp.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-slate-600">
              <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 rounded-2xl bg-mist px-4 py-3 text-xs leading-relaxed text-slate-500">
        Aucun paiement n’est effectué sur ce site. Les détails de la réservation sont convenus
        directement avec notre équipe.
      </p>
    </aside>
  )
}
