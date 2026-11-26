import { createElement } from 'react'
import { m } from 'motion/react'
import { Building2 } from 'lucide-react'
import CountUp from '@/components/motion/CountUp'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Section from '@/components/ui/Section'
import { about } from '@/data/about'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { getFigures } from '@/lib/about'
import { cx } from '@/lib/cx'
import { getIcon } from '@/lib/icons'
import { ease, viewport } from '@/lib/motion'

const copy = about.numbers
const LOCAL_ICONS = { Building2 }

// Columns per count: one per figure from 768px, a single column with dividers on phones.
const COLUMNS = {
  1: 'md:grid-cols-1 md:max-w-sm',
  2: 'md:grid-cols-2 md:max-w-3xl',
  3: 'md:grid-cols-3 md:max-w-5xl',
  4: 'md:grid-cols-4 md:max-w-6xl',
}

/**
 * By the numbers: one column per figure, divided by hairlines (no boxes). Each has a thin
 * Pulse Red icon, a large ink figure with a red "+", counted up from the data, and a muted
 * label. On phones the figures stack with dividers between them. One faint ECG line draws
 * once along the foot of the band, under the labels (static under reduced motion).
 */
export default function Numbers({ tone = 'surface' }) {
  const reduced = useReducedMotionSafe()
  const figures = getFigures()
  if (!figures.length) return null

  return (
    <Section
      tone={tone}
      spacing="none"
      aria-labelledby="numbers-heading"
      className="relative overflow-hidden pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <svg
        aria-hidden
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-4 h-20 w-full text-pulse-red/15 sm:bottom-6"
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
        className={cx(
          'relative mx-auto mt-10 grid max-w-sm grid-cols-1 divide-y divide-line md:divide-x md:divide-y-0 lg:mt-12',
          COLUMNS[Math.min(figures.length, 4)],
        )}
      >
        {figures.map((figure) => (
          <RevealItem
            key={figure.key}
            className="flex min-w-0 flex-col-reverse items-center px-6 py-8 text-center md:py-4 lg:px-10"
          >
            <dt className="mt-3 text-sm font-medium tracking-wide text-grey-600 sm:text-[0.9375rem]">
              {copy.labels[figure.key]}
            </dt>
            <dd className="flex flex-col items-center">
              {createElement(getIcon(figure.icon, LOCAL_ICONS), {
                'aria-hidden': true,
                size: 30,
                strokeWidth: 1.4,
                className: 'text-pulse-red',
              })}
              <span className="mt-4 font-display text-[clamp(3rem,2.2rem+3vw,4.75rem)] leading-none font-extrabold tracking-[-0.03em] text-ink">
                <CountUp
                  value={figure.value}
                  suffix={figure.suffix}
                  suffixClassName="text-pulse-red"
                />
              </span>
            </dd>
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  )
}
