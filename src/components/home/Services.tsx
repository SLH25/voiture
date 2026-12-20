import { ServiceList } from '@/components/services/ServiceList'
import { SectionTitle } from '@/components/ui/SectionTitle'

export function Services() {
  return (
    <section id="services" className="section scroll-mt-20 bg-white">
      <div className="container-page">
        <SectionTitle
          index="03"
          eyebrow="Nos services"
          title="Plus qu’une location : chaque déplacement a sa solution"
          description="SABR MOBILITY ne se limite pas à la location classique. Nous organisons aussi vos navettes aéroport ↔ domicile, les déplacements d’autorités et de personnalités avec sécurité et escorte, ainsi que la location de véhicules pour événements."
        />

        <div className="mt-14 lg:mt-20">
          <ServiceList />
        </div>
      </div>
    </section>
  )
}
