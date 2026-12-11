import business from '../config/business'
import Reveal from './ui/Reveal'

export default function AboutSection() {
  const { about, company, hero } = business

  return (
    <section id="a-propos" aria-labelledby="about-title" className="relative bg-pearl py-20 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-accent">
              <span className="h-px w-8 bg-accent/50" />À propos
            </p>
            <h2 id="about-title" className="mt-5 font-display text-[clamp(1.85rem,7.5vw,3rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-navy text-balance">
              {about.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 text-[17px] leading-[1.7] text-muted text-pretty lg:text-[19px]">
              <strong className="font-semibold text-navy">{company.name}</strong>
              {about.text.replace(company.name, '')}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-10 grid grid-cols-3 border-t border-line">
              {about.highlights.map((h, i) => (
                <div key={h.label} className={`pt-5 pr-3 ${i > 0 ? 'border-l border-line pl-4' : ''}`}>
                  <dt className="sr-only">{h.label}</dt>
                  <dd className="font-display text-[clamp(1rem,4.4vw,1.4rem)] leading-tight font-semibold tracking-[-0.01em] text-navy">
                    {h.value}
                  </dd>
                  <dd className="mt-1.5 text-[12px] leading-snug text-muted">{h.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Studio shot of the 3D tooth on pearl */}
        <Reveal delay={0.1}>
          <div
            className="group relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[32px] bg-[radial-gradient(120%_80%_at_50%_15%,#ffffff_0%,#eef3f9_55%,#dfe8f2_100%)] shadow-[0_40px_80px_-40px_rgba(16,37,66,0.35)] ring-1 ring-navy/[0.06]"
          >
            <div aria-hidden className="absolute inset-x-8 bottom-[18%] h-10 rounded-[50%] bg-navy/20 blur-2xl" />
            <div aria-hidden className="absolute inset-6 rounded-[24px] border border-navy/[0.06]" />
            <img
              src={hero.poster}
              srcSet={hero.posterSrcSet}
              sizes="(min-width: 1024px) 380px, 80vw"
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 m-auto h-[86%] w-[86%] -rotate-6 object-contain transition-transform duration-[1.6s] ease-[var(--ease-premium)] [filter:drop-shadow(0_30px_30px_rgba(16,37,66,0.22))] group-hover:rotate-0 group-hover:scale-[1.03] motion-safe:animate-[float_8s_ease-in-out_infinite]"
            />
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
              <span className="eyebrow text-[10px] text-navy/60">{company.activity}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
