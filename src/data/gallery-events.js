/*
 * Event gallery ("Training in action" on About, and the highlights on Home). Plain data with
 * no imports, so the Node content check can read it. One entry per event; photos live in
 * src/assets/gallery/<slug>/<file>-<width>.webp (800w and 1600w, or the original width if
 * smaller), stripped of all metadata. See src/assets/gallery/MANIFEST.md.
 *
 * Event: { slug, title, month (1–12), year, type (a key of eventTypes), cover (a photo
 *          file), consentConfirmed, placeholder?, photos }
 * Photo: { file, alt (describe the action), width, height (of the largest file),
 *          orientation ('landscape' | 'portrait' | 'square'), highlight?, blur (a ~6 px wide
 *          PNG data URI; the browser's smoothing blurs it as it scales up) }
 *
 * POPIA: production shows only events with consentConfirmed: true, i.e. the client has
 * confirmed that the people shown agreed to appear online. Development shows them all.
 * Highlights (highlight: true) lead the About grid and feed the home page (4–6 of them).
 */

// Filter chip labels, keyed by event `type`. Chips appear once two or more types are shown.
// TODO(client): confirm the event types once the event photos arrive.
export const eventTypes = {
  'first-aid': 'First aid',
  fire: 'Fire safety',
  ohs: 'Health & safety',
  'on-site': 'On-site training',
}

export const galleryEvents = [
  {
    // Not an event: the three placeholder photos from the old site (probably stock), so the
    // gallery and lightbox can be reviewed in development. Remove this entry when the
    // client's event photos arrive (docs/media-src/gallery/, one folder per event).
    slug: 'placeholder',
    title: 'Placeholder photos',
    month: null,
    year: null,
    type: null,
    cover: 'cpr-class-whiteboard',
    // TODO(client): never shown in production (placeholders, no consent).
    consentConfirmed: false,
    placeholder: true,
    photos: [
      {
        file: 'cpr-class-whiteboard',
        alt: 'A trainee checks a CPR manikin for breathing while an instructor points to the steps on a whiteboard',
        width: 1200,
        height: 1200,
        orientation: 'square',
        highlight: true,
        blur: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAGCAIAAABvrngfAAAAfUlEQVR42gFyAI3/AcR6ff/k6BVTTgIgHPcGEP7+AAGxAxILCQcZv7YKFRb05egLDQ0DQy4m7vD3wgD1I7zJA+bs9ywnA0EiINfx7O//+Qjy8QDd3BcbHQQkWV4B2tQjJh0I9/oCAf/z+O8BzszT+vbz6NvREwT7DAoLBwkKL3Q0DPyCRa8AAAAASUVORK5CYII=',
      },
      {
        file: 'cpr-compressions-manikin',
        alt: 'Close-up of hands in blue gloves giving chest compressions to a CPR training manikin',
        width: 1200,
        height: 1200,
        orientation: 'square',
        highlight: true,
        blur: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAGCAIAAABvrngfAAAAfUlEQVR42gFyAI3/AY9yT9nE2jg0IRCv4yP4A+5FHALW7hEnJhzu7/H7NyIVnXDtHQMCJyEexvEH8hYqI1dF6fXp0MXjBEswHCc+QukGEikZ/uTj4usjJAKmwNEoDwNOGQIFCw/48u7l6u4E5u31pqKmIh0XEgsFu8fQ6PH3R7o0js4Zu5IAAAAASUVORK5CYII=',
      },
      {
        file: 'first-aid-kit',
        alt: 'An open red first aid kit with bandages, gloves, scissors and masks laid out on a white surface',
        width: 1200,
        height: 675,
        orientation: 'landscape',
        highlight: true,
        blur: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAADCAIAAAA/Y+msAAAARElEQVR42gE5AMb/Ad+5wOyap/P49hiHd/kBBAcB/wQA8vL/BP3oMSIE8PD8DRf0+PcB6ufoA//88PDv8/b0r/ERKgb5xSYiy7eRIawAAAAASUVORK5CYII=',
      },
    ],
  },
]
