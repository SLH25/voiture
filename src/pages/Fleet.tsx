import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CTASection } from '@/components/home/CTASection'
import { PageHero } from '@/components/ui/PageHero'
import { VehicleFilters } from '@/components/vehicles/VehicleFilters'
import { VehicleGrid } from '@/components/vehicles/VehicleGrid'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { getVehicles, isVehicleCategory, type CategoryFilter } from '@/lib/vehicles'

export function Fleet() {
  usePageMeta({
    title: `Nos véhicules — ${site.name}`,
    description:
      'Parcourez la flotte SABR MOBILITY : berlines, SUV, voitures économiques, de luxe et premium. Réservez n’importe quel véhicule directement sur WhatsApp.',
  })

  const [searchParams, setSearchParams] = useSearchParams()

  const categoryParam = searchParams.get('categorie')
  const category: CategoryFilter = isVehicleCategory(categoryParam) ? categoryParam : 'All'
  const queryParam = searchParams.get('q') ?? ''

  const [search, setSearch] = useState(queryParam)
  const [lastQueryParam, setLastQueryParam] = useState(queryParam)

  // Keep the input in sync when the URL changes (back/forward, footer links…).
  if (lastQueryParam !== queryParam) {
    setLastQueryParam(queryParam)
    setSearch(queryParam)
  }

  const vehicles = getVehicles({ category, search: queryParam })

  const updateParams = (next: { category?: CategoryFilter; q?: string }) => {
    const params = new URLSearchParams(searchParams)

    if (next.category !== undefined) {
      if (next.category === 'All') {
        params.delete('categorie')
      } else {
        params.set('categorie', next.category)
      }
    }

    if (next.q !== undefined) {
      if (next.q.trim()) {
        params.set('q', next.q)
      } else {
        params.delete('q')
      }
    }

    setSearchParams(params, { replace: true })
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    updateParams({ q: value })
  }

  const handleReset = () => {
    setSearch('')
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  return (
    <>
      <PageHero
        eyebrow="Nos véhicules"
        title="Trouvez la voiture idéale pour votre trajet"
        description="De la berline économique au SUV premium — parcourez la flotte, ouvrez le véhicule qui vous plaît et envoyez-nous un message WhatsApp pour confirmer le prix, la disponibilité et les conditions de location."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Véhicules' }]}
      />

      <section className="section bg-mist">
        <div className="container-page">
          <VehicleFilters
            category={category}
            search={search}
            resultCount={vehicles.length}
            totalCount={getVehicles().length}
            onCategoryChange={(next) => updateParams({ category: next })}
            onSearchChange={handleSearchChange}
            onReset={handleReset}
          />

          <div className="mt-8">
            <VehicleGrid vehicles={vehicles} onReset={handleReset} />
          </div>
        </div>
      </section>

      <CTASection
        title="Vous hésitez sur le choix de la voiture ?"
        description="Dites-nous combien de passagers vous êtes, où vous allez et pour combien de temps. Nous vous recommanderons le véhicule le plus adapté de notre flotte."
        topic="le choix d’un véhicule"
      />
    </>
  )
}
