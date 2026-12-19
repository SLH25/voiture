import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useScrolled } from '@/hooks/useScrolled'
import { getGeneralWhatsAppUrl } from '@/lib/booking'
import { cn } from '@/utils/cn'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(24)
  const { pathname } = useLocation()
  const [lastPathname, setLastPathname] = useState(pathname)

  useLockBodyScroll(open)

  // Close the mobile menu whenever the route changes (official "adjust state during render" pattern).
  if (lastPathname !== pathname) {
    setLastPathname(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) {
      return
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-800 text-white transition-shadow duration-300',
        scrolled && 'shadow-nav',
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                  'text-white/80 hover:bg-white/10 hover:text-white',
                  isActive && 'text-white',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
                    />
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.whatsapp.tel}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 xl:inline-flex"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            {site.whatsapp.display}
          </a>

          <WhatsAppButton href={getGeneralWhatsAppUrl()} size="sm" className="hidden md:inline-flex">
            Réserver sur WhatsApp
          </WhatsAppButton>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Menu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full px-4 pb-4 lg:hidden"
          >
            <nav
              aria-label="Navigation mobile"
              className="overflow-hidden rounded-3xl border border-white/10 bg-navy-900 p-3 shadow-card-hover"
            >
              <ul className="flex flex-col">
                {site.nav.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors',
                          isActive
                            ? 'bg-white/10 text-white'
                            : 'text-white/80 hover:bg-white/5 hover:text-white',
                        )
                      }
                    >
                      {item.label}
                      <ChevronRight aria-hidden="true" className="h-4 w-4 text-white/40" />
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-col gap-2 border-t border-white/10 p-1 pt-4">
                <WhatsAppButton href={getGeneralWhatsAppUrl()} className="w-full">
                  Réserver sur WhatsApp
                </WhatsAppButton>
                <a
                  href={site.whatsapp.tel}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  {site.whatsapp.display}
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
