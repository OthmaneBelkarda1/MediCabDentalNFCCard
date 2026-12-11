import { useId, type ReactNode } from 'react'
import type { CategoryVisualId } from '../config/types'

/**
 * Original line illustrations for the business categories, drawn in a
 * technical "blueprint" style. Colours follow `currentColor` and the brand
 * accent, so they work on dark and light tiles. Replace with licensed
 * photography via `image` in business.ts when available.
 */

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' } as const
const accent = 'var(--color-accent)'
const ice = 'var(--color-ice)'

function Consumables() {
  return (
    <g>
      {/* Cotton rolls */}
      {[
        { x: 26, y: 92, r: -8 },
        { x: 34, y: 70, r: -8 },
        { x: 42, y: 48, r: -8 },
      ].map((c, i) => (
        <g key={i} transform={`rotate(${c.r} ${c.x + 45} ${c.y + 9})`}>
          <rect x={c.x} y={c.y} width="90" height="19" rx="9.5" {...S} fill="currentColor" fillOpacity={0.04} />
          {[16, 30, 44, 58, 72].map((dx) => (
            <path key={dx} d={`M${c.x + dx} ${c.y + 4} q2 5.5 0 11`} {...S} strokeOpacity={0.35} />
          ))}
        </g>
      ))}
      {/* Anaesthetic cartridge */}
      <g transform="rotate(14 156 70)">
        <rect x="148" y="26" width="17" height="86" rx="5" {...S} fill={ice} fillOpacity={0.08} />
        <rect x="150.5" y="56" width="12" height="52" rx="3" fill={accent} fillOpacity={0.28} stroke="none" />
        <rect x="146" y="20" width="21" height="11" rx="2.5" {...S} fill="currentColor" fillOpacity={0.12} />
        <rect x="149" y="104" width="15" height="6" rx="1.5" fill={accent} fillOpacity={0.6} stroke="none" />
        <path d="M152 40v10" {...S} strokeOpacity={0.6} />
      </g>
      {/* Glove cuff hint */}
      <circle cx="150" cy="132" r="2" fill={accent} />
    </g>
  )
}

function Instruments() {
  const handle = (y: number) =>
    Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${70 + i * 6} ${y - 3.5}v7`} {...S} strokeOpacity={0.35} />)
  return (
    <g transform="rotate(-18 100 75)">
      {/* Mirror */}
      <g>
        <rect x="62" y="44" width="110" height="7" rx="3.5" {...S} />
        {handle(47.5)}
        <path d="M62 47.5H34" {...S} />
        <circle cx="22" cy="47.5" r="11" {...S} fill={ice} fillOpacity={0.14} />
        <circle cx="22" cy="47.5" r="7" {...S} strokeOpacity={0.4} />
      </g>
      {/* Explorer probe */}
      <g>
        <rect x="62" y="74" width="110" height="7" rx="3.5" {...S} />
        {handle(77.5)}
        <path d="M62 77.5H30c-8 0-12-5-10-10" {...S} />
        <path d="M172 77.5h14c6 0 8 4 6 8" {...S} />
      </g>
      {/* Tweezers */}
      <g>
        <path d="M172 104 L44 101 L20 106" {...S} />
        <path d="M172 112 L44 111 L20 108" {...S} />
        <circle cx="172" cy="108" r="4" fill={accent} fillOpacity={0.5} stroke="none" />
      </g>
    </g>
  )
}

function Equipment() {
  return (
    <g>
      {/* Light cone */}
      <path d="M128 34 L96 104 L170 104 L144 34 Z" fill={ice} fillOpacity={0.09} stroke="none" />
      {/* Lamp arm */}
      <path d="M182 8v14h-24l-10 8" {...S} />
      <ellipse cx="136" cy="34" rx="16" ry="6" {...S} fill="currentColor" fillOpacity={0.1} />
      <ellipse cx="136" cy="35" rx="8" ry="2.4" fill={ice} fillOpacity={0.9} stroke="none" />
      {/* Chair */}
      <path d="M30 70 c4-10 10-16 18-16 h10" {...S} />
      <rect x="20" y="62" width="16" height="9" rx="4.5" {...S} fill="currentColor" fillOpacity={0.06} />
      <path d="M58 54 L74 92 H150 c10 0 14 4 18 10" {...S} />
      <path d="M62 50 L80 90" {...S} strokeOpacity={0.35} />
      <path d="M74 98 H156" {...S} />
      <path d="M110 98 v22" {...S} />
      <rect x="84" y="120" width="52" height="6" rx="3" {...S} fill="currentColor" fillOpacity={0.08} />
      {/* Delivery unit */}
      <path d="M150 92 v-20 h18" {...S} strokeOpacity={0.6} />
      <rect x="166" y="66" width="18" height="10" rx="2" {...S} fill={accent} fillOpacity={0.25} />
    </g>
  )
}

function Medical() {
  return (
    <g>
      {/* ECG trace */}
      <path d="M6 112 H64 l6-12 8 26 9-44 9 40 5-10 H196" {...S} stroke={accent} strokeOpacity={0.75} />
      {/* Stethoscope */}
      <path d="M70 18 c-6 0-8 4-8 9 0 18 10 30 24 30 s24-12 24-30 c0-5-2-9-8-9" {...S} />
      <circle cx="70" cy="18" r="2.6" fill="currentColor" />
      <circle cx="102" cy="18" r="2.6" fill="currentColor" />
      <path d="M86 57 v18 c0 22 18 26 34 26 s30-8 30-28 v-6" {...S} />
      <circle cx="150" cy="56" r="13" {...S} fill={ice} fillOpacity={0.12} />
      <circle cx="150" cy="56" r="7.5" {...S} strokeOpacity={0.45} />
      <circle cx="150" cy="56" r="2" fill={accent} />
    </g>
  )
}

function Hygiene() {
  return (
    <g>
      {/* Autoclave */}
      <rect x="18" y="34" width="104" height="78" rx="10" {...S} fill="currentColor" fillOpacity={0.05} />
      <circle cx="58" cy="73" r="25" {...S} />
      <circle cx="58" cy="73" r="18" {...S} strokeOpacity={0.4} fill={ice} fillOpacity={0.1} />
      <path d="M44 73 h28" {...S} strokeOpacity={0.35} />
      <rect x="92" y="48" width="20" height="10" rx="2" fill={accent} fillOpacity={0.55} stroke="none" />
      {[64, 74, 84].map((y) => (
        <circle key={y} cx="102" cy={y} r="2.4" {...S} />
      ))}
      <path d="M26 112 v6 M114 112 v6" {...S} />
      {/* Sterilisation pouch */}
      <g transform="rotate(10 160 80)">
        <path d="M138 36 l5 -5 5 5 5 -5 5 5 5 -5 5 5 5 -5 4 5 V124 H138 Z" {...S} fill="currentColor" fillOpacity={0.04} />
        <rect x="144" y="46" width="30" height="4" rx="2" fill={accent} fillOpacity={0.6} stroke="none" />
        <rect x="144" y="54" width="20" height="4" rx="2" fill={ice} fillOpacity={0.7} stroke="none" />
        <path d="M150 112 L170 72" {...S} strokeOpacity={0.5} />
      </g>
      {/* Droplets */}
      <path d="M182 22 c4 6 6 9 6 12 a6 6 0 0 1 -12 0 c0-3 2-6 6-12z" {...S} fill={ice} fillOpacity={0.25} />
      <path d="M128 14 c2.5 4 4 6 4 8 a4 4 0 0 1 -8 0 c0-2 1.5-4 4-8z" {...S} />
    </g>
  )
}

const VISUALS: Record<CategoryVisualId, () => ReactNode> = {
  consumables: Consumables,
  instruments: Instruments,
  equipment: Equipment,
  medical: Medical,
  hygiene: Hygiene,
  generic: Consumables,
}

export default function CategoryVisual({ id, className = '' }: { id: CategoryVisualId; className?: string }) {
  const uid = useId().replace(/:/g, '')
  const Visual = VISUALS[id] ?? VISUALS.generic
  return (
    <svg viewBox="0 0 200 140" className={className} aria-hidden preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id={`dots-${uid}`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.6" fill="currentColor" fillOpacity="0.22" />
        </pattern>
        <radialGradient id={`fade-${uid}`} cx="50%" cy="50%" r="60%">
          <stop offset="0.4" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id={`mask-${uid}`}>
          <rect width="200" height="140" fill={`url(#fade-${uid})`} />
        </mask>
      </defs>
      <rect width="200" height="140" fill={`url(#dots-${uid})`} mask={`url(#mask-${uid})`} />
      <Visual />
    </svg>
  )
}
