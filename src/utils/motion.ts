import { cubicBezier } from 'framer-motion'

/** Expressive ease-out curve shared by the reveal animations. */
export const easeOutExpo = cubicBezier(0.16, 1, 0.3, 1)

/** Softer ease used for page level fades. */
export const easeOutSoft = cubicBezier(0.22, 1, 0.36, 1)

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: easeOutSoft } },
}

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

/** Hero headline lines revealed from behind a mask (wrap each line in overflow-hidden). */
export const heroLine = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.95, ease: easeOutExpo } },
}

export const heroStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
}

/** Soft fade + rise used for the hero supporting copy and CTAs. */
export const heroFade = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo } },
}

/** Cinematic image entrance: slight zoom-out combined with a fade. */
export const imageReveal = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: easeOutExpo } },
}

export const pageFade = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: easeOutSoft } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: easeOutExpo } },
}
