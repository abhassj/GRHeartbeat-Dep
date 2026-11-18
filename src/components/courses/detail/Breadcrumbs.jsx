import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { courseDetail } from '@/data/course-pages'

/** Breadcrumb trail; the last item is the current page (aria-current, not a link). */
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label={courseDetail.breadcrumb.label}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={item.label} className="inline-flex min-w-0 items-center gap-1.5">
              {item.to && !last ? (
                <Link
                  to={item.to}
                  className="font-medium text-grey-600 underline-offset-4 transition-colors hover:text-pulse-red hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className="font-semibold text-ink">
                  {item.label}
                </span>
              )}
              {!last && <ChevronRight aria-hidden size={14} className="shrink-0 text-grey-400" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
