import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import MetaLine from '@/components/courses/MetaLine'
import { listCardClass } from '@/components/courses/list-card'
import Heading from '@/components/ui/Heading'
import { courseLabels } from '@/data/course-labels'
import { courseUrl, getCategory } from '@/lib/courses'

/**
 * Skills-programme card for the course list (and related programmes on a detail page): a
 * quiet eyebrow line (category, programme code), the title, a short summary (the ≤110-char
 * cardSummary, clamped at three lines so it never cuts mid-sentence) and one meta
 * line (NQF level · credits · duration). The NQF bar and delivery icons live on the detail
 * page. The title link stretches over the whole card: one tab stop, named by the title.
 */
export default function ProgrammeCard({ course, headingLevel = 3 }) {
  const category = getCategory(course.category)
  return (
    <article className={listCardClass('red')}>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-baseline justify-between gap-3">
          {category && (
            <p className="text-[0.6875rem] font-bold tracking-[0.12em] text-navy uppercase">
              {category.shortTitle}
            </p>
          )}
          {course.programmeCode && (
            <p className="shrink-0 text-xs font-medium text-grey-600 tabular-nums">
              {course.programmeCode}
            </p>
          )}
        </div>
        <Heading
          level={headingLevel}
          className="mt-3 line-clamp-2 text-h4 leading-snug transition-colors duration-200 group-hover:text-pulse-red"
        >
          <Link
            to={courseUrl(course)}
            className="outline-none after:absolute after:inset-0 after:rounded-card after:content-['']"
          >
            {course.title}
          </Link>
        </Heading>
        <p className="mt-2.5 line-clamp-3 text-[0.9375rem] leading-relaxed text-grey-600">
          {course.cardSummary ?? course.summary}
        </p>
        <MetaLine
          className="mt-auto pt-6"
          items={[
            courseLabels.nqf(course.nqfLevel),
            courseLabels.credits(course.credits),
            course.durationRange,
          ]}
        />
      </div>
      <span
        aria-hidden
        className="flex items-center gap-1.5 border-t border-line px-6 py-4 text-sm font-semibold text-grey-600 transition-colors duration-200 group-hover:text-pulse-red sm:px-7"
      >
        {courseLabels.viewProgramme}
        <ArrowRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </article>
  )
}
