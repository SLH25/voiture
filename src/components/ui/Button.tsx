import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

export type ButtonVariant = 'primary' | 'navy' | 'outline' | 'ghost' | 'white' | 'outlineLight'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-display font-bold uppercase tracking-[0.16em] transition-colors duration-300 ease-out disabled:pointer-events-none disabled:opacity-60'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-gold-500 text-midnight hover:bg-gold-400 active:bg-gold-600',
  navy: 'bg-navy-800 text-white hover:bg-navy-700',
  outline: 'border border-carbon/20 text-carbon hover:border-carbon hover:bg-carbon hover:text-white',
  ghost: 'text-carbon hover:bg-carbon/5',
  white: 'bg-white text-midnight hover:bg-ivory',
  outlineLight: 'border border-white/30 text-white hover:border-white hover:bg-white/10',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[11px]',
  md: 'h-12 px-6 text-[12px]',
  lg: 'h-12 px-7 text-[12px] sm:h-14 sm:px-9 sm:text-[13px]',
}

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'className' | 'children' | 'type'
> & {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
  /** Internal route: renders a react-router <Link>. */
  to?: string
  /** External link or wa.me / tel link: renders an <a>. */
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  to,
  href,
  target,
  rel,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = cn(base, variantClasses[variant], sizeClasses[size], className)

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  if (href) {
    const anchorRel = rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)
    return (
      <a href={href} target={target} rel={anchorRel} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}
