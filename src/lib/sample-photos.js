import { sampleGallery } from '@/lib/gallery-samples'

/*
 * Demo builds only: stand-in photos for the home "Areas of training" pillars whose own photo
 * is missing (or already used higher on the page), taken from the sample event gallery. A
 * normal production build resolves the sample gallery to an empty stub (vite.config.js), so
 * this returns null there and the designed fallback tile shows instead.
 */
const PILLARS = {
  'first-aid': ['first-aid-cpr-day', 'sample-instructor-demonstrates-cpr'],
  'emergency-response': ['fire-safety-evacuation', 'sample-fire-extinguisher-station'],
  // Workplace Accelerators (office skills): none of the samples fit, so the tile stays.
}

/** A photos.js-shaped photo for a pillar, or null. */
export function samplePillarPhoto(categoryId) {
  const [slug, file] = PILLARS[categoryId] ?? []
  const photo = sampleGallery.events
    .find((event) => event.slug === slug)
    ?.photos.find((p) => p.file === file)
  if (!photo) return null
  const prefix = `${sampleGallery.base}${slug}/${file}-`
  const sources = Object.entries(sampleGallery.files)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, url]) => [url, Number(path.slice(prefix.length, -'.webp'.length))])
    .sort((a, b) => a[1] - b[1])
  if (!sources.length) return null
  return {
    id: `sample:${file}`,
    src: sources.at(-1)[0],
    srcSet: sources.map(([url, width]) => `${url} ${width}w`).join(', '),
    width: photo.width,
    height: photo.height,
    alt: photo.alt,
    caption: null,
    placeholder: true,
  }
}
