import { ArrowRight, CarFront, CircleCheck, Route, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CTASection } from '@/components/home/CTASection'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { site } from '@/config/site'
import { CATEGORY_LABELS, VEHICLE_CATEGORIES } from '@/data/vehicles'
import { usePageMeta } from '@/hooks/usePageMeta'
import { getCategoryCounts, getFleetSize } from '@/lib/vehicles'

const pillars = [
  {
    icon: CarFront,
    title: 'Location',
    text: 'Louer le véhicule qui correspond à votre trajet — d’un déplacement en ville dans une berline économique à des vacances en famille dans un SUV spacieux.',
  },
  {
    icon: ShieldCheck,
    title: 'Gestion',
    text: 'Une flotte bien gérée, présentée en toute transparence avec des photos et les caractéristiques clés, pour que vous sachiez exactement quelle voiture vous réservez.',
  },
  {
    icon: Route,
    title: 'Transport',
    text: 'Plus qu’une simple location : racontez-nous votre trajet et nous vous aiderons à choisir le véhicule le plus adapté à la route à venir.',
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
        description="Une marque de location de voiture fondée sur trois idées simples : louer le bon véhicule, bien le gérer, et vous emmener là où vous devez aller."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'À propos' }]}
      />

      <section className="section bg-white">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionTitle
              eyebrow="Qui sommes-nous"
              title="La bonne voiture, sans complications"
              description="SABR MOBILITY réunit berlines économiques, SUV familiaux, voitures de luxe et 4x4 premium dans une seule flotte — et garde un processus de réservation aussi simple qu’une conversation WhatsApp."
            />
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Tout commence par un message : vous choisissez un véhicule dans la flotte, nous
              confirmons le prix, la disponibilité et les conditions de location, puis nous
              organisons la remise des clés. Pas de compte, pas de formulaire de paiement en ligne et
              aucune réservation automatique.
            </p>
            <ul className="mt-8 space-y-4">
              {commitments.map((item) => (
                <li key={item} className="flex gap-3 text-base text-slate-700">
                  <CircleCheck aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button to="/vehicules" variant="navy" className="mt-8">
              Découvrir les véhicules
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <img
                src="/images/site/about-1.jpg"
                alt="Remise des clés d’une voiture de location"
                loading="lazy"
                decoding="async"
                className="col-span-2 aspect-[16/10] w-full rounded-[2rem] object-cover shadow-card-hover"
              />
              <img
                src="/images/site/about-2.jpg"
                alt="Au volant d’une voiture de location SABR MOBILITY"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-3xl object-cover shadow-card"
              />
              <div className="flex flex-col justify-center rounded-3xl bg-navy-950 p-5 text-white shadow-card sm:p-6">
                <p className="text-4xl font-extrabold text-gold-400">{getFleetSize()}</p>
                <p className="mt-2 text-sm leading-snug text-slate-300">
                  véhicules dans la flotte, répartis en {VEHICLE_CATEGORIES.length} catégories
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-page">
          <SectionTitle
            align="center"
            eyebrow="Nos piliers"
            title="Trois mots qui guident tout ce que nous faisons"
            description="Notre slogan est bien plus qu’une signature — il décrit notre façon d’organiser le service."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-card ring-1 ring-slate-900/5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-800 text-gold-400">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-navy-900">{title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page">
          <SectionTitle
            eyebrow="Notre flotte en un coup d’œil"
            title="Cinq catégories, une seule flotte"
            description="Choisissez la catégorie qui correspond à votre trajet et ouvrez les véhicules disponibles."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {VEHICLE_CATEGORIES.map((category) => (
              <Link
                key={category}
                to={`/vehicules?categorie=${encodeURIComponent(category)}`}
                className="group rounded-3xl border border-slate-100 bg-mist/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-gold-200 hover:bg-white hover:shadow-card-hover"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-lg font-bold text-navy-900">
                    {CATEGORY_LABELS[category]}
                  </span>
                  <Badge variant="light">{counts[category]}</Badge>
                </span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 transition-colors group-hover:text-gold-700">
                  Voir les véhicules
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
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
