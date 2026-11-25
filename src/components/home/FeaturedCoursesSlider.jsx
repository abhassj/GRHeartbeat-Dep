import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import CourseCard from '@/components/courses/CourseCard'
import { home } from '@/data/home'
import { useLoopGate } from '@/hooks/useLoops'
import { useMotionPaused, useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { cx } from '@/lib/cx'

const copy = home.findCourse.slider
const AUTOPLAY_MS = 5000
const RESUME_AFTER_MS = 8000

/*
 * One row of featured courses: 3 visible from 1024px, 2 from 768px, 1 (with a peek of the
 * next) on phones. A native CSS scroll-snap track, so swipe, trackpad and touch feel native;
 * the arrows, the position lines and autoplay move it with scrollTo (one card per step,
 * looping back to the first after the last).
 *
 * Autoplay runs only while the loop arbiter gives it the turn (useLoopGate: on screen, no
 * bigger loop visible), motion is not paused site-wide and not reduced, the tab is visible,
 * and nobody is hovering, focusing inside or touching it. A manual move holds it for 8s.
 * Lenis: data-lenis-prevent-horizontal lets horizontal-dominant wheel/trackpad gestures
 * scroll the track natively; vertical wheel still scrolls the page through Lenis.
 */
export default function FeaturedCoursesSlider({ courses }) {
  const reduced = useReducedMotionSafe()
  const paused = useMotionPaused()
  const root = useRef(null)
  const track = useRef(null)
  const [layout, setLayout] = useState({ step: 0, visible: 1 })
  const [index, setIndex] = useState(0)
  const [hold, setHold] = useState({ hover: false, focus: false, pointer: false, hidden: false })
  // How long until the next autoplay step: 5s, or 8s after a manual move. `pass` restarts
  // the countdown (and the position line's fill) whenever someone moves the slider.
  const [nextWait, setNextWait] = useState(AUTOPLAY_MS)
  const [pass, setPass] = useState(0)
  const holdAfterManual = useCallback(() => {
    manual.current = true
    setNextWait(RESUME_AFTER_MS)
    setPass((n) => n + 1)
  }, [])
  const [announcement, setAnnouncement] = useState('')
  const manual = useRef(false)
  const trackId = useId()

  const count = courses.length
  const positions = Math.max(1, count - layout.visible + 1)
  const turn = useLoopGate(root, { group: 'course-slider', active: !reduced })
  const instant = reduced || paused

  // Measure one step (slide width + gap) and how many slides fit, on mount and resize.
  useEffect(() => {
    const node = track.current
    if (!node) return
    const measure = () => {
      const slides = node.children
      if (slides.length < 2) return
      const step = slides[1].offsetLeft - slides[0].offsetLeft
      const visible = Math.max(1, Math.floor((node.clientWidth + 1) / step))
      setLayout((current) =>
        current.step === step && current.visible === visible ? current : { step, visible },
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [count])

  // The active position follows the scroll (arrows, swipe, trackpad and focus alike).
  useEffect(() => {
    const node = track.current
    if (!node || !layout.step) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setIndex(Math.min(positions - 1, Math.max(0, Math.round(node.scrollLeft / layout.step))))
      })
    }
    const onScrollEnd = () => {
      if (!manual.current) return
      manual.current = false
      const first = Math.min(positions - 1, Math.round(node.scrollLeft / layout.step)) + 1
      setAnnouncement(copy.showing(first, Math.min(count, first + layout.visible - 1), count))
    }
    // A move has ended at `scrollend`, or 160ms after the last scroll event: both run,
    // because some browsers report scrollend support but never fire it for an element
    // scrolled by scrollTo. Whichever comes first announces; the other is then a no-op.
    let debounce = 0
    const onScrollSettled = () => {
      clearTimeout(debounce)
      debounce = setTimeout(onScrollEnd, 160)
    }
    node.addEventListener('scroll', onScroll, { passive: true })
    node.addEventListener('scroll', onScrollSettled, { passive: true })
    node.addEventListener('scrollend', onScrollEnd)
    onScroll()
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(debounce)
      node.removeEventListener('scroll', onScroll)
      node.removeEventListener('scrollend', onScrollEnd)
      node.removeEventListener('scroll', onScrollSettled)
    }
  }, [layout, positions, count])

  const goTo = useCallback(
    (target, { user = false } = {}) => {
      const node = track.current
      if (!node || !layout.step) return
      const next = ((target % positions) + positions) % positions
      if (user) holdAfterManual()
      node.scrollTo({ left: next * layout.step, behavior: instant ? 'instant' : 'smooth' })
    },
    [layout.step, positions, instant, holdAfterManual],
  )

  // Hold autoplay while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setHold((h) => ({ ...h, hidden: document.hidden }))
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const held = hold.hover || hold.focus || hold.pointer || hold.hidden
  const running = turn && !reduced && !paused && !held && positions > 1

  // Autoplay: one step after `nextWait`, then every 5s. The position line fills over exactly
  // that time, and only while autoplay is actually running.
  const cycle = running ? { key: `${index}-${pass}`, ms: nextWait } : null
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      setNextWait(AUTOPLAY_MS)
      goTo(index + 1)
    }, nextWait)
    return () => clearTimeout(timer)
  }, [running, index, pass, nextWait, goTo])

  // Hold autoplay on mouse hover, while a pointer is down, and while keyboard focus is
  // inside (a mouse click on an arrow also focuses it, but hovering already holds autoplay).
  useEffect(() => {
    const node = root.current
    if (!node) return
    const set = (key, value) => setHold((h) => (h[key] === value ? h : { ...h, [key]: value }))
    const handlers = {
      pointerenter: (e) => e.pointerType === 'mouse' && set('hover', true),
      pointerleave: (e) => e.pointerType === 'mouse' && set('hover', false),
      pointerdown: () => {
        holdAfterManual()
        set('pointer', true)
      },
      pointerup: () => set('pointer', false),
      pointercancel: () => set('pointer', false),
      focusin: (e) => e.target.matches(':focus-visible') && set('focus', true),
      focusout: (e) => !node.contains(e.relatedTarget) && set('focus', false),
    }
    for (const [type, handler] of Object.entries(handlers)) node.addEventListener(type, handler)
    return () => {
      for (const [type, handler] of Object.entries(handlers)) {
        node.removeEventListener(type, handler)
      }
    }
  }, [holdAfterManual])

  const arrowClass =
    'inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink shadow-card transition-colors duration-200 hover:border-pulse-red hover:text-pulse-red'
  const arrows = (className) => (
    <>
      <button
        type="button"
        aria-label={copy.previous}
        aria-controls={trackId}
        onClick={() => goTo(index - 1, { user: true })}
        className={cx(arrowClass, className?.prev)}
      >
        <ChevronLeft aria-hidden size={18} />
      </button>
      <button
        type="button"
        aria-label={copy.next}
        aria-controls={trackId}
        onClick={() => goTo(index + 1, { user: true })}
        className={cx(arrowClass, className?.next)}
      >
        <ChevronRight aria-hidden size={18} />
      </button>
    </>
  )
  return (
    <section ref={root} aria-roledescription="carousel" aria-label={copy.label}>
      <div className="relative">
        {/* Track: vertical padding (offset by a negative margin) keeps card shadows, the hover
            lift and the tilt from being clipped. Below 1024px it bleeds to the screen edges
            (matching the container gutter), so the peeking card runs off-screen naturally;
            from 1024px a small inset only protects the outer shadows. */}
        <div
          ref={track}
          id={trackId}
          data-lenis-prevent-horizontal
          onWheel={(e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) holdAfterManual()
          }}
          className="-mx-5 -my-6 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-5 overflow-x-auto overscroll-x-contain px-5 py-6 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-3 lg:scroll-px-3 lg:gap-6 lg:px-3 [&::-webkit-scrollbar]:hidden"
        >
          {courses.map((course, i) => (
            <div
              key={course.slug}
              // WAI-ARIA carousel pattern: each slide is a group described as a "slide".
              // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
              role="group"
              aria-roledescription="slide"
              aria-label={copy.slide(i + 1, count)}
              className="flex shrink-0 basis-[82%] snap-start md:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
            >
              <div className="w-full">
                <CourseCard course={course} />
              </div>
            </div>
          ))}
        </div>

        {/* ≥1024px: arrows centred on the track's edges, half over the card edge at most. */}
        {positions > 1 && (
          <div className="hidden lg:block">
            {arrows({
              prev: 'absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
              next: 'absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
            })}
          </div>
        )}
      </div>

      {positions > 1 && (
        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <span aria-hidden />
          <ul aria-label={copy.positionsLabel} className="flex items-center gap-1">
            {Array.from({ length: positions }, (_, i) => {
              const active = i === index
              return (
                <li key={i}>
                  <button
                    type="button"
                    aria-label={copy.goTo(i + 1, positions)}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => goTo(i, { user: true })}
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
          <div className="flex justify-end gap-2 lg:hidden">{arrows()}</div>
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  )
}
