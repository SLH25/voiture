import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { CATEGORY_PLURAL_LABELS, VEHICLE_CATEGORIES } from '@/data/vehicles'
import { getGeneralWhatsAppUrl } from '@/lib/booking'

const linkClass = 'text-sm text-slate-400 transition-colors hover:text-gold-300'

const currentYear = new Date().getFullYear()

export function Footer() {
  const { email, address, hours } = site.contact
  const hasExtraContact = Boolean(email || address || hours)

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-300">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-navy-700/40 blur-3xl"
      />

      <div className="container-page relative py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <img
              src="/logo/logo-trim.png"
              alt="SABR MOBILITY — Location • Gestion • Transport"
              width={446}
              height={200}
              loading="lazy"
              decoding="async"
              className="h-20 w-auto sm:h-24"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">{site.description}</p>
            <WhatsAppButton href={getGeneralWhatsAppUrl()} size="sm" className="mt-6">
              Réserver sur WhatsApp
            </WhatsAppButton>

            {site.social.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2">
                {site.social.map((profile) => (
                  <li key={profile.label}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center rounded-full border border-white/15 px-4 text-xs font-semibold text-slate-200 transition-colors hover:border-gold-400 hover:text-gold-300"
                    >
                      {profile.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Explorer</h2>
            <ul className="mt-4 space-y-2.5">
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
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Nos véhicules</h2>
            <ul className="mt-4 space-y-2.5">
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
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Contact</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={site.whatsapp.tel}
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-slate-200 transition-colors hover:text-gold-300"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-gold-400" />
                  {site.whatsapp.display}
                </a>
                <p className="mt-1 pl-[1.65rem] text-xs text-slate-500">WhatsApp & appels</p>
              </li>

              {email ? (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2.5 text-sm text-slate-300 transition-colors hover:text-gold-300"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4 text-gold-400" />
                    {email}
                  </a>
                </li>
              ) : null}

              {address ? (
                <li className="flex items-start gap-2.5 text-sm text-slate-300">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {address}
                </li>
              ) : null}

              {hours ? (
                <li className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {hours}
                </li>
              ) : null}
            </ul>

            {!hasExtraContact ? (
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                L’e-mail, l’adresse et les horaires seront publiés ici dès qu’ils seront
                disponibles.
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} SABR MOBILITY. Tous droits réservés.</p>
          <p className="font-semibold tracking-[0.12em] text-slate-400">{site.slogan}</p>
        </div>
      </div>
    </footer>
  )
}
