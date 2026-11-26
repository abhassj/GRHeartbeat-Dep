import { useCallback, useId, useMemo, useRef, useState } from 'react'
import { m } from 'motion/react'
import { ChevronDown, Images } from 'lucide-react'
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
import { getGalleryAlbums, getGalleryPhotos } from '@/lib/gallery'
import { ease } from '@/lib/motion'

const copy = about.gallery

/*
 * Bento layouts that tile a 4-column grid (2 columns on phones) with no gaps, checked by
 * simulating CSS dense packing: F = 2×2 feature, T = tall (1×2), W = wide (2×1), S = square.
 * Full pages of 12 use the 12-tile block; a last, shorter page uses its own pattern (or
 * plain squares below 5 photos).
 */
const PATTERNS = {
  5: 'FSSSS',
  6: 'FTSSWW',
  7: 'FSSSSWW',
  8: 'FSSWTSFS',
  9: 'FSSSSWWWW',
  10: 'FSSSSWWWSS',
  11: 'FSSSSWWSSSS',
  12: 'FTSSWWWTSFWS',
}
const SPANS = { F: 'col-span-2 row-span-2', T: 'row-span-2', W: 'col-span-2', S: '' }
const FIT = {
  // Which photos suit each slot best, in order (object-cover crops the rest).
  F: ['landscape', 'square', 'portrait'],
  W: ['landscape', 'square', 'portrait'],
  T: ['portrait', 'square', 'landscape'],
  S: ['square', 'portrait', 'landscape'],
}

/** Slot letters for `count` photos: blocks of 12, then the remainder's own pattern. */
function slotsFor(count) {
  const slots = []
  for (let left = count; left > 0; left -= 12) {
    const n = Math.min(left, 12)
    slots.push(...(PATTERNS[n] ?? 'S'.repeat(n)))
  }
  return slots
}

/**
 * Fills each block's slots in order with the best-fitting photo still unplaced in that
 * block (portraits to tall slots, landscapes to wide and feature slots), keeping the
 * original order otherwise. Returns [{ photo, slot }].
 */
function arrange(photos) {
  const slots = slotsFor(photos.length)
  const out = []
  for (let start = 0; start < photos.length; start += 12) {
    const pool = photos.slice(start, start + 12)
    for (let i = start; pool.length; i += 1) {
      const slot = slots[i]
      const pick =
        FIT[slot].map((o) => pool.find((p) => p.orientation === o)).find(Boolean) ?? pool[0]
      pool.splice(pool.indexOf(pick), 1)
      out.push({ photo: pick, slot })
    }
  }
  return out
}

/**
 * One photo: a button that opens the viewer. The blurred preview fills the tile until the
 * image has loaded (it then fades in). Where a mouse can hover, the photo zooms slightly and
 * a gradient caption (event and date) rises in on hover or keyboard focus; on touch screens
 * a smaller caption is always shown.
 */
function Tile({ photo, sizes, onOpen }) {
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
      className="group relative block size-full overflow-hidden rounded-xl bg-white/5 bg-cover bg-center outline-none focus-visible:ring-4 focus-visible:ring-red-400/60"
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
          'size-full object-cover transition-[opacity,scale] duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
      />
      {photo.caption && (
        <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col bg-linear-to-t from-ink/85 via-ink/40 to-transparent px-3 pt-8 pb-2.5 text-left transition-[opacity,translate] duration-300 ease-out sm:px-4 sm:pt-12 sm:pb-3.5 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:translate-y-0 [@media(hover:hover)]:group-focus-visible:opacity-100">
          <span className="text-xs leading-snug font-semibold text-white sm:text-sm">
            {photo.title}
          </span>
          {photo.when && (
            <span className="text-[0.6875rem] text-grey-200 sm:text-xs">{photo.when}</span>
          )}
        </span>
      )}
    </button>
  )
}

/** "All events" or one event: a cover thumbnail, the title, the date and the photo count. */
function AlbumCard({ album, active, onSelect, covers }) {
  return (
    <li className="shrink-0 snap-start lg:min-w-60 lg:flex-1 lg:shrink">
      <button
        type="button"
        aria-pressed={active}
        onClick={onSelect}
        className={cx(
          'flex w-64 items-center gap-3 rounded-2xl p-2 pr-4 text-left ring-1 transition-[background-color,box-shadow] duration-200 sm:w-72 lg:w-full',
          active
            ? 'bg-white/12 ring-red-400/80'
            : 'bg-white/[0.04] ring-white/10 hover:bg-white/[0.08] hover:ring-white/25',
        )}
      >
        {covers ? (
          <span
            aria-hidden
            className="grid size-16 shrink-0 grid-cols-2 gap-0.5 overflow-hidden rounded-xl"
          >
            {covers.slice(0, 4).map((photo) => (
              <img
                key={photo.id}
                src={photo.srcSet.split(' ')[0]}
                alt=""
                loading="lazy"
                className="size-full object-cover"
              />
            ))}
          </span>
        ) : (
          <img
            aria-hidden
            src={album.cover.srcSet.split(' ')[0]}
            alt=""
            loading="lazy"
            className="size-16 shrink-0 rounded-xl object-cover"
          />
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-white">{album.title}</span>
          <span className="mt-0.5 block truncate text-xs text-grey-200">
            {[album.when, copy.photoCount(album.count)].filter(Boolean).join(' · ')}
          </span>
        </span>
      </button>
    </li>
  )
}

/**
 * Event gallery (About, lazy-loaded inside the #gallery anchor), on a dark navy panel so the
 * photos stand out. An album row ("All events", then one card per event with cover, date and
 * count; it scrolls sideways inside itself), then a gap-free bento of the photos, 12 at a
 * time with "Show more photos". Every photo opens the viewer, which pages through the
 * current album. A normal production build shows consent-confirmed events only, and the
 * section is not rendered while there are none (lib/gallery.js).
 */
export default function EventGallery({ id }) {
  const reduced = useReducedMotionSafe()
  const all = useMemo(() => getGalleryPhotos(), [])
  const albums = useMemo(() => getGalleryAlbums(all), [all])
  const [album, setAlbum] = useState(null)
  const [limit, setLimit] = useState(copy.pageSize)
  const [openId, setOpenId] = useState(null)
  // Index of the first photo added by the last "Show more" (those fade up in a stagger).
  const [firstNew, setFirstNew] = useState(0)
  const gridId = useId()
  const grid = useRef(null)
  const dialog = useRef(null)
  // The thumbnail's on-screen box at the moment it was opened: the viewer zooms from it.
  const zoomFrom = useRef(null)

  const list = album ? all.filter((photo) => photo.event === album) : all
  const tiles = arrange(list.slice(0, limit))
  const ordered = tiles.map((tile) => tile.photo)
  const openIndex = openId ? ordered.findIndex((photo) => photo.id === openId) : -1

  const open = (photoId) => {
    const thumb = grid.current?.querySelector(`[data-gallery-id="${CSS.escape(photoId)}"]`)
    zoomFrom.current =
      reduced || !thumb ? null : { id: photoId, rect: thumb.getBoundingClientRect() }
    if (dialog.current && !dialog.current.open) dialog.current.showModal()
    setOpenId(photoId)
  }
  const close = () => {
    const last = openId
    setOpenId(null)
    zoomFrom.current = null
    // Focus returns to the thumbnail of the photo last shown.
    requestAnimationFrame(() => {
      const thumb =
        grid.current?.querySelector(`[data-gallery-id="${CSS.escape(last ?? '')}"]`) ??
        grid.current?.querySelector('[data-gallery-id]')
      thumb?.focus({ preventScroll: true })
    })
  }
  const choose = (slug) => {
    setAlbum(slug)
    setLimit(copy.pageSize)
    setFirstNew(0)
  }

  if (!all.length) return null
  const simple = tiles.length < 5

  return (
    <Section id={id} tone="monitor" panel aria-labelledby="gallery-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Reveal className="max-w-2xl">
          <Eyebrow marker>{copy.eyebrow}</Eyebrow>
          <Heading id="gallery-heading" level={2} className="mt-3">
            {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
          </Heading>
          <p className="mt-4 text-lead text-grey-200">{copy.lead}</p>
        </Reveal>
        <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white/[0.06] px-4 py-2 text-sm font-semibold text-grey-100 ring-1 ring-white/10 lg:self-auto">
          <Images aria-hidden size={16} className="text-red-400" />
          {copy.stats(all.length, albums.length)}
        </p>
      </div>

      {import.meta.env.DEV && all.some((photo) => photo.unconfirmed) && (
        <PendingNote text={copy.pendingConsent} className="mt-6 max-w-2xl" />
      )}

      {albums.length > 1 && (
        <nav aria-label={copy.albumsLabel} className="mt-10">
          <ul
            data-lenis-prevent-horizontal
            className="-mx-5 flex snap-x scroll-px-5 [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain px-5 pt-1 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <AlbumCard
              album={{ title: copy.allEvents, count: all.length }}
              covers={all.slice(0, 4)}
              active={!album}
              onSelect={() => choose(null)}
            />
            {albums.map((a) => (
              <AlbumCard
                key={a.slug}
                album={a}
                active={album === a.slug}
                onSelect={() => choose(a.slug)}
              />
            ))}
          </ul>
        </nav>
      )}

      <ul
        ref={grid}
        id={gridId}
        className={cx(
          'mt-8 grid gap-3 md:gap-4',
          simple
            ? 'grid-cols-2 md:grid-cols-[repeat(var(--n),minmax(0,1fr))]'
            : 'grid-flow-dense auto-rows-[9rem] grid-cols-2 sm:auto-rows-[12rem] md:grid-cols-4 lg:auto-rows-[13rem] xl:auto-rows-[14.5rem]',
        )}
        style={simple ? { '--n': tiles.length } : undefined}
      >
        {tiles.map(({ photo, slot }, i) => {
          const wide = slot === 'F' || slot === 'W'
          const sizes = simple
            ? `(min-width: 768px) ${Math.round(100 / tiles.length)}vw, 50vw`
            : wide
              ? '(min-width: 768px) 50vw, 100vw'
              : '(min-width: 768px) 25vw, 50vw'
          const fresh = !reduced && firstNew > 0 && i >= firstNew
          return (
            <m.li
              key={`${album ?? 'all'}-${photo.id}`}
              className={cx('min-w-0', simple ? 'aspect-4/3' : SPANS[slot])}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: ease.out,
                delay: fresh ? (i - firstNew) * 0.05 : Math.min(i, 11) * 0.03,
              }}
            >
              <Tile photo={photo} sizes={sizes} onOpen={open} />
            </m.li>
          )
        })}
      </ul>

      <div className="mt-8 flex flex-col items-center gap-3">
        {list.length > limit && (
          <Button
            variant="glass"
            icon={ChevronDown}
            aria-controls={gridId}
            onClick={() => {
              setFirstNew(limit)
              setLimit((n) => n + copy.pageSize)
            }}
          >
            {copy.showMore}
          </Button>
        )}
        {list.length > copy.pageSize && (
          <p aria-live="polite" className="text-sm text-grey-200">
            {copy.showing(Math.min(limit, list.length), list.length)}
          </p>
        )}
      </div>

      <Lightbox
        ref={dialog}
        photos={ordered}
        index={openIndex < 0 ? null : openIndex}
        zoomFrom={zoomFrom}
        onChange={(i) => {
          // Only the photo that was opened zooms; moving on (or back) just fades.
          zoomFrom.current = null
          setOpenId(ordered[i].id)
        }}
        onClose={close}
      />
    </Section>
  )
}
