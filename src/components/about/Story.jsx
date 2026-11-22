import { useRef } from 'react'
import { m, useScroll, useSpring } from 'motion/react'
import { Eye, Target } from 'lucide-react'
import { PendingNote } from '@/components/courses/detail/DevNote'
import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Accent from '@/components/ui/Accent'
import Card from '@/components/ui/Card'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import IconRing from '@/components/ui/IconRing'
import Section from '@/components/ui/Section'
import { about } from '@/data/about'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'

/** Vertical timeline: the red line draws with scroll; each milestone rises in. */
function Timeline({ milestones }) {
  const reduced = useReducedMotionSafe()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <div ref={ref} className="relative mt-12">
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

/**
 * Our story: heading + intro + founders (left), mission and vision cards (right), then the
 * timeline once the client supplies milestones. Unconfirmed parts show a dev-only note.
 */
export default function Story() {
  const { story, founders, mission, vision } = about
  const dev = import.meta.env.DEV

  return (
    <Section tone="white" aria-labelledby="story-heading">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow marker>{story.eyebrow}</Eyebrow>
            <Heading id="story-heading" level={2} className="mt-3">
              {story.heading.lead} <Accent>{story.heading.accent}</Accent>
            </Heading>
            <p className="mt-5 max-w-xl text-lead">{story.intro}</p>
          </Reveal>

          {founders.text ? (
            <Reveal className="mt-10 border-l-2 border-pulse-red pl-6">
              <Heading level={3}>{founders.heading}</Heading>
              <p className="mt-3 max-w-xl">{founders.text}</p>
            </Reveal>
          ) : (
            dev && <PendingNote text={founders.pending} className="mt-10 max-w-xl" />
          )}

          {story.milestones.length > 0 ? (
            <Timeline milestones={story.milestones} />
          ) : (
            dev && <PendingNote text={story.milestonesPending} className="mt-6 max-w-xl" />
          )}
        </div>

        <RevealStagger className="grid content-start gap-5">
          {mission.text && (
            <RevealItem>
              <Card
                tone="surface"
                padding="lg"
                interactive
                className="flex flex-col items-start shadow-card"
              >
                <IconRing icon={Target} size="sm" />
                <Eyebrow className="mt-5">{mission.title}</Eyebrow>
                <p className="mt-3 font-display text-h3 font-bold text-ink">{mission.text}</p>
              </Card>
            </RevealItem>
          )}
          {vision.text && (
            <RevealItem>
              <Card tone="navy" padding="lg" interactive className="flex flex-col items-start">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white">
                  <Eye aria-hidden size={18} />
                </span>
                <Eyebrow className="mt-5">{vision.title}</Eyebrow>
                <p className="mt-3 font-display text-h3 font-bold text-white">{vision.text}</p>
              </Card>
            </RevealItem>
          )}
        </RevealStagger>
      </div>
    </Section>
  )
}
