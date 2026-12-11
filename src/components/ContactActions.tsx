import { Globe, Mail, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { m } from 'framer-motion'
import business from '../config/business'
import { mailLink, telLink, whatsappLink } from '../lib/links'
import { WhatsAppIcon } from './ui/icons'
import SaveContactButton from './SaveContactButton'
import { EASE } from './ui/Reveal'

interface Action {
  label: string
  href: string
  icon: ReactNode
  external?: boolean
  ariaLabel: string
}

export const quickActions = (): Action[] => {
  const { contact } = business
  return [
    { label: 'Appeler', href: telLink(contact.phone), icon: <Phone size={19} strokeWidth={1.8} />, ariaLabel: `Appeler le ${contact.phoneDisplay}` },
    { label: 'WhatsApp', href: whatsappLink(contact.whatsapp), icon: <WhatsAppIcon size={21} />, external: true, ariaLabel: 'Écrire sur WhatsApp' },
    { label: 'E-mail', href: mailLink(contact.email), icon: <Mail size={19} strokeWidth={1.8} />, ariaLabel: `Envoyer un e-mail à ${contact.email}` },
    { label: 'Site web', href: contact.website, icon: <Globe size={19} strokeWidth={1.8} />, external: true, ariaLabel: `Site web ${contact.websiteDisplay}` },
  ]
}

const initials = () =>
  `${business.profile.firstName[0] ?? ''}${business.profile.lastName[0] ?? ''}`.toUpperCase()

/** Profile + primary "save contact" CTA + quick actions. Shown in the hero, above the fold. */
export default function ContactActions({ delay = 0 }: { delay?: number }) {
  const { profile } = business
  return (
    <m.div
      id="contact-actions"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className="glass-dark glow-edge relative rounded-[28px] p-3"
    >
      <div className="flex items-center gap-3.5 px-2 pt-2 pb-4">
        {profile.photo ? (
          <img src={profile.photo} alt="" className="size-12 rounded-full object-cover ring-1 ring-white/20" />
        ) : (
          <span
            aria-hidden
            className="grid size-12 shrink-0 place-items-center rounded-full bg-[linear-gradient(145deg,var(--color-accent),var(--color-royal))] shadow-[0_0_20px_-4px_var(--color-accent)] font-display text-[15px] font-semibold tracking-wider text-white ring-1 ring-white/20"
          >
            {initials()}
          </span>
        )}
        <div className="min-w-0">
          <p className="font-display text-[17px] leading-tight font-semibold text-white">
            {profile.firstName} {profile.lastName}
          </p>
          <p className="mt-1 text-[12.5px] leading-snug text-white/60">{profile.role}</p>
        </div>
      </div>

      <SaveContactButton tone="dark" />

      <ul className="mt-3 grid grid-cols-4 gap-2">
        {quickActions().map((action) => (
          <li key={action.label}>
            <a
              href={action.href}
              aria-label={action.ariaLabel}
              {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group pressable flex h-[76px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-[linear-gradient(180deg,rgb(255_255_255/0.07),rgb(255_255_255/0.02))] text-white/90 hover:border-ice/40 hover:bg-white/[0.08] hover:shadow-[0_0_24px_-6px_var(--color-accent)]"
            >
              <span className="text-ice transition-transform duration-500 ease-[var(--ease-premium)] [filter:drop-shadow(0_0_6px_color-mix(in_srgb,var(--color-accent)_80%,transparent))] group-hover:-translate-y-0.5">
                {action.icon}
              </span>
              <span className="text-[11.5px] font-medium tracking-[0.01em]">{action.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </m.div>
  )
}
