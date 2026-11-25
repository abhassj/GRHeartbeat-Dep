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

/** True while `bar` (position: sticky) is stuck: its sentinel has scrolled under its top. */
function useStuck(sentinel, bar) {
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const node = sentinel.current
    if (!node || !bar.current) return
    const top = Number.parseFloat(getComputedStyle(bar.current).top) || 0
    const observer = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < top),
      { rootMargin: `-${Math.ceil(top)}px 0px 0px 0px` },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [sentinel, bar])
  return stuck
}

/**
 * Sticky filter bar under the navbar (which stays shown while the bar is on screen):
 * category chips with counts (toggle buttons, aria-pressed, a sliding red indicator), an NQF
 * level select, a title/code search and the Cards / By-NQF-level toggle. State lives in the
 * URL; this component only reports changes. One row from 1024px; below that two rows, with
 * the chips scrolling sideways inside the bar, never the page. A hairline border, and a soft
 * shadow only while the bar is stuck under the navbar.
 */
export default function CourseFilters({ filters, categories, counts, total, levels, onChange }) {
  const ref = useRef(null)
  usePinsNav(ref)
  const sentinel = useRef(null)
  const stuck = useStuck(sentinel, ref)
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
    <>
      {/* Sentinel just above the bar: once it scrolls under the bar's sticky top, the bar is
          stuck under the navbar and gains its soft shadow. */}
      <div ref={sentinel} aria-hidden className="h-px" />
      <search
        ref={ref}
        aria-label={copy.label}
        className="sticky top-[calc(var(--nav-offset)-0.5rem)] z-20 -mt-px block"
      >
        <div
          className={cx(
            'rounded-2xl border border-line bg-white/95 p-1.5 backdrop-blur-md transition-shadow duration-300 sm:p-2',
            stuck ? 'shadow-card' : 'shadow-none',
          )}
        >
          {/* Below 1024px, two rows: chips (scrolling sideways) + view toggle, then search +
              level. From 1024px, one row: chips left; search, level and view on the right.
              One grid places the same four controls in both layouts. */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto] lg:gap-3">
            <LayoutGroup id="course-chips">
              <ul
                aria-label={copy.categoriesLabel}
                className="col-start-1 row-start-1 -ml-1.5 flex min-w-0 [scrollbar-width:none] gap-1 overflow-x-auto [mask-image:linear-gradient(90deg,#000_calc(100%-1.5rem),transparent)] pr-5 pl-1.5 sm:-ml-2 sm:pl-2 lg:ml-0 lg:pl-0 [&::-webkit-scrollbar]:hidden"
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
                          'relative inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200',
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
                            'relative text-xs font-medium tabular-nums',
                            active ? 'text-white/85' : 'text-grey-600',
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

            <div className="contents">
              <span className="relative col-start-1 row-start-2 min-w-0 lg:col-start-2 lg:row-start-1 lg:w-48 xl:w-56">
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
                  className={cx(
                    'h-9 w-full min-w-0 rounded-full border border-line bg-white pl-10 text-sm text-ink transition-colors placeholder:text-grey-500 hover:border-grey-300 focus-visible:border-navy [&::-webkit-search-cancel-button]:hidden',
                    text ? 'pr-10' : 'pr-4',
                  )}
                />
                {text && (
                  <button
                    type="button"
                    onClick={() => search('')}
                    aria-label={copy.clearSearch}
                    className="absolute top-1/2 right-1 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-grey-600 hover:bg-grey-50 hover:text-ink"
                  >
                    <X aria-hidden size={16} />
                  </button>
                )}
              </span>

              <label htmlFor={ids.level} className="sr-only">
                {copy.levelLabel}
              </label>
              <span className="relative col-start-2 row-start-2 lg:col-start-3 lg:row-start-1">
                <select
                  id={ids.level}
                  value={filters.level ?? ''}
                  onChange={(event) =>
                    onChange({ level: event.target.value ? Number(event.target.value) : null })
                  }
                  className="h-9 appearance-none rounded-full border border-line bg-white pr-8 pl-3.5 text-sm font-semibold text-ink transition-colors hover:border-grey-300 focus-visible:border-navy"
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
                  className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-grey-600"
                />
              </span>

              <fieldset className="col-start-2 row-start-1 inline-flex h-9 justify-self-end rounded-full border border-line bg-white p-0.5 lg:col-start-4">
                <legend className="sr-only">{copy.viewLabel}</legend>
                {[
                  ['cards', LayoutGrid],
                  ['level', ChartNoAxesColumnIncreasing],
                ].map(([view, Icon]) => (
                  <button
                    key={view}
                    type="button"
                    aria-pressed={filters.view === view}
                    title={copy.views[view]}
                    onClick={() => onChange({ view: view === 'cards' ? null : view })}
                    className={cx(
                      'inline-flex items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 sm:px-3 lg:px-2.5',
                      filters.view === view
                        ? 'bg-navy text-white'
                        : 'text-ink hover:text-pulse-red',
                    )}
                  >
                    <Icon aria-hidden size={16} />
                    {/* Text labels where there is room (640–1023px); icon-only on phones and
                        in the one-row desktop bar, with the label kept for screen readers and
                        as a tooltip. */}
                    <span className="sr-only sm:not-sr-only lg:sr-only">{copy.views[view]}</span>
                  </button>
                ))}
              </fieldset>
            </div>
          </div>
        </div>
      </search>
    </>
  )
}
