import { eventTypes, galleryEvents } from '@/data/gallery-events'
import { toGalleryPhoto } from '@/lib/gallery-photo'

/*
 * The event gallery, read from data/gallery-events.js. Photo files are found by name:
 * src/assets/gallery/<event slug>/<file>-<width>.webp, every width becoming a srcset entry.
 * Production shows only events whose consent the client has confirmed (POPIA); development
 * shows every event, and the gallery marks the unconfirmed ones.
 */
const FILES = import.meta.glob('/src/assets/gallery/*/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const SHOW_UNCONFIRMED = import.meta.env.DEV

/** [url, width] pairs for one photo, smallest first. */
function sourcesFor(slug, file) {
  const prefix = `/src/assets/gallery/${slug}/${file}-`
  return Object.entries(FILES)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, url]) => [url, Number(path.slice(prefix.length, -'.webp'.length))])
    .filter(([, width]) => Number.isInteger(width) && width > 0)
    .sort((a, b) => a[1] - b[1])
}

/** The events this build may show. */
export const getGalleryEvents = () =>
  galleryEvents.filter((event) => SHOW_UNCONFIRMED || event.consentConfirmed)

/**
 * Every shown photo, flattened, with its event's caption and type: highlights first (in
 * event order), then the rest. Photos whose files are missing are skipped.
 */
export function getGalleryPhotos() {
  const photos = getGalleryEvents().flatMap((event) => {
    return event.photos.flatMap((photo) => {
      const sources = sourcesFor(event.slug, photo.file)
      return sources.length ? [toGalleryPhoto(event, photo, sources)] : []
    })
  })
  return [...photos.filter((p) => p.highlight), ...photos.filter((p) => !p.highlight)]
}

/** Filter chips: the event types present among `photos`, as { id, label }. */
export function getGalleryTypes(photos) {
  const ids = [...new Set(photos.map((photo) => photo.type).filter((type) => eventTypes[type]))]
  return ids.map((id) => ({ id, label: eventTypes[id] }))
}

/** True when any shown event still waits on the client's consent confirmation. */
export const hasUnconfirmedEvents = () => getGalleryEvents().some((e) => !e.consentConfirmed)
