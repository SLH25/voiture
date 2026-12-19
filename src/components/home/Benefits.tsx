import { CarFront, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'

const items = [
  {
    icon: CarFront,
    title: 'Une voiture pour chaque besoin',
    description:
      'Des berlines économiques pour la ville, des SUV spacieux pour les trajets en famille et des voitures premium pour les grandes occasions.',
  },
  {
    icon: MessageCircle,
    title: 'Réservation sur WhatsApp',
    description:
      'Pas de formulaire, pas de compte. Dites-nous quel véhicule vous intéresse et recevez une réponse directement de notre équipe.',
  },
  {
    icon: ShieldCheck,
    title: 'Des informations claires',
    description:
      'Le prix, la disponibilité et les conditions de location sont toujours confirmés avec vous sur WhatsApp avant tout engagement.',
  },
  {
    icon: Sparkles,
    title: 'Des véhicules présentés en détail',
    description:
      'Chaque voiture de la flotte a ses propres photos et ses caractéristiques clés, pour que vous sachiez exactement quel véhicule vous réservez.',
  },
]

export function Benefits() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {items.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 0.07} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-gold-200 hover:shadow-card-hover">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 text-navy-800">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
