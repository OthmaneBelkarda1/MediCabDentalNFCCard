import { ArrowRight, Phone } from 'lucide-react'
import business from '../config/business'
import { telLink, whatsappLink } from '../lib/links'
import Reveal from './ui/Reveal'
import { WhatsAppIcon } from './ui/icons'
import BrandMark from './ui/BrandMark'

export default function QuoteCTA() {
  const { quote, contact } = business
  return (
    <section id="devis" aria-labelledby="devis-title" className="bg-pearl px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="grain relative isolate overflow-hidden rounded-[34px] bg-[linear-gradient(155deg,var(--color-royal)_0%,var(--color-navy)_45%,var(--color-midnight)_100%)] text-white shadow-[0_40px_80px_-40px_color-mix(in_srgb,var(--color-royal)_80%,transparent)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 -right-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-accent)_38%,transparent),transparent)]" />
          <BrandMark tone="light" className="absolute -bottom-[8%] -left-[12%] h-[80%] w-auto opacity-[0.05]" />
          {/* Signature wave from the printed card */}
          <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[90px] w-full">
            <path d="M0 40 C 90 62 190 76 280 70 S 380 52 400 46 V80 H0 Z" fill="var(--color-accent)" opacity=".35" />
            <path d="M0 54 C 100 74 200 84 290 78 S 385 62 400 58 V80 H0 Z" fill="var(--color-royal)" opacity=".7" />
            <path d="M0 54 C 100 74 200 84 290 78 S 385 62 400 58" fill="none" stroke="var(--color-ice)" strokeOpacity=".6" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <div className="container-x relative py-20 lg:py-28">
          <Reveal className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3 text-ice/80">
              <span className="h-px w-8 bg-ice/40" />
              Devis
            </p>
            <h2 id="devis-title" className="mt-5 font-display text-[clamp(2rem,8.6vw,3.6rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-balance">
              {quote.title}
            </h2>
            <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-white/65 text-pretty">{quote.text}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink(contact.whatsapp, quote.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group pressable flex h-[60px] items-center justify-between gap-6 rounded-2xl bg-pearl pr-2.5 pl-5 font-display text-[16px] font-semibold text-navy shadow-[0_24px_50px_-20px_rgba(141,216,248,0.5)] hover:bg-white sm:min-w-[300px]"
            >
              <span className="flex items-center gap-3">
                <WhatsAppIcon size={20} className="text-accent max-[359px]:hidden" />
                {quote.cta}
              </span>
              <span className="grid size-10 place-items-center rounded-xl bg-navy text-white transition-transform duration-500 ease-[var(--ease-premium)] group-hover:translate-x-0.5">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
            <a
              href={telLink(contact.phone)}
              className="pressable flex h-[60px] items-center justify-center gap-2.5 rounded-2xl border border-white/12 px-6 text-[15px] font-medium text-white/85 hover:border-ice/40 hover:text-white"
            >
              <Phone size={17} strokeWidth={1.8} className="text-ice" />
              {contact.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
