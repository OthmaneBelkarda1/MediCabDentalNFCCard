import type { BusinessConfig } from '../config/types'

/**
 * vCard 3.0 generator — the most widely supported version
 * (iOS Contacts, Android Contacts, Outlook, Gmail).
 * Pure function: used in the browser and at build time (vite.config.ts).
 */
const escape = (value: string) =>
  value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\;')

/** Lines must be folded at 75 octets (RFC 2425). Fold on characters, keeping UTF-8 sequences intact. */
const fold = (line: string) => {
  const encoder = new TextEncoder()
  const out: string[] = []
  let current = ''
  let bytes = 0
  for (const char of line) {
    const size = encoder.encode(char).length
    const limit = out.length === 0 ? 75 : 74
    if (bytes + size > limit) {
      out.push(current)
      current = char
      bytes = size
    } else {
      current += char
      bytes += size
    }
  }
  out.push(current)
  return out.join('\r\n ')
}

export function buildVCard(config: BusinessConfig): string {
  const { profile, contact, company } = config
  const fullName = `${profile.firstName} ${profile.lastName}`
  const { street, city, country, postalCode = '' } = contact.address

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N;CHARSET=UTF-8:${escape(profile.lastName)};${escape(profile.firstName)};;;`,
    `FN;CHARSET=UTF-8:${escape(fullName)}`,
    `ORG;CHARSET=UTF-8:${escape(company.name)}`,
    `TITLE;CHARSET=UTF-8:${escape(profile.role)}`,
    `TEL;TYPE=CELL,VOICE,pref:${contact.phone}`,
    `EMAIL;TYPE=INTERNET,WORK,pref:${contact.email}`,
    `URL;TYPE=WORK:${contact.website}`,
    `ADR;TYPE=WORK;CHARSET=UTF-8:;;${escape(street)};${escape(city)};;${escape(postalCode)};${escape(country)}`,
    `NOTE;CHARSET=UTF-8:${escape(`${company.activity}. ${company.slogan}`)}`,
    'END:VCARD',
  ]
  return lines.map(fold).join('\r\n') + '\r\n'
}

export const vcardFileName = (config: BusinessConfig) =>
  `${config.profile.firstName}-${config.profile.lastName}-${config.company.name}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase() + '.vcf'
