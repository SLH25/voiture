import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useState } from 'react'
import { cn } from '@/utils/cn'

interface VehicleGalleryProps {
  images: string[]
  alt: string
}

const slideVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -48 : 48 }),
}

export function VehicleGallery({ images, alt }: VehicleGalleryProps) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const count = images.length

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) {
        return
      }
      const normalized = (next + count) % count
      setDirection(normalized >= index ? 1 : -1)
      setIndex(normalized)
    },
    [count, index],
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
        className="relative overflow-hidden rounded-[2rem] bg-navy-950 shadow-card-hover"
      >
        <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
          <AnimatePresence initial={false} custom={direction}>
            <motion.img
              key={images[index]}
              src={images[index]}
              alt={`${alt} — photo ${index + 1} sur ${count}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: 'easeOut' }}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-navy-950/15"
          />
        </div>

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Photo précédente"
              className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-card transition-colors hover:bg-white sm:left-4"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Photo suivante"
              className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-card transition-colors hover:bg-white sm:right-4"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
            <p
              aria-live="polite"
              className="absolute bottom-4 right-4 rounded-full bg-navy-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur"
            >
              {index + 1} / {count}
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
                    'block aspect-[4/3] w-full overflow-hidden rounded-2xl transition',
                    active
                      ? 'ring-2 ring-gold-500 ring-offset-2'
                      : 'opacity-70 hover:opacity-100',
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
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
