import { useEffect, useId, useRef, useState } from 'react'
import { LayoutGroup, m } from 'motion/react'
import { ChartNoAxesColumnIncreasing, ChevronDown, LayoutGrid, Search, X } from 'lucide-react'
import { coursesPage } from '@/data/course-pages'
import { courseLabels } from '@/data/course-labels'
import { usePinsNav } from '@/hooks/useNavPin'
import { useLayoutReady } from '@/hooks/useReducedMotionSafe'
import { cx } from '@/lib/cx'
import { transition } from '@/lib/motion'

const copy = coursesPage.filters

/**
 * Sticky filter bar under the navbar (which stays shown while the bar is on screen):
 * category chips with counts (toggle buttons, aria-pressed, a sliding red indicator), an NQF
 * level select and a title/code search. State lives in the URL; this component only reports
 * changes. On phones the chips scroll sideways inside the bar, never the page.
 */
export default function CourseFilters({ filters, categories, counts, total, levels, onChange }) {
  const ref = useRef(null)
  usePinsNav(ref)
  const ids = { search: useId(), level: useId() }
  const layoutReady = useLayoutReady()

  // The search box keeps its own text: URL updates commit asynchronously, so a box bound
  // straight to the URL would drop fast keystrokes. It re-syncs only when the URL changes
  // from elsewhere (Clear filters, back/forward).
  const [text, setText] = useState(filters.q)
  const sent = useRef(filters.q)
  useEffect(() => {
    if (filters.q !== sent.current) {
      sent.current = filters.q
      setText(filters.q)
    }
  }, [filters.q])
  const search = (value) => {
    setText(value)
    sent.current = value.slice(0, 80)
    onChange({ q: value })
  }

  const chips = [
    { id: null, label: copy.all, count: total },
    ...categories.map((category) => ({
      id: category.id,
      label: category.shortTitle,
      count: counts[category.id] ?? 0,
    })),
  ]

  return (
    <search
      ref={ref}
      aria-label={copy.label}
      className="sticky top-[calc(var(--nav-offset)-0.5rem)] z-20 block"
    >
      <div className="rounded-2xl border border-line bg-white/92 p-2 shadow-card backdrop-blur-md sm:p-2.5">
        {/* Two rows at every width: chips, then view toggle, level and search. */}
        <div className="flex flex-col gap-2">
          <LayoutGroup id="course-chips">
            <ul
              aria-label={copy.categoriesLabel}
              className="-mx-2 flex min-w-0 [scrollbar-width:none] gap-1.5 overflow-x-auto px-2 sm:-mx-2.5 sm:px-2.5 [&::-webkit-scrollbar]:hidden"
            >
              {chips.map((chip) => {
                const active = filters.category === chip.id
                return (
                  <li key={chip.id ?? 'all'} className="shrink-0">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChange({ category: chip.id })}
                      className={cx(
                        'relative inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-200',
                        active ? 'text-white' : 'text-ink hover:bg-grey-50 hover:text-pulse-red',
                      )}
                    >
                      {active && (
                        <m.span
                          key={String(layoutReady)}
                          layoutId="course-chip-indicator"
                          aria-hidden
                          className="absolute inset-0 rounded-full bg-pulse-red"
                          transition={transition.morph}
                        />
                      )}
                      <span className="relative">{chip.label}</span>
                      <span
                        className={cx(
                          'relative min-w-6 rounded-full px-1.5 py-0.5 text-center text-xs tabular-nums',
                          active ? 'bg-white/20 text-white' : 'bg-grey-50 text-grey-600',
                        )}
                      >
                        {chip.count}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </LayoutGroup>

          <div className="flex min-w-0 flex-wrap gap-2 sm:flex-nowrap">
            <fieldset className="inline-flex h-10 shrink-0 rounded-full border border-line bg-white p-0.5">
              <legend className="sr-only">{copy.viewLabel}</legend>
              {[
                ['cards', LayoutGrid],
                ['level', ChartNoAxesColumnIncreasing],
              ].map(([view, Icon]) => (
                <button
                  key={view}
                  type="button"
                  aria-pressed={filters.view === view}
                  onClick={() => onChange({ view: view === 'cards' ? null : view })}
                  className={cx(
                    'inline-flex items-center gap-1.5 rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-colors duration-200',
                    filters.view === view ? 'bg-navy text-white' : 'text-ink hover:text-pulse-red',
                  )}
                >
                  <Icon aria-hidden size={16} />
                  {copy.views[view]}
                </button>
              ))}
            </fieldset>
            <label htmlFor={ids.level} className="sr-only">
              {copy.levelLabel}
            </label>
            <span className="relative shrink-0">
              <select
                id={ids.level}
                value={filters.level ?? ''}
                onChange={(event) =>
                  onChange({ level: event.target.value ? Number(event.target.value) : null })
                }
                className="h-10 appearance-none rounded-full border border-line bg-white pr-9 pl-4 text-sm font-semibold text-ink transition-colors hover:border-grey-300 focus-visible:border-navy"
              >
                <option value="">{copy.allLevels}</option>
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {courseLabels.nqfLevel(level)}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                size={16}
                className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-grey-600"
              />
            </span>

            <span className="relative min-w-0 flex-1 basis-full sm:basis-auto lg:max-w-sm">
              <label htmlFor={ids.search} className="sr-only">
                {copy.searchLabel}
              </label>
              <Search
                aria-hidden
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-grey-600"
              />
              <input
                id={ids.search}
                type="search"
                value={text}
                maxLength={80}
                onChange={(event) => search(event.target.value)}
                placeholder={copy.searchPlaceholder}
                autoComplete="off"
                spellCheck={false}
                className="h-10 w-full min-w-0 rounded-full border border-line bg-white pr-10 pl-10 text-sm text-ink transition-colors placeholder:text-grey-500 hover:border-grey-300 focus-visible:border-navy [&::-webkit-search-cancel-button]:hidden"
              />
              {text && (
                <button
                  type="button"
                  onClick={() => search('')}
                  aria-label={copy.clearSearch}
                  className="absolute top-1/2 right-1 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-grey-600 hover:bg-grey-50 hover:text-ink"
                >
                  <X aria-hidden size={16} />
                </button>
              )}
            </span>
          </div>
        </div>
      </div>
    </search>
  )
}
