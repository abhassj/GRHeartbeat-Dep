import { Quote } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { SliderArrow, SliderPositions } from '@/components/ui/SliderControls'
import { about } from '@/data/about'
import { useSnapSlider } from '@/hooks/useSnapSlider'

const copy = about.testimonials
const slider = copy.slider

function TestimonialCard({ item }) {
  const byline = [item.role, item.company].filter(Boolean).join(', ')
  return (
    <figure className="flex h-full flex-col rounded-card border border-line bg-white p-7 shadow-card sm:p-8">
      <Quote aria-hidden size={28} strokeWidth={1.5} className="text-pulse-red" />
      <blockquote className="mt-5 flex-1 text-[1.0625rem] leading-relaxed text-ink">
        <p>{item.quote}</p>
      </blockquote>
      <figcaption className="mt-7 border-t border-line pt-5">
        <span className="block font-bold text-ink">{item.name}</span>
        {byline && <span className="mt-0.5 block text-sm text-grey-600">{byline}</span>}
      </figcaption>
    </figure>
  )
}

/**
 * What clients say: a slow auto-slider (one card per step every 7s; 2 visible from 768px,
 * 3 from 1024px), on the shared slider mechanics (hooks/useSnapSlider.js). Shown only once
 * there are at least three testimonials.
 */
export default function Testimonials({ tone = 'surface' }) {
  const items = copy.items
  const count = items.length
  const { root, track, trackId, index, positions, goTo, onWheel, cycle, announcement } =
    useSnapSlider({
      count,
      group: 'testimonials',
      autoplayMs: 7000,
      resumeMs: 10000,
      announce: slider.showing,
    })
  if (count < copy.min) return null

  return (
    <Section tone={tone} aria-labelledby="testimonials-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal className="max-w-2xl">
          <Eyebrow marker>{copy.eyebrow}</Eyebrow>
          <Heading id="testimonials-heading" level={2} className="mt-3">
            {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
          </Heading>
        </Reveal>
        {positions > 1 && (
          <div className="flex gap-2">
            <SliderArrow
              direction="previous"
              label={slider.previous}
              controls={trackId}
              onClick={() => goTo(index - 1, { user: true })}
            />
            <SliderArrow
              direction="next"
              label={slider.next}
              controls={trackId}
              onClick={() => goTo(index + 1, { user: true })}
            />
          </div>
        )}
      </div>

      <section
        ref={root}
        aria-roledescription="carousel"
        aria-label={slider.label}
        className="mt-10"
      >
        <div
          ref={track}
          id={trackId}
          data-lenis-prevent-horizontal
          onWheel={onWheel}
          className="-mx-5 -my-6 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-5 overflow-x-auto overscroll-x-contain px-5 py-6 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-3 lg:scroll-px-3 lg:gap-6 lg:px-3 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, i) => (
            <div
              key={`${item.name}-${i}`}
              // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
              role="group"
              aria-roledescription="slide"
              aria-label={slider.slide(i + 1, count)}
              className="flex shrink-0 basis-[88%] snap-start md:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
            >
              <TestimonialCard item={item} />
            </div>
          ))}
        </div>
        {positions > 1 && (
          <div className="mt-6 flex justify-center">
            <SliderPositions
              positions={positions}
              index={index}
              cycle={cycle}
              label={slider.positionsLabel}
              goToLabel={slider.goTo}
              onSelect={(i) => goTo(i, { user: true })}
            />
          </div>
        )}
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </section>
    </Section>
  )
}
