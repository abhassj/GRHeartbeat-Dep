import { createElement } from 'react'
import { cx } from '@/lib/cx'
import { getIcon } from '@/lib/icons'

// Brand accent per category (categories.js › accent) as a CSS colour.
const ACCENTS = {
  'pulse-red': 'var(--color-pulse-red)',
  navy: 'var(--color-navy)',
  crimson: 'var(--color-crimson)',
}

/**
 * Designed stand-in where a section has no photo: the category icon, large, on a soft tint
 * of the category's accent with a faint ECG trace. No text, so it reads as intentional in
 * production. `tone="dark"` suits the monitor panel (video cards).
 */
export default function PhotoFallback({
  icon,
  accent = 'navy',
  tone = 'light',
  size = 'lg',
  className,
}) {
  const color = ACCENTS[accent] ?? ACCENTS.navy
  const dark = tone === 'dark'
  return (
    <div
      aria-hidden
      className={cx(
        'relative flex items-center justify-center overflow-hidden',
        dark ? 'bg-monitor-grid' : 'bg-[color-mix(in_srgb,var(--tile-accent)_7%,white)]',
        className,
      )}
      style={{ '--tile-accent': color }}
    >
      <svg
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-1/2 h-1/3 w-full -translate-y-1/2"
        fill="none"
      >
        <path
          d="M0 60h150l12-18 12 34 16-62 18 88 12-42h180"
          stroke={dark ? 'var(--color-red-400)' : 'var(--tile-accent)'}
          strokeOpacity={dark ? 0.45 : 0.22}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        className={cx(
          'relative inline-flex items-center justify-center rounded-full',
          dark ? 'bg-white/10 text-white' : 'bg-white text-(--tile-accent) shadow-card',
          size === 'lg' ? 'size-28' : 'size-10',
        )}
      >
        {createElement(getIcon(icon), { size: size === 'lg' ? 52 : 20, strokeWidth: 1.5 })}
      </span>
    </div>
  )
}
