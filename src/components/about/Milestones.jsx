import { useRef } from 'react'
import { m, useScroll, useSpring } from 'motion/react'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { about } from '@/data/about'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'

const copy = about.milestonesSection
const COL = 200 // viewBox units per milestone column

/** A flat trace through each column centre, with an ECG blip between consecutive years. */
function ecgPath(count) {
  let d = `M0 12H${COL / 2}`
  for (let i = 0; i < count - 1; i += 1) {
    const mid = COL / 2 + i * COL + COL / 2
    d += `H${mid - 18}l6-8 8 18 8-20 6 10H${COL / 2 + (i + 1) * COL}`
  }
  return `${d}H${count * COL}`
}

/** Scroll progress through the track, smoothed (1 under reduced motion: fully drawn). */
function useDrawProgress(ref, offset) {
  const { scrollYProgress } = useScroll({ target: ref, offset })
  return useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
}

/**
 * Desktop: a horizontal track, one column per year. An ECG line runs year to year and
 * draws with scroll progress (no pinning or scroll-jacking). More than six milestones
 * scroll sideways inside the track.
 */
function Track({ milestones, reduced }) {
  const ref = useRef(null)
  const progress = useDrawProgress(ref, ['start 85%', 'end 45%'])
  const count = milestones.length

  return (
    <div
      ref={ref}
      data-lenis-prevent-horizontal
      className="mt-14 hidden overflow-x-auto pb-2 lg:block [&::-webkit-scrollbar]:h-1.5"
    >
      <div className="relative" style={{ minWidth: count > 6 ? `${count * 13}rem` : undefined }}>
        <svg
          aria-hidden
          viewBox={`0 0 ${count * COL} 24`}
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-6 w-full"
          fill="none"
        >
          <path
            d={ecgPath(count)}
            stroke="var(--color-line)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <m.path
            d={ecgPath(count)}
            stroke="var(--color-pulse-red)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={reduced ? undefined : { pathLength: progress }}
          />
        </svg>
        <ol
          className="relative grid"
          style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
        >
          {milestones.map((item) => (
            <Reveal
              as="li"
              key={`${item.year}-${item.title}`}
              className="flex flex-col items-center px-4 text-center"
            >
              <span
                aria-hidden
                className="flex size-6 items-center justify-center rounded-full border-2 border-pulse-red bg-white"
              >
                <span className="size-2 rounded-full bg-pulse-red" />
              </span>
              <p className="mt-5 font-display text-h3 font-extrabold text-pulse-red tabular-nums">
                {item.year}
              </p>
              <p className="mt-2 font-display text-h4 font-bold text-ink">{item.title}</p>
              {item.text && <p className="mt-1.5 max-w-60 text-[0.9375rem]">{item.text}</p>}
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  )
}

/** Phones and tablets: a vertical list with a progress line that fills with scroll. */
function List({ milestones, reduced }) {
  const ref = useRef(null)
  const progress = useDrawProgress(ref, ['start 75%', 'end 60%'])
  return (
    <div ref={ref} className="relative mt-10 lg:hidden">
      <span
        aria-hidden
        className="absolute top-2 bottom-2 left-[11px] w-0.5 rounded-full bg-line"
      />
      <m.span
        aria-hidden
        className="absolute top-2 bottom-2 left-[11px] w-0.5 origin-top rounded-full bg-pulse-red"
        style={reduced ? undefined : { scaleY: progress }}
      />
      <ol className="space-y-10">
        {milestones.map((item) => (
          <Reveal as="li" key={`${item.year}-${item.title}`} className="relative pl-12">
            <span
              aria-hidden
              className="absolute top-1 left-0 flex size-6 items-center justify-center rounded-full border-2 border-pulse-red bg-white"
            >
              <span className="size-2 rounded-full bg-pulse-red" />
            </span>
            <p className="font-display text-sm font-extrabold tracking-wide text-pulse-red tabular-nums">
              {item.year}
            </p>
            <p className="mt-1 font-display text-h4 font-bold text-ink">{item.title}</p>
            {item.text && <p className="mt-1.5 max-w-lg">{item.text}</p>}
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

/** Milestones (about.story.milestones, oldest first). Not rendered while the list is empty. */
export default function Milestones({ tone = 'white' }) {
  const reduced = useReducedMotionSafe()
  const milestones = about.story.milestones
  if (!milestones.length) return null
  return (
    <Section tone={tone} aria-labelledby="milestones-heading">
      <Reveal className="max-w-2xl">
        <Eyebrow marker>{copy.eyebrow}</Eyebrow>
        <Heading id="milestones-heading" level={2} className="mt-3">
          {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
        </Heading>
      </Reveal>
      <Track milestones={milestones} reduced={reduced} />
      <List milestones={milestones} reduced={reduced} />
    </Section>
  )
}
