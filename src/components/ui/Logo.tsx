import business from '../../config/business'
import BrandMark from './BrandMark'

interface LogoProps {
  /** light = for dark backgrounds, dark = for light backgrounds. */
  tone?: 'light' | 'dark'
  className?: string
  size?: 'sm' | 'md'
  /** horizontal (header) or stacked (as printed on the card). */
  layout?: 'horizontal' | 'stacked'
  /** Show the activity line under the stacked logo. */
  tagline?: boolean
}

/**
 * Official MEDICAB DENTAL logo: tooth mark + Montserrat wordmark, as on the
 * printed card. If an official file is configured (business.logo.src), it wins.
 */
export default function Logo({ tone = 'light', className = '', size = 'md', layout = 'horizontal', tagline = false }: LogoProps) {
  const { logo, company } = business
  const src = tone === 'light' ? (logo.srcOnDark ?? logo.src) : logo.src
  if (src) {
    return <img src={src} alt={logo.alt} className={`${size === 'sm' ? 'h-7' : 'h-9'} w-auto ${className}`} />
  }
  const light = tone === 'light'
  const primary = light ? 'text-white' : 'text-brand-ink'
  const secondary = light ? 'text-ice' : 'text-accent'

  if (layout === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center text-center ${className}`} role="img" aria-label={logo.alt}>
        <BrandMark tone={light ? 'light' : 'color'} className="h-[38%] w-auto" />
        <span className={`mt-[6%] font-logo text-[1em] leading-none font-extrabold tracking-[0.01em] ${primary}`}>
          {logo.wordmark.primary}
        </span>
        <span className={`mt-[0.3em] pl-[0.5em] font-logo text-[0.5em] leading-none font-bold tracking-[0.5em] ${secondary}`}>
          {logo.wordmark.secondary}
        </span>
        <span aria-hidden className="mt-[0.55em] h-[0.09em] w-[2.3em] rounded-full bg-accent" />
        {tagline && (
          <span className={`mt-[0.5em] max-w-[11em] text-[0.3em] leading-snug ${light ? 'text-white/70' : 'text-ink/80'}`}>
            {company.activity}
          </span>
        )}
      </span>
    )
  }

  const mark = size === 'sm' ? 'h-7' : 'h-9'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} role="img" aria-label={logo.alt}>
      <BrandMark tone={light ? 'light' : 'color'} className={`${mark} w-auto`} />
      <span className="flex flex-col leading-none">
        <span className={`font-logo font-extrabold tracking-[0.02em] ${size === 'sm' ? 'text-[14px]' : 'text-[17px]'} ${primary}`}>
          {logo.wordmark.primary}
        </span>
        <span
          className={`mt-[3px] font-logo font-bold tracking-[0.47em] ${size === 'sm' ? 'text-[7.5px]' : 'text-[8.8px]'} ${secondary}`}
        >
          {logo.wordmark.secondary}
        </span>
      </span>
    </span>
  )
}
