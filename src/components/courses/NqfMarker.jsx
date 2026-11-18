import { courseLabels } from '@/data/course-labels'
import { cx } from '@/lib/cx'

const MAX = 10

/**
 * A stepped 1–10 bar with the programme's NQF level filled, plus a text label so the level
 * never depends on colour or shape alone. Without the label it carries an accessible name.
 */
export default function NqfMarker({ level, label = true, size = 'sm', className }) {
  const height = size === 'lg' ? 'h-8' : 'h-5'
  const bar = size === 'lg' ? 'w-2' : 'w-1.5'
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
              // Filled (navy) vs empty (grey-400): well over 3:1 non-text contrast.
              index < level ? 'bg-navy' : 'bg-grey-400',
            )}
            style={{ height: `${30 + index * 7.5}%` }}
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
