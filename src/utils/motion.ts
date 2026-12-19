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

export const pageFade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.3, ease: easeOutSoft } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: easeOutExpo } },
}
