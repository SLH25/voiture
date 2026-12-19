import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export type BadgeVariant = 'gold' | 'navy' | 'outline' | 'light' | 'glass'

const variantClasses: Record<BadgeVariant, string> = {
  gold: 'border-gold-500 bg-gold-500 text-midnight',
  navy: 'border-navy-800 bg-navy-800 text-white',
  outline: 'border-slate-900/15 bg-transparent text-carbon',
  light: 'border-transparent bg-ivory text-carbon',
  glass: 'border-white/20 bg-midnight/50 text-white backdrop-blur',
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
        'inline-flex items-center gap-1.5 border px-2.5 py-1 font-display text-[10px] font-bold uppercase leading-none tracking-[0.18em]',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
