import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { VEHICLE_CATEGORIES } from '@/data/vehicles'
import { getFleetSize } from '@/lib/vehicles'

const points = [
  'Berlines, SUV, luxe, premium et économiques : une voiture pour chaque trajet.',
  'Des photos et des caractéristiques clés pour chaque véhicule, en toute transparence.',
  'Une réservation simple, confirmée par une vraie personne sur WhatsApp.',
]

export function Experience() {
  return (
    <section id="experience" className="section scroll-mt-20 overflow-hidden bg-white">
      <div className="container-page grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-10">
        <Reveal className="lg:col-span-6">
          <div className="relative pb-12 pr-12 sm:pr-20">
            <ParallaxImage
              src="/images/site/why-interior.jpg"
              alt="Intérieur cuir premium d’une voiture de la flotte SABR MOBILITY"
              className="aspect-[4/3] w-full"
              strength={6}
            />
            <div className="absolute bottom-0 right-0 w-[44%] border-[6px] border-white shadow-card-hover sm:w-[46%]">
              <ParallaxImage
                src="/images/site/about-2.jpg"
                alt="Au volant d’une voiture de location SABR MOBILITY"
                className="aspect-[4/5] w-full"
                strength={5}
              />
            </div>
            <div className="absolute bottom-0 left-0 hidden bg-midnight px-5 py-4 text-white sm:block">
              <p className="font-display text-3xl font-extrabold leading-none text-gold-400">
                {getFleetSize()}
              </p>
              <p className="mt-1.5 text-xs leading-snug text-white/60">
                véhicules,
                <br />
                {VEHICLE_CATEGORIES.length} catégories
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <SectionTitle
            index="01"
            eyebrow="L’expérience SABR MOBILITY"
            title="Chaque trajet mérite mieux qu’une simple voiture."
            description="Des berlines économiques pour la ville aux SUV spacieux pour la famille, en passant par les voitures de luxe pour les grandes occasions, notre flotte couvre chaque besoin."
          />

          <ul className="mt-9 border-t border-slate-900/10">
            {points.map((point) => (
              <li
                key={point}
                className="flex gap-4 border-b border-slate-900/10 py-4 text-base leading-relaxed text-slate-700"
              >
                <span aria-hidden="true" className="mt-[0.7rem] h-px w-5 shrink-0 bg-gold-500" />
                {point}
              </li>
            ))}
          </ul>

          <Link
            to="/a-propos"
            className="group mt-9 inline-flex items-center gap-2 font-display text-[12px] font-bold uppercase tracking-[0.18em] text-carbon transition-colors hover:text-gold-700"
          >
            Découvrir notre approche
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
