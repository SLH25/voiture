import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { VEHICLE_CATEGORIES } from '@/data/vehicles'
import { getGeneralWhatsAppUrl } from '@/lib/booking'
import { getFleetSize } from '@/lib/vehicles'
import { cn } from '@/utils/cn'
import { easeOutExpo, heroFade, heroLine, heroStagger } from '@/utils/motion'

const headlineLines = [
  { text: 'Conduisez', className: 'font-light text-white/85' },
  { text: 'au-delà de', className: 'text-white' },
  { text: 'l’ordinaire.', className: 'text-gold-400' },
]

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] overflow-hidden bg-midnight"
    >
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: backgroundY }}
        className="absolute inset-0 -z-20"
      >
        <motion.img
          src="/images/site/hero.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          initial={reduceMotion ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.9, ease: easeOutExpo }}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/80 via-35% to-midnight/25 sm:bg-gradient-to-r sm:from-midnight sm:via-midnight/80 sm:via-40% sm:to-midnight/0 sm:to-75%"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-midnight/80 to-transparent"
      />

      <div className="container-page relative flex min-h-[100svh] flex-col pb-8 pt-28 sm:pb-10 sm:pt-36">
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="flex flex-1 flex-col justify-end sm:justify-center"
        >
          <motion.p variants={heroFade} className="eyebrow flex items-center gap-3 text-gold-300">
            <span aria-hidden="true" className="h-px w-10 bg-gold-500" />
            {site.name}
            <span aria-hidden="true" className="text-white/40">
              —
            </span>
            <span className="text-white/75">Location Premium</span>
          </motion.p>

          <h1 className="display-hero mt-7 text-[clamp(2.7rem,8vw,6.6rem)] text-white">
            {headlineLines.map((line) => (
              <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span variants={heroLine} className={cn('block', line.className)}>
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={heroFade}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Choisissez la voiture qui correspond à votre trajet — de la berline économique au SUV
            premium, en passant par nos navettes aéroport, déplacements officiels avec escorte et
            locations pour événements. Envoyez-nous un message WhatsApp : notre équipe vous
            confirme le prix, la disponibilité et les conditions de location.
          </motion.p>

          <motion.div
            variants={heroFade}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button to="/vehicules" size="lg" className="w-full sm:w-auto">
              Explorer la flotte
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
            <WhatsAppButton
              href={getGeneralWhatsAppUrl()}
              variant="outlineLight"
              size="lg"
              className="w-full sm:w-auto"
            >
              Réserver sur WhatsApp
            </WhatsAppButton>
          </motion.div>
        </motion.div>

        <motion.div
          variants={heroFade}
          initial="hidden"
          animate="visible"
          className="mt-10 flex items-end justify-between gap-6 border-t border-white/15 pt-5"
        >
          <a
            href="#experience"
            className="group inline-flex items-center gap-3 font-display text-[10px] font-bold uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-white"
          >
            <span
              aria-hidden="true"
              className="relative block h-9 w-px overflow-hidden bg-white/25"
            >
              {reduceMotion ? (
                <span className="absolute inset-x-0 top-0 h-1/2 bg-gold-400" />
              ) : (
                <motion.span
                  className="absolute inset-x-0 top-0 h-1/2 bg-gold-400"
                  animate={{ y: ['-100%', '220%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </span>
            Défiler
          </a>

          <p className="hidden text-right font-display text-[10px] font-bold uppercase tracking-[0.22em] text-white/50 sm:block">
            {getFleetSize()} véhicules · {VEHICLE_CATEGORIES.length} catégories · Réservation
            directe sur WhatsApp
          </p>
        </motion.div>
      </div>
    </section>
  )
}
