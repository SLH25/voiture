import { Phone } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { getGeneralWhatsAppUrl } from '@/lib/booking'

interface CTASectionProps {
  title?: string
  description?: string
  /** Optional topic injected in the generic WhatsApp message. */
  topic?: string
}

/** Dark call-to-action band reused on several pages. */
export function CTASection({
  title = 'Prêt à réserver votre voiture ?',
  description = 'Envoyez-nous un message sur WhatsApp avec le véhicule qui vous intéresse. Nous vous répondrons avec le prix, la disponibilité et les conditions de location.',
  topic = 'la location d’une voiture',
}: CTASectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-16 sm:py-20 lg:py-24">
      <img
        src="/images/site/cta-bg.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/70"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 top-0 -z-10 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl"
      />

      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-300 backdrop-blur">
            Réservation WhatsApp
          </p>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">{description}</p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton href={getGeneralWhatsAppUrl(topic)} size="lg" className="w-full sm:w-auto">
              Discuter sur WhatsApp
            </WhatsAppButton>
            <a
              href={site.whatsapp.tel}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:h-[3.25rem] sm:w-auto sm:px-8 sm:text-base"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              {site.whatsapp.display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
