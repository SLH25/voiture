import { site } from '@/config/site'
import { CATEGORY_LABELS } from '@/data/vehicles'
import type { Vehicle } from '@/types/vehicle'
import {
  buildGeneralEnquiryMessage,
  buildVehicleEnquiryMessage,
  buildWhatsAppUrl,
} from '@/utils/whatsapp'

type VehicleEnquiryTarget = Pick<Vehicle, 'brand' | 'model' | 'year' | 'category'>

/** WhatsApp link pre-filled with the selected vehicle details. */
export function getVehicleWhatsAppUrl(vehicle: VehicleEnquiryTarget): string {
  return buildWhatsAppUrl(
    site.whatsapp.number,
    buildVehicleEnquiryMessage({ ...vehicle, category: CATEGORY_LABELS[vehicle.category] }),
  )
}

/** WhatsApp link for generic questions (optionally about a specific topic). */
export function getGeneralWhatsAppUrl(topic?: string): string {
  return buildWhatsAppUrl(site.whatsapp.number, buildGeneralEnquiryMessage(topic))
}
