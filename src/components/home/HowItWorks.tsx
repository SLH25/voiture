import { MessageCircle, Search, ShieldCheck } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'

const steps = [
  {
    icon: Search,
    title: 'Parcourir les véhicules',
    description:
      'Ouvrez le véhicule qui vous plaît pour voir ses photos, ses caractéristiques clés et sa catégorie.',
  },
  {
    icon: MessageCircle,
    title: 'Envoyer un message WhatsApp',
    description:
      'Touchez un bouton WhatsApp. Un message est prérempli avec les détails du véhicule — ajoutez vos dates et envoyez-le.',
  },
  {
    icon: ShieldCheck,
    title: 'Confirmer avec notre équipe',
    description:
      'Nous vous répondons avec le prix, la disponibilité et les conditions de location. Une fois tout accepté, votre voiture est réservée.',
  },
]

export function HowItWorks() {
  return (
    <section className="section bg-mist">
      <div className="container-page">
        <SectionTitle
          align="center"
          eyebrow="Comment ça marche"
          title="De la découverte à la réservation en trois étapes"
          description="Pas de compte, pas de formulaire de paiement en ligne. WhatsApp est le seul canal que nous utilisons pour les réservations : chaque détail est confirmé par une vraie personne."
        />

        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="h-full">
              <Reveal delay={index * 0.08} className="h-full">
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-7 shadow-card ring-1 ring-slate-900/5">
                  <span
                    aria-hidden="true"
                    className="absolute right-6 top-4 text-5xl font-extrabold text-navy-50"
                  >
                    0{index + 1}
                  </span>
                  <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-navy-950 shadow-gold">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="relative mt-6 text-lg font-bold text-navy-900">{title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
