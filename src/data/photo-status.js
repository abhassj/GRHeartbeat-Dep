// Which photos are still placeholders (from the old site, probably stock). Plain data with
// no imports, so the Node content check can read it: `npm run check:content -- --strict`
// fails while any gallery or category photo is listed here.
// TODO(client): real training photos (docs/content/photo-request.md); remove each id as its
// real photo arrives.
export const placeholderPhotos = ['cprCompressions', 'cprClass', 'firstAidKit']
