import { BadgeCheck, Clock, GraduationCap, Layers, MonitorSmartphone } from 'lucide-react'
import CodeBadge from '@/components/courses/CodeBadge'
import DeliveryTypes from '@/components/courses/DeliveryTypes'
import NqfMarker from '@/components/courses/NqfMarker'
import CreditSplit from '@/components/courses/detail/CreditSplit'
import EnquiryActions from '@/components/courses/detail/EnquiryActions'
import { courseDetail } from '@/data/course-pages'
import { courseLabels } from '@/data/course-labels'
import { site } from '@/data/site'
import { cx } from '@/lib/cx'

const copy = courseDetail.facts

/**
 * Key facts for a skills programme: NQF level (marker), credits (+ split), duration,
 * delivery and accreditation, then the enquiry actions. Sticky beside the content on
 * desktop; `compact` is the phone version shown under the header.
 */
export default function FactsPanel({ course, compact = false, className }) {
  const deliveryTypes = course.deliveryOptions.map((option) => option.type)

  if (compact) {
    return (
      <div className={cx('rounded-card border border-line bg-white p-5 shadow-card', className)}>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div>
            <dt className="text-xs font-bold tracking-[0.1em] text-grey-600 uppercase">
              {copy.level}
            </dt>
            <dd className="mt-1">
              <NqfMarker level={course.nqfLevel} />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold tracking-[0.1em] text-grey-600 uppercase">
              {copy.credits}
            </dt>
            <dd className="mt-1 font-semibold text-ink">{courseLabels.credits(course.credits)}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold tracking-[0.1em] text-grey-600 uppercase">
              {copy.duration}
            </dt>
            <dd className="mt-1 font-semibold text-ink">{course.durationRange}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold tracking-[0.1em] text-grey-600 uppercase">
              {copy.delivery}
            </dt>
            <dd className="mt-1">
              <DeliveryTypes types={deliveryTypes} />
            </dd>
          </div>
        </dl>
        <EnquiryActions course={course} stacked className="mt-5" />
      </div>
    )
  }

  // Desktop: a 2 × 2 fact grid (level, credits, duration, delivery), the credit split, then
  // the actions, so the CTAs sit in the first viewport; accreditation follows the buttons.
  const cell = (Icon, label, children) => (
    <div className="min-w-0">
      <dt className="flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] text-grey-600 uppercase">
        <Icon aria-hidden size={14} strokeWidth={2} className="text-navy" />
        {label}
      </dt>
      <dd className="mt-1.5 text-ink">{children}</dd>
    </div>
  )
  return (
    <aside
      aria-labelledby="facts-heading"
      className={cx('rounded-panel border border-line bg-white p-5 shadow-card', className)}
    >
      <h2 id="facts-heading" className="font-display text-h4 font-bold text-ink">
        {copy.heading}
      </h2>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
        {cell(
          GraduationCap,
          copy.level,
          <span className="flex flex-col items-start gap-1">
            <NqfMarker level={course.nqfLevel} label={false} />
            <span className="font-semibold">{courseLabels.nqfLevel(course.nqfLevel)}</span>
          </span>,
        )}
        {cell(
          Layers,
          copy.credits,
          <span className="font-semibold">{courseLabels.credits(course.credits)}</span>,
        )}
        {cell(Clock, copy.duration, <span className="font-semibold">{course.durationRange}</span>)}
        {cell(MonitorSmartphone, copy.delivery, <DeliveryTypes types={deliveryTypes} />)}
        {course.creditSplit && (
          <div className="col-span-2 -mt-1">
            <dt className="sr-only">{copy.credits}</dt>
            <dd>
              <CreditSplit split={course.creditSplit} credits={course.credits} />
            </dd>
          </div>
        )}
        {course.durationNote && (
          <div className="col-span-2 -mt-2">
            <dt className="sr-only">{copy.duration}</dt>
            <dd className="text-sm text-body">{course.durationNote}</dd>
          </div>
        )}
      </dl>
      <EnquiryActions course={course} stacked className="mt-5" />
      <dl className="mt-5 space-y-3 border-t border-line pt-4">
        <div className="flex gap-3">
          <BadgeCheck
            aria-hidden
            size={18}
            strokeWidth={1.75}
            className="mt-0.5 shrink-0 text-navy"
          />
          <div>
            <dt className="text-sm font-semibold text-ink">
              {courseLabels.accreditation(course.accreditation)}
            </dt>
            <dd className="mt-1.5 flex flex-wrap items-center gap-2 text-sm">
              <CodeBadge code={course.programmeCode} />
              {site.qctoProviderNumber && (
                <span>{courseLabels.providerNumber(site.qctoProviderNumber)}</span>
              )}
            </dd>
          </div>
        </div>
        {course.certificateValidity && (
          <div className="flex gap-3 text-sm">
            <dt className="font-semibold text-ink">{copy.certificateValidity}:</dt>
            <dd>{course.certificateValidity}</dd>
          </div>
        )}
      </dl>
    </aside>
  )
}
