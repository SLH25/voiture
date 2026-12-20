import {
  buildGeneralEnquiryMessage,
  buildTelHref,
  buildWhatsAppUrl,
  formatWhatsAppDisplay,
  normalizeWhatsAppNumber,
} from '@/utils/whatsapp'

export interface NavItem {
  label: string
  to: string
}

export interface SocialProfile {
  label: string
  href: string
}

export interface SiteConfig {
  name: string
  shortName: string
  slogan: string
  tagline: string
  description: string
  priceLabel: string
  whatsapp: {
    /** Digits only (used in wa.me links). Local numbers are used as-is, e.g. "657066834". */
    number: string
    /** Formatted for display — international numbers get "+", local numbers are shown as-is. */
    display: string
    /** Ready to use tel: link. */
    tel: string
    /** Generic "more information" WhatsApp link. */
    generalUrl: string
  }
  /** Intentionally null until the owner provides them — the UI hides empty fields. */
  contact: {
    email: string | null
    address: string | null
    hours: string | null
  }
  /** Empty until real profiles are provided — the UI hides empty lists. */
  social: SocialProfile[]
  nav: NavItem[]
}

const whatsappNumber = normalizeWhatsAppNumber(import.meta.env.VITE_WHATSAPP_NUMBER)

export const site: SiteConfig = {
  name: 'SABR MOBILITY',
  shortName: 'SABR',
  slogan: 'Location • Gestion • Transport',
  tagline:
    'Location de voitures, navettes aéroport, déplacements officiels avec escorte et événements — réservation directe sur WhatsApp.',
  description:
    'SABR MOBILITY — Location • Gestion • Transport. Location de voitures, navettes aéroport ↔ domicile, déplacements d’autorités et de personnalités avec sécurité et escorte, et location de véhicules pour événements. Réservation sur WhatsApp.',
  priceLabel: 'Prix sur demande',
  whatsapp: {
    number: whatsappNumber,
    display: formatWhatsAppDisplay(whatsappNumber),
    tel: buildTelHref(whatsappNumber),
    generalUrl: buildWhatsAppUrl(whatsappNumber, buildGeneralEnquiryMessage()),
  },
  contact: {
    email: null,
    address: null,
    hours: null,
  },
  social: [],
  nav: [
    { label: 'Accueil', to: '/' },
    { label: 'Véhicules', to: '/vehicules' },
    { label: 'À propos', to: '/a-propos' },
    { label: 'Contact', to: '/contact' },
  ],
}
