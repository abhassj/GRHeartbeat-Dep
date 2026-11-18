import { Link } from 'react-router'
import Reveal from '@/components/motion/Reveal'
import IconRing from '@/components/ui/IconRing'
import { coursesPage } from '@/data/course-pages'
import { courseLabels } from '@/data/course-labels'
import { byLevel, courseUrl } from '@/lib/courses'
import { getIcon } from '@/lib/icons'

const copy = coursesPage.levels

const nodeClass =
  'block rounded-lg border border-line bg-white px-2.5 py-1.5 text-[0.8125rem] leading-snug font-semibold text-ink transition-colors duration-200 hover:border-grey-300 hover:text-pulse-red'

/**
 * "By NQF level" view of the (filtered) skills programmes: one row per category on a shared
 * level axis (desktop), or a level-ordered list per category (phones). Short titles keep the
 * cells compact. Deliberately no arrows or "next" wording: levels describe complexity, not
 * a path or prerequisites. Accelerators have no level and are not shown.
 */
export default function LevelView({ groups, levels, showAcceleratorsNote }) {
  const columns = { gridTemplateColumns: `11rem repeat(${levels.length}, minmax(0, 1fr))` }
  const label = (course) => course.shortTitle ?? course.title

  return (
    <Reveal className="rounded-panel border border-line bg-white p-5 shadow-card sm:p-7">
      <p className="max-w-3xl text-[0.9375rem]">{copy.lead}</p>
      {showAcceleratorsNote && (
        <p className="mt-1 text-sm text-grey-600">{copy.acceleratorsNote}</p>
      )}

      {/* Desktop: shared horizontal level axis */}
      <div className="mt-6 hidden lg:block">
        <div className="grid gap-x-3 border-b border-line pb-2" style={columns}>
          <p className="self-end text-xs font-bold tracking-[0.12em] text-navy uppercase">
            {copy.axisLabel}
          </p>
          {levels.map((level) => (
            <p key={level} className="text-center font-display text-h4 font-extrabold text-ink">
              {level}
            </p>
          ))}
        </div>
        <div className="divide-y divide-line">
          {groups.map(({ category, courses }) => (
            <section
              key={category.id}
              aria-label={category.title}
              className="grid items-start gap-x-3 py-4"
              style={columns}
            >
              <div className="flex items-center gap-2.5 pr-2">
                <IconRing icon={getIcon(category.icon)} size="sm" />
                <h2 className="font-display text-sm font-bold text-ink">{category.shortTitle}</h2>
              </div>
              {levels.map((level) => (
                <ul key={level} className="space-y-1.5">
                  {courses
                    .filter((course) => course.nqfLevel === level)
                    .map((course) => (
                      <li key={course.slug}>
                        <Link to={courseUrl(course)} className={nodeClass} title={course.title}>
                          <span className="sr-only">{courseLabels.nqfLevel(level)}: </span>
                          {label(course)}
                        </Link>
                      </li>
                    ))}
                </ul>
              ))}
            </section>
          ))}
        </div>
      </div>

      {/* Phones and tablets: a level-ordered list per category */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:hidden">
        {groups.map(({ category, courses }) => (
          <section key={category.id} aria-label={category.title}>
            <div className="flex items-center gap-2.5">
              <IconRing icon={getIcon(category.icon)} size="sm" />
              <h2 className="font-display text-sm font-bold text-ink">{category.shortTitle}</h2>
            </div>
            <ol className="mt-3 space-y-1.5">
              {[...courses].sort(byLevel).map((course) => (
                <li key={course.slug} className="flex items-center gap-2.5">
                  <span className="w-12 shrink-0 text-xs font-bold text-navy">
                    {courseLabels.nqf(course.nqfLevel)}
                  </span>
                  <Link to={courseUrl(course)} className={`${nodeClass} min-w-0 flex-1`}>
                    {label(course)}
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </Reveal>
  )
}
