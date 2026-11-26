import { Suspense, useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useNearViewport } from '@/hooks/useNearViewport'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { cx } from '@/lib/cx'

/**
 * A home section whose code loads on demand (React.lazy), ~600px before it scrolls into
 * view, the same pattern as "Why it matters". Until then a fixed-height placeholder (sized
 * per breakpoint by `skeleton`, so the page does not jump) holds its place.
 *
 * `id` is a stable anchor that exists before the code loads. If the page was opened with a
 * #hash, every lazy section loads at once, and the hash target is scrolled to again once
 * this section has rendered (its real height may differ from the placeholder).
 * `props` are passed to the component (e.g. its section tone); `className` styles the wrapper
 * (e.g. a scroll margin for the anchor).
 */
export default function LazySection({
  component: Component,
  id,
  skeleton,
  tone = 'bg-white',
  props,
  className,
}) {
  const ref = useRef(null)
  const { hash } = useLocation()
  const near = useNearViewport(ref, '600px')
  const load = near || Boolean(hash)

  return (
    <div ref={ref} id={id} className={cx(className, !load && cx(tone, skeleton))}>
      {load && (
        <Suspense fallback={<div aria-hidden className={cx(tone, skeleton)} />}>
          <Component {...props} />
          <RescrollToHash hash={hash} />
        </Suspense>
      )}
    </div>
  )
}

/** After a lazy section renders, re-align a #hash target (once per hash). */
let realigned = null
function RescrollToHash({ hash }) {
  const { scrollTo } = useSmoothScroll()
  useEffect(() => {
    if (!hash || realigned === hash) return
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1))
      if (target) scrollTo(target, { immediate: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, scrollTo])
  useEffect(() => {
    if (!hash) return
    const timer = setTimeout(() => (realigned = hash), 1500)
    return () => clearTimeout(timer)
  }, [hash])
  return null
}
