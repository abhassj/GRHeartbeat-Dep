import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useAutoAdvance } from '@/hooks/useAutoAdvance'
import { useMotionPaused, useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'

/*
 * The mechanics behind every scroll-snap slider (featured courses, testimonials). The track
 * is a native CSS scroll-snap row, so swipe, trackpad and touch feel native; arrows, the
 * position lines and autoplay move it with scrollTo (one slide per step, looping back to the
 * first after the last).
 *
 * Autoplay comes from hooks/useAutoAdvance.js (loop gate, site-wide pause, reduced motion,
 * hover / focus / touch / hidden-tab holds); a manual move holds it for `resumeMs`. After a manual move ends, `announce(first, last, count)` is set as the live
 * announcement (it must be a stable function, e.g. from a data file).
 *
 * Returns refs for the root and the track, the track id (for aria-controls), the active
 * position, the number of positions, goTo(), holdAfterManual() (for wheel gestures), the
 * current autoplay `cycle` ({ key, ms } for the progress line, or null) and the announcement.
 */
export function useSnapSlider({ count, group, autoplayMs = 5000, resumeMs = 8000, announce }) {
  const reduced = useReducedMotionSafe()
  const paused = useMotionPaused()
  const root = useRef(null)
  const track = useRef(null)
  const manual = useRef(false)
  const trackId = useId()
  const [layout, setLayout] = useState({ step: 0, visible: 1 })
  const [index, setIndex] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const positions = Math.max(1, count - layout.visible + 1)
  const instant = reduced || paused

  // Autoplay (hooks/useAutoAdvance.js): one step every autoplayMs, held by hover, focus,
  // touch, a hidden tab, reduced motion and the site-wide pause; resumeMs after a manual move.
  const goToRef = useRef(null)
  const auto = useAutoAdvance({
    root,
    group,
    index,
    positions,
    advance: () => goToRef.current?.(index + 1),
    autoplayMs,
    resumeMs,
  })
  const { holdAfterManual: holdAutoplay } = auto
  const holdAfterManual = useCallback(() => {
    manual.current = true
    holdAutoplay()
  }, [holdAutoplay])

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
      setAnnouncement(announce(first, Math.min(count, first + layout.visible - 1), count))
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
  }, [layout, positions, count, announce])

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
  useEffect(() => {
    goToRef.current = goTo
  }, [goTo])

  // A touch or click inside counts as a manual move, so the position is announced when the
  // swipe settles (useAutoAdvance holds autoplay for the same pointerdown).
  useEffect(() => {
    const node = root.current
    if (!node) return
    const onPointerDown = () => (manual.current = true)
    node.addEventListener('pointerdown', onPointerDown)
    return () => node.removeEventListener('pointerdown', onPointerDown)
  }, [])

  /** For the track's onWheel: a horizontal-dominant gesture counts as a manual move. */
  const onWheel = useCallback(
    (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) holdAfterManual()
    },
    [holdAfterManual],
  )

  return { root, track, trackId, index, positions, goTo, onWheel, cycle: auto.cycle, announcement }
}
