import { cx } from '@/lib/cx'

/** The programme code (e.g. SP-250603) as a small navy pill in tabular figures. */
export default function CodeBadge({ code, className }) {
  if (!code) return null
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center rounded-full border border-navy/15 bg-white px-2.5 py-0.5 text-xs font-bold tracking-wide whitespace-nowrap text-navy tabular-nums',
        className,
      )}
    >
      {code}
    </span>
  )
}
