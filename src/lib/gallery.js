import { galleryEvents } from '@/data/gallery-events'
import { sampleGallery } from '@/lib/gallery-samples'
import { toGalleryPhoto } from '@/lib/gallery-photo'
import { SAMPLES_ENABLED } from '@/lib/samples'

/*
 * The event gallery (About), read from data/gallery-events.js. Photo files are found by name:
 * src/assets/gallery/<event slug>/<file>-<width>.webp, every width becoming a srcset entry.
 * A normal production build shows only events whose consent the client has confirmed
 * (POPIA); development and demo builds (SAMPLES_ENABLED) show every event, and the samples
 * while there are no real events.
 */
const FILES = import.meta.glob(['/src/assets/gallery/*/*.webp', '!/src/assets/gallery/sample/**'], {
  eager: true,
  query: '?url',
  import: 'default',
})
const REAL = { events: galleryEvents, files: FILES, base: '/src/assets/gallery/' }

/** [url, width] pairs for one photo, smallest first. */
export function sourcesFor({ files, base }, slug, file) {
  const prefix = `${base}${slug}/${file}-`
  return Object.entries(files)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, url]) => [url, Number(path.slice(prefix.length, -'.webp'.length))])
    .filter(([, width]) => Number.isInteger(width) && width > 0)
    .sort((a, b) => a[1] - b[1])
}

/**
 * The gallery this build shows: the real events (a normal production build: consent-
 * confirmed only; development and demo builds: all), or, while there are none, the samples
 * in development and demo builds.
 */
function source() {
  if (galleryEvents.length) return REAL
  return SAMPLES_ENABLED ? sampleGallery : REAL
}

/** The events this build may show. */
export const getGalleryEvents = () =>
  source().events.filter((event) => SAMPLES_ENABLED || event.consentConfirmed)

export const isUsingSampleGallery = () => SAMPLES_ENABLED && !galleryEvents.length

/**
 * Every shown photo, flattened, with its event's caption and type: highlights first (in
 * event order), then the rest. Photos whose files are missing are skipped.
 */
export function getGalleryPhotos() {
  const from = source()
  const photos = getGalleryEvents().flatMap((event) => {
    return event.photos.flatMap((photo) => {
      const sources = sourcesFor(from, event.slug, photo.file)
      return sources.length ? [toGalleryPhoto(event, photo, sources)] : []
    })
  })
  return [...photos.filter((p) => p.highlight), ...photos.filter((p) => !p.highlight)]
}

/** The album filter: each shown event with its cover photo and photo count. */
export function getGalleryAlbums(photos) {
  return getGalleryEvents()
    .map((event) => {
      const own = photos.filter((photo) => photo.event === event.slug)
      const cover = own.find((photo) => photo.file === event.cover) ?? own[0]
      return (
        cover && {
          slug: event.slug,
          title: event.title,
          when: cover.when,
          cover,
          count: own.length,
        }
      )
    })
    .filter(Boolean)
}

/** True when any shown event still waits on the client's consent confirmation. */
export const hasUnconfirmedEvents = () => getGalleryEvents().some((e) => !e.consentConfirmed)
