import candidates, { confirmedCount, eventCount } from '@/data/gallery-events?gallery-highlights'
import { sampleGallery } from '@/lib/gallery-samples'
import { toGalleryPhoto } from '@/lib/gallery-photo'
import { SAMPLES_ENABLED } from '@/lib/samples'

/*
 * The home page's "Training in action": 4–6 highlights from the event gallery, read through
 * the ?gallery-highlights view (vite.config.js), so Home never loads the full gallery data.
 * A normal production build needs at least GALLERY_MIN consent-confirmed highlights, else
 * the section is hidden. Development and demo builds show any event's highlights, and the
 * sample gallery's while there are no real events.
 */
export const GALLERY_MIN = 4

function sampleCandidates() {
  const { events, files, base } = sampleGallery
  return events.flatMap((event) =>
    event.photos
      .filter((photo) => photo.highlight)
      .map((photo) => {
        const prefix = `${base}${event.slug}/${photo.file}-`
        const sources = Object.entries(files)
          .filter(([path]) => path.startsWith(prefix))
          .map(([path, url]) => [url, Number(path.slice(prefix.length, -'.webp'.length))])
          .sort((a, b) => a[1] - b[1])
        return { event, photo, sources }
      }),
  )
}

export function getHomeHighlights(limit = 6) {
  const pool = eventCount || !SAMPLES_ENABLED ? candidates : sampleCandidates()
  const photos = pool
    .filter(({ event }) => SAMPLES_ENABLED || event.consentConfirmed)
    .filter(({ sources }) => sources.length)
    .slice(0, limit)
    .map(({ event, photo, sources }) => toGalleryPhoto(event, photo, sources))
  return SAMPLES_ENABLED || photos.length >= GALLERY_MIN ? photos : []
}

/**
 * Whether the About event gallery has anything to show, without loading its data: a normal
 * production build needs a consent-confirmed event; development and demo builds show any
 * event, or the samples.
 */
export const hasGallery = () =>
  SAMPLES_ENABLED ? eventCount > 0 || sampleGallery.events.length > 0 : confirmedCount > 0

/** For the sample banner: the gallery shows samples (development and demo builds only). */
export const isUsingSampleGallery = () => SAMPLES_ENABLED && eventCount === 0
