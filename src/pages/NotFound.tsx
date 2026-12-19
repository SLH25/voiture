import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

export function NotFound() {
  usePageMeta({ title: `Page introuvable — ${site.name}` })

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-midnight pb-20 pt-32 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(100%_120%_at_80%_0%,#17377E_0%,#0A1530_62%)]"
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-3xl text-center">
          <p
            aria-hidden="true"
            className="text-outline-gold display-hero text-[clamp(5rem,18vw,11rem)] font-extrabold leading-none"
          >
            404
          </p>
          <h1 className="display-hero mt-6 text-[clamp(1.9rem,4.6vw,3.4rem)] text-white">
            Cette page a pris un mauvais virage
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            La page que vous cherchez n’existe pas, ou le véhicule ne fait plus partie de la flotte.
            Parcourez nos véhicules ou envoyez-nous un message sur WhatsApp et nous vous orienterons.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
