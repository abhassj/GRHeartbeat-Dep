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

function Fact({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-3.5 border-t border-line py-4 first:border-t-0 first:pt-0">
      <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-navy">
        <Icon aria-hidden size={18} strokeWidth={1.75} />
      </span>
      <div className="min-w-0 flex-1">
        <dt className="text-xs font-bold tracking-[0.1em] text-grey-600 uppercase">{label}</dt>
        <dd className="mt-1 text-ink">{children}</dd>
      </div>
    </div>
  )
}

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

  return (
    <aside
      aria-labelledby="facts-heading"
      className={cx('rounded-panel border border-line bg-white p-6 shadow-card', className)}
    >
      <h2 id="facts-heading" className="font-display text-h4 font-bold text-ink">
        {copy.heading}
      </h2>
      <dl className="mt-5">
        <Fact icon={GraduationCap} label={copy.level}>
          <NqfMarker level={course.nqfLevel} size="lg" />
        </Fact>
        <Fact icon={Layers} label={copy.credits}>
          <span className="font-semibold">{courseLabels.credits(course.credits)}</span>
          <CreditSplit split={course.creditSplit} credits={course.credits} />
        </Fact>
        <Fact icon={Clock} label={copy.duration}>
          <span className="font-semibold">{course.durationRange}</span>
          {course.durationNote && (
            <span className="mt-0.5 block text-sm text-body">{course.durationNote}</span>
          )}
        </Fact>
        <Fact icon={MonitorSmartphone} label={copy.delivery}>
          <DeliveryTypes types={deliveryTypes} long className="flex-col" />
        </Fact>
        <Fact icon={BadgeCheck} label={copy.accreditation}>
          <span className="block text-sm font-semibold">
            {courseLabels.accreditation(course.accreditation)}
          </span>
          <CodeBadge code={course.programmeCode} className="mt-2" />
          {site.qctoProviderNumber && (
            <span className="mt-2 block text-sm text-body">
              {courseLabels.providerNumber(site.qctoProviderNumber)}
            </span>
          )}
        </Fact>
        {course.certificateValidity && (
          <Fact icon={BadgeCheck} label={copy.certificateValidity}>
            {course.certificateValidity}
          </Fact>
        )}
      </dl>
      <EnquiryActions course={course} stacked className="mt-6" />
    </aside>
  )
}
