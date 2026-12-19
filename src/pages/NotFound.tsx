import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

export function NotFound() {
  usePageMeta({ title: `Page introuvable — ${site.name}` })

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-36 sm:pb-24 sm:pt-44">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 top-10 -z-10 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl"
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-7xl font-extrabold tracking-tight text-gold-400 sm:text-8xl">404</p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Cette page a pris un mauvais virage
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            La page que vous cherchez n’existe pas, ou le véhicule ne fait plus partie de la flotte.
            Parcourez nos véhicules ou envoyez-nous un message sur WhatsApp et nous vous orienterons.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/vehicules" size="lg" className="w-full sm:w-auto">
              Voir les véhicules
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
            <WhatsAppButton
              href={site.whatsapp.generalUrl}
              variant="outlineLight"
              size="lg"
              className="w-full sm:w-auto"
            >
              Discuter sur WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  )
}
