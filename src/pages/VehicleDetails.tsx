import { ArrowLeft, CircleCheck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { EnquiryCard } from '@/components/vehicles/EnquiryCard'
import { SimilarVehicles } from '@/components/vehicles/SimilarVehicles'
import { VehicleGallery } from '@/components/vehicles/VehicleGallery'
import { site } from '@/config/site'
import { CATEGORY_LABELS, TRANSMISSION_LABELS } from '@/data/vehicles'
import { usePageMeta } from '@/hooks/usePageMeta'
import { getVehicleBySlug } from '@/lib/vehicles'
import { NotFound } from '@/pages/NotFound'

const conditions = [
  'Le prix de location pour vos dates et la durée',
  'La disponibilité du véhicule sur votre période',
  'Les documents à fournir et la caution demandée',
  'Les conditions de livraison, de retour et de kilométrage',
]

export function VehicleDetails() {
  const { slug } = useParams<{ slug: string }>()
  const vehicle = getVehicleBySlug(slug ?? "")

  usePageMeta({
    title: vehicle
      ? `${vehicle.brand} ${vehicle.model} ${vehicle.year} — ${site.name}`
      : `Véhicule introuvable — ${site.name}`,
    description: vehicle
      ? `Location de ${vehicle.brand} ${vehicle.model} ${vehicle.year} (${CATEGORY_LABELS[vehicle.category]}) avec ${site.name}. Envoyez un message WhatsApp pour le prix, la disponibilité et les conditions de location.`
      : undefined,
  })

  if (!vehicle) {
    return <NotFound />
  }

  const name = `${vehicle.brand} ${vehicle.model}`
  const title = `${name} ${vehicle.year}`

  const specs = [
    { label: 'Marque', value: vehicle.brand },
    { label: 'Modèle', value: vehicle.model },
    { label: 'Année', value: String(vehicle.year) },
    { label: 'Catégorie', value: CATEGORY_LABELS[vehicle.category] },
    { label: 'Boîte de vitesses', value: TRANSMISSION_LABELS[vehicle.transmission] },
    { label: 'Places', value: String(vehicle.seats) },
    ...(vehicle.fuel ? [{ label: 'Carburant', value: vehicle.fuel }] : []),
    { label: 'Prix', value: site.priceLabel },
  ]

  const quickFacts = [
    { label: 'Année', value: String(vehicle.year) },
    { label: 'Boîte', value: TRANSMISSION_LABELS[vehicle.transmission] },
    { label: 'Places', value: String(vehicle.seats) },
  ]

  return (
    <>
      <section className="relative isolate overflow-hidden bg-midnight pb-14 text-white sm:pb-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(90%_120%_at_80%_0%,#17377E_0%,#0A1530_60%)]"
        />
        <div className="container-page relative pt-32 sm:pt-40">
          <nav aria-label="Fil d’Ariane">
            <ol className="flex flex-wrap items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Accueil
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/25">
                /
              </li>
              <li>
                <Link to="/vehicules" className="transition-colors hover:text-white">
                  Véhicules
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/25">
                /
              </li>
              <li>
                <span aria-current="page" className="text-white/80">
                  {name}
                </span>
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <p className="eyebrow flex items-center gap-3 text-gold-300">
                <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
                {CATEGORY_LABELS[vehicle.category]}
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
                <span className="text-white/70">{vehicle.year}</span>
              </p>
              <h1 className="display-hero mt-5 text-[clamp(2.2rem,5.2vw,4.4rem)] text-white">
                {title}
              </h1>
              <p className="mt-5 text-base text-white/60">
                {vehicle.year} · {TRANSMISSION_LABELS[vehicle.transmission]} · {vehicle.seats}{' '}
                places — prix sur demande, confirmé sur WhatsApp.
              </p>
            </div>

            <dl className="flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 lg:col-span-4 lg:justify-end">
              {quickFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="eyebrow text-[10px] text-white/40">{fact.label}</dt>
                  <dd className="mt-1.5 font-display text-base font-semibold text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 sm:mt-12">
            <VehicleGallery images={vehicle.images} alt={title} />
            <p className="mt-3 text-xs text-white/50">
              Photos illustratives — le véhicule exact peut légèrement différer.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <Link
            to="/vehicules"
            className="group inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 transition-colors hover:text-carbon"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
            />
            Retour aux véhicules
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14 xl:gap-20">
            <div className="min-w-0">
              <h2 className="display-title text-3xl text-carbon sm:text-4xl">
                À propos de ce véhicule
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600 sm:text-xl">
                {vehicle.description}
              </p>

              <div className="mt-12">
                <h2 className="display-title text-3xl text-carbon sm:text-4xl">
                  Caractéristiques principales
                </h2>
                <dl className="mt-6 grid grid-cols-2 border-l border-t border-slate-900/10 sm:grid-cols-4">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="border-b border-r border-slate-900/10 px-4 py-4 sm:px-5 sm:py-5"
                    >
                      <dt className="eyebrow text-[10px] text-slate-400">{spec.label}</dt>
                      <dd className="mt-1.5 font-display text-base font-semibold text-carbon">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {vehicle.features && vehicle.features.length > 0 ? (
                <div className="mt-12">
                  <h2 className="display-title text-3xl text-carbon sm:text-4xl">Points forts</h2>
                  <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {vehicle.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 border-b border-slate-900/10 pb-3 text-base text-slate-700"
                      >
                        <CircleCheck
                          aria-hidden="true"
                          className="mt-1 h-5 w-5 shrink-0 text-gold-600"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-12 bg-ivory p-6 sm:p-8">
                <h2 className="display-title text-2xl text-carbon sm:text-3xl">
                  Conditions de location
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Les conditions de location sont définies au cas par cas et confirmées avec vous
                  sur WhatsApp avant tout engagement. Quand vous nous contactez pour le véhicule{' '}
                  {title}, nous vous indiquons :
                </p>
                <ul className="mt-6 space-y-3">
                  {conditions.map((item) => (
                    <li key={item} className="flex gap-3 text-base text-slate-700">
                      <CircleCheck
                        aria-hidden="true"
                        className="mt-1 h-5 w-5 shrink-0 text-gold-600"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="min-w-0">
              <EnquiryCard vehicle={vehicle} />
            </div>
          </div>
        </div>
      </section>

      <SimilarVehicles vehicle={vehicle} />
    </>
  )
}
