import { courseLabels } from '@/data/course-labels'
import { cx } from '@/lib/cx'

const MAX = 10

/**
 * A stepped 1–10 bar with the programme's NQF level filled, plus a text label so the level
 * never depends on colour or shape alone. Without the label it carries an accessible name.
 */
export default function NqfMarker({ level, label = true, size = 'sm', className }) {
  const height = size === 'lg' ? 'h-7' : 'h-4'
  const bar = size === 'lg' ? 'w-1.5' : 'w-1'
  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <span
        role={label ? undefined : 'img'}
        aria-label={label ? undefined : courseLabels.nqfMarker(level, MAX)}
        aria-hidden={label ? true : undefined}
        className={cx('inline-flex items-end gap-[3px]', height)}
      >
        {Array.from({ length: MAX }, (_, index) => (
          <span
            key={index}
            className={cx(
              'rounded-full',
              bar,
              index + 1 === level ? 'bg-navy' : index < level ? 'bg-navy/25' : 'bg-grey-200',
            )}
            style={{ height: `${28 + index * 8}%` }}
          />
        ))}
      </span>
      {label && (
        <span className="text-sm font-semibold whitespace-nowrap text-navy">
          {courseLabels.nqfLevel(level)}
        </span>
      )}
    </span>
  )
}
