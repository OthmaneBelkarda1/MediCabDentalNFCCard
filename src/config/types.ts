/**
 * Popcard — white-label configuration schema.
 *
 * Every piece of client-specific data lives in `business.ts` and follows this
 * shape. Components never hard-code client data: duplicate `business.ts`,
 * change the values, rebuild, and you have a new card.
 *
 * This file must stay free of browser APIs and asset imports: it is also
 * read at build time (see vite.config.ts) to generate `/contact.vcf`.
 */

/** Built-in illustrated visuals, used when a category has no photograph. */
export type CategoryVisualId =
  | 'consumables'
  | 'instruments'
  | 'equipment'
  | 'medical'
  | 'hygiene'
  | 'generic'

/** Built-in 3D hero objects. Add new ones in src/components/three/. */
export type HeroAssetId = 'tooth' | 'none'

export interface BrandTheme {
  /** Page background behind the hero (darkest tone). */
  midnight: string
  /** Secondary dark tone, used for dark sections and the card. */
  navy: string
  /** Primary accent. */
  accent: string
  /** Light accent, reflections and highlights. */
  accentLight: string
  /** Light section background. */
  pearl: string
  /** Deep saturated brand blue (e.g. the wave printed on the physical card). */
  royal: string
  /** Logo ink colour (used on light backgrounds). */
  ink: string
}

export interface LogoConfig {
  /**
   * Path (in /public) to the official logo file, e.g. "/brand/logo.svg".
   * Leave undefined to use the built-in typographic logo.
   */
  src?: string
  /** Version of the logo for dark backgrounds, if different. */
  srcOnDark?: string
  /** Text alternative. */
  alt: string
  /** Typographic logo, used when no `src` is provided. */
  wordmark: { primary: string; secondary: string }
}

export interface ProfileConfig {
  firstName: string
  lastName: string
  role: string
  /** Optional portrait in /public (WebP/AVIF recommended). */
  photo?: string
}

export interface ContactConfig {
  /** E.164 phone number used for calls, e.g. "+212669880074". */
  phone: string
  /** Human-friendly display version. */
  phoneDisplay: string
  /**
   * WhatsApp number, digits only with country code, no "+" (wa.me format).
   * ⚠️ Must be confirmed with the client before going to production.
   */
  whatsapp: string
  email: string
  website: string
  websiteDisplay: string
  address: {
    street: string
    city: string
    country: string
    /** Optional postal code — leave empty rather than guessing. */
    postalCode?: string
  }
}

export interface CategoryConfig {
  id: string
  title: string
  /** Short supporting line. Keep it factual, no invented claims. */
  description: string
  /** Built-in illustration used when `image` is not set. */
  visual: CategoryVisualId
  /**
   * Optional licensed photograph(s) in /public. Provide AVIF and/or WebP.
   * Example: { avif: "/images/consumables.avif", webp: "/images/consumables.webp", alt: "…" }
   */
  image?: { avif?: string; webp: string; alt: string }
  /** Prefilled WhatsApp message for the "Demander des informations" action. */
  whatsappMessage: string
}

export interface SocialLink {
  label: string
  url: string
  /** lucide-react icon name is not used to keep bundle small; pick from the built-in set. */
  icon: 'instagram' | 'facebook' | 'linkedin' | 'youtube' | 'tiktok' | 'link'
}

export interface BusinessConfig {
  company: {
    name: string
    /** One-line activity description. */
    activity: string
    slogan: string
    /** Short category line shown above the hero title. */
    eyebrow: string
  }
  logo: LogoConfig
  profile: ProfileConfig
  contact: ContactConfig
  theme: BrandTheme
  hero: {
    /** Which built-in 3D object to show. */
    asset: HeroAssetId
    /**
     * Static image shown instantly and used when WebGL is unavailable.
     * Should be a transparent WebP/PNG render of the 3D object.
     */
    poster: string
    /** Optional responsive variants, as an HTML srcset (e.g. "/a-640.webp 640w, /a.webp 920w"). */
    posterSrcSet?: string
    /** Material color of the 3D object. */
    materialColor: string
  }
  about: {
    title: string
    text: string
    /** Facts shown under the text. Only verified facts — never invent figures. */
    highlights: { label: string; value: string }[]
  }
  categories: {
    title: string
    subtitle: string
    items: CategoryConfig[]
  }
  quote: {
    title: string
    text: string
    cta: string
    whatsappMessage: string
  }
  share: {
    /**
     * Canonical public URL used for the QR code and sharing. When empty, the
     * URL the page was opened from is used (recommended on Vercel).
     */
    canonicalUrl: string
    title: string
    text: string
  }
  social: SocialLink[]
  seo: {
    title: string
    description: string
  }
  popcard: {
    /** Show the discreet "Powered by Popcard" mention in the footer. */
    showBranding: boolean
    /** Optional link. Empty string renders plain text. */
    url: string
  }
}
