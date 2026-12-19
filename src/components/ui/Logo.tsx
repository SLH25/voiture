import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

interface LogoProps {
  className?: string
}

/**
 * SABR MOBILITY logo.
 *
 * Uses the real brand asset: public/logo/logo-trim.png, cropped from
 * public/logo/logo.png (emblem + wordmark + slogan, 446×200).
 * The artwork is gold and silver/white, so it belongs on the blue navbar
 * and the navy footer only — never on a light background.
 */
export function Logo({ className }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="SABR MOBILITY — Accueil"
      className={cn('group inline-flex shrink-0 items-center', className)}
    >
      <img
        src="/logo/logo-trim.png"
        alt="SABR MOBILITY"
        width={446}
        height={200}
        className="h-11 w-auto transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-12 lg:h-14"
      />
    </Link>
  )
}
