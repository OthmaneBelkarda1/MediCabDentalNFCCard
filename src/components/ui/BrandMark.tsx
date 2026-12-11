import { useId } from 'react'

/**
 * MEDICAB DENTAL tooth mark, redrawn as vectors from the printed business card
 * (traced against the photo; navy/blue/swoosh overlap ≥ 0.85–0.97 IoU).
 *
 * tone="color" → original colours (navy + blue) for light backgrounds.
 * tone="light" → navy stroke reversed to white, brighter blues, for dark backgrounds.
 */
export default function BrandMark({
  tone = 'color',
  className = '',
  size,
}: {
  tone?: 'color' | 'light'
  className?: string
  /** Width in px (height follows the mark's ratio). Omit to size with CSS. */
  size?: number
}) {
  const uid = useId().replace(/:/g, '')
  const light = tone === 'light'
  const c = light ? LIGHT : COLOR
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      width={size}
      height={size ? Math.round(size * MARK_RATIO) : undefined}
      aria-hidden
    >
      <defs>
        <linearGradient id={`mdl-arm-${uid}`} gradientUnits="userSpaceOnUse" x1="502" y1="556" x2="468" y2="440">
          <stop offset="0" stopColor={c.blue} />
          <stop offset="0.55" stopColor={c.armMid} />
          <stop offset="1" stopColor={c.armEnd} />
        </linearGradient>
      </defs>
      <path fill={c.navy} d={NAVY_PATH} />
      <path fill={c.blue} d={BLUE_PATH} />
      <path fill={`url(#mdl-arm-${uid})`} d={ARM_PATH} />
      <path fill={c.swoosh} d={SWOOSH_PATH} />
    </svg>
  )
}

const COLOR = { navy: 'var(--color-brand-ink)', blue: '#2E86D1', armMid: '#5FAEE3', armEnd: '#9AD4F5', swoosh: '#3A95D8' }
const LIGHT = { navy: '#FFFFFF', blue: '#3B9BE6', armMid: '#79C3F1', armEnd: '#C4E8FC', swoosh: '#5AB3EE' }

export const MARK_VIEWBOX = '54 18 767 670'
export const MARK_RATIO = 670 / 767

// Filled outlines in the 900×720 trace space.
export const NAVY_PATH =
  'M523.0 159.0 C495.4 181.0 449.1 170.0 421.7 155.5 C346.0 112.0 283.0 65.0 198.0 117.0 C182.0 127.0 164.0 142.0 156.0 158.1 C148.4 176.3 140.6 195.0 140.1 215.0 C142.0 286.4 201.5 407.4 225.2 474.6 C240.0 510.0 266.0 556.0 282.0 577.0 C286.0 568.0 300.3 538.4 310.3 515.0 C329.2 470.7 350.6 413.6 392.8 386.3 C414.8 372.0 455.0 366.0 474.0 386.0 C480.5 392.5 485.5 396.5 482.0 399.5 C479.5 401.5 473.5 402.0 467.5 404.7 C437.2 423.0 412.4 446.7 398.6 480.3 C376.4 534.2 351.5 590.5 322.0 641.5 C309.0 662.0 285.0 683.0 259.5 668.5 C224.3 648.1 174.3 536.3 155.7 497.4 C109.9 401.2 33.6 262.2 67.3 153.5 C99.5 49.5 228.4 1.2 326.9 33.5 C397.1 56.5 372.1 66.7 523.0 159.0Z'
export const BLUE_PATH =
  'M459.0 79.5 C474.0 61.0 500.0 54.2 526.9 46.4 C555.4 38.1 588.5 23.1 619.2 22.4 C728.0 19.0 808.0 93.0 814.3 198.1 C829.5 318.0 759.0 420.0 704.0 520.0 C678.0 562.0 651.0 606.0 619.0 643.0 C604.0 659.0 589.0 678.0 563.0 682.5 C537.0 689.0 522.1 664.2 510.7 645.2 C485.1 602.5 475.5 545.5 464.1 497.5 C460.0 481.0 448.0 445.0 460.0 434.0 C474.0 422.0 494.0 443.0 501.9 454.8 C511.9 469.8 523.0 530.0 541.0 566.0 C548.0 579.0 552.0 590.0 559.0 593.0 C579.0 587.0 612.0 538.0 630.7 504.8 C680.3 418.4 740.5 321.0 736.1 217.0 C730.9 141.3 657.6 91.1 585.6 95.0 C538.0 99.0 498.0 133.0 459.0 79.5Z'
/** Inner arm of the blue stroke, overlaid with the fade-to-light gradient. */
export const ARM_PATH =
  'M510.7 645.2 C485.1 602.5 475.5 545.5 464.1 497.5 C460.0 481.0 448.0 445.0 460.0 434.0 C474.0 422.0 494.0 443.0 501.9 454.8 C511.9 469.8 523.0 530.0 541.0 566.0Z'
export const SWOOSH_PATH =
  'M196.0 360.0 C205.0 356.0 214.0 351.0 222.0 347.0 C230.0 343.0 237.0 337.0 245.0 334.0 C253.0 331.0 262.0 329.0 270.0 328.0 C278.0 327.0 287.0 328.5 295.0 330.5 C303.0 332.5 312.0 335.0 319.0 340.0 C326.0 345.0 333.0 352.0 338.0 360.0 C342.0 366.0 346.5 374.0 347.5 378.5 C348.5 383.0 346.5 385.5 342.5 385.0 C335.0 385.5 316.0 381.0 298.0 377.0 C290.0 375.5 281.0 374.0 272.0 372.0 C263.0 370.0 253.0 368.5 245.0 367.5 C237.0 366.5 230.0 365.0 222.0 364.0 C214.0 363.0 203.0 361.0 196.0 360.0Z'
