import { eventTypes, galleryEvents } from '@/data/gallery-events'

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

const monthName = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' })

/** [url, width] pairs for one photo, smallest first. */
function sourcesFor(slug, file) {
  const prefix = `/src/assets/gallery/${slug}/${file}-`
  return Object.entries(FILES)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, url]) => [url, Number(path.slice(prefix.length, -'.webp'.length))])
    .filter(([, width]) => Number.isInteger(width) && width > 0)
    .sort((a, b) => a[1] - b[1])
}

/** "March 2026", "2026" or null. */
export function eventDate(event) {
  if (!event.year) return null
  return event.month
    ? `${monthName.format(new Date(Date.UTC(event.year, event.month - 1, 1)))} ${event.year}`
    : String(event.year)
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
    const when = eventDate(event)
    return event.photos.flatMap((photo) => {
      const sources = sourcesFor(event.slug, photo.file)
      if (!sources.length) return []
      return [
        {
          ...photo,
          id: `${event.slug}/${photo.file}`,
          event: event.slug,
          type: event.type,
          title: event.title,
          when,
          caption: [event.title, when].filter(Boolean).join(' · '),
          src: sources.at(-1)[0],
          srcSet: sources.map(([url, width]) => `${url} ${width}w`).join(', '),
          unconfirmed: !event.consentConfirmed,
          placeholder: Boolean(event.placeholder),
        },
      ]
    })
  })
  return [...photos.filter((p) => p.highlight), ...photos.filter((p) => !p.highlight)]
}

/** Filter chips: the event types present among `photos`, as { id, label }. */
export function getGalleryTypes(photos) {
  const ids = [...new Set(photos.map((photo) => photo.type).filter((type) => eventTypes[type]))]
  return ids.map((id) => ({ id, label: eventTypes[id] }))
}

/** Up to `limit` highlight photos (the home page shows 4–6). */
export const getGalleryHighlights = (limit = 6) =>
  getGalleryPhotos()
    .filter((photo) => photo.highlight)
    .slice(0, limit)

/** True when any shown event still waits on the client's consent confirmation. */
export const hasUnconfirmedEvents = () => getGalleryEvents().some((e) => !e.consentConfirmed)
