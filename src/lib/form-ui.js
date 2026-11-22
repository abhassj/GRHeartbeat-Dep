import { cx } from '@/lib/cx'

// Shared classes and aria wiring for form controls (components/forms).

export const controlClass = (invalid) =>
  cx(
    'block w-full min-w-0 rounded-xl border bg-white px-4 text-base text-ink shadow-[0_1px_2px_rgb(26_26_26/0.04)] transition-[border-color,box-shadow] duration-200 ease-out placeholder:text-grey-500',
    'hover:border-grey-300 focus:outline-none focus-visible:border-navy focus-visible:ring-4 focus-visible:ring-navy/10',
    invalid
      ? 'border-pulse-red hover:border-pulse-red focus-visible:border-pulse-red focus-visible:ring-pulse-red/10'
      : 'border-grey-200',
  )

/** aria props for a control inside <Field>. */
export const describedBy = (id, { hint, error }) =>
  [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
