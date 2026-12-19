import { MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button, type ButtonSize, type ButtonVariant } from '@/components/ui/Button'

interface WhatsAppButtonProps {
  /** Full wa.me link, usually built with getVehicleWhatsAppUrl / getGeneralWhatsAppUrl. */
  href: string
  children?: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  ariaLabel?: string
}

/** Opens WhatsApp in a new tab with a pre-filled message. */
export function WhatsAppButton({
  href,
  children = 'Réserver sur WhatsApp',
  variant = 'primary',
  size = 'md',
  className,
  ariaLabel,
}: WhatsAppButtonProps) {
  return (
    <Button
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      size={size}
      className={className}
      aria-label={ariaLabel}
    >
      <MessageCircle aria-hidden="true" className="h-[1.15em] w-[1.15em]" />
      {children}
    </Button>
  )
}
