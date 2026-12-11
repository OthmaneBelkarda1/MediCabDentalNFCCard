import type { BusinessConfig } from '../config/types'

export const telLink = (phone: string) => `tel:${phone}`
export const mailLink = (email: string, subject?: string) =>
  `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
export const whatsappLink = (number: string, message?: string) =>
  `https://wa.me/${number.replace(/\D/g, '')}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const fullAddress = (config: BusinessConfig) => {
  const { street, city, country, postalCode } = config.contact.address
  return [street, [postalCode, city].filter(Boolean).join(' '), country].filter(Boolean).join(', ')
}

/** Google Maps directions from the user's position to the address (no invented coordinates). */
export const directionsLink = (config: BusinessConfig) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${config.company.name}, ${fullAddress(config)}`,
  )}`
