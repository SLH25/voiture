import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface SectionTitleProps {
  /** Optional section index ("01", "02"…) rendered before the eyebrow label. */
  index?: string
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  /** "light" = dark text for light sections, "dark" = white text for dark sections. */
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionTitle({
  index,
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
      {eyebrow || index ? (
        <p
          className={cn(
            'eyebrow flex items-center gap-3',
            centered && 'justify-center',
            tone === 'dark' ? 'text-gold-300' : 'text-gold-700',
          )}
        >
          <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
          {index ? <span className="opacity-70">{index}</span> : null}
          {eyebrow ? <span>{eyebrow}</span> : null}
          {centered ? <span className="h-px w-8 bg-gold-500" aria-hidden="true" /> : null}
        </p>
      ) : null}

      <h2
        className={cn(
          'display-title mt-5 text-[clamp(2rem,4.2vw,3.5rem)]',
          tone === 'dark' ? 'text-white' : 'text-carbon',
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed sm:text-lg',
            tone === 'dark' ? 'text-white/65' : 'text-slate-600',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
