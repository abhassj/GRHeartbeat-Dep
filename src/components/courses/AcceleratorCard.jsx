import { createElement } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Calculator, CalendarClock, Check, MessagesSquare } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import { listCardClass } from '@/components/courses/list-card'
import Heading from '@/components/ui/Heading'
import { accelerators as copy } from '@/data/accelerators'
import { courseLabels } from '@/data/course-labels'
import { enquiry } from '@/data/course-pages'
import { whatsappLink } from '@/lib/contact'
import { courseUrl, getCategory } from '@/lib/courses'
import { getIcon } from '@/lib/icons'

// Track icons (named in courses.sa.js); local so they load with the course pages only.
const TRACK_ICONS = { Calculator, CalendarClock, MessagesSquare }

/**
 * Workplace Accelerator track, in the same card family as ProgrammeCard (eyebrow line,
 * title, a short body, a hairline footer) but navy-accented, with no accreditation or NQF
 * level. The title link stretches over the card (one tab stop for the track page); the
 * Enquire button (WhatsApp) sits above that layer as the second tab stop.
 */
export default function AcceleratorCard({ course, headingLevel = 3 }) {
  const icon = getIcon(course.icon ?? getCategory(course.category)?.icon, TRACK_ICONS)
  return (
    <article className={listCardClass('navy')}>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex items-center gap-2 text-[0.6875rem] font-bold tracking-[0.12em] text-navy uppercase">
          {createElement(icon, {
            'aria-hidden': true,
            size: 15,
            strokeWidth: 2,
            className: 'shrink-0',
          })}
          {courseLabels.acceleratorBadge}
        </p>
        <Heading
          level={headingLevel}
          className="mt-3 line-clamp-2 text-h4 leading-snug transition-colors duration-200 group-hover:text-navy"
        >
          <Link
            to={courseUrl(course)}
            className="outline-none after:absolute after:inset-0 after:rounded-card after:content-['']"
          >
            {course.title}
          </Link>
        </Heading>
        <p className="mt-2.5 line-clamp-3 text-[0.9375rem] leading-relaxed text-grey-600">
          <span className="font-semibold text-ink">{copy.bestForLabel}: </span>
          {course.bestFor}
        </p>
        <p className="sr-only">{copy.modulesLabel}</p>
        <ul className="mt-5 space-y-1.5">
          {course.modules.map((module) => (
            <li key={module} className="flex gap-2 text-sm text-ink">
              <Check
                aria-hidden
                size={16}
                strokeWidth={2.25}
                className="mt-0.5 shrink-0 text-navy"
              />
              <span>{module}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-line px-6 py-3 sm:px-7">
        <span
          aria-hidden
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-grey-600 transition-colors duration-200 group-hover:text-navy"
        >
          {courseLabels.viewTrack}
          <ArrowRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
        <a
          {...whatsappLink(enquiry.accelerator(course))}
          aria-label={copy.enquireAbout(course.title)}
          className="relative z-10 inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-sm font-semibold text-navy transition-colors hover:text-pulse-red"
        >
          <WhatsAppIcon size={15} />
          {copy.enquire}
        </a>
      </div>
    </article>
  )
}
