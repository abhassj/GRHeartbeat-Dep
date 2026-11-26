import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLoopGate } from '@/hooks/useLoops'
import { useMotionPaused, useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'

/*
 * Autoplay shared by the sliders (featured courses, testimonials). `advance` runs every
 * `autoplayMs`, but only while the loop arbiter gives this slider the turn (useLoopGate: on
 * screen, no bigger loop visible), motion is not paused site-wide and not reduced, the tab is
 * visible, and nobody is hovering, touching or keyboard-focusing inside `root`. After a
 * manual move (holdAfterManual) the next step waits `resumeMs`.
 *
 * Returns { cycle, holdAfterManual }: `cycle` is { key, ms } while autoplay runs (for the
 * position line's fill, restarting whenever key changes) or null.
 */
export function useAutoAdvance({
  root,
  group,
  index,
  positions,
  advance,
  autoplayMs = 5000,
  resumeMs = 8000,
}) {
  const reduced = useReducedMotionSafe()
  const paused = useMotionPaused()
  const [hold, setHold] = useState({ hover: false, focus: false, pointer: false, hidden: false })
  const [nextWait, setNextWait] = useState(autoplayMs)
  const [pass, setPass] = useState(0)
  const latest = useRef(advance)
  useLayoutEffect(() => {
    latest.current = advance
  })

  const holdAfterManual = useCallback(() => {
    setNextWait(resumeMs)
    setPass((n) => n + 1)
  }, [resumeMs])

  const turn = useLoopGate(root, { group, active: !reduced })

  // Hold while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setHold((h) => ({ ...h, hidden: document.hidden }))
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Hold on mouse hover, while a pointer is down, and while keyboard focus is inside (a
  // mouse click on an arrow also focuses it, but hovering already holds autoplay).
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
  }, [root, holdAfterManual])

  const held = hold.hover || hold.focus || hold.pointer || hold.hidden
  const running = turn && !reduced && !paused && !held && positions > 1

  // One step after `nextWait`, then every autoplayMs.
  const cycle = running ? { key: `${index}-${pass}`, ms: nextWait } : null
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      setNextWait(autoplayMs)
      latest.current()
    }, nextWait)
    return () => clearTimeout(timer)
  }, [running, index, pass, nextWait, autoplayMs])

  return { cycle, holdAfterManual }
}
