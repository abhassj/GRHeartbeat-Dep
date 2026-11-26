import { m } from 'motion/react'
import CountUp from '@/components/motion/CountUp'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Section from '@/components/ui/Section'
import { about } from '@/data/about'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { getFigures } from '@/lib/about'
import { cx } from '@/lib/cx'
import { ease, viewport } from '@/lib/motion'

const copy = about.numbers

// Grid per count, so two figures sit centred as a pair and four wrap 2 × 2 on phones.
const GRIDS = {
  1: 'max-w-sm grid-cols-1',
  2: 'max-w-3xl grid-cols-2 divide-x divide-line',
  3: 'max-w-5xl grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0',
  4: 'max-w-6xl grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-line',
}

/**
 * By the numbers: big figures divided by hairlines (no boxes), counted up from the data,
 * over one faint ECG line that draws once when the band comes into view (static under
 * reduced motion).
 */
export default function Numbers({ tone = 'surface' }) {
  const reduced = useReducedMotionSafe()
  const figures = getFigures()
  if (!figures.length) return null

  return (
    <Section
      tone={tone}
      spacing="compact"
      aria-labelledby="numbers-heading"
      className="relative overflow-hidden"
    >
      <svg
        aria-hidden
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-28 w-full -translate-y-1/2 text-pulse-red/15"
        fill="none"
      >
        <m.path
          d="M0 60H572l10-22 14 48 16-60 16 34H1200"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5, margin: viewport.margin }}
          transition={{ duration: 2, ease: ease.inOut }}
        />
      </svg>

      <h2
        id="numbers-heading"
        className="relative text-center font-display text-eyebrow font-bold tracking-[0.12em] text-navy uppercase"
      >
        {copy.heading}
      </h2>
      <RevealStagger
        as="dl"
        className={cx('relative mx-auto mt-10 grid', GRIDS[Math.min(figures.length, 4)])}
      >
        {figures.map((figure) => (
          <RevealItem
            key={figure.key}
            className="flex min-w-0 flex-col-reverse items-center px-4 py-2 text-center sm:px-8"
          >
            <dt className="mt-3 max-w-48 text-sm leading-snug font-medium text-grey-600">
              {copy.labels[figure.key]}
            </dt>
            <dd className="font-display text-[clamp(3rem,2rem+4vw,5.5rem)] leading-none font-extrabold tracking-[-0.03em] text-ink">
              <CountUp value={figure.value} suffix={figure.suffix} />
            </dd>
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  )
}
