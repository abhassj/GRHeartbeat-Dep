/*
 * Shared by the About gallery (lib/gallery.js) and the home highlights (lib/gallery-home.js):
 * a gallery photo with its caption, srcset and status. Kept tiny: it ships with Home.
 */

const monthName = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' })

/** "March 2026", "2026" or null. */
export function eventDate(event) {
  if (!event.year) return null
  return event.month
    ? `${monthName.format(new Date(Date.UTC(event.year, event.month - 1, 1)))} ${event.year}`
    : String(event.year)
}

/** A display photo from its event, its data entry and [url, width] sources (smallest first). */
export function toGalleryPhoto(event, photo, sources) {
  const when = eventDate(event)
  return {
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
  }
}
