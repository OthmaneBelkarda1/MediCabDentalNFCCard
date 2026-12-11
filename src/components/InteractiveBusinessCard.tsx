import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { animate, m, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Globe, Mail, MapPin, Phone, Rotate3d } from 'lucide-react'
import business from '../config/business'
import { fullAddress } from '../lib/links'
import { getShareUrl } from '../lib/share'
import { useQrCode } from '../hooks/useQrCode'
import { useInView } from '../hooks/useInView'
import Logo from './ui/Logo'
import { NfcMark } from './ui/icons'
import BrandMark from './ui/BrandMark'
import Reveal from './ui/Reveal'

const EDGE_LAYERS = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5]
const MAX_TILT = 14

/** Front — a premium rendition of the printed MEDICAB DENTAL card. */
function CardFront() {
  const { profile, contact } = business
  const rows = [
    { icon: Phone, text: contact.phone },
    { icon: Mail, text: contact.email },
    { icon: Globe, text: contact.website.replace(/^https?:\/\//, '') },
  ]
  return (
    <div className="card-face absolute inset-0 overflow-hidden rounded-[18px] [border:1px_solid_transparent] [background:linear-gradient(155deg,#ffffff_0%,#f6f8fb_45%,#e9eef5_100%)_padding-box,linear-gradient(135deg,#ffffff,rgba(47,143,216,.35),#ffffff_60%,rgba(127,211,248,.6))_border-box]">
      {/* Pearlescent sheen */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_70%_at_85%_10%,rgba(127,211,248,.16),transparent_60%)]" />
      {/* Large watermark mark, as on the printed card */}
      <BrandMark tone="color" className="absolute -top-[6%] -right-[16%] h-[92%] w-auto opacity-[0.09] grayscale-[35%]" />

      {/* Card wave — light band over royal blue */}
      <svg aria-hidden viewBox="0 0 400 252" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="card-royal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--color-royal)" />
            <stop offset="1" stopColor="#12306f" />
          </linearGradient>
          <linearGradient id="card-sky" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--color-accent)" />
            <stop offset="1" stopColor="var(--color-ice)" />
          </linearGradient>
        </defs>
        <path d="M0 178 C 70 196 150 214 240 218 S 360 214 400 206 V252 H0 Z" fill="url(#card-sky)" opacity=".9" />
        <path d="M0 190 C 80 210 160 228 250 230 S 365 226 400 220 V252 H0 Z" fill="url(#card-royal)" />
        <path d="M0 190 C 80 210 160 228 250 230 S 365 226 400 220" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="0.8" />
      </svg>

      <div className="relative flex h-[80%] items-center">
        <div className="flex w-[43%] justify-center">
          <Logo tone="dark" layout="stacked" className="text-[clamp(0.95rem,4.6vw,1.3rem)] [&>svg]:h-[3.1em]" />
        </div>
        <div aria-hidden className="h-[72%] w-px bg-[linear-gradient(180deg,transparent,var(--color-accent),transparent)]" />
        <div className="min-w-0 flex-1 pr-[5%] pl-[5%]">
          <p className="font-logo text-[clamp(0.7rem,3.05vw,0.88rem)] leading-tight font-extrabold tracking-[0.01em] text-brand-ink uppercase">
            {profile.lastName} {profile.firstName}
          </p>
          <p className="mt-1 font-logo text-[clamp(0.55rem,2.35vw,0.68rem)] leading-snug font-semibold text-accent">{profile.role}</p>
          <ul className="mt-[7%] space-y-[0.4em] text-[clamp(0.55rem,2.35vw,0.7rem)] font-medium text-brand-ink">
            {rows.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-1.5">
                <span className="grid size-[1.6em] shrink-0 place-items-center rounded-full bg-brand-ink text-white">
                  <Icon size={9} strokeWidth={2.4} />
                </span>
                <span className="truncate">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <NfcMark size={20} className="absolute top-[7%] right-[5%] text-accent/70" />
    </div>
  )
}

/** Back — futuristic navy face: contact details, QR code, luminous edges. */
function CardBack({ qr }: { qr: string | null }) {
  const { contact, company } = business
  const rows = [
    { icon: Phone, text: contact.phoneDisplay },
    { icon: Mail, text: contact.email },
    { icon: Globe, text: contact.websiteDisplay },
    { icon: MapPin, text: fullAddress(business) },
  ]
  return (
    <div className="card-face absolute inset-0 overflow-hidden rounded-[18px] [transform:rotateY(180deg)] [border:1px_solid_transparent] [background:radial-gradient(110%_90%_at_100%_0%,color-mix(in_srgb,var(--color-royal)_70%,transparent),transparent_60%)_padding-box,linear-gradient(150deg,var(--color-navy)_0%,var(--color-midnight)_100%)_padding-box,linear-gradient(135deg,rgba(127,211,248,.8),rgba(255,255,255,.06)_40%,rgba(47,143,216,.6))_border-box]">
      <div aria-hidden className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(127,211,248,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(127,211,248,.6)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_80%_20%,black,transparent_75%)]" />
      <div className="relative flex h-full gap-[5%] p-[7%]">
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div className="flex items-center gap-2">
            <BrandMark tone="light" className="h-6 w-auto" />
            <span className="font-logo text-[10px] font-extrabold tracking-[0.04em] text-white">{company.name}</span>
          </div>
          <ul className="space-y-[0.4em] text-[clamp(0.56rem,2.45vw,0.72rem)] text-white/85">
            {rows.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon size={12} strokeWidth={2} className="shrink-0 text-ice [filter:drop-shadow(0_0_4px_var(--color-accent))]" />
                <span className="truncate">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex w-[30%] shrink-0 flex-col items-center justify-center gap-1.5">
          <div className="aspect-square w-full rounded-xl bg-white p-[9%] shadow-[0_0_24px_-4px_color-mix(in_srgb,var(--color-accent)_70%,transparent)]">
            {qr && <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: qr }} />}
          </div>
          <span className="text-[8px] font-semibold tracking-[0.22em] text-ice/80 uppercase">Scanner</span>
        </div>
      </div>
    </div>
  )
}

export default function InteractiveBusinessCard() {
  const [flipped, setFlipped] = useState(false)
  const reduced = useReducedMotion()
  const interacted = useRef(false)
  const section = useRef<HTMLElement>(null)
  const inView = useInView(section)
  const qr = useQrCode(getShareUrl())

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const flip = useMotionValue(0)
  const glareX = useMotionValue(30)
  const glareY = useMotionValue(20)

  const spring = { stiffness: 160, damping: 18, mass: 0.6 }
  const rx = useSpring(tiltX, spring)
  const ry = useSpring(tiltY, spring)
  const rotateY = useTransform(() => ry.get() + flip.get())
  const shadowX = useTransform(ry, (v) => -v * 1.4)
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,.28), rgba(255,255,255,0) 52%)`
  const sheenPos = useTransform(ry, [-MAX_TILT, MAX_TILT], ['0%', '100%'])
  const shadow = useMotionTemplate`${shadowX}px 34px 60px -22px rgba(4,10,24,.65)`

  useEffect(() => {
    const controls = animate(flip, flipped ? 180 : 0, { type: 'spring', stiffness: 70, damping: 14, mass: 0.9 })
    return () => controls.stop()
  }, [flipped, flip])

  // Idle sway on touch devices until the first interaction (no hover there).
  useEffect(() => {
    if (reduced || !inView || !window.matchMedia('(hover: none)').matches) return
    let raf = 0
    const start = performance.now()
    const loop = (now: number) => {
      if (interacted.current) return
      const t = (now - start) / 1000
      tiltY.set(Math.sin(t * 0.8) * 7)
      tiltX.set(Math.cos(t * 0.6) * 3)
      glareX.set(50 + Math.sin(t * 0.8) * 35)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [reduced, inView, tiltX, tiltY, glareX])

  const onMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    interacted.current = true
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    tiltY.set((px - 0.5) * 2 * MAX_TILT)
    tiltX.set(-(py - 0.5) * 2 * MAX_TILT * 0.8)
    glareX.set(px * 100)
    glareY.set(py * 100)
  }
  const reset = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <section ref={section} aria-labelledby="card-title" className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-midnight)_0%,var(--color-navy)_100%)] py-20 text-white lg:py-28">
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-royal)_45%,transparent),color-mix(in_srgb,var(--color-accent)_12%,transparent)_55%,transparent)]" />
      <div className="container-x relative">
        <Reveal className="text-center">
          <p className="eyebrow text-ice/70">Carte de visite</p>
          <h2 id="card-title" className="mx-auto mt-3 max-w-md font-display text-[clamp(1.7rem,7vw,2.6rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
            Toutes les coordonnées, en un geste.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 w-full max-w-[400px] [perspective:1300px]">
          <button
            type="button"
            onClick={() => {
              interacted.current = true
              setFlipped((f) => !f)
            }}
            onPointerMove={onMove}
            onPointerLeave={reset}
            onPointerCancel={reset}
            onPointerUp={(e) => e.pointerType !== 'mouse' && reset()}
            aria-pressed={flipped}
            className="block w-full text-left touch-pan-y [-webkit-tap-highlight-color:transparent] focus-visible:outline-offset-8"
          >
            <span className="sr-only">{flipped ? 'Afficher le recto de la carte. ' : 'Retourner la carte pour afficher les coordonnées. '}</span>
            <m.div
              style={{ rotateX: rx, rotateY, boxShadow: shadow }}
              className="relative aspect-[85.6/54] w-full rounded-[18px] [transform-style:preserve-3d]"
            >
              {/* Thickness: stacked edge layers */}
              {EDGE_LAYERS.map((z) => (
                <div
                  key={z}
                  aria-hidden
                  className="absolute inset-0 rounded-[18px] bg-[linear-gradient(90deg,#c9d6e8,#9fb3cf)]"
                  style={{ transform: `translateZ(${z}px)` }}
                />
              ))}
              <div className="absolute inset-0 [transform-style:preserve-3d] [transform:translateZ(2px)]">
                <CardFront />
                <m.div
                  aria-hidden
                  className="card-face pointer-events-none absolute inset-0 rounded-[18px] mix-blend-soft-light"
                  style={{ background: glare }}
                />
                <m.div
                  aria-hidden
                  className="card-face pointer-events-none absolute inset-0 rounded-[18px] opacity-40 [background-image:linear-gradient(115deg,transparent_35%,rgba(141,216,248,.35)_48%,transparent_60%)] [background-size:250%_100%]"
                  style={{ backgroundPositionX: sheenPos }}
                />
              </div>
              <div className="absolute inset-0 [transform-style:preserve-3d] [transform:translateZ(-2px)]">
                <CardBack qr={qr} />
              </div>
            </m.div>
          </button>
        </Reveal>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-[13px] text-white/55" aria-live="polite">
          <Rotate3d size={15} strokeWidth={1.7} className="text-ice/70" />
          {flipped ? 'Touchez à nouveau pour revenir au recto.' : 'Touchez la carte pour découvrir les coordonnées.'}
        </p>
      </div>
    </section>
  )
}
