import { existsSync, readdirSync, statSync } from 'node:fs'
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

const GALLERY_HIGHLIGHTS = '?gallery-highlights'
const HIGHLIGHTS = 6

/**
 * `import candidates from '@/data/gallery-events?gallery-highlights'` gives only the photos
 * the home page might show (lib/gallery-home.js): the first highlights of consent-confirmed
 * events, plus the first highlights of any event (for development and demo builds),
 * each with its image imports. The full gallery data (possibly 150 photos) stays in the About
 * page's lazy chunk. Plain Node: the data file has no imports.
 */
function galleryHighlights() {
  return {
    name: 'gr-gallery-highlights',
    async load(id) {
      if (!id.endsWith(GALLERY_HIGHLIGHTS)) return null
      const file = id.slice(0, -GALLERY_HIGHLIGHTS.length)
      this.addWatchFile(file)
      const { galleryEvents } = await import(
        `${pathToFileURL(file).href}?v=${statSync(file).mtimeMs}`
      )
      const highlights = galleryEvents.flatMap((event) =>
        event.photos.filter((photo) => photo.highlight).map((photo) => ({ event, photo })),
      )
      const publishable = highlights.filter(({ event }) => event.consentConfirmed)
      const picked = [
        ...new Set([...publishable.slice(0, HIGHLIGHTS), ...highlights.slice(0, HIGHLIGHTS)]),
      ]
      const assets = fileURLToPath(new URL('./src/assets/gallery/', import.meta.url))
      const imports = []
      const entries = picked.map(({ event, photo }, i) => {
        const dir = `${assets}${event.slug}`
        const widths = (existsSync(dir) ? readdirSync(dir) : [])
          .filter((name) => name.startsWith(`${photo.file}-`) && name.endsWith('.webp'))
          .map((name) => Number(name.slice(photo.file.length + 1, -'.webp'.length)))
          .filter((width) => Number.isInteger(width) && width > 0)
          .sort((a, b) => a - b)
        const sources = widths.map((width, j) => {
          imports.push(
            `import p${i}_${j} from '/src/assets/gallery/${event.slug}/${photo.file}-${width}.webp'`,
          )
          return `[p${i}_${j}, ${width}]`
        })
        const meta = { ...event, photos: undefined }
        return `{ event: ${JSON.stringify(meta)}, photo: ${JSON.stringify(photo)}, sources: [${sources.join(', ')}] }`
      })
      return [
        ...imports,
        `export const eventCount = ${galleryEvents.length}`,
        `export const confirmedCount = ${galleryEvents.filter((e) => e.consentConfirmed && e.photos.length).length}`,
        `export default [${entries.join(',\n')}]`,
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
    plugins: [react(), tailwindcss(), courseIndex(), galleryHighlights()],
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
