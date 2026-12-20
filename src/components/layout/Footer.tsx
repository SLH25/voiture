import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { CATEGORY_PLURAL_LABELS, VEHICLE_CATEGORIES } from '@/data/vehicles'
import { services } from '@/data/services'
import { getGeneralWhatsAppUrl } from '@/lib/booking'

const linkClass =
  'inline-flex items-center text-sm text-white/55 transition-colors duration-300 hover:text-gold-300'

const columnTitleClass = 'eyebrow text-gold-300'

const currentYear = new Date().getFullYear()

export function Footer() {
  const { email, address, hours } = site.contact
  const hasExtraContact = Boolean(email || address || hours)

  return (
    <footer className="relative overflow-hidden bg-midnight text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-[30rem] w-[56rem] max-w-[100vw] -translate-x-1/2 rounded-full bg-royal/30 blur-[120px]"
      />

      <div className="container-page relative">
        {/* Closing statement */}
        <div className="border-b border-white/10 py-20 sm:py-24 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <p className="eyebrow flex items-center gap-3 text-gold-300">
                <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
                {site.name}
              </p>
              <p className="display-hero mt-6 text-[clamp(2.2rem,5.2vw,4.6rem)] text-white">
                Votre prochaine voiture
                <br />
                <span className="text-gold-400">vous attend.</span>
              </p>
            </div>

            <div className="lg:col-span-4 lg:justify-self-end">
              <p className="max-w-sm text-sm leading-relaxed text-white/60">
                Un message suffit pour connaître le prix, la disponibilité et les conditions de
                location du véhicule qui vous plaît.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <WhatsAppButton href={getGeneralWhatsAppUrl()}>Réserver sur WhatsApp</WhatsAppButton>
                <Button href={site.whatsapp.tel} variant="outlineLight">
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  {site.whatsapp.display}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <img
              src="/logo/logo-trim.png"
              alt="SABR MOBILITY — Location • Gestion • Transport"
              width={446}
              height={200}
              loading="lazy"
              decoding="async"
              className="h-16 w-auto sm:h-20"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              {site.description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {services.map((service) => (
                <li
                  key={service.id}
                  className="flex items-start gap-3 text-sm leading-snug text-white/60"
                >
                  <span aria-hidden="true" className="mt-[0.6rem] h-px w-4 shrink-0 bg-gold-500" />
                  {service.title}
                </li>
              ))}
            </ul>

            {site.social.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2">
                {site.social.map((profile) => (
                  <li key={profile.label}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center border border-white/15 px-4 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 transition-colors hover:border-gold-400 hover:text-gold-300"
                    >
                      {profile.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="lg:col-span-2">
            <h2 className={columnTitleClass}>Explorer</h2>
            <ul className="mt-5 space-y-3">
              {site.nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={columnTitleClass}>Nos véhicules</h2>
            <ul className="mt-5 space-y-3">
              {VEHICLE_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/vehicules?categorie=${encodeURIComponent(category)}`}
                    className={linkClass}
                  >
                    {CATEGORY_PLURAL_LABELS[category]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={columnTitleClass}>Contact</h2>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={site.whatsapp.tel}
                  className="inline-flex items-center gap-2.5 font-display text-sm font-semibold text-white transition-colors hover:text-gold-300"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-gold-400" />
                  {site.whatsapp.display}
                </a>
                <p className="mt-1 pl-[1.65rem] text-xs text-white/40">WhatsApp & appels</p>
              </li>

              {email ? (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-gold-300"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4 text-gold-400" />
                    {email}
                  </a>
                </li>
              ) : null}

              {address ? (
                <li className="flex items-start gap-2.5 text-sm text-white/70">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {address}
                </li>
              ) : null}

              {hours ? (
                <li className="flex items-start gap-2.5 text-sm text-white/70">
                  <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {hours}
                </li>
              ) : null}
            </ul>

            {!hasExtraContact ? (
              <p className="mt-4 text-xs leading-relaxed text-white/40">
                L’e-mail, l’adresse et les horaires seront publiés ici dès qu’ils seront
                disponibles.
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} SABR MOBILITY. Tous droits réservés.</p>
          <p className="eyebrow text-[10px] text-white/50">{site.slogan}</p>
        </div>
      </div>

      {/* Watermark */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="display-hero -mb-[0.2em] whitespace-nowrap text-center text-[clamp(2rem,9.5vw,9.5rem)] text-white/[0.04]">
          SABR MOBILITY
        </p>
      </div>
    </footer>
  )
}
