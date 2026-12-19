import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/utils/cn'

interface ParallaxImageProps {
  src: string
  alt: string
  /** Size the frame (e.g. `aspect-[4/3] w-full`). The image fills it with object-cover. */
  className?: string
  /** Vertical drift as a percentage of the frame height (disabled when reduced motion is on). */
  strength?: number
  priority?: boolean
}

/**
 * Image frame with a subtle scroll-linked parallax drift.
 * The picture is scaled up just enough to cover the frame while it moves,
 * and falls back to a static cover image when the visitor prefers reduced motion.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  strength = 6,
  priority = false,
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

  return (
    <div ref={frameRef} className={cn('relative overflow-hidden bg-navy-950', className)}>
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        style={reduceMotion ? undefined : { y, scale: 1 + (strength * 2) / 100 + 0.02 }}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  )
}
