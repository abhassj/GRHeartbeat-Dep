import { useEffect, useMemo, useRef } from 'react'
import { animate, m, useInView, useMotionValue, useTransform } from 'motion/react'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { cx } from '@/lib/cx'
import { ease, revealMargin } from '@/lib/motion'

/**
 * Counts from `from` (default 0) to `value` over 1.6s when 40% in view, with thousands
 * separators ("7,000"). Screen readers always get the final value; the animated digits are
 * hidden from them. The final text is laid out invisibly underneath, so the box never
 * changes width while counting and never wraps. `suffixClassName` styles the suffix (e.g. a
 * red "+"). Reduced motion shows the final value.
 */
export default function CountUp({
  value,
  from = 0,
  prefix = '',
  suffix = '',
  suffixClassName,
  duration = 1.6,
  locale = 'en-GB',
  className,
}) {
  const reduced = useReducedMotionSafe()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4, margin: revealMargin })
  const format = useMemo(() => new Intl.NumberFormat(locale), [locale])
  const count = useMotionValue(from)
  const display = useTransform(count, (v) => `${prefix}${format.format(Math.round(v))}`)
  const finalNumber = `${prefix}${format.format(value)}`
  const suffixNode = suffix ? <span className={suffixClassName}>{suffix}</span> : null

  useEffect(() => {
    if (reduced || !inView) return
    const controls = animate(count, value, { duration, ease: ease.out })
    return () => controls.stop()
  }, [reduced, inView, count, value, duration])

  return (
    <span ref={ref} className={cx('relative inline-block whitespace-nowrap', className)}>
      <span className="sr-only">{`${finalNumber}${suffix}`}</span>
      {reduced ? (
        <span aria-hidden className="tabular-nums">
          {finalNumber}
          {suffixNode}
        </span>
      ) : (
        <>
          {/* Sizer: the final value, invisible, reserves the width. */}
          <span aria-hidden className="invisible tabular-nums">
            {finalNumber}
            {suffixNode}
          </span>
          <span aria-hidden className="absolute inset-0 tabular-nums">
            <m.span>{display}</m.span>
            {suffixNode}
          </span>
        </>
      )}
    </span>
  )
}
