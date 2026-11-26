/*
 * Event gallery (About, #gallery) and its highlights on Home ("Training in action"). Plain data with
 * no imports, so the Node content check can read it. One entry per event; photos live in
 * src/assets/gallery/<slug>/<file>-<width>.webp (800w and 1600w, or the original width if
 * smaller), stripped of all metadata. See src/assets/gallery/MANIFEST.md.
 *
 * Event: { slug, title, month (1–12), year, type (a key of eventTypes), cover (a photo
 *          file), consentConfirmed, photos }
 * Photo: { file, alt (describe the action), width, height (of the largest file),
 *          orientation ('landscape' | 'portrait' | 'square'), highlight?, blur (a 16 px
 *          blurred WebP data URI) }
 *
 * POPIA: a production build shows only events with consentConfirmed: true, i.e. the client
 * has confirmed that the people shown agreed to appear online. Development and demo builds
 * (SAMPLES_ENABLED) show them all.
 * Highlights (highlight: true) lead the About grid and feed the home page (4–6 of them).
 */

// Event types (labels keyed by `type`), for the data and future filtering; the About gallery
// filters by event. TODO(client): confirm the event types once the event photos arrive.
export const eventTypes = {
  'first-aid': 'First aid',
  fire: 'Fire safety',
  ohs: 'Health & safety',
  'on-site': 'On-site training',
}

// TODO(client): the event photos (docs/media-src/gallery/, one folder per event named
// YYYY-MM_event-name). `npm run gallery:process` exports them and writes the entries here;
// then review titles, types, alt text, highlights and consent. Until there are events, demo
// and development builds show the samples in data/fixtures/gallery-events.sample.js.
export const galleryEvents = []
