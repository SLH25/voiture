import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { getGeneralWhatsAppUrl } from '@/lib/booking'

const points = [
  {
    title: 'Une réservation humaine',
    text: 'Chaque véhicule est confirmé individuellement sur WhatsApp — aucune réservation automatique.',
  },
  {
    title: 'Des conditions transparentes',
    text: 'Les conditions de location sont expliquées clairement avant tout engagement.',
  },
  {
    title: 'Cinq catégories, une flotte',
    text: 'Catégories économique, berline, SUV, luxe et premium au même endroit.',
  },
  {
    title: 'Un contact direct',
    text: 'Un échange avec l’équipe SABR MOBILITY, de la première question à la remise des clés.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="section relative isolate overflow-hidden bg-navy-800 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-800 via-navy-800 to-navy-950"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-[110px]"
      />

      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <SectionTitle
              tone="dark"
              index="03"
              eyebrow="Pourquoi SABR MOBILITY"
              title="Une flotte premium, une réservation simple et personnelle"
              description="Nous pensons que louer une voiture doit rester simple. Vous choisissez le véhicule, et nous confirmons les détails — prix, disponibilité et conditions — en une seule conversation WhatsApp."
            />
            <WhatsAppButton
              href={getGeneralWhatsAppUrl('la location d’une voiture')}
              className="mt-9"
            >
              Poser une question
            </WhatsAppButton>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-6 xl:pl-14">
            <ol className="border-t border-white/15">
              {points.map((point, index) => (
                <li key={point.title} className="border-b border-white/15">
                  <Reveal
                    delay={index * 0.06}
                    className="grid gap-3 py-7 sm:grid-cols-[4.5rem_1fr] sm:gap-6 lg:py-8"
                  >
                    <span className="font-display text-sm font-bold tracking-[0.2em] text-gold-400">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {point.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-base leading-relaxed text-white/65">
                        {point.text}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
