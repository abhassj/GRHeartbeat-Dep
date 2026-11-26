import { sampleGalleryEvents } from '@/data/fixtures/gallery-events.sample'

/*
 * The sample event gallery (demo and development builds only): its events and image files.
 * Imported by lib/gallery.js and lib/gallery-home.js behind SAMPLES_ENABLED, so a normal
 * production build drops this module and its images (check:dist verifies).
 */
const FILES = import.meta.glob('/src/assets/gallery/sample/*/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const sampleGallery = {
  events: sampleGalleryEvents,
  files: FILES,
  base: '/src/assets/gallery/sample/',
}
