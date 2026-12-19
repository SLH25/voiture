import { Star } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'

/**
 * Placeholder reviews.
 * They are clearly labelled as sample content in the UI and must be replaced
 * with verified customer feedback before the site goes live.
 */
const testimonials = [
  {
    quote:
      'Simple, rapide et clair. J’ai envoyé un message avec la voiture souhaitée et j’ai reçu une réponse avec le prix et les conditions le jour même.',
    name: 'Client d’exemple',
    context: 'Voyageur d’affaires',
  },
  {
    quote:
      'Nous avons loué un SUV pour un voyage en famille. La voiture était propre, confortable et exactement comme sur le site.',
    name: 'Client d’exemple',
    context: 'Vacances en famille',
  },
  {
    quote:
      'Réserver sur WhatsApp nous a fait gagner un temps fou. Pas de formulaire, pas d’appel — tout a été confirmé dans la conversation.',
    name: 'Client d’exemple',
    context: 'Location de week-end',
  },
]

export function Testimonials() {
  return (
    <section className="section bg-ivory">
      <div className="container-page">
        <div className="flex flex-col items-center gap-6 text-center">
          <Badge variant="outline">Contenu d’exemple</Badge>
          <SectionTitle
            align="center"
            eyebrow="Témoignages"
            title="Ce que disent nos clients"
            description="Les trois avis ci-dessous sont des exemples utilisés pour cette mise en page de démonstration. Ils ne reflètent pas de retours clients réels et seront remplacés par des avis vérifiés."
          />
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-3 lg:gap-10">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.quote} delay={index * 0.07} className="h-full">
              <figure className="flex h-full flex-col border-t-2 border-gold-500 pt-6">
                <div className="flex gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-display text-lg leading-snug text-carbon sm:text-xl">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-900/10 pt-5">
                  <span className="text-sm font-semibold text-carbon">{testimonial.name}</span>
                  <span className="text-xs text-slate-500">{testimonial.context}</span>
                  <Badge variant="light" className="ml-auto">
                    Exemple
                  </Badge>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
