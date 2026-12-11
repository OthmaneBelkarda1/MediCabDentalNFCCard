import { ArrowUpRight } from 'lucide-react'
import business from '../config/business'
import { whatsappLink } from '../lib/links'
import type { CategoryConfig } from '../config/types'
import CategoryVisual from './CategoryVisual'
import Reveal from './ui/Reveal'
import { WhatsAppIcon } from './ui/icons'

type Tone = 'dark' | 'light' | 'ice'

/** Layout recipe — spans for mobile (2 cols) and desktop (12 cols), and tile tone. */
const LAYOUT: { span: string; tone: Tone; size: 'lg' | 'sm' }[] = [
  { span: 'col-span-2 lg:col-span-7 lg:row-span-2', tone: 'dark', size: 'lg' },
  { span: 'col-span-1 lg:col-span-5', tone: 'light', size: 'sm' },
  { span: 'col-span-1 lg:col-span-5', tone: 'ice', size: 'sm' },
  { span: 'col-span-1 lg:col-span-6', tone: 'light', size: 'sm' },
  { span: 'col-span-1 lg:col-span-6', tone: 'dark', size: 'sm' },
]

const TONES: Record<Tone, { tile: string; visual: string; title: string; text: string; index: string; action: string }> = {
  dark: {
    tile: 'bg-[radial-gradient(120%_90%_at_85%_0%,color-mix(in_srgb,var(--color-royal)_70%,transparent),transparent_60%),linear-gradient(160deg,var(--color-navy),var(--color-midnight))] ring-ice/15 shadow-[inset_0_1px_0_rgba(127,211,248,0.18)]',
    visual: 'text-ice/85 [filter:drop-shadow(0_0_6px_color-mix(in_srgb,var(--color-accent)_55%,transparent))]',
    title: 'text-white',
    text: 'text-white/60',
    index: 'text-ice/60',
    action: 'bg-white/10 text-white ring-white/15 group-hover:bg-ice group-hover:text-navy',
  },
  light: {
    tile: 'bg-white ring-navy/[0.07]',
    visual: 'text-navy/70',
    title: 'text-navy',
    text: 'text-muted',
    index: 'text-accent',
    action: 'bg-pearl text-navy ring-navy/10 group-hover:bg-navy group-hover:text-white',
  },
  ice: {
    tile: 'bg-[linear-gradient(160deg,#eaf5fd,#d3e9f9)] ring-accent/15',
    visual: 'text-navy/70',
    title: 'text-navy',
    text: 'text-navy/60',
    index: 'text-accent',
    action: 'bg-white/80 text-navy ring-navy/10 group-hover:bg-navy group-hover:text-white',
  },
}

function Tile({ item, index }: { item: CategoryConfig; index: number }) {
  const layout = LAYOUT[index % LAYOUT.length]
  const tone = TONES[layout.tone]
  const large = layout.size === 'lg'
  return (
    <Reveal delay={(index % 3) * 0.07} className={layout.span}>
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-[26px] ring-1 transition-shadow duration-700 ease-[var(--ease-premium)] hover:shadow-[0_30px_60px_-30px_rgba(16,37,66,0.45)] ${tone.tile} ${
          large ? 'min-h-[340px] lg:min-h-[520px]' : 'min-h-[250px] lg:min-h-[250px]'
        }`}
      >
        <div className="relative flex-1 overflow-hidden">
          {item.image ? (
            <picture>
              {item.image.avif && <source srcSet={item.image.avif} type="image/avif" />}
              <img
                src={item.image.webp}
                alt={item.image.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.06]"
              />
            </picture>
          ) : (
            <CategoryVisual
              id={item.visual}
              className={`absolute inset-0 m-auto h-full w-full p-3 transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.07] ${
                large ? 'lg:p-10' : 'lg:p-5'
              } ${tone.visual}`}
            />
          )}
          <span className={`absolute top-4 left-4 font-display text-[11px] font-semibold tracking-[0.2em] ${tone.index}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className={`flex items-end justify-between gap-3 ${large ? 'p-6 lg:p-8' : 'p-4 lg:p-6'}`}>
          <div className="min-w-0">
            <h3
              className={`font-display font-semibold tracking-[-0.015em] text-balance ${tone.title} ${
                large ? 'text-[22px] leading-tight lg:text-[30px]' : 'text-[15px] leading-snug lg:text-[19px]'
              }`}
            >
              {item.title}
            </h3>
            <p className={`mt-1.5 text-[13px] leading-relaxed ${tone.text} ${large ? 'block lg:text-[15px]' : 'hidden lg:block'}`}>
              {item.description}
            </p>
          </div>
          <a
            href={whatsappLink(business.contact.whatsapp, item.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Demander des informations sur WhatsApp : ${item.title}`}
            className={`pressable grid size-10 shrink-0 place-items-center rounded-full ring-1 after:absolute after:-inset-1.5 after:content-[''] ${tone.action} ${
              large ? 'relative' : 'absolute top-3 right-3 lg:relative lg:top-auto lg:right-auto'
            }`}
          >
            {large ? <WhatsAppIcon size={18} /> : <ArrowUpRight size={17} strokeWidth={1.9} />}
          </a>
        </div>
      </article>
    </Reveal>
  )
}

export default function BentoServices() {
  const { categories } = business
  return (
    <section id="univers" aria-labelledby="univers-title" className="bg-pearl pb-24 lg:pb-32">
      <div className="container-x">
        <Reveal className="flex flex-col gap-5 border-t border-line pt-16 lg:flex-row lg:items-end lg:justify-between lg:pt-24">
          <div>
            <p className="eyebrow flex items-center gap-3 text-accent">
              <span className="h-px w-8 bg-accent/50" />
              {categories.items.length} univers
            </p>
            <h2 id="univers-title" className="mt-5 font-display text-[clamp(1.85rem,7.5vw,3rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-navy">
              {categories.title}
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-muted text-pretty">{categories.subtitle}</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-12 lg:gap-4">
          {categories.items.map((item, i) => (
            <Tile key={item.id} item={item} index={i} />
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-[12.5px] text-muted">
          <WhatsAppIcon size={15} className="text-accent" />
          Touchez une flèche pour demander des informations sur WhatsApp.
        </p>
      </div>
    </section>
  )
}
