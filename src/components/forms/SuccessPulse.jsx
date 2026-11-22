import { m } from 'motion/react'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { ease } from '@/lib/motion'

/**
 * Form success mark: the ring draws, a check strokes in, then one heartbeat pulse radiates
 * out (the plan's "single heartbeat pulse"). Static under reduced motion.
 */
export default function SuccessPulse() {
  const reduced = useReducedMotionSafe()
  const draw = (delay, duration = 0.5) =>
    reduced
      ? {}
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { delay, duration, ease: ease.out },
        }

  return (
    <span aria-hidden className="relative inline-flex size-18 items-center justify-center">
      {!reduced && (
        <m.span
          className="absolute inset-0 rounded-full bg-success/25"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: [0.6, 1.15, 1, 1.6], opacity: [0, 0.9, 0.7, 0] }}
          transition={{ delay: 0.7, duration: 1.1, times: [0, 0.25, 0.4, 1], ease: ease.out }}
        />
      )}
      <svg viewBox="0 0 72 72" className="relative size-18 text-success" fill="none">
        <circle cx="36" cy="36" r="34" className="fill-white" />
        <m.circle
          cx="36"
          cy="36"
          r="34"
          stroke="currentColor"
          strokeWidth="3"
          {...draw(0, 0.6)}
          style={{ rotate: -90, transformOrigin: '50% 50%' }}
        />
        <m.path
          d="M22 37.5l9.5 9.5L51 27"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(0.45, 0.4)}
        />
      </svg>
    </span>
  )
}
