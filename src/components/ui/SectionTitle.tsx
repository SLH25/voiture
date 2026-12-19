import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface SectionTitleProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  /** "light" = dark text for light sections, "dark" = white text for dark sections. */
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: SectionTitleProps) {
  const centered = align === 'center'

  return (
    <div className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <p
          className={cn(
            'flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em]',
            centered && 'justify-center',
            tone === 'dark' ? 'text-gold-300' : 'text-gold-700',
          )}
        >
          <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
          {eyebrow}
          {centered ? <span className="h-px w-6 bg-gold-500" aria-hidden="true" /> : null}
        </p>
      ) : null}

      <h2
        className={cn(
          'mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]',
          tone === 'dark' ? 'text-white' : 'text-navy-900',
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            tone === 'dark' ? 'text-slate-300' : 'text-slate-600',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
