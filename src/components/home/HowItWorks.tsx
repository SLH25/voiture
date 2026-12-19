import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'

const steps = [
  {
    title: 'Parcourir les véhicules',
    description:
      'Ouvrez le véhicule qui vous plaît pour voir ses photos, ses caractéristiques clés et sa catégorie.',
  },
  {
    title: 'Envoyer un message WhatsApp',
    description:
      'Touchez un bouton WhatsApp. Un message est prérempli avec les détails du véhicule — ajoutez vos dates et envoyez-le.',
  },
  {
    title: 'Confirmer avec notre équipe',
    description:
      'Nous vous répondons avec le prix, la disponibilité et les conditions de location. Une fois tout accepté, votre voiture est réservée.',
  },
]

export function HowItWorks() {
  return (
    <section className="section bg-white">
      <div className="container-page">
        <SectionTitle
          index="04"
          eyebrow="Comment ça marche"
          title="De la découverte à la réservation en trois étapes"
          description="Pas de compte, pas de formulaire de paiement en ligne. WhatsApp est le seul canal que nous utilisons pour les réservations : chaque détail est confirmé par une vraie personne."
        />

        <ol className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-3 lg:gap-0">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="h-full lg:border-l lg:border-slate-900/10 lg:px-10 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <Reveal delay={index * 0.08} className="flex h-full flex-col">
                <span
                  aria-hidden="true"
                  className="text-outline font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl"
                >
                  0{index + 1}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold leading-snug text-carbon sm:text-2xl lg:min-h-[4.25rem]">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
