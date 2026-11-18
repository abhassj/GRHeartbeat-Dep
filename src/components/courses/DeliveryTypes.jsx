import { deliveryIcons } from '@/components/courses/delivery-icons'
import { courseLabels } from '@/data/course-labels'
import { cx } from '@/lib/cx'

/** Delivery options as icon + text label pairs (Blended / Distance). */
export default function DeliveryTypes({ types, long = false, className }) {
  if (!types?.length) return null
  const labels = long ? courseLabels.delivery : courseLabels.deliveryShort
  return (
    <ul className={cx('flex flex-wrap gap-x-4 gap-y-1.5', className)}>
      {types.map((type) => {
        const Icon = deliveryIcons[type]
        return (
          <li key={type} className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
            {Icon && <Icon aria-hidden size={16} className="shrink-0 text-navy" />}
            {labels[type]}
          </li>
        )
      })}
    </ul>
  )
}
