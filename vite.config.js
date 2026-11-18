import { statSync } from 'node:fs'
import { fileURLToPath, pathToFileURL, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), courseIndex()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
