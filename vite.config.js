import { statSync } from 'node:fs'
import { fileURLToPath, pathToFileURL, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import { toListEntry } from './src/data/courses.schema.js'

const COURSE_INDEX = '?course-index'

/**
 * `import list from '@/data/courses.sa?course-index'` gives the course file with only the
 * list fields (courses.schema.js › LIST_FIELDS). Course files are plain data with no imports,
 * so Node loads them directly; the file is watched, so edits reload in development.
 */
function courseIndex() {
  return {
    name: 'gr-course-index',
    async load(id) {
      if (!id.endsWith(COURSE_INDEX)) return null
      const file = id.slice(0, -COURSE_INDEX.length)
      this.addWatchFile(file)
      const mod = await import(`${pathToFileURL(file).href}?v=${statSync(file).mtimeMs}`)
      return Object.entries(mod)
        .map(([name, value]) => {
          const json = JSON.stringify(Array.isArray(value) ? value.map(toListEntry) : value)
          return name === 'default' ? `export default ${json}` : `export const ${name} = ${json}`
        })
        .join('\n')
    },
  }
}

const GALLERY_SUMMARY = '?gallery-summary'

/**
 * `import { eventCount, confirmedCount } from '@/data/gallery-events?gallery-summary'` gives
 * just the event counts, so About and the sample banner can tell whether the event gallery
 * shows without loading its data (possibly 150 photos). Plain Node: the data file has no
 * imports.
 */
function gallerySummary() {
  return {
    name: 'gr-gallery-summary',
    async load(id) {
      if (!id.endsWith(GALLERY_SUMMARY)) return null
      const file = id.slice(0, -GALLERY_SUMMARY.length)
      this.addWatchFile(file)
      const { galleryEvents } = await import(
        `${pathToFileURL(file).href}?v=${statSync(file).mtimeMs}`
      )
      const withPhotos = galleryEvents.filter((event) => event.photos?.length)
      return [
        `export const eventCount = ${withPhotos.length}`,
        `export const confirmedCount = ${withPhotos.filter((e) => e.consentConfirmed).length}`,
        '',
      ].join('\n')
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const src = fileURLToPath(new URL('./src', import.meta.url))
  // Sample content is allowed in development and in demo builds (VITE_SAMPLE_CONTENT=true),
  // matching lib/samples.js. Otherwise the sample gallery resolves to an empty stub, so a
  // normal production build cannot contain its fixture or images (check:dist verifies).
  const env = loadEnv('production', fileURLToPath(new URL('.', import.meta.url)), 'VITE_')
  const samples = command === 'serve' || env.VITE_SAMPLE_CONTENT === 'true'
  return {
    plugins: [react(), tailwindcss(), courseIndex(), gallerySummary()],
    resolve: {
      alias: [
        {
          find: /^@\/lib\/gallery-samples$/,
          replacement: `${src}/lib/gallery-samples${samples ? '' : '.stub'}.js`,
        },
        { find: '@', replacement: src },
      ],
    },
  }
})
