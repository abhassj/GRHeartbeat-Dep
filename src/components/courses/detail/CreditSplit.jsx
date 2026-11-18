import { courseDetail } from '@/data/course-pages'

const copy = courseDetail.facts

/** Knowledge / practical credit split as a two-part bar with a text legend. */
export default function CreditSplit({ split, credits }) {
  if (!split) return null
  const parts = [
    { key: 'knowledge', label: copy.knowledge, value: split.knowledge, className: 'bg-navy' },
    { key: 'practical', label: copy.practical, value: split.practical, className: 'bg-navy/35' },
  ]
  return (
    <div className="mt-3">
      <div aria-hidden className="flex h-2 gap-0.5 overflow-hidden rounded-full">
        {parts.map((part) => (
          <span
            key={part.key}
            className={part.className}
            style={{ width: `${(part.value / credits) * 100}%` }}
          />
        ))}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {parts.map((part) => (
          <li key={part.key} className="inline-flex items-center gap-1.5">
            <span aria-hidden className={`size-2 rounded-full ${part.className}`} />
            {part.label}: <strong className="font-semibold text-ink">{part.value}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}
