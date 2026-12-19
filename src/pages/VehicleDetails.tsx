import { ArrowLeft, CircleCheck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageHero } from '@/components/ui/PageHero'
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
  const vehicle = getVehicleBySlug(slug)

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

  return (
    <>
      <PageHero
        eyebrow={CATEGORY_LABELS[vehicle.category]}
        title={title}
        description={`${vehicle.year} · ${TRANSMISSION_LABELS[vehicle.transmission]} · ${vehicle.seats} places — prix sur demande, confirmé sur WhatsApp.`}
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Véhicules', to: '/vehicules' }, { label: name }]}
      />

      <section className="section bg-white">
        <div className="container-page">
          <Link
            to="/vehicules"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-colors hover:text-gold-700"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Retour aux véhicules
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
            <div className="min-w-0">
              <VehicleGallery images={vehicle.images} alt={title} />
              <p className="mt-3 text-xs text-slate-500">
                Photos illustratives — le véhicule exact peut légèrement différer.
              </p>

              <div className="mt-10">
                <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                  À propos de ce véhicule
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                  {vehicle.description}
                </p>
              </div>

              <div className="mt-10">
                <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                  Caractéristiques principales
                </h2>
                <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-2xl border border-slate-100 bg-mist/70 px-4 py-3.5"
                    >
                      <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-navy-900">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {vehicle.features && vehicle.features.length > 0 ? (
                <div className="mt-10">
                  <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                    Points forts
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {vehicle.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-base text-slate-700">
                        <CircleCheck aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-10 rounded-3xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
                <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                  Conditions de location
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Les conditions de location sont définies au cas par cas et confirmées avec vous
                  sur WhatsApp avant tout engagement. Quand vous nous contactez pour le véhicule{' '}
                  {title}, nous vous indiquons :
                </p>
                <ul className="mt-5 space-y-3">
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
