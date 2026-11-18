import { Link } from 'react-router'
import { Calculator, CalendarClock, Check, MessagesSquare } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Heading from '@/components/ui/Heading'
import IconRing from '@/components/ui/IconRing'
import { accelerators as copy } from '@/data/accelerators'
import { courseLabels } from '@/data/course-labels'
import { enquiry } from '@/data/course-pages'
import { whatsappLink } from '@/lib/contact'
import { courseUrl, getCategory } from '@/lib/courses'
import { getIcon } from '@/lib/icons'

// Track icons (named in courses.sa.js); local so they load with the course pages only.
const TRACK_ICONS = { Calculator, CalendarClock, MessagesSquare }

/**
 * Workplace Accelerator track: title, "Best for", its modules and an Enquire button
 * (WhatsApp). Navy only: accelerators carry no red, accreditation or NQF level.
 */
export default function AcceleratorCard({ course, headingLevel = 3 }) {
  const Icon = getIcon(course.icon ?? getCategory(course.category)?.icon, TRACK_ICONS)
  return (
    <Card tone="white" padding="none" className="flex h-full flex-col shadow-card">
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <IconRing icon={Icon} size="sm" />
        <Heading level={headingLevel} className="mt-5 text-h4 leading-snug">
          <Link
            to={courseUrl(course)}
            className="underline-offset-4 transition-colors hover:text-navy hover:underline"
          >
            {course.title}
          </Link>
        </Heading>
        <p className="mt-3 text-sm">
          <span className="font-semibold text-navy">{copy.bestForLabel}: </span>
          {course.bestFor}
        </p>
        <p className="sr-only">{copy.modulesLabel}</p>
        <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
          {course.modules.map((module) => (
            <li key={module} className="flex gap-2.5 text-[0.9375rem] text-ink">
              <Check aria-hidden size={18} className="mt-0.5 shrink-0 text-navy" />
              <span>{module}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap items-center gap-3 px-6 pb-6 sm:px-7 sm:pb-7">
        <Button
          variant="secondary"
          size="sm"
          {...whatsappLink(enquiry.accelerator(course))}
          iconStart={WhatsAppIcon}
          aria-label={copy.enquireAbout(course.title)}
        >
          {copy.enquire}
        </Button>
        <Link
          to={courseUrl(course)}
          className="text-sm font-semibold text-navy underline-offset-4 hover:underline"
        >
          {courseLabels.viewTrack}
          <span className="sr-only">: {course.title}</span>
        </Link>
      </div>
    </Card>
  )
}
