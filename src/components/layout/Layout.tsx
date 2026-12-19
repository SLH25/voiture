import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useLocation, useOutlet } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { site } from '@/config/site'
import { getGeneralWhatsAppUrl } from '@/lib/booking'
import { pageFade } from '@/utils/motion'

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-gold-500 focus:px-5 focus:py-3 focus:font-display focus:text-[11px] focus:font-bold focus:uppercase focus:tracking-[0.16em] focus:text-midnight"
      >
        Aller au contenu
      </a>

      <Navbar />

      <main id="main" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            variants={pageFade}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Floating WhatsApp shortcut for mobile visitors */}
      <a
        href={getGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Discuter avec ${site.name} sur WhatsApp`}
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-midnight shadow-gold ring-1 ring-white/20 transition-colors duration-200 hover:bg-gold-400 active:bg-gold-600 lg:hidden"
      >
        <MessageCircle aria-hidden="true" className="h-6 w-6" />
      </a>
    </div>
  )
}
