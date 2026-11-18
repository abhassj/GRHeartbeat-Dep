import { Combine } from 'lucide-react'
import AcceleratorCard from '@/components/courses/AcceleratorCard'
import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Accent from '@/components/ui/Accent'
import Container from '@/components/ui/Container'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import { accelerators as copy } from '@/data/accelerators'
import { PROBLEM_ICONS } from '@/components/courses/problem-icons'
import { getIcon } from '@/lib/icons'

/**
 * Workplace Accelerators: a light navy-tinted panel (not a dark block) with the client's
 * problem intro, the three tracks and the "combine tracks" line. Navy accents only, and no
 * accreditation or NQF badges.
 */
export default function AcceleratorsBand({ tracks, headingId = 'accelerators-heading' }) {
  if (!tracks.length) return null
  return (
    <section aria-labelledby={headingId} className="px-3 py-6 sm:px-4">
      <div className="rounded-panel border border-navy/15 bg-navy/[0.06] py-14 [--accent-color:var(--color-navy)] sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <Reveal>
              <Eyebrow marker>{copy.eyebrow}</Eyebrow>
              <Heading id={headingId} level={2} className="mt-3">
                {copy.heading}
              </Heading>
              <p className="mt-4 text-lead">{copy.intro}</p>
              <p className="mt-6 font-display text-h4 font-bold text-ink">
                {copy.solution.lead} <Accent>{copy.solution.accent}</Accent>
              </p>
            </Reveal>
            <RevealStagger as="ul" className="grid gap-3 self-center">
              {copy.problems.map((problem) => {
                const Icon = getIcon(problem.icon, PROBLEM_ICONS)
                return (
                  <RevealItem
                    as="li"
                    key={problem.id}
                    className="flex gap-4 rounded-card border border-navy/10 bg-white p-5"
                  >
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-navy/8 text-navy">
                      <Icon aria-hidden size={20} strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="font-display font-bold text-ink">{problem.title}</p>
                      <p className="mt-1 text-[0.9375rem]">{problem.text}</p>
                    </div>
                  </RevealItem>
                )
              })}
            </RevealStagger>
          </div>

          <RevealStagger as="ul" className="mt-12 grid gap-5 md:grid-cols-3">
            {tracks.map((course) => (
              <RevealItem as="li" key={course.slug} className="min-w-0">
                <AcceleratorCard course={course} />
              </RevealItem>
            ))}
          </RevealStagger>

          <Reveal className="mt-8 flex items-start gap-3 rounded-card border border-navy/10 bg-white px-5 py-4 sm:items-center">
            <Combine aria-hidden size={20} className="mt-0.5 shrink-0 text-navy sm:mt-0" />
            <p className="text-[0.9375rem] font-medium text-ink">{copy.combine}</p>
          </Reveal>
        </Container>
      </div>
    </section>
  )
}
