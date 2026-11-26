import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { preload } from 'react-dom'
import { animate, AnimatePresence, m } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { about } from '@/data/about'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { cx } from '@/lib/cx'
import { ease } from '@/lib/motion'

const copy = about.gallery.lightbox
const SWIPE_PX = 50

const controlClass =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition-colors duration-200 hover:bg-white hover:text-ink focus-visible:bg-white focus-visible:text-ink focus-visible:outline-none'

/**
 * Desktop (768px up): a strip of thumbnails along the bottom, scrolling sideways inside
 * itself; the current photo is highlighted and kept in view.
 */
function Thumbnails({ photos, index, onChange, reduced }) {
  const strip = useRef(null)
  useEffect(() => {
    const node = strip.current?.querySelector('[aria-current="true"]')
    node?.scrollIntoView({
      block: 'nearest',
      inline: 'center',
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [index, reduced])
  return (
    <nav aria-label={copy.thumbnails} className="hidden px-6 pb-6 md:block">
      <ul
        ref={strip}
        data-lenis-prevent-horizontal
        className="mx-auto flex w-fit max-w-full [scrollbar-width:none] gap-2 overflow-x-auto px-1 py-1 [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, i) => {
          const active = i === index
          return (
            <li key={photo.id} className="shrink-0">
              <button
                type="button"
                aria-label={copy.show(i + 1)}
                aria-current={active ? 'true' : undefined}
                onClick={() => onChange(i)}
                className={cx(
                  'block size-14 overflow-hidden rounded-lg ring-2 transition-[opacity,box-shadow] duration-200 focus-visible:outline-none',
                  active
                    ? 'opacity-100 ring-white'
                    : 'opacity-50 ring-transparent hover:opacity-90 focus-visible:opacity-100 focus-visible:ring-white/70',
                )}
              >
                <img
                  src={photo.srcSet.split(' ')[0]}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover"
                />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Lock page scroll (and pause Lenis) while open, keeping the scrollbar gutter: no shift. */
function useScrollLock(active) {
  const { lock, unlock } = useSmoothScroll()
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    const hasScrollbar = window.innerWidth > root.clientWidth
    if (hasScrollbar) root.style.scrollbarGutter = 'stable'
    lock()
    return () => {
      unlock()
      root.style.scrollbarGutter = ''
    }
  }, [active, lock, unlock])
}

/** The largest box with the photo's aspect ratio that fits the stage. */
function fitPhoto(stage, photo) {
  if (!stage || !photo) return null
  const ratio = photo.width / photo.height
  const width = Math.min(stage.width, stage.height * ratio)
  return { width: Math.round(width), height: Math.round(width / ratio) }
}

/**
 * The gallery's photo viewer: a native modal <dialog>. The first photo zooms in from its
 * thumbnail (a FLIP with motion's animate(): transform and opacity only); under reduced
 * motion it only fades. Previous / next buttons, arrow keys and swipe move
 * through `photos` (wrapping); the counter, event title and date follow, and from 768px a
 * thumbnail strip along the bottom jumps to any photo. Esc or Close shut it, and the
 * gallery returns focus to the thumbnail. The neighbouring photos are preloaded. Page scroll
 * is locked without a layout shift and Lenis is paused meanwhile.
 */
export default function Lightbox({ ref: dialog, photos, index, zoomFrom, onChange, onClose }) {
  const reduced = useReducedMotionSafe()
  const swipe = useRef(null)
  const photoRef = useRef(null)
  const stageRef = useRef(null)
  const zoomed = useRef(null)
  const [stage, setStage] = useState(null)
  const open = index != null
  const count = photos.length
  const current = open ? photos[index] : null

  useFocusTrap(open, [dialog])
  useScrollLock(open)

  // The gallery opens the dialog itself just before the photo mounts (a photo measured
  // inside a closed dialog has no box to zoom to); this keeps it in sync otherwise.
  useLayoutEffect(() => {
    const node = dialog.current
    if (!node) return
    if (open && !node.open) node.showModal()
    if (!open && node.open) node.close()
    // Focus starts on Close, once the content is in (the gallery may open the dialog first).
    if (open) node.querySelector('[data-autofocus]')?.focus()
  }, [open, dialog])

  // Preload the neighbours so moving through the photos feels instant.
  if (open && count > 1) {
    for (const photo of [photos[(index + 1) % count], photos[(index - 1 + count) % count]]) {
      preload(photo.src, { as: 'image', imageSrcSet: photo.srcSet, imageSizes: '100vw' })
    }
  }

  const go = (step) => onChange((index + step + count) % count)

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(1)
    else if (event.key === 'ArrowLeft') go(-1)
    else return
    event.preventDefault()
  }
  const onPointerDown = (event) => {
    swipe.current = { x: event.clientX, y: event.clientY }
  }
  const onPointerUp = (event) => {
    const start = swipe.current
    swipe.current = null
    if (!start || count < 2) return
    const dx = event.clientX - start.x
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
      go(dx < 0 ? 1 : -1)
    }
  }

  // The photo gets an explicit size (its aspect ratio fitted to the stage), so it has its
  // final box from the first frame, before the full-size file has loaded.
  useEffect(() => {
    const node = stageRef.current
    if (!open || !node) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setStage((prev) =>
        prev && prev.width === width && prev.height === height ? prev : { width, height },
      )
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [open])
  const size = fitPhoto(stage, current)

  // Zoom (FLIP): the opened photo starts over its thumbnail's box (scaled to fit inside it)
  // and grows into place: transform and opacity only. Later photos just fade.
  const zoom = Boolean(!reduced && current && zoomFrom?.current?.id === current.id)
  useLayoutEffect(() => {
    const img = photoRef.current
    const from = zoomFrom?.current
    if (!img || !size || !from || from.id !== current?.id || reduced) return
    if (zoomed.current === from) return
    zoomed.current = from
    const to = img.getBoundingClientRect()
    if (!to.width || !to.height) return
    const scale = Math.min(from.rect.width / to.width, from.rect.height / to.height)
    const dx = from.rect.left + from.rect.width / 2 - (to.left + to.width / 2)
    const dy = from.rect.top + from.rect.height / 2 - (to.top + to.height / 2)
    // Start from the thumbnail in this frame (animate() begins on the next one).
    img.style.transform = `translateX(${dx}px) translateY(${dy}px) scale(${scale})`
    img.style.opacity = '0.6'
    const controls = animate(
      img,
      { x: [dx, 0], y: [dy, 0], scale: [scale, 1], opacity: [0.6, 1] },
      { duration: 0.5, ease: ease.out },
    )
    return () => controls.stop()
  }, [current?.id, reduced, zoomFrom, size])

  return (
    <dialog
      ref={dialog}
      aria-label={copy.label}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={onKeyDown}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-white backdrop:bg-transparent"
    >
      {current && (
        <>
          <m.div
            aria-hidden
            className="absolute inset-0 bg-ink/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0.15 : 0.3, ease: ease.out }}
          />
          <div className="relative flex size-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5">
              <p className="text-sm font-semibold text-grey-200 tabular-nums">
                <span aria-hidden>{copy.counter(index + 1, count)}</span>
                <span className="sr-only">{copy.counterLabel(index + 1, count)}</span>
              </p>
              <button
                type="button"
                data-autofocus
                aria-label={copy.close}
                onClick={onClose}
                className={controlClass}
              >
                <X aria-hidden size={20} />
              </button>
            </div>

            <div
              className="relative min-h-0 flex-1 touch-pan-y select-none"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipe.current = null)}
            >
              <div
                ref={stageRef}
                className="absolute inset-4 flex items-center justify-center sm:inset-x-20"
              >
                <AnimatePresence mode="popLayout">
                  <m.img
                    key={current.id}
                    ref={photoRef}
                    src={current.src}
                    srcSet={current.srcSet}
                    sizes="100vw"
                    alt={current.alt}
                    width={current.width}
                    height={current.height}
                    draggable={false}
                    style={size ?? { width: 0, height: 0 }}
                    className="rounded-card object-cover shadow-[0_24px_64px_-16px_rgba(0,0,0,0.6)]"
                    initial={zoom ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0.15 : 0.25 }}
                  />
                </AnimatePresence>
              </div>

              {count > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={copy.previous}
                    onClick={() => go(-1)}
                    className={cx(
                      controlClass,
                      'absolute top-1/2 left-4 hidden -translate-y-1/2 sm:inline-flex',
                    )}
                  >
                    <ChevronLeft aria-hidden size={22} />
                  </button>
                  <button
                    type="button"
                    aria-label={copy.next}
                    onClick={() => go(1)}
                    className={cx(
                      controlClass,
                      'absolute top-1/2 right-4 hidden -translate-y-1/2 sm:inline-flex',
                    )}
                  >
                    <ChevronRight aria-hidden size={22} />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 px-4 pb-5 sm:justify-center sm:px-6 sm:pb-7">
              {count > 1 && (
                <button
                  type="button"
                  aria-label={copy.previous}
                  onClick={() => go(-1)}
                  className={cx(controlClass, 'sm:hidden')}
                >
                  <ChevronLeft aria-hidden size={22} />
                </button>
              )}
              <p aria-live="polite" className="min-w-0 text-center">
                <span className="block text-sm font-semibold text-white sm:text-base">
                  {current.title}
                </span>
                {current.when && (
                  <span className="mt-0.5 block text-xs text-grey-200 sm:text-sm">
                    {current.when}
                  </span>
                )}
              </p>
              {count > 1 && (
                <button
                  type="button"
                  aria-label={copy.next}
                  onClick={() => go(1)}
                  className={cx(controlClass, 'sm:hidden')}
                >
                  <ChevronRight aria-hidden size={22} />
                </button>
              )}
            </div>
            {count > 1 && (
              <Thumbnails photos={photos} index={index} onChange={onChange} reduced={reduced} />
            )}
          </div>
        </>
      )}
    </dialog>
  )
}
