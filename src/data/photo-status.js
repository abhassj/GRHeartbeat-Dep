// Which photos.js photos are still placeholders (from the old site, probably stock). Plain
// data with no imports, so the Node content check can read it: `npm run check:content --
// --strict` fails while any category photo is listed here. The event gallery marks its own
// placeholder set with `placeholder: true` in data/gallery-events.js.
// TODO(client): real training photos (docs/content/photo-request.md); remove each id as its
// real photo arrives.
export const placeholderPhotos = ['cprCompressions', 'cprClass', 'firstAidKit']
