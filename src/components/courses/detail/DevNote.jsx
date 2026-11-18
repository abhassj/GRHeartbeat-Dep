import { CircleAlert } from 'lucide-react'
import { courseDevLabels } from '@/data/dev'
import { cx } from '@/lib/cx'

/*
 * Development-only markers for content that still needs the client. Every use sits behind
 * import.meta.env.DEV, so production builds contain neither the markers nor their text.
 */

export function NeedsReviewBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/30 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber">
      <CircleAlert aria-hidden size={14} />
      {courseDevLabels.needsReview}
    </span>
  )
}

/** Stands in for a value that is still a client placeholder (see lib/courses.js › isPending). */
export function PendingNote({ text, className }) {
  return (
    <p
      className={cx(
        'flex gap-2 rounded-xl border border-dashed border-amber/40 bg-amber-50 px-4 py-3 text-sm text-amber',
        className,
      )}
    >
      <CircleAlert aria-hidden size={16} className="mt-0.5 shrink-0" />
      <span>
        <strong className="font-semibold">{courseDevLabels.pending}: </strong>
        {text.replace(/^TODO\(client\):\s*/, '')}
      </span>
    </p>
  )
}
