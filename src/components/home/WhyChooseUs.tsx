import { CircleCheck } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { getGeneralWhatsAppUrl } from '@/lib/booking'
import { getFleetSize } from '@/lib/vehicles'

const points = [
  'Chaque véhicule est confirmé individuellement sur WhatsApp — aucune réservation automatique.',
  'Les conditions de location sont expliquées clairement avant tout engagement.',
  'Catégories économique, berline, SUV, luxe et premium au même endroit.',
  'Un contact direct avec l’équipe SABR MOBILITY, de la première question à la remise des clés.',
]

export function WhyChooseUs() {
  return (
    <section className="section bg-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <SectionTitle
            eyebrow="Pourquoi SABR MOBILITY"
            title="Une flotte premium, une réservation simple et personnelle"
            description="Nous pensons que louer une voiture doit rester simple. Vous choisissez le véhicule, et nous confirmons les détails — prix, disponibilité et conditions — en une seule conversation WhatsApp."
          />

          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-base text-slate-700">
                <CircleCheck aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold-600" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <WhatsAppButton href={getGeneralWhatsAppUrl('la location d’une voiture')} className="mt-8">
            Poser une question
          </WhatsAppButton>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-card-hover">
              <img
                src="/images/site/why-interior.jpg"
                alt="Intérieur cuir premium d’une voiture de la flotte SABR MOBILITY"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 hidden w-60 rounded-3xl border border-slate-100 bg-white p-5 shadow-card sm:block lg:-left-8">
              <p className="text-3xl font-extrabold text-navy-900">{getFleetSize()}</p>
              <p className="mt-1 text-sm leading-snug text-slate-500">
                véhicules répartis en cinq catégories, tous réservables sur WhatsApp
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
