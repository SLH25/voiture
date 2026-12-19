import { ChevronDown, CircleCheck, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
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
]

const faqs = [
  {
    question: 'Comment réserver une voiture ?',
    answer:
      'Ouvrez le véhicule qui vous plaît et touchez le bouton WhatsApp. Un message est prérempli avec les détails du véhicule — ajoutez vos dates et envoyez-le. Nous vous répondons avec le prix, la disponibilité et les conditions de location.',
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
    description: `Contactez ${site.name} sur WhatsApp au ${site.whatsapp.display} pour les prix de location, la disponibilité et les conditions de location.`,
  })

  const { email, address, hours } = site.contact
  const hasExtraContact = Boolean(email || address || hours)

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre location"
        description="WhatsApp est le moyen le plus rapide de nous joindre — et le seul canal que nous utilisons pour les réservations. Envoyez-nous un message et nous vous répondrons avec le prix, la disponibilité et les conditions de location."
        crumbs={[{ label: 'Accueil', to: '/' }, { label: 'Contact' }]}
      />

      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
          <div className="min-w-0">
            <SectionTitle
              eyebrow="Nous contacter"
              title="WhatsApp & téléphone"
              description="Un seul numéro, deux façons de nous joindre. WhatsApp est recommandé pour les réservations, car nous pouvons tout détailler par écrit."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-navy-950 p-6 text-white shadow-card-hover sm:p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-navy-950">
                  <MessageCircle aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">WhatsApp</h3>
                <p className="mt-1 text-sm text-slate-300">
                  Le moyen le plus rapide d’obtenir un tarif et de réserver.
                </p>
                <p className="mt-4 text-2xl font-extrabold tracking-tight text-gold-400">
                  {site.whatsapp.display}
                </p>
                <WhatsAppButton href={getGeneralWhatsAppUrl()} className="mt-5 w-full">
                  Ouvrir WhatsApp
                </WhatsAppButton>
              </div>

              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card sm:p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 text-navy-800">
                  <Phone aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">Appel téléphonique</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Vous préférez parler ? Appelez-nous au même numéro.
                </p>
                <p className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900">
                  {site.whatsapp.display}
                </p>
                <a
                  href={site.whatsapp.tel}
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-navy-200 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-800 hover:bg-navy-50"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Appeler maintenant
                </a>
              </div>
            </div>

            {hasExtraContact ? (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {email ? (
                  <li className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3.5 text-sm text-navy-900 shadow-card">
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-600" />
                    <a href={`mailto:${email}`} className="font-semibold hover:text-gold-700">
                      {email}
                    </a>
                  </li>
                ) : null}
                {address ? (
                  <li className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3.5 text-sm text-navy-900 shadow-card">
                    <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-600" />
                    <span className="font-semibold">{address}</span>
                  </li>
                ) : null}
                {hours ? (
                  <li className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3.5 text-sm text-navy-900 shadow-card">
                    <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-600" />
                    <span className="font-semibold">{hours}</span>
                  </li>
                ) : null}
              </ul>
            ) : (
              <p className="mt-6 text-sm text-slate-500">
                L’e-mail, l’adresse et les horaires seront ajoutés ici dès qu’ils seront
                disponibles.
              </p>
            )}

            <div className="mt-10 rounded-3xl border border-slate-100 bg-mist/70 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-navy-900">
                Ce qu’il faut indiquer dans votre message
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Plus vous partagez de détails, plus vite nous pourrons vous donner une réponse
                exacte.
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {messageChecklist.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-slate-700">
                    <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0">
            <Reveal>
              <img
                src="/images/site/contact-phone.jpg"
                alt="Envoi d’un message WhatsApp depuis un smartphone pour réserver une voiture de location"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-card-hover"
              />
              <div className="mt-5 rounded-3xl bg-navy-50 p-5 text-sm leading-relaxed text-navy-900">
                <p className="font-bold">La réservation se fait uniquement sur WhatsApp.</p>
                <p className="mt-1 text-navy-800/80">
                  Nous ne collectons aucun paiement ni aucune donnée bancaire sur ce site.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-page">
          <SectionTitle align="center" eyebrow="FAQ" title="Questions fréquentes" />
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card">
            {faqs.map((faq) => (
              <details key={faq.question} className="group px-6 py-5 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-navy-900 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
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
