import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { services } from '@/data/services'
import { getGeneralWhatsAppUrl } from '@/lib/booking'

/**
 * Grid of the four SABR MOBILITY services.
 * Shared by the home page (`Services` section) and the About page.
 */
export function ServiceList() {
  return (
    <div className="grid gap-x-10 border-t border-slate-900/10 sm:grid-cols-2 lg:gap-x-16">
      {services.map((service, index) => {
        const Icon = service.icon

        return (
          <Reveal key={service.id} delay={index * 0.06} className="border-b border-slate-900/10">
            <article className="flex h-full flex-col py-8 sm:py-10">
              <div className="flex items-center justify-between gap-4">
                <span aria-hidden="true" className="eyebrow text-[11px] text-slate-400">
                  0{index + 1}
                </span>
                <Icon aria-hidden="true" className="h-6 w-6 text-gold-600" strokeWidth={1.5} />
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-tight text-carbon sm:text-[1.75rem]">
                {service.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{service.description}</p>

              <ul className="mt-5 space-y-2">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-slate-700">
                    <span
                      aria-hidden="true"
                      className="mt-[0.55rem] h-px w-4 shrink-0 bg-gold-500"
                    />
                    {point}
                  </li>
                ))}
              </ul>

              <a
                href={getGeneralWhatsAppUrl(service.topic)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex w-fit items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-carbon transition-colors hover:text-gold-700 sm:mt-auto sm:pt-8"
              >
                Demander sur WhatsApp
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}
