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
    <aside className="bg-midnight p-6 text-white sm:p-8 lg:sticky lg:top-28">
      <p className="eyebrow text-gold-300">Prix</p>
      <p className="display-title mt-3 text-3xl text-white sm:text-[2.1rem]">{site.priceLabel}</p>
      <p className="mt-4 text-sm leading-relaxed text-white/65">
        Le tarif exact dépend de vos dates et de la durée de location. Envoyez-nous un message
        WhatsApp et nous confirmerons tout pour le véhicule {title}.
      </p>

      <WhatsAppButton href={getVehicleWhatsAppUrl(vehicle)} size="lg" className="mt-7 w-full">
        Se renseigner sur WhatsApp
      </WhatsAppButton>

      <a
        href={site.whatsapp.tel}
        className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 border border-white/25 font-display text-[12px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10"
      >
        <Phone aria-hidden="true" className="h-4 w-4" />
        {site.whatsapp.display}
      </a>

      <div className="mt-8 border-t border-white/15 pt-6">
        <h2 className="eyebrow text-[10px] text-white/50">Ce que nous confirmons sur WhatsApp</h2>
        <ul className="mt-5 space-y-3.5">
          {confirmedOnWhatsApp.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-snug text-white/75">
              <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 border-l-2 border-gold-500 bg-white/[0.06] px-4 py-3 text-xs leading-relaxed text-white/55">
        Aucun paiement n’est effectué sur ce site. Les détails de la réservation sont convenus
        directement avec notre équipe.
      </p>
    </aside>
  )
}
