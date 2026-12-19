import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export interface Crumb {
  label: string
  to?: string
}

interface PageHeroProps {
  eyebrow?: string
  title: string
  description?: ReactNode
  crumbs?: Crumb[]
  /** Optional background image (path relative to /public). */
  image?: string
  children?: ReactNode
}

/** Cinematic midnight header used at the top of every inner page. */
export function PageHero({ eyebrow, title, description, crumbs, image, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-midnight pb-16 pt-32 text-white sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(110%_130%_at_82%_0%,#17377E_0%,#0A1530_58%)]"
      />
      {image ? (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 via-40% to-midnight/30"
          />
        </>
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-midnight/80 to-transparent"
      />

      <div className="container-page relative">
        {crumbs && crumbs.length > 0 ? (
          <nav aria-label="Fil d’Ariane">
            <ol className="flex flex-wrap items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                  {index > 0 ? (
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-white/25" />
                  ) : null}
                  {crumb.to ? (
                    <Link to={crumb.to} className="transition-colors hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white/80">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="mt-10 max-w-4xl">
          {eyebrow ? (
            <p className="eyebrow flex items-center gap-3 text-gold-300">
              <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
              {eyebrow}
            </p>
          ) : null}
          <h1 className="display-hero mt-6 text-[clamp(2.1rem,4.9vw,4.1rem)] text-white">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>

      <p
        aria-hidden="true"
        className="eyebrow absolute right-0 top-1/2 hidden -translate-y-1/2 text-white/20 xl:block [writing-mode:vertical-rl]"
      >
        SABR MOBILITY — Location • Gestion • Transport
      </p>
    </section>
  )
}
