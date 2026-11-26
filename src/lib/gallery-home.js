import candidates from '@/data/gallery-events?gallery-highlights'
import { toGalleryPhoto } from '@/lib/gallery-photo'

/*
 * The home page's "Training in action": 4–6 highlights from the event gallery, read through
 * the ?gallery-highlights view (vite.config.js), so Home never loads the full gallery data.
 * Production needs at least GALLERY_MIN real (consent-confirmed, non-placeholder) highlights,
 * otherwise the section is hidden; development shows whatever there is.
 */
export const GALLERY_MIN = 4
const SHOW_ALL = import.meta.env.DEV

export function getHomeHighlights(limit = 6) {
  const photos = candidates
    .filter(({ event }) => SHOW_ALL || (event.consentConfirmed && !event.placeholder))
    .filter(({ sources }) => sources.length)
    .slice(0, limit)
    .map(({ event, photo, sources }) => toGalleryPhoto(event, photo, sources))
  return SHOW_ALL || photos.length >= GALLERY_MIN ? photos : []
}
