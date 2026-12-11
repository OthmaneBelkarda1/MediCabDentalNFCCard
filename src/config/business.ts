import type { BusinessConfig } from './types'

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MEDICAB DENTAL — client configuration
 *  All client data for this card lives here. See README.md › Personnalisation.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const business: BusinessConfig = {
  company: {
    name: 'MEDICAB DENTAL',
    activity: 'Matériel et fournitures dentaires et médicales',
    slogan: 'Votre partenaire pour un sourire de qualité.',
    eyebrow: 'Matériel & fournitures dentaires',
  },

  logo: {
    // Drop the official logo in /public/brand/ and set its path here, e.g.:
    // src: '/brand/medicab-logo.svg',
    // srcOnDark: '/brand/medicab-logo-white.svg',
    alt: 'MEDICAB DENTAL',
    wordmark: { primary: 'MEDICAB', secondary: 'DENTAL' },
  },

  profile: {
    firstName: 'Fatima Zahra',
    lastName: 'Kennouz',
    role: 'Responsable commerciale et administrative',
  },

  contact: {
    phone: '+212669880074',
    phoneDisplay: '+212 6 69 88 00 74',
    // ⚠️ WhatsApp number to be confirmed with the client before production.
    whatsapp: '212669880074',
    email: 'medicab.inter@gmail.com',
    website: 'https://www.medicabdental.ma',
    websiteDisplay: 'medicabdental.ma',
    address: {
      street: '71 Lot Château',
      city: 'Témara',
      country: 'Maroc',
    },
  },

  // Colours sampled (white-balanced) from the printed MEDICAB DENTAL card.
  theme: {
    midnight: '#030916',
    navy: '#0A1C3E',
    accent: '#2F8FD8',
    accentLight: '#7FD3F8',
    pearl: '#F4F7FB',
    royal: '#1D4FAE',
    ink: '#1C2340',
  },

  hero: {
    asset: 'tooth',
    poster: '/brand/tooth-poster.webp',
    posterSrcSet: '/brand/tooth-poster-640.webp 640w, /brand/tooth-poster.webp 920w',
    materialColor: '#F4EFE6',
  },

  about: {
    title: 'Le partenaire des professionnels de santé',
    text: 'MEDICAB DENTAL est spécialisée dans le matériel et les fournitures dentaires et médicales à destination des professionnels de santé.',
    highlights: [
      { value: '5', label: 'univers de produits' },
      { value: 'Dentaire', label: 'et médical' },
      { value: 'Témara', label: 'Maroc' },
    ],
  },

  categories: {
    title: 'Nos univers',
    subtitle:
      'Une offre structurée pour équiper et approvisionner les cabinets, cliniques et professionnels de santé.',
    items: [
      {
        id: 'consommables',
        title: 'Consommables dentaires',
        description: 'Les fournitures du quotidien pour la pratique au cabinet.',
        visual: 'consumables',
        whatsappMessage:
          'Bonjour, je souhaite obtenir des informations sur vos consommables dentaires.',
      },
      {
        id: 'instruments',
        title: 'Instruments et petits matériels',
        description: 'Instrumentation et petits matériels pour les soins.',
        visual: 'instruments',
        whatsappMessage:
          'Bonjour, je souhaite obtenir des informations sur vos instruments et petits matériels.',
      },
      {
        id: 'equipements',
        title: 'Équipements dentaires',
        description: 'Équipements pour l’aménagement et l’activité du cabinet.',
        visual: 'equipment',
        whatsappMessage:
          'Bonjour, je souhaite obtenir des informations sur vos équipements dentaires.',
      },
      {
        id: 'medical',
        title: 'Matériel médical',
        description: 'Matériel destiné aux professionnels de santé.',
        visual: 'medical',
        whatsappMessage:
          'Bonjour, je souhaite obtenir des informations sur votre matériel médical.',
      },
      {
        id: 'hygiene',
        title: 'Hygiène et stérilisation',
        description: 'Solutions pour l’hygiène et la stérilisation au cabinet.',
        visual: 'hygiene',
        whatsappMessage:
          'Bonjour, je souhaite obtenir des informations sur vos produits d’hygiène et de stérilisation.',
      },
    ],
  },

  quote: {
    title: 'Besoin d’un équipement ou d’un devis ?',
    text: 'Contactez-nous pour découvrir nos produits et obtenir une proposition adaptée à vos besoins.',
    cta: 'Demander un devis',
    whatsappMessage:
      'Bonjour, je souhaite obtenir un devis concernant vos équipements et fournitures dentaires.',
  },

  share: {
    // Final production URL (custom domain or *.vercel.app), e.g. 'https://carte.medicabdental.ma'.
    // Leave empty to always use the URL the page is opened from.
    canonicalUrl: '',
    title: 'MEDICAB DENTAL — Fatima Zahra Kennouz',
    text: 'Carte de visite digitale de MEDICAB DENTAL — matériel et fournitures dentaires et médicales.',
  },

  social: [],

  seo: {
    title: 'MEDICAB DENTAL — Fatima Zahra Kennouz · Carte de visite digitale',
    description:
      'MEDICAB DENTAL, matériel et fournitures dentaires et médicales à Témara. Contactez Fatima Zahra Kennouz, responsable commerciale et administrative.',
  },

  popcard: {
    showBranding: true,
    // Optional link for the Popcard mention, e.g. 'https://popcard.ma'.
    url: '',
  },
}

export default business
