# Event gallery manifest

Photos for the About page's event gallery (`#gallery`) and its highlights on Home ("Training in action"). Events, alt text, sizes, blurred previews and consent live in `src/data/gallery-events.js`; `src/lib/gallery.js` finds the files by name.

## Layout

```
src/assets/gallery/<event-slug>/<file>-<width>.webp
```

- One folder per event, named by the event's `slug`.
- WebP at 800 w and 1600 w, or the original width if it is smaller (never upscaled). Every width present becomes a `srcset` entry.
- Each file under 400 KB, with all metadata stripped (no EXIF, XMP or ICC chunks: phones store GPS, and the site never names a city). `npm run check:content` checks both.
- Each photo has a 16 px blurred preview (`blur`, an inline data URI) shown until it loads.

## Adding the client's photos

1. Put the curated photos in `docs/media-src/gallery/` (gitignored), one folder per event named `YYYY-MM_event-name` (about 20 per event, 150 in total; drop blurry, dark and near-duplicate shots and anything showing poor first-aid technique).
2. Install sharp once: `npm install --save-dev sharp` (approved for this script only).
3. Run `npm run gallery:process`. It auto-rotates, strips all metadata, exports the WebP sizes and previews here, rewrites `gallery-events.js` (keeping hand-edited titles, types, alt text, highlights and consent), and prints a report flagging dark, soft and near-duplicate photos.
4. Review titles, alt text (describe the action), `highlight` (4–6 for Home) and set `consentConfirmed: true` per event only once the client confirms the people shown agreed to appear online (POPIA). Then `npm run check:content`.
5. Delete the sample set (below) once real events are in, if you no longer need the demo.

## Consent (POPIA)

A normal production build shows only events with `consentConfirmed: true`. Development and demo builds (`VITE_SAMPLE_CONTENT=true`) show every event. `npm run check:content -- --strict` fails while any event is unconfirmed.

## Sample set (demo builds only)

`sample/` holds 12 stand-in photos in three invented sample events (`src/data/fixtures/gallery-events.sample.js`), shown in development and demo builds while there are no real events. Every file is named `sample-…`, and a normal production build resolves the sample module to an empty stub (`vite.config.js`), so these files never ship; `check:dist` fails if one does.

| Event (sample) | Files | Source |
| --- | --- | --- |
| `first-aid-cpr-day` | `cpr-class-whiteboard`, `cpr-compressions-manikin`, `first-aid-kit-contents` | The three placeholder photos from the old site (probably stock) |
| | `instructor-demonstrates-cpr`, `cpr-practice-group` | Stills from the client's `first-aid.mp4` (8.5 s; 8.2 s cropped to drop the on-screen text) |
| `on-site-ohs-training` | `ohs-classroom-session`, `site-inspection-tablet`, `team-site-walk`, `working-at-height-gantry` | Stills from the client's `ohs.mp4` (21.5, 11, 24.5, 3.5 s), top cropped to drop the logo watermark |
| `fire-safety-evacuation` | `aed-and-first-aid-cases`, `fire-extinguisher-station`, `warehouse-escape-route` | Stills from the client's `fire.mp4` (2.5, 3.5, 5.5 s; portrait) |

Exported with Pillow (no new tools): metadata stripped, 800 w plus the original width, 11–48 KB each.
