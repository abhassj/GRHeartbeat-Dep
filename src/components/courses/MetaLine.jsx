import { Fragment } from 'react'
import { cx } from '@/lib/cx'

/** A quiet "a · b · c" line: separators are decorative, so screen readers hear a list. */
export default function MetaLine({ items, className }) {
  return (
    <ul className={cx('flex flex-wrap items-center gap-x-2 gap-y-1 text-sm', className)}>
      {items.map((item, index) => (
        <Fragment key={item}>
          {index > 0 && (
            <li aria-hidden className="text-grey-400">
              ·
            </li>
          )}
          <li className="font-medium text-ink">{item}</li>
        </Fragment>
      ))}
    </ul>
  )
}
