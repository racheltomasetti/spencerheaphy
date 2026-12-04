import type {CSSProperties} from 'react'

// The four paper cut-outs from the partnership deck's "in numbers" slide.
const SHAPES = {
  yellow:
    'M150 0H250C330 0 400 72 400 165C400 215 385 255 365 285C385 315 400 355 400 405C400 498 330 570 250 570H150C70 570 0 498 0 405C0 355 15 315 35 285C15 255 0 215 0 165C0 72 70 0 150 0Z',
  blue: 'M122 0H278L400 124V446L278 570H122L0 446V124Z',
  green: 'M18 0H382Q404 0 398 22L296 285L398 548Q404 570 382 570H18Q-4 570 2 548L104 285L2 22Q-4 0 18 0Z',
  pink: 'M110 0H160L200 48L240 0H290C355 0 400 55 400 120V235L358 285L400 335V450C400 515 355 570 290 570H240L200 522L160 570H110C45 570 0 515 0 450V335L42 285L0 235V120C0 55 45 0 110 0Z',
} as const

export function StatShape({
  swatch,
  value,
  label,
  index = 0,
}: {
  swatch: keyof typeof SHAPES
  value: string
  label: string
  index?: number
}) {
  return (
    <li
      data-kit=""
      className="kit-shape relative aspect-[400/570]"
      style={{'--kit-d': index} as CSSProperties}
    >
      <svg viewBox="0 0 400 570" aria-hidden className="absolute inset-0 h-full w-full">
        <defs>
          <pattern id={`swatch-${swatch}`} patternUnits="userSpaceOnUse" width="400" height="570">
            <image
              href={`/media-kit/swatch-${swatch}.jpg`}
              width="400"
              height="570"
              preserveAspectRatio="xMidYMid slice"
            />
          </pattern>
        </defs>
        <path d={SHAPES[swatch]} fill={`url(#swatch-${swatch})`} />
      </svg>
      <div className="@container absolute inset-0 flex flex-col items-center justify-between px-[8%] py-[18%] text-center text-black">
        <p data-kit-figure="" className="kit-figure font-serif leading-none font-medium tracking-wide">
          {value}
        </p>
        <p
          className={`kit-figure-label font-sans leading-[1.2] uppercase tracking-[0.08em] ${label.includes('\n') ? '' : 'max-w-[12ch]'}`}
        >
          {label.split('\n').map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </li>
  )
}
