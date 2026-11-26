import { createElement, useRef, useState } from 'react'
import { Building2, UserRound } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { SliderArrow, SliderPositions } from '@/components/ui/SliderControls'
import { about } from '@/data/about'
import { useAutoAdvance } from '@/hooks/useAutoAdvance'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { getTestimonials } from '@/lib/testimonials'
import { cx } from '@/lib/cx'

const copy = about.testimonials
const slider = copy.slider

/** Role (ink) and sector (muted) beside a small icon avatar: a company or an individual. */
function Byline({ item, onSurface }) {
  return (
    <figcaption className="mt-8 flex flex-col items-center">
      <span aria-hidden className="h-px w-12 bg-line" />
      <span className="mt-6 flex items-center gap-3 text-left">
        <span
          aria-hidden
          className={cx(
            'inline-flex size-11 shrink-0 items-center justify-center rounded-full text-navy ring-1 ring-line',
            onSurface ? 'bg-white' : 'bg-surface',
          )}
        >
          {createElement(item.kind === 'individual' ? UserRound : Building2, {
            size: 20,
            strokeWidth: 1.6,
          })}
        </span>
        <span>
          <span className="block font-semibold text-ink">{item.name ?? item.role}</span>
          <span className="block text-sm text-grey-600">
            {[item.name ? item.role : null, item.sector].filter(Boolean).join(' · ')}
          </span>
        </span>
      </span>
    </figcaption>
  )
}

/** A faint, partly cut-off preview of the previous or next quote (desktop, decorative). */
function Preview({ item, side }) {
  return (
    <p
      aria-hidden
      className={cx(
        'pointer-events-none absolute top-10 hidden w-[22rem] font-display text-xl leading-snug font-semibold text-ink/15 select-none xl:block',
        '[mask-image:linear-gradient(to_bottom,#000_40%,transparent)]',
        side === 'left' ? 'left-0 -translate-x-[45%]' : 'right-0 translate-x-[45%]',
      )}
    >
      {item.quote}
    </p>
  )
}

/**
 * Testimonials: one large editorial quote at a time, centred, over an oversized faint red
 * quotation mark, with a hairline and a role / sector byline. Minimal arrows and position
 * lines below; faint previews of the neighbouring quotes at the sides from 1280px, cut off by
 * the section edge. Every quote sits in the same grid cell, so the block keeps the height of
 * the longest one (no layout shift); the active one cross-fades in with a 12px rise (an
 * instant swap under reduced motion). Autoplay every 7s via useAutoAdvance (loop gate,
 * site-wide pause, hover / focus / touch holds); manual moves are announced politely.
 * Real testimonials once there are three, else the demo samples (lib/about.js).
 */
export default function Testimonials({ tone = 'surface' }) {
  const reduced = useReducedMotionSafe()
  const items = getTestimonials()
  const count = items.length
  const root = useRef(null)
  const [index, setIndex] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const { cycle, holdAfterManual } = useAutoAdvance({
    root,
    group: 'testimonials',
    index,
    positions: count,
    advance: () => setIndex((i) => (i + 1) % count),
    autoplayMs: 7000,
    resumeMs: 10000,
  })
  if (!count) return null

  const go = (target) => {
    const next = (target + count) % count
    holdAfterManual()
    setIndex(next)
    setAnnouncement(slider.showing(next + 1, count))
  }
  const onSurface = tone === 'surface'

  return (
    <Section tone={tone} aria-labelledby="testimonials-heading" className="overflow-hidden">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow marker>{copy.eyebrow}</Eyebrow>
        <Heading id="testimonials-heading" level={2} className="mt-3">
          {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
        </Heading>
      </Reveal>

      <section
        ref={root}
        aria-roledescription="carousel"
        aria-label={slider.label}
        className="relative mt-12 lg:mt-16"
      >
        {count > 1 && (
          <>
            <Preview item={items[(index - 1 + count) % count]} side="left" />
            <Preview item={items[(index + 1) % count]} side="right" />
          </>
        )}

        <div className="relative mx-auto grid max-w-3xl">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-9 -left-1 font-display text-[7rem] leading-none font-extrabold text-pulse-red/10 select-none sm:-top-20 sm:-left-10 sm:text-[12rem]"
          >
            &ldquo;
          </span>
          {items.map((item, i) => {
            const active = i === index
            return (
              <figure
                key={`${item.role}-${item.sector}-${i}`}
                // WAI-ARIA carousel pattern: each quote is a group described as a "slide".
                // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!active}
                inert={!active}
                className={cx(
                  'relative col-start-1 row-start-1 text-center',
                  !reduced && 'transition-[opacity,translate] duration-500 ease-out',
                  active ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
                )}
              >
                <blockquote className="font-display text-[clamp(1.375rem,1.1rem+1vw,1.75rem)] leading-[1.4] font-semibold text-balance text-ink">
                  <p>{item.quote}</p>
                </blockquote>
                <Byline item={item} onSurface={onSurface} />
              </figure>
            )
          })}
        </div>

        {count > 1 && (
          <div className="mt-10 flex items-center justify-center gap-5">
            <SliderArrow
              direction="previous"
              label={slider.previous}
              onClick={() => go(index - 1)}
            />
            <SliderPositions
              positions={count}
              index={index}
              cycle={cycle}
              label={slider.positionsLabel}
              goToLabel={slider.goTo}
              onSelect={go}
            />
            <SliderArrow direction="next" label={slider.next} onClick={() => go(index + 1)} />
          </div>
        )}
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </section>
    </Section>
  )
}
