import { useCallback, useId, useMemo, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { PendingNote } from '@/components/courses/detail/DevNote'
import Lightbox from '@/components/gallery/Lightbox'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { about } from '@/data/about'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { cx } from '@/lib/cx'
import { getGalleryPhotos, getGalleryTypes, hasUnconfirmedEvents } from '@/lib/gallery'

const copy = about.gallery

/*
 * Bento sizing: blocks of eight tiles that tile a 4-column grid (and a 2-column one on
 * phones) with no gaps: a 2×2 feature, two squares, a wide tile, a tall tile, a square,
 * another 2×2 and a square. A last, incomplete block uses squares.
 */
const PATTERN = [
  'col-span-2 row-span-2',
  '',
  '',
  'col-span-2',
  'row-span-2',
  '',
  'col-span-2 row-span-2',
  '',
]
function tileSpan(i, total) {
  if (total - (i - (i % PATTERN.length)) < PATTERN.length) return { className: '', wide: false }
  const className = PATTERN[i % PATTERN.length]
  return { className, wide: className.includes('col-span-2') }
}

/**
 * One thumbnail: a button that opens the lightbox. The blurred preview fills the tile until
 * the image has loaded (it then fades in). The caption (event title and date) shows on
 * hover or keyboard focus where a mouse can hover, and always on touch screens.
 */
function Thumb({ photo, sizes, onOpen }) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useCallback((node) => {
    if (node?.complete && node.naturalWidth) setLoaded(true)
  }, [])

  return (
    <button
      type="button"
      data-gallery-id={photo.id}
      aria-label={copy.open(photo.alt)}
      onClick={() => onOpen(photo.id)}
      className="group relative block size-full overflow-hidden rounded-card bg-grey-100 bg-cover bg-center outline-none focus-visible:ring-4 focus-visible:ring-pulse-red/30"
      style={{ backgroundImage: photo.blur ? `url("${photo.blur}")` : undefined }}
    >
      <img
        ref={imgRef}
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        alt=""
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cx(
          'size-full object-cover transition-[opacity,scale] duration-700 ease-out group-hover:scale-[1.04]',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
      />
      {photo.caption && (
        <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/80 to-transparent px-3 pt-10 pb-3 text-left text-[0.8125rem] leading-snug font-semibold text-white transition-opacity duration-300 sm:px-4 sm:text-sm [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
          {photo.caption}
        </span>
      )}
    </button>
  )
}

/**
 * "Training in action" (lazy-loaded on About inside the #gallery anchor): event-type filter chips (once two or
 * more types are shown), a bento grid of the first highlights in mixed sizes, and "View all
 * photos" to expand it in place (the URL does not change). Each photo opens the lightbox.
 * Production shows consent-confirmed events only (lib/gallery.js); the section is not
 * rendered while there are none.
 */
export default function EventGallery({ tone = 'white', id }) {
  const reduced = useReducedMotionSafe()
  const all = useMemo(() => getGalleryPhotos(), [])
  const types = useMemo(() => getGalleryTypes(all), [all])
  const [type, setType] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const [openId, setOpenId] = useState(null)
  const gridId = useId()
  const grid = useRef(null)
  const dialog = useRef(null)
  // The thumbnail's on-screen box at the moment it was opened: the viewer zooms from it.
  const zoomFrom = useRef(null)

  const list = type ? all.filter((photo) => photo.type === type) : all
  const shown = expanded ? list : list.slice(0, copy.initialCount)
  const openIndex = openId ? list.findIndex((photo) => photo.id === openId) : -1

  // Open the dialog first (a photo laid out inside a closed dialog has no box), noting the
  // thumbnail's box so the viewer can zoom the photo out of it (not under reduced motion).
  const open = (id) => {
    const thumb = grid.current?.querySelector(`[data-gallery-id="${CSS.escape(id)}"]`)
    zoomFrom.current = reduced || !thumb ? null : { id, rect: thumb.getBoundingClientRect() }
    if (dialog.current && !dialog.current.open) dialog.current.showModal()
    setOpenId(id)
  }
  const close = () => {
    const id = openId
    setOpenId(null)
    zoomFrom.current = null
    // Focus returns to the thumbnail of the photo last shown (or the first one opened).
    requestAnimationFrame(() => {
      const thumb =
        grid.current?.querySelector(`[data-gallery-id="${CSS.escape(id ?? '')}"]`) ??
        grid.current?.querySelector('[data-gallery-id]')
      thumb?.focus({ preventScroll: true })
    })
  }

  if (!all.length) return null
  const simple = shown.length < 5

  return (
    <Section id={id} tone={tone} aria-labelledby="gallery-heading">
      <Reveal className="max-w-2xl">
        <Eyebrow marker>{copy.eyebrow}</Eyebrow>
        <Heading id="gallery-heading" level={2} className="mt-3">
          {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
        </Heading>
        <p className="mt-4 text-lead">{copy.lead}</p>
      </Reveal>

      {import.meta.env.DEV && hasUnconfirmedEvents() && (
        <PendingNote text={copy.pendingConsent} className="mt-6 max-w-2xl" />
      )}

      {types.length > 1 && (
        <fieldset className="mt-8">
          <legend className="sr-only">{copy.filtersLabel}</legend>
          <div className="flex flex-wrap gap-2">
            {[{ id: null, label: copy.all }, ...types].map((chip) => {
              const active = type === chip.id
              return (
                <button
                  key={chip.id ?? 'all'}
                  type="button"
                  aria-pressed={active}
                  aria-controls={gridId}
                  onClick={() => {
                    setType(chip.id)
                    setExpanded(false)
                  }}
                  className={cx(
                    'h-9 rounded-full border px-4 text-sm font-semibold transition-colors duration-200',
                    active
                      ? 'border-navy bg-navy text-white'
                      : 'border-line bg-white text-ink hover:border-navy/40',
                  )}
                >
                  {chip.label}
                </button>
              )
            })}
          </div>
        </fieldset>
      )}

      <ul
        ref={grid}
        id={gridId}
        className={cx(
          'mt-8 grid gap-3 md:gap-4',
          simple
            ? 'grid-cols-2 md:grid-cols-[repeat(var(--n),minmax(0,1fr))]'
            : 'grid-flow-dense auto-rows-[9.5rem] grid-cols-2 sm:auto-rows-[12rem] md:grid-cols-4 lg:auto-rows-[13.5rem]',
        )}
        style={simple ? { '--n': shown.length } : undefined}
      >
        {shown.map((photo, i) => {
          const span = simple
            ? { className: cx('aspect-4/3', i === 0 && 'col-span-2 md:col-span-1'), wide: false }
            : tileSpan(i, shown.length)
          const sizes = simple
            ? `(min-width: 768px) ${Math.round(100 / shown.length)}vw, ${i === 0 ? 100 : 50}vw`
            : span.wide
              ? '(min-width: 768px) 50vw, 100vw'
              : '(min-width: 768px) 25vw, 50vw'
          return (
            <li key={photo.id} className={cx('min-w-0', span.className)}>
              <Thumb photo={photo} sizes={sizes} onOpen={open} />
            </li>
          )
        })}
      </ul>

      {list.length > copy.initialCount && (
        <div className="mt-8 flex justify-center">
          <Button
            variant="secondary"
            aria-controls={gridId}
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
            icon={ChevronDown}
            className={expanded ? '[&_svg]:rotate-180' : undefined}
          >
            {expanded ? copy.showFewer : copy.viewAll(list.length)}
          </Button>
        </div>
      )}

      <Lightbox
        ref={dialog}
        photos={list}
        index={openIndex < 0 ? null : openIndex}
        zoomFrom={zoomFrom}
        onChange={(i) => {
          // Only the photo that was opened zooms; moving on (or back) just fades.
          zoomFrom.current = null
          setOpenId(list[i].id)
        }}
        onClose={close}
      />
    </Section>
  )
}
