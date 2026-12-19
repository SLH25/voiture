import { motion } from 'framer-motion'
import { ArrowRight, CircleCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { fadeUp, staggerContainer } from '@/utils/motion'

const highlights = [
  'Berlines, SUV, voitures de luxe et premium',
  'Réservation directe sur WhatsApp',
  'Prix et conditions confirmés avant de réserver',
]

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-950 pb-16 pt-28 sm:min-h-[92svh] sm:pt-32 lg:min-h-[90svh] lg:pb-24">
      <img
        src="/images/site/hero.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/70"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 top-1/4 -z-10 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl"
      />

      <div className="container-page relative">
        <motion.div
          className="max-w-3xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-300 backdrop-blur sm:text-xs"
          >
            {site.name}
            <span aria-hidden="true" className="text-white/40">
              —
            </span>
            {site.slogan}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Location de voiture premium,
            <br className="hidden sm:block" />{' '}
            <span className="text-gold-400">à un message près.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            Choisissez la voiture qui correspond à votre trajet — de la berline économique au SUV
            premium. Envoyez-nous un message WhatsApp avec le véhicule qui vous plaît : notre équipe
            vous confirmera le prix, la disponibilité et les conditions de location.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <WhatsAppButton href={site.whatsapp.generalUrl} size="lg" className="w-full sm:w-auto">
              Réserver sur WhatsApp
            </WhatsAppButton>
            <Button to="/vehicules" variant="outlineLight" size="lg" className="w-full sm:w-auto">
              Découvrir les véhicules
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            className="mt-10 flex flex-col gap-2.5 text-sm text-slate-200 sm:flex-row sm:flex-wrap sm:gap-x-7"
          >
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CircleCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-400" />
                {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  )
}
