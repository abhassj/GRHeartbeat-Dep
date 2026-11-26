#!/usr/bin/env node
// Build output check: npm run check:dist (runs automatically after `npm run build`).
// Fails if dist/ contains development-only content or any file over 3 MB (8 MB for the
// click-to-play learning videos in media/videos/: they stream from the first second and are
// never preloaded, and re-encoding the already-compressed sources would only lose quality):
// - Sample content (src/data/fixtures/*.sample.js), each by its marker: "Sample course" and
//   "lorem ipsum" (courses), "Client logo" (client logos), "gr-sample-testimonial",
//   "gr-sample-gallery" and image files named "sample-…" (event gallery),
//   "gr-sample-people" (founder quote, team), "gr-sample-contact" (office hours), and the
//   "Demo preview:" banner. A demo build (VITE_SAMPLE_CONTENT=true, read with Vite's loadEnv
//   exactly as the build did) is allowed these markers, and only these.
// - "Photo placeholder", "(dev only)": development-only labels
// - "Accreditation placeholder": trust-strip placeholders
// - "__router", "__scrollPositions": development test hooks
// - another training provider's name or domain, "Durban" (client brief: no city), and the
//   unconfirmed accreditations (MerSETA, SAIOSH, 286/3/12/1) (scripts/forbidden.mjs)
// Also fails if the build has no Web3Forms access key (the enquiry form would not send).
// Plain Node; Vite (already a dev dependency) reads the build's env.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { FORBIDDEN_PLACES, FORBIDDEN_PROVIDERS, UNCONFIRMED_ACCREDITATIONS } from './forbidden.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const MB = 1024 * 1024
const limitFor = (file) => (file.startsWith('dist/media/videos/') ? 8 * MB : 3 * MB)
const TEXT = /\.(html|js|mjs|css|json|svg|txt|xml|webmanifest|map)$/
// Sample content: one unique marker per fixture file. Allowed only in a demo build.
const SAMPLE_MARKERS = [
  { label: 'Sample course', pattern: /sample course/i },
  { label: 'Lorem ipsum (sample text)', pattern: /lorem ipsum/i },
  { label: 'Client logo', pattern: /Client logo/ },
  { label: 'Sample testimonials', pattern: /gr-sample-testimonial/ },
  { label: 'Sample event gallery', pattern: /gr-sample-gallery/ },
  { label: 'Sample people', pattern: /gr-sample-people/ },
  { label: 'Sample office hours', pattern: /gr-sample-contact/ },
  { label: 'Demo preview banner', pattern: /Demo preview:/ },
]
const demo = loadEnv('production', root, 'VITE_').VITE_SAMPLE_CONTENT === 'true'

const FORBIDDEN = [
  ...(demo ? [] : SAMPLE_MARKERS),
  // Development-only labels: a missing photo must render the designed tile in production.
  { label: 'Photo placeholder', pattern: /photo placeholder/i },
  { label: '(dev only) label', pattern: /\(dev only\)/i },
  { label: 'Accreditation placeholder', pattern: /Accreditation placeholder/ },
  { label: '__router', pattern: /__router/ },
  { label: '__scrollPositions', pattern: /__scrollPositions/ },
  ...FORBIDDEN_PROVIDERS,
  ...FORBIDDEN_PLACES,
  ...UNCONFIRMED_ACCREDITATIONS,
]

if (!existsSync(dist)) {
  console.error('✗ dist/ not found — run `npm run build` first.')
  process.exit(1)
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })

const problems = []
const UUID = /["'`][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}["'`]/
let formKeyFound = false
let largest = { file: '', size: 0 }
const files = walk(dist)

for (const path of files) {
  const file = relative(root, path).replaceAll('\\', '/')
  const { size } = statSync(path)
  if (size > largest.size) largest = { file, size }
  const limit = limitFor(file)
  // Sample gallery images (src/assets/gallery/sample/, files named sample-*).
  if (!demo && /\/sample-[^/]*$/.test(file)) problems.push(`${file}: sample image in the build`)
  if (size > limit) problems.push(`${file}: ${(size / MB).toFixed(2)} MB (limit ${limit / MB} MB)`)
  if (!TEXT.test(path)) continue
  const text = readFileSync(path, 'utf8')
  for (const { label, pattern } of FORBIDDEN) {
    if (pattern.test(text)) problems.push(`${file}: contains "${label}"`)
  }
  // The enquiry form's Web3Forms key is inlined into the chunk that posts to Web3Forms.
  if (text.includes('api.web3forms.com') && UUID.test(text)) formKeyFound = true
}

// Without a key every enquiry fails (the form falls back to email / WhatsApp), so a
// production build without one is a broken launch. Set it in .env.production or Vercel.
if (!formKeyFound) problems.push('no Web3Forms access key in the build: set VITE_WEB3FORMS_KEY')

if (demo) console.log('check:dist — DEMO build (VITE_SAMPLE_CONTENT=true): sample content allowed')
console.log(
  `check:dist — ${files.length} files, largest ${largest.file} (${(largest.size / 1024).toFixed(0)} KB)`,
)
if (problems.length) {
  problems.forEach((p) => console.log(`  ✗ ${p}`))
  console.log(`✗ ${problems.length} problem(s) in dist/.`)
  process.exit(1)
}
console.log('✓ dist/ is clean.')
