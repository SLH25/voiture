import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export type BadgeVariant = 'gold' | 'navy' | 'outline' | 'light' | 'glass'

const variantClasses: Record<BadgeVariant, string> = {
  gold: 'bg-gold-500 text-navy-950',
  navy: 'bg-navy-800 text-white',
  outline: 'border border-navy-200 bg-white text-navy-800',
  light: 'bg-navy-50 text-navy-800',
  glass: 'bg-navy-950/60 text-white backdrop-blur',
}

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

export function Badge({ children, variant = 'gold', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase leading-none tracking-[0.14em]',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
