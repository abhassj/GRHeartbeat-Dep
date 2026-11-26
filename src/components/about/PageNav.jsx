import { useEffect, useRef, useState } from 'react'
import { about } from '@/data/about'
import { usePinsNav } from '@/hooks/useNavPin'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { cx } from '@/lib/cx'

const copy = about.pageNav

/** True once `hero` has scrolled (mostly) out of view above the fold. */
function useScrolledPast(hero) {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const node = hero?.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: '-30% 0px 0px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [hero])
  return past
}

/** The id of the section that crosses the middle band of the viewport. */
function useCurrentSection(ids) {
  const [current, setCurrent] = useState(null)
  const key = ids.join()
  useEffect(() => {
    const nodes = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (!nodes.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting)
        if (hit) setCurrent(hit.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const node of nodes) observer.observe(node)
    return () => observer.disconnect()
  }, [key])
  return current
}

/**
 * In-page navigation (768px up): a slim sticky pill under the navbar with a link for each
 * section that is actually shown. It fades in once the hero has scrolled away, highlights
 * the section in view, and keeps the navbar shown while it is (usePinsNav). Not rendered
 * with fewer than two links. Sections set a larger scroll-margin from 768px, so anchor
 * jumps land below both bars.
 */
export default function PageNav({ links, hero }) {
  const ref = useRef(null)
  const reduced = useReducedMotionSafe()
  const { scrollTo } = useSmoothScroll()
  const shown = useScrolledPast(hero)
  const current = useCurrentSection(links.map((link) => link.id))
  usePinsNav(ref, shown)

  if (links.length < 2) return null

  const jump = (event, id) => {
    const target = document.getElementById(id)
    if (!target) return
    event.preventDefault()
    scrollTo(target)
    // Lazy sections passed on the way can render taller than their placeholders: re-aim
    // while the page settles, unless the visitor takes over the scroll.
    const observer = new ResizeObserver(() => scrollTo(target))
    const stop = () => {
      observer.disconnect()
      clearTimeout(timer)
      for (const type of ['wheel', 'touchstart', 'keydown']) {
        window.removeEventListener(type, stop)
      }
    }
    const timer = setTimeout(stop, 2000)
    observer.observe(document.body)
    for (const type of ['wheel', 'touchstart', 'keydown']) {
      window.addEventListener(type, stop, { passive: true })
    }
    window.history.replaceState(window.history.state, '', `#${id}`)
    // Move focus with the jump (for keyboard and screen reader users), without a ring.
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.dataset.jumpTarget = ''
    target.focus({ preventScroll: true })
  }

  return (
    <div className="sticky top-[calc(var(--nav-offset)-0.25rem)] z-30 hidden h-0 md:block">
      <nav
        ref={ref}
        aria-label={copy.label}
        inert={!shown}
        className={cx(
          'mx-auto w-fit rounded-full border border-line bg-white/90 p-1 shadow-card backdrop-blur-md',
          !reduced && 'transition-[opacity,translate] duration-300 ease-out',
          shown ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0',
        )}
      >
        <ul className="flex items-center gap-0.5">
          {links.map((link) => {
            const active = current === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active ? 'location' : undefined}
                  onClick={(event) => jump(event, link.id)}
                  className={cx(
                    'block rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200',
                    active ? 'bg-navy text-white' : 'text-grey-700 hover:bg-grey-50 hover:text-ink',
                  )}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
