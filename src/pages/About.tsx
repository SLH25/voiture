import { ArrowRight, CircleCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CTASection } from '@/components/home/CTASection'
import { ServiceList } from '@/components/services/ServiceList'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { site } from '@/config/site'
import { CATEGORY_LABELS, VEHICLE_CATEGORIES } from '@/data/vehicles'
import { usePageMeta } from '@/hooks/usePageMeta'
import { getCategoryCounts, getFleetSize } from '@/lib/vehicles'

const pillars = [
  {
    title: 'Location',
    text: 'Louer le véhicule qui correspond à votre trajet — d’un déplacement en ville dans une berline économique à des vacances en famille dans un SUV spacieux.',
  },
  {
    title: 'Gestion',
    text: 'Une flotte bien gérée, présentée en toute transparence avec des photos et les caractéristiques clés, pour que vous sachiez exactement quelle voiture vous réservez.',
  },
  {
    title: 'Transport',
    text: 'Plus qu’une simple location : navettes aéroport ↔ domicile, déplacements d’autorités et de personnalités avec sécurité et escorte, et locations de véhicules pour événements.',
  },
]

const commitments = [
  'Une flotte claire : photos et caractéristiques clés pour chaque véhicule',
  'Un contact direct sur WhatsApp avec notre équipe — sans centre d’appels',
  'Des conditions de location expliquées avant tout engagement',
  'Aucun paiement en ligne : tout est convenu avec une vraie personne',
]

export function About() {
  usePageMeta({
    title: `À propos — ${site.name}`,
    description: `${site.name} — ${site.slogan}. Découvrez notre approche de la location de voiture : une flotte claire, un contact direct sur WhatsApp et des conditions de location confirmées avant toute réservation.`,
  })

  const counts = getCategoryCounts()

  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="SABR MOBILITY — Location • Gestion • Transport"
        description="Une marque de location de voiture fondée sur trois idées simples : louer le bon véhicule, bien le gérer, et vous emmener là où vous devez aller — navettes aéroport, déplacements officiels avec escorte, événements."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'À propos' }]}
        image="/images/site/about-1.jpg"
      />

      <section className="section bg-white">
        <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <SectionTitle
              index="01"
              eyebrow="Qui sommes-nous"
              title="La bonne voiture, sans complications"
              description="SABR MOBILITY réunit berlines économiques, SUV familiaux, voitures de luxe et 4x4 premium dans une seule flotte — et garde un processus de réservation aussi simple qu’une conversation WhatsApp."
            />
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Tout commence par un message : vous choisissez un véhicule dans la flotte, nous
              confirmons le prix, la disponibilité et les conditions de location, puis nous
              organisons la remise des clés. Pas de compte, pas de formulaire de paiement en ligne
              et aucune réservation automatique.
            </p>
            <ul className="mt-8 border-t border-slate-900/10">
              {commitments.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-slate-900/10 py-3.5 text-base text-slate-700"
                >
                  <CircleCheck aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button to="/vehicules" className="mt-9">
              Découvrir les véhicules
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <ParallaxImage
                src="/images/site/about-1.jpg"
                alt="Remise des clés d’une voiture de location"
                className="col-span-2 aspect-[16/10] w-full"
                strength={5}
              />
              <ParallaxImage
                src="/images/site/about-2.jpg"
                alt="Au volant d’une voiture de location SABR MOBILITY"
                className="aspect-square w-full"
                strength={5}
              />
              <div className="flex flex-col justify-center bg-midnight p-5 text-white sm:p-6">
                <p className="font-display text-4xl font-extrabold leading-none text-gold-400 sm:text-5xl">
                  {getFleetSize()}
                </p>
                <p className="mt-3 text-sm leading-snug text-white/60">
                  véhicules dans la flotte, répartis en {VEHICLE_CATEGORIES.length} catégories
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-page">
          <SectionTitle
            index="02"
            eyebrow="Nos piliers"
            title="Trois mots qui guident tout ce que nous faisons"
            description="Notre slogan est bien plus qu’une signature — il décrit notre façon d’organiser le service."
          />
          <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-3 lg:gap-10">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col border-t-2 border-gold-500 pt-6">
                  <span
                    aria-hidden="true"
                    className="font-display text-[11px] font-bold tracking-[0.24em] text-slate-400"
                  >
                    0{index + 1}
                  </span>
                  <h3 className="display-title mt-4 text-4xl text-carbon sm:text-5xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">{pillar.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionTitle
            index="03"
            eyebrow="Nos services"
            title="Des trajets particuliers, un accompagnement à part"
            description="En plus de la location classique, notre flotte et notre équipe prennent en charge vos navettes aéroport ↔ domicile, les déplacements d’autorités et de personnalités avec sécurité et escorte, et la location de véhicules pour vos événements."
          />

          <div className="mt-14 lg:mt-16">
            <ServiceList />
          </div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionTitle
              index="04"
              eyebrow="Notre flotte en un coup d’œil"
              title="Cinq catégories, une seule flotte"
              description="Choisissez la catégorie qui correspond à votre trajet et ouvrez les véhicules disponibles."
            />
          </div>

          <div className="lg:col-span-7">
            <ul className="border-t border-slate-900/10">
              {VEHICLE_CATEGORIES.map((category, index) => (
                <li key={category} className="border-b border-slate-900/10">
                  <Link
                    to={`/vehicules?categorie=${encodeURIComponent(category)}`}
                    className="group flex items-baseline gap-5 py-5 sm:py-6"
                  >
                    <span
                      aria-hidden="true"
                      className="font-display text-[11px] font-bold tracking-[0.2em] text-slate-400 transition-colors group-hover:text-gold-700"
                    >
                      0{index + 1}
                    </span>
                    <span className="display-title text-2xl text-carbon transition-colors group-hover:text-gold-700 sm:text-3xl">
                      {CATEGORY_LABELS[category]}
                    </span>
                    <span className="ml-auto flex shrink-0 items-center gap-4 text-sm text-slate-500">
                      <span>
                        {counts[category]} véhicule{counts[category] > 1 ? 's' : ''}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-5 w-5 text-carbon transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection
        title="Une question sur notre flotte ?"
        description="Envoyez-nous un message sur WhatsApp — nous vous dirons quels véhicules sont disponibles et quelles sont les conditions de location."
        topic="SABR MOBILITY"
      />
    </>
  )
}
