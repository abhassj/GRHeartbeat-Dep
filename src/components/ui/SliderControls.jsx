import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cx } from '@/lib/cx'

/*
 * Controls shared by the scroll-snap sliders (hooks/useSnapSlider.js): round arrow buttons
 * and the position lines, where the active line fills red over the autoplay interval.
 */

const arrowClass =
  'inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink shadow-card transition-colors duration-200 hover:border-pulse-red hover:text-pulse-red'

/** Previous / next arrow. `direction` is 'previous' or 'next'. */
export function SliderArrow({ direction, label, controls, onClick, className }) {
  const Icon = direction === 'previous' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls={controls}
      onClick={onClick}
      className={cx(arrowClass, className)}
    >
      <Icon aria-hidden size={18} />
    </button>
  )
}

/** One button per position; the active one is a longer line that fills over `cycle.ms`. */
export function SliderPositions({ positions, index, cycle, label, goToLabel, onSelect }) {
  return (
    <ul aria-label={label} className="flex items-center gap-1">
      {Array.from({ length: positions }, (_, i) => {
        const active = i === index
        return (
          <li key={i}>
            <button
              type="button"
              aria-label={goToLabel(i + 1, positions)}
              aria-current={active ? 'true' : undefined}
              onClick={() => onSelect(i)}
              className="group flex h-6 items-center px-1"
            >
              <span
                className={cx(
                  'relative block h-0.5 overflow-hidden rounded-full transition-[width,background-color] duration-300',
                  active ? 'w-6 bg-red-100' : 'w-1.5 bg-grey-300 group-hover:bg-grey-500',
                )}
              >
                {active && (
                  <span
                    key={cycle?.key ?? 'still'}
                    className={cx(
                      'absolute inset-0 origin-left rounded-full bg-pulse-red',
                      cycle && 'animate-[slider-progress_linear_forwards]',
                    )}
                    style={cycle ? { animationDuration: `${cycle.ms}ms` } : undefined}
                  />
                )}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
