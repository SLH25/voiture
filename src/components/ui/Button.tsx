import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

export type ButtonVariant = 'primary' | 'navy' | 'outline' | 'ghost' | 'white' | 'outlineLight'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition duration-200 ease-out disabled:pointer-events-none disabled:opacity-60'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gold-500 text-navy-950 shadow-gold hover:-translate-y-0.5 hover:bg-gold-400 active:translate-y-0',
  navy: 'bg-navy-800 text-white hover:-translate-y-0.5 hover:bg-navy-700 active:translate-y-0',
  outline: 'border border-navy-200 bg-white text-navy-900 hover:border-navy-800 hover:bg-navy-50',
  ghost: 'text-navy-900 hover:bg-navy-50',
  white: 'bg-white text-navy-900 hover:-translate-y-0.5 hover:bg-navy-50 active:translate-y-0',
  outlineLight: 'border border-white/35 text-white hover:border-white hover:bg-white/10',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px] sm:h-[3.25rem] sm:px-8 sm:text-base',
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
