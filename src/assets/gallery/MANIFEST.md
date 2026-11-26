# Event gallery manifest

Photos for "Training in action": the event gallery on About and its highlights on Home. The data (events, alt text, sizes, blurred previews, consent) lives in `src/data/gallery-events.js`; `src/lib/gallery.js` finds the files by name.

## Layout

```
src/assets/gallery/<event-slug>/<file>-<width>.webp
```

- One folder per event, named by the event's `slug`.
- WebP at 800 w and 1600 w, or the original width if it is smaller (never upscaled). Every width present becomes a `srcset` entry.
- Each file under 400 KB, with all metadata stripped (no EXIF, XMP or ICC chunks: phones store GPS, and the site never names a city). `npm run check:content` checks both.
- Each photo has a tiny blurred preview (`blur`, an inline data URI) shown until it loads.

## Consent (POPIA)

Production shows only events with `consentConfirmed: true`: the client confirms that the people shown agreed to appear online. Development shows every event, with a note. `npm run check:content -- --strict` fails while any event is unconfirmed.

## Current contents

| Folder | Event | Files | Status |
| --- | --- | --- | --- |
| `placeholder/` | Not an event: the three placeholder photos from the old site (probably stock, licence unknown; see `src/assets/photos/MANIFEST.md`) | `cpr-class-whiteboard`, `cpr-compressions-manikin`, `first-aid-kit` at 800 w and 1200 w (originals are 1200 w) | Placeholder, never shown in production. Copied from `src/assets/photos/` with the ICC profile chunk removed (lossless container edit, no re-encode). |

TODO(client): the event photos. The source folder `docs/media-src/gallery/` (gitignored, one folder per event) did not exist when the gallery was built (Nov 2026). When it arrives: curate (30–60 photos, at most about 12 per event), strip metadata, export WebP at 800 w and 1600 w, generate the blurred previews, add the events to `gallery-events.js`, and delete the `placeholder/` folder and its entry. A WebP encoder has to be agreed first (none is in the toolchain).
