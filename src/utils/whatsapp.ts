/** Fallback used when VITE_WHATSAPP_NUMBER is missing or invalid. */
const FALLBACK_NUMBER = '657066834'

/**
 * Keep digits only, and fall back to the default number when the value is unusable.
 * Both international numbers (country code first) and local numbers are accepted.
 */
export function normalizeWhatsAppNumber(
  value: string | undefined,
  fallback: string = FALLBACK_NUMBER,
): string {
  const digits = (value ?? '').replace(/\D/g, '')
  return digits.length >= 8 ? digits : fallback
}

/** Numbers of 10 digits or more are treated as international (country code included). */
function isInternationalNumber(number: string): boolean {
  return number.length >= 10
}

/**
 * Human readable phone number.
 * International numbers get the "+" and grouping, e.g. 971552616213 -> "+971 55 261 6213";
 * local numbers without country code are shown exactly as provided, e.g. "657066834".
 */
export function formatWhatsAppDisplay(number: string): string {
  if (number.length === 12 && number.startsWith('971')) {
    return `+971 ${number.slice(3, 5)} ${number.slice(5, 8)} ${number.slice(8, 12)}`
  }
  if (number.length === 10) {
    return `+${number.slice(0, 3)} ${number.slice(3, 6)} ${number.slice(6)}`
  }
  if (isInternationalNumber(number)) {
    return `+${number}`
  }
  return number
}

/** Ready to use `tel:` link — the "+" is only added for international numbers. */
export function buildTelHref(number: string): string {
  return isInternationalNumber(number) ? `tel:+${number}` : `tel:${number}`
}

/** Build a wa.me link with a pre-filled, URL-encoded message. */
export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export interface VehicleEnquiryTarget {
  brand: string
  model: string
  year: number
  category: string
}

/**
 * Message used by every "enquire about this vehicle" button.
 * `vehicle.category` is expected to be the French display label (see CATEGORY_LABELS).
 */
export function buildVehicleEnquiryMessage(vehicle: VehicleEnquiryTarget): string {
  return [
    'Bonjour SABR MOBILITY,',
    'Je suis intéressé(e) par la location du véhicule suivant :',
    `Véhicule : ${vehicle.brand} ${vehicle.model}`,
    `Année : ${vehicle.year}`,
    `Catégorie : ${vehicle.category}`,
    'Pourriez-vous m’indiquer le prix de location, la disponibilité et les conditions de location ?',
    'Merci.',
  ].join('\n')
}

/** Generic message used by non-vehicle calls to action. */
export function buildGeneralEnquiryMessage(topic?: string): string {
  if (topic) {
    return [
      'Bonjour SABR MOBILITY,',
      `Je souhaite obtenir plus d’informations concernant : ${topic}.`,
      'Pourriez-vous m’aider ?',
      'Merci.',
    ].join('\n')
  }

  return [
    'Bonjour SABR MOBILITY,',
    'Je souhaite obtenir plus d’informations sur votre service de location de voitures.',
    'Pourriez-vous m’indiquer les véhicules disponibles, les prix et les conditions de location ?',
    'Merci.',
  ].join('\n')
}
