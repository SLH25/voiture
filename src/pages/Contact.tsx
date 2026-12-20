import { ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { getGeneralWhatsAppUrl } from '@/lib/booking'

const messageChecklist = [
  'Le véhicule qui vous intéresse (marque et modèle)',
  'Vos dates de location et la durée souhaitée',
  'Vos préférences de prise en charge et de retour',
  'Le nombre de passagers',
  'La nature du trajet : location, navette aéroport, déplacement officiel ou événement',
]

const faqs = [
  {
    question: 'Comment réserver une voiture ?',
    answer:
      'Ouvrez le véhicule qui vous plaît et touchez le bouton WhatsApp. Un message est prérempli avec les détails du véhicule — ajoutez vos dates et envoyez-le. Nous vous répondons avec le prix, la disponibilité et les conditions de location.',
  },
  {
    question: 'Proposez-vous d’autres services que la location ?',
    answer:
      'Oui. En plus de la location de voitures, SABR MOBILITY assure les navettes entre l’aéroport et votre domicile — à l’arrivée comme au départ —, les déplacements d’autorités et de personnalités en voitures haut de gamme avec sécurité et escorte, ainsi que la location de véhicules pour événements. Décrivez-nous votre trajet sur WhatsApp et nous vous indiquerons le véhicule et les conditions adaptés.',
  },
  {
    question: 'Pourquoi les prix ne sont-ils pas affichés sur le site ?',
    answer:
      'Les tarifs dépendent de la saison, de la durée et du véhicule. Nous préférons vous donner un prix exact et à jour sur WhatsApp plutôt qu’un chiffre qui pourrait déjà être obsolète.',
  },
  {
    question: 'Que faut-il pour louer un véhicule ?',
    answer:
      'Les documents à fournir et la caution sont confirmés sur WhatsApp avant la réservation, car ils peuvent varier selon le véhicule et la durée de location.',
  },
  {
    question: 'Puis-je louer pour une entreprise ou pour quelqu’un d’autre ?',
    answer:
      'Indiquez-nous pour qui la location est destinée lorsque vous envoyez votre message, et nous vous confirmerons les options disponibles sur WhatsApp.',
  },
]

export function Contact() {
  usePageMeta({
    title: `Contact — ${site.name}`,
    description: `Contactez ${site.name} sur WhatsApp au ${site.whatsapp.display} pour vos locations, navettes aéroport ↔ domicile, déplacements officiels avec escorte et locations pour événements.`,
  })

  const { email, address, hours } = site.contact
  const hasExtraContact = Boolean(email || address || hours)

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre location"
        description="WhatsApp est le moyen le plus rapide de nous joindre — et le seul canal que nous utilisons pour les réservations. Location, navette aéroport ↔ domicile, déplacement d’autorité ou de personnalité avec sécurité et escorte, événement : envoyez-nous un message et nous vous répondrons avec le prix, la disponibilité et les conditions."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Contact' }]}
        image="/images/site/contact-phone.jpg"
      />

      <section className="section bg-white">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionTitle
              index="01"
              eyebrow="Nous contacter"
              title="WhatsApp & téléphone"
              description="Un seul numéro, deux façons de nous joindre. WhatsApp est recommandé pour les réservations, car nous pouvons tout détailler par écrit."
            />

            <div className="mt-10">
              <h3 className="eyebrow text-carbon">
                Ce qu’il faut indiquer dans votre message
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Plus vous partagez de détails, plus vite nous pourrons vous donner une réponse
                exacte.
              </p>
              <ol className="mt-6 border-t border-slate-900/10">
                {messageChecklist.map((item, index) => (
                  <li key={item} className="flex gap-5 border-b border-slate-900/10 py-4">
                    <span
                      aria-hidden="true"
                      className="font-display text-[11px] font-bold tracking-[0.2em] text-gold-700"
                    >
                      0{index + 1}
                    </span>
                    <span className="text-base text-slate-700">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-4 xl:pl-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col bg-midnight p-7 text-white sm:p-8">
                <p className="eyebrow text-gold-300">WhatsApp</p>
                <h3 className="display-title mt-4 text-2xl text-white">
                  Le moyen le plus rapide d’obtenir un tarif et de réserver.
                </h3>
                <p className="mt-6 font-display text-2xl font-bold tracking-tight text-gold-400 sm:text-[1.75rem]">
                  {site.whatsapp.display}
                </p>
                <WhatsAppButton href={getGeneralWhatsAppUrl()} className="mt-7 w-full">
                  Ouvrir WhatsApp
                </WhatsAppButton>
              </div>

              <div className="flex flex-col border border-slate-900/10 bg-white p-7 sm:p-8">
                <p className="eyebrow text-gold-700">Téléphone</p>
                <h3 className="display-title mt-4 text-2xl text-carbon">
                  Vous préférez parler ? Appelez-nous au même numéro.
                </h3>
                <p className="mt-6 font-display text-2xl font-bold tracking-tight text-carbon sm:text-[1.75rem]">
                  {site.whatsapp.display}
                </p>
                <a
                  href={site.whatsapp.tel}
                  className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 border border-carbon/20 font-display text-[12px] font-bold uppercase tracking-[0.16em] text-carbon transition-colors hover:border-carbon hover:bg-carbon hover:text-white"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Appeler maintenant
                </a>
              </div>
            </div>

            {hasExtraContact ? (
              <ul className="mt-6 border-t border-slate-900/10">
                {email ? (
                  <li className="flex items-center gap-3 border-b border-slate-900/10 py-4 text-sm text-carbon">
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-600" />
                    <a href={`mailto:${email}`} className="font-medium hover:text-gold-700">
                      {email}
                    </a>
                  </li>
                ) : null}
                {address ? (
                  <li className="flex items-center gap-3 border-b border-slate-900/10 py-4 text-sm text-carbon">
                    <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-600" />
                    <span className="font-medium">{address}</span>
                  </li>
                ) : null}
                {hours ? (
                  <li className="flex items-center gap-3 border-b border-slate-900/10 py-4 text-sm text-carbon">
                    <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-600" />
                    <span className="font-medium">{hours}</span>
                  </li>
                ) : null}
              </ul>
            ) : (
              <p className="mt-6 text-sm text-slate-500">
                L’e-mail, l’adresse et les horaires seront ajoutés ici dès qu’ils seront
                disponibles.
              </p>
            )}

            <div className="mt-6 border-l-2 border-gold-500 bg-ivory px-5 py-4 text-sm leading-relaxed">
              <p className="font-semibold text-carbon">
                La réservation se fait uniquement sur WhatsApp.
              </p>
              <p className="mt-1 text-slate-600">
                Nous ne collectons aucun paiement ni aucune donnée bancaire sur ce site.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-page">
          <SectionTitle index="02" eyebrow="FAQ" title="Questions fréquentes" />
          <div className="mt-10 max-w-4xl divide-y divide-slate-900/10 border-y border-slate-900/10">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold text-carbon transition-colors hover:text-gold-700 sm:text-xl [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-slate-900/15 transition-colors group-open:border-gold-500 group-open:bg-gold-500"
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
                    />
                  </span>
                </summary>
                <p className="pb-6 pr-10 text-base leading-relaxed text-slate-600 sm:text-lg">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
