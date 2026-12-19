import { Quote, Star } from 'lucide-react'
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
    <section className="section bg-white">
      <div className="container-page">
        <div className="flex flex-col items-center gap-5 text-center">
          <Badge variant="outline">Contenu d’exemple</Badge>
          <SectionTitle
            align="center"
            eyebrow="Témoignages"
            title="Ce que disent nos clients"
            description="Les trois avis ci-dessous sont des exemples utilisés pour cette mise en page de démonstration. Ils ne reflètent pas de retours clients réels et seront remplacés par des avis vérifiés."
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.quote} delay={index * 0.07} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl border border-slate-100 bg-mist/70 p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-4 w-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <Quote aria-hidden="true" className="h-7 w-7 text-navy-200" />
                </div>
                <blockquote className="mt-5 flex-1 text-base leading-relaxed text-slate-700">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-sm font-bold text-white"
                  >
                    {testimonial.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-navy-900">{testimonial.name}</span>
                    <span className="block text-xs text-slate-500">{testimonial.context}</span>
                  </span>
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
