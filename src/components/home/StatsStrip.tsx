import { Reveal } from '@/components/ui/Reveal'
import { VEHICLE_CATEGORIES } from '@/data/vehicles'
import { getFleetSize } from '@/lib/vehicles'

const stats = [
  { value: String(getFleetSize()), label: 'véhicules dans la flotte' },
  { value: String(VEHICLE_CATEGORIES.length), label: 'catégories, de l’économique au luxe' },
  { value: '1', label: 'canal de réservation : WhatsApp' },
  { value: '0', label: 'paiement ou formulaire en ligne' },
]

export function StatsStrip() {
  return (
    <section aria-label="SABR MOBILITY en chiffres" className="border-b border-slate-900/10 bg-ivory">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:py-12 lg:grid-cols-4 lg:gap-x-0">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 0.05}
            className="border-t border-slate-900/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:first:border-l-0 lg:first:pl-0"
          >
            <p className="font-display text-4xl font-extrabold leading-none tracking-tight text-carbon sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-3 text-sm leading-snug text-slate-500">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
