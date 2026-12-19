import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useState } from 'react'
import { cn } from '@/utils/cn'
import { easeOutSoft } from '@/utils/motion'

interface VehicleGalleryProps {
  images: string[]
  alt: string
}

const slideVariants = {
  enter: { opacity: 0, scale: 1.04 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.02 },
}

export function VehicleGallery({ images, alt }: VehicleGalleryProps) {
  const [index, setIndex] = useState(0)
  const count = images.length

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) {
        return
      }
      setIndex((next + count) % count)
    },
    [count],
  )

  if (count === 0) {
    return null
  }

  return (
    <div>
      <div
        role="group"
        aria-roledescription="carrousel"
        aria-label={`${alt} — galerie photos`}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            goTo(index + 1)
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            goTo(index - 1)
          }
        }}
        className="relative overflow-hidden bg-midnight"
      >
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
          <AnimatePresence initial={false}>
            <motion.img
              key={images[index]}
              src={images[index]}
              alt={`${alt} — photo ${index + 1} sur ${count}`}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: easeOutSoft }}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/50 via-transparent to-midnight/20"
          />
        </div>

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Photo précédente"
              className="absolute left-4 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/25 bg-midnight/30 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-midnight sm:left-5"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Photo suivante"
              className="absolute right-4 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/25 bg-midnight/30 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-midnight sm:right-5"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
            <p
              aria-live="polite"
              className="absolute bottom-4 left-4 font-display text-[11px] font-bold tracking-[0.24em] text-white/60 sm:bottom-5 sm:left-6"
            >
              <span className="text-white">{String(index + 1).padStart(2, '0')}</span>
              <span aria-hidden="true" className="mx-2 text-white/40">
                —
              </span>
              {String(count).padStart(2, '0')}
            </p>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
          {images.map((image, imageIndex) => {
            const active = imageIndex === index
            return (
              <li key={image}>
                <button
                  type="button"
                  onClick={() => goTo(imageIndex)}
                  aria-label={`Afficher la photo ${imageIndex + 1}`}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'relative block aspect-[3/2] w-full overflow-hidden bg-midnight transition-opacity duration-300',
                    active ? 'opacity-100' : 'opacity-45 hover:opacity-80',
                  )}
                >
                  <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gold-500 transition-transform duration-300',
                      active ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
