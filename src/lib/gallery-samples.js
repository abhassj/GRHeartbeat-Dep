import { sampleGalleryEvents } from '@/data/fixtures/gallery-events.sample'

/*
 * The sample event gallery (demo and development builds only): its events and image files.
 * Imported by lib/gallery.js and lib/gallery-summary.js; a normal production build resolves
 * this module to lib/gallery-samples.stub.js (vite.config.js), so it ships no sample events
 * or images (check:dist verifies).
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
