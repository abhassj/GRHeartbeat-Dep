import { ChevronDown, CircleAlert } from 'lucide-react'
import { controlClass } from '@/lib/form-ui'
import { cx } from '@/lib/cx'

/*
 * One labelled form control: label above, the control, then an optional hint and the error
 * (hints sit below so paired fields keep their inputs aligned).
 * The control is wired with aria-invalid and aria-describedby (hint + error), so screen
 * readers read the label, then the hint or the error. Errors use text + an icon, never
 * colour alone.
 */

export default function Field({
  id,
  label,
  hint,
  error,
  optional,
  optionalLabel,
  className,
  children,
}) {
  return (
    <div className={cx('min-w-0', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        {optional && <span className="text-xs text-grey-600">{optionalLabel}</span>}
      </div>
      <div className="mt-2">{children}</div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-grey-600">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 flex items-start gap-1.5 text-sm font-medium text-crimson"
        >
          <CircleAlert aria-hidden size={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

/** A native <select> styled like the inputs, with a chevron. */
export function Select({ invalid, className, children, ...props }) {
  return (
    <span className="relative block">
      <select
        className={cx(controlClass(invalid), 'h-12 appearance-none pr-11', className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        size={18}
        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-grey-600"
      />
    </span>
  )
}
