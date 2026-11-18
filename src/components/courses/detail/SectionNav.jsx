import { Link } from 'react-router'
import { courseDetail } from '@/data/course-pages'

/** "On this page" links to the sections that exist for this course (same-page #hash links). */
export default function SectionNav({ sections }) {
  if (sections.length < 2) return null
  return (
    <nav aria-label={courseDetail.sectionNavLabel} className="border-b border-line pb-4">
      <ul className="-mx-1 flex [scrollbar-width:none] gap-1 overflow-x-auto px-1 pb-1 [&::-webkit-scrollbar]:hidden">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0">
            <Link
              to={`#${section.id}`}
              className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold whitespace-nowrap text-ink transition-colors hover:border-grey-300 hover:text-pulse-red"
            >
              {section.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
