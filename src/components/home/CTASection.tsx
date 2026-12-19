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
  /** Background photo (path relative to /public). */
  image?: string
}

/** Cinematic call-to-action band reused on several pages. */
export function CTASection({
  title = 'Prêt à réserver votre voiture ?',
  description = 'Envoyez-nous un message sur WhatsApp avec le véhicule qui vous intéresse. Nous vous répondrons avec le prix, la disponibilité et les conditions de location.',
  topic = 'la location d’une voiture',
  image = '/images/vehicles/c-class-2.jpg',
}: CTASectionProps) {
  return (
    <section className="relative isolate flex min-h-[30rem] items-center overflow-hidden bg-midnight py-20 sm:min-h-[34rem] sm:py-24 lg:min-h-[38rem]">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 via-45% to-midnight/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight/85 via-transparent to-midnight/40"
      />

      <div className="container-page relative">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-gold-300">
            <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
            Réservation WhatsApp
          </p>
          <h2 className="display-hero mt-6 text-[clamp(2.2rem,4.8vw,4.2rem)] text-white">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            {description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton href={getGeneralWhatsAppUrl(topic)} size="lg" className="w-full sm:w-auto">
              Discuter sur WhatsApp
            </WhatsAppButton>
            <a
              href={site.whatsapp.tel}
              className="inline-flex h-12 w-full items-center justify-center gap-2 border border-white/30 px-7 font-display text-[12px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10 sm:h-14 sm:w-auto sm:px-9 sm:text-[13px]"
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
