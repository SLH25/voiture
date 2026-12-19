import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useScrolled } from '@/hooks/useScrolled'
import { getGeneralWhatsAppUrl } from '@/lib/booking'
import { cn } from '@/utils/cn'
import { easeOutExpo } from '@/utils/motion'

const menuContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
}

const menuItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOutExpo } },
}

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
    <>
      <header
        aria-hidden={open || undefined}
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b text-white transition-[background-color,border-color] duration-500',
          scrolled
            ? 'border-white/10 bg-midnight/90 backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        {!scrolled ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-midnight/70 via-midnight/25 to-transparent"
          />
        ) : null}

        <div className="container-page flex h-[72px] items-center justify-between gap-4 lg:h-20">
          <Logo />

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
            {site.nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'group relative py-2 font-display text-[12px] font-bold uppercase tracking-[0.2em] transition-colors',
                    isActive ? 'text-white' : 'text-white/60 hover:text-white',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold-500 transition-transform duration-300',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={site.whatsapp.tel}
              className="hidden items-center gap-2 font-display text-[12px] font-bold tracking-[0.12em] text-white/80 transition-colors hover:text-white xl:inline-flex"
            >
              <Phone aria-hidden="true" className="h-4 w-4 text-gold-400" />
              {site.whatsapp.display}
            </a>

            <WhatsAppButton
              href={getGeneralWhatsAppUrl()}
              size="sm"
              className="hidden md:inline-flex"
            >
              Réserver sur WhatsApp
            </WhatsAppButton>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Ouvrir le menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-white hover:bg-white/10 lg:hidden"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOutExpo }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-midnight text-white lg:hidden"
          >
            <div className="container-page flex h-[72px] shrink-0 items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
                autoFocus
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <motion.nav
              aria-label="Navigation mobile"
              variants={menuContainer}
              initial="hidden"
              animate="visible"
              className="container-page flex flex-1 flex-col justify-center py-10"
            >
              <ul className="border-t border-white/10">
                {site.nav.map((item, index) => (
                  <motion.li key={item.to} variants={menuItem} className="border-b border-white/10">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-baseline gap-5 py-5 transition-colors',
                          isActive ? 'text-white' : 'text-white/55 hover:text-white',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            aria-hidden="true"
                            className={cn(
                              'font-display text-[11px] font-bold tracking-[0.24em]',
                              isActive ? 'text-gold-400' : 'text-white/30',
                            )}
                          >
                            0{index + 1}
                          </span>
                          <span className="display-hero text-3xl sm:text-4xl">{item.label}</span>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="ml-auto h-1.5 w-1.5 -translate-y-1 bg-gold-500"
                            />
                          ) : null}
                        </>
                      )}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>

            <motion.div
              variants={menuItem}
              initial="hidden"
              animate="visible"
              className="container-page shrink-0 pb-8"
            >
              <WhatsAppButton href={getGeneralWhatsAppUrl()} size="lg" className="w-full">
                Réserver sur WhatsApp
              </WhatsAppButton>
              <a
                href={site.whatsapp.tel}
                className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 border border-white/20 font-display text-[12px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                {site.whatsapp.display}
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
