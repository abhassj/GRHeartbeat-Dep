import { Link } from 'react-router'
import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import IconRing from '@/components/ui/IconRing'
import Section from '@/components/ui/Section'
import { coursesPage } from '@/data/course-pages'
import { courseLabels } from '@/data/course-labels'
import { byLevel, courseUrl } from '@/lib/courses'
import { getIcon } from '@/lib/icons'

const copy = coursesPage.levels

const nodeClass =
  'block rounded-xl border border-line bg-white px-3 py-2.5 text-sm leading-snug font-semibold text-ink shadow-card transition-[color,border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-grey-300 hover:text-pulse-red'

/**
 * Overview of the skills programmes by NQF level: one row per category on a shared level
 * axis (desktop), or a level-ordered list per category (phones). Deliberately no arrows or
 * "next" wording: levels describe complexity, not a path or prerequisites.
 */
export default function LevelsAtAGlance({ groups, levels }) {
  if (!groups.length || !levels.length) return null
  const columns = { gridTemplateColumns: `13rem repeat(${levels.length}, minmax(0, 1fr))` }

  return (
    <Section tone="white" spacing="compact" aria-labelledby="levels-heading">
      <Reveal className="max-w-2xl">
        <Eyebrow marker>{copy.eyebrow}</Eyebrow>
        <Heading id="levels-heading" level={2} className="mt-3">
          {copy.heading}
        </Heading>
        <p className="mt-4 text-lead">{copy.lead}</p>
      </Reveal>

      {/* Desktop: shared horizontal level axis */}
      <div className="mt-12 hidden lg:block">
        <div className="grid gap-x-4" style={columns}>
          <p className="self-end pb-3 text-xs font-bold tracking-[0.12em] text-navy uppercase">
            {copy.axisLabel}
          </p>
          {levels.map((level) => (
            <p
              key={level}
              className="pb-3 text-center font-display text-h3 font-extrabold text-ink"
            >
              {level}
            </p>
          ))}
        </div>
        <RevealStagger className="divide-y divide-line border-y border-line">
          {groups.map(({ category, courses }) => (
            <RevealItem key={category.id} className="grid gap-x-4 py-6" style={columns}>
              <div className="flex items-start gap-3 pr-2">
                <IconRing icon={getIcon(category.icon)} size="sm" />
                <Heading level={3} className="pt-2 text-h4">
                  {category.title}
                </Heading>
              </div>
              {levels.map((level) => {
                const atLevel = courses.filter((course) => course.nqfLevel === level)
                return (
                  <div key={level} className="relative pt-7">
                    <span
                      aria-hidden
                      className="absolute inset-x-[-0.5rem] top-[11px] h-px bg-line"
                    />
                    {atLevel.length > 0 && (
                      <span
                        aria-hidden
                        className="absolute top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full border-2 border-white bg-navy shadow-[0_0_0_1px_var(--color-navy)]"
                      />
                    )}
                    <ul className="space-y-2">
                      {atLevel.map((course) => (
                        <li key={course.slug}>
                          <Link to={courseUrl(course)} className={nodeClass}>
                            <span className="sr-only">{courseLabels.nqfLevel(level)}: </span>
                            {course.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </RevealItem>
          ))}
        </RevealStagger>
      </div>

      {/* Phones and tablets: a level-ordered list per category */}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:hidden">
        {groups.map(({ category, courses }) => (
          <Reveal key={category.id}>
            <div className="flex items-center gap-3">
              <IconRing icon={getIcon(category.icon)} size="sm" />
              <Heading level={3} className="text-h4">
                {category.title}
              </Heading>
            </div>
            <ol className="relative mt-4 ml-5 space-y-3 border-l border-line pl-5">
              {[...courses].sort(byLevel).map((course) => (
                <li key={course.slug} className="relative">
                  <span
                    aria-hidden
                    className="absolute top-4 -left-[1.6875rem] size-3 rounded-full border-2 border-white bg-navy shadow-[0_0_0_1px_var(--color-navy)]"
                  />
                  <Link to={courseUrl(course)} className={nodeClass}>
                    <span className="block text-xs font-bold tracking-wide text-navy">
                      {courseLabels.nqfLevel(course.nqfLevel)}
                    </span>
                    {course.title}
                  </Link>
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
