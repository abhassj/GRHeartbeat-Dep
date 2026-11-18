import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import CodeBadge from '@/components/courses/CodeBadge'
import DeliveryTypes from '@/components/courses/DeliveryTypes'
import NqfMarker from '@/components/courses/NqfMarker'
import Card from '@/components/ui/Card'
import Heading from '@/components/ui/Heading'
import { courseLabels } from '@/data/course-labels'
import { courseUrl, getCategory } from '@/lib/courses'

/**
 * Skills-programme card for the course list: code, category, title, a 2-line summary, the
 * key facts (level, credits, duration), an NQF marker and the delivery options. The title
 * link stretches over the whole card: one tab stop, named by the title.
 */
export default function ProgrammeCard({ course, headingLevel = 3 }) {
  const category = getCategory(course.category)
  const facts = [
    [courseLabels.nqf(course.nqfLevel), 'Level'],
    [courseLabels.credits(course.credits), 'Credits'],
    [course.durationRange, 'Duration'],
  ]

  return (
    <Card
      as="article"
      interactive
      tone="white"
      padding="none"
      className="flex h-full flex-col shadow-card has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-pulse-red"
    >
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <CodeBadge code={course.programmeCode} />
          {category && (
            <span className="text-xs font-semibold tracking-wide text-grey-600">
              {category.shortTitle}
            </span>
          )}
        </div>
        <Heading
          level={headingLevel}
          className="mt-4 text-h4 leading-snug transition-colors duration-200 group-hover:text-pulse-red"
        >
          <Link
            to={courseUrl(course)}
            className="outline-none after:absolute after:inset-0 after:rounded-card after:content-['']"
          >
            {course.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed">
          {course.cardSummary ?? course.summary}
        </p>

        <dl className="mt-auto grid grid-cols-3 gap-2 pt-5 text-sm">
          {facts.map(([value, label]) => (
            <div key={label} className="min-w-0 rounded-xl bg-surface px-3 py-2">
              <dt className="text-[0.6875rem] font-semibold tracking-[0.08em] text-grey-600 uppercase">
                {label}
              </dt>
              <dd className="mt-0.5 font-semibold text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <NqfMarker level={course.nqfLevel} label={false} />
          <DeliveryTypes types={course.deliveryTypes} />
        </div>
      </div>
      <span
        aria-hidden
        className="flex items-center gap-1.5 border-t border-line px-6 py-3.5 text-sm font-semibold text-navy transition-colors duration-200 group-hover:text-pulse-red"
      >
        {courseLabels.viewProgramme}
        <ArrowRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Card>
  )
}
