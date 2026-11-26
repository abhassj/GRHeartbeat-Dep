#!/usr/bin/env node
// Content check: npm run check:content [-- --strict]
//
// - Validates src/data/courses.sa.js and courses.uk.js with validateCourse() (exits 1 on any
//   invalid entry), plus the sample fixtures, videos.js and clients.js.
// - Fails if another training provider's name or domain appears anywhere under src/
//   (scripts/forbidden.mjs; the client's source document links to several).
// - Fails if "Durban" appears anywhere under src/ (client brief: no city on the site).
// - Prints how many TODO(client) markers remain in each file under src/.
// - Validates the event gallery (gallery-events.js): fields, alt text, every photo file
//   present, under 400 KB and free of metadata (no EXIF / XMP / ICC chunks).
// - --strict also fails while any Training in action or category photo is still a
//   placeholder, or an event gallery event
//   still waits on the client's consent confirmation.
// - --strict (launch gate): also fails while TODO(client) markers remain or the South
//   African course list is empty.
// Plain Node, no dependencies.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { FORBIDDEN_PLACES, FORBIDDEN_PROVIDERS } from './forbidden.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const data = (file) => import(pathToFileURL(join(root, 'src/data', file)).href)
const strict = process.argv.includes('--strict')

const { validateCourseList } = await data('courses.schema.js')
const { categories } = await data('categories.js')
const { videos } = await data('videos.js')
const { clients } = await data('clients.js')
const { sampleCourses } = await data('fixtures/courses.sample.js')
const courseFiles = {
  'courses.sa.js': { region: 'sa', list: (await data('courses.sa.js')).default },
  'courses.uk.js': { region: 'uk', list: (await data('courses.uk.js')).default },
}

let failures = 0
const ok = (msg) => console.log(`  ✓ ${msg}`)
const bad = (msg) => {
  failures += 1
  console.log(`  ✗ ${msg}`)
}

// ── Courses ────────────────────────────────────────────────
console.log('\nCourses')
for (const [file, { region, list }] of Object.entries(courseFiles)) {
  const { invalid } = validateCourseList(list)
  const wrongRegion = Array.isArray(list) ? list.filter((c) => c?.region !== region) : []
  if (!invalid.length && !wrongRegion.length) {
    ok(`${file}: ${list.length} ${list.length === 1 ? 'course' : 'courses'}, all valid`)
  }
  for (const { slug, errors } of invalid) {
    for (const { field, message } of errors) bad(`${file} › ${slug} › ${field}: ${message}`)
  }
  for (const course of wrongRegion) {
    bad(`${file} › ${course?.slug} › region: must be "${region}" in this file`)
  }
}
if (strict && courseFiles['courses.sa.js'].list.length === 0) {
  bad('courses.sa.js is empty: the launch gate needs the real course list (Course import step)')
}

const fixtures = validateCourseList(sampleCourses)
if (fixtures.valid) ok(`fixtures/courses.sample.js: ${sampleCourses.length} samples, all valid`)
for (const { slug, errors } of fixtures.invalid) {
  for (const { field, message } of errors)
    bad(`fixtures/courses.sample.js › ${slug} › ${field}: ${message}`)
}

// ── Videos ─────────────────────────────────────────────────
console.log('\nVideos')
const categoryIds = categories.map((c) => c.id)
for (const video of videos) {
  const problems = []
  for (const field of ['id', 'title', 'description']) {
    if (typeof video[field] !== 'string' || !video[field].trim())
      problems.push(`${field} is required`)
  }
  if (!categoryIds.includes(video.relatedCategory)) {
    problems.push(`relatedCategory must be one of: ${categoryIds.join(', ')}`)
  }
  if (video.youtubeId !== null && !/^[\w-]{11}$/.test(video.youtubeId ?? '')) {
    problems.push('youtubeId must be null or an 11-character YouTube ID')
  }
  // Self-hosted clip: a file in public/media/videos/ with its displayed size and length.
  const media = video.media ?? null
  if (media !== null) {
    if (!/^\/media\/videos\/[\w-]+\.(mp4|webm)$/.test(media.src ?? ''))
      problems.push('media.src must be /media/videos/<name>.mp4 (or .webm)')
    else if (!existsSync(join(root, 'public', media.src)))
      problems.push(`media.src: public${media.src} does not exist`)
    for (const field of ['width', 'height', 'duration']) {
      if (!(typeof media[field] === 'number' && media[field] > 0))
        problems.push(`media.${field} must be a positive number`)
    }
  }
  if (video.captions !== null && video.captions !== undefined) {
    if (!/^\/media\/videos\/[\w-]+\.vtt$/.test(video.captions))
      problems.push('captions must be null or /media/videos/<name>.vtt')
    else if (!existsSync(join(root, 'public', video.captions)))
      problems.push(`captions: public${video.captions} does not exist`)
  }
  const published = Boolean(media || video.youtubeId)
  if (published && !video.captions && !video.transcript?.trim())
    problems.push('a published video needs captions or a transcript')
  if (published && !video.poster) problems.push('a published video needs its own poster')
  const how = media ? 'self-hosted' : video.youtubeId ? 'YouTube' : null
  if (problems.length) problems.forEach((p) => bad(`videos.js › ${video.id} › ${p}`))
  else ok(`videos.js › ${video.id}: ${how ? `published (${how})` : 'coming soon (no video yet)'}`)
}

// ── Clients ────────────────────────────────────────────────
console.log('\nClients')
if (!Array.isArray(clients)) bad('clients.js must export an array')
else if (!clients.length) ok('clients.js: empty (the clients section is hidden in production)')
else {
  clients.forEach((client, index) => {
    const label = client?.name || `(entry ${index + 1})`
    for (const field of ['name', 'logo', 'alt']) {
      if (typeof client?.[field] !== 'string' || !client[field].trim())
        bad(`clients.js › ${label} › ${field} is required`)
    }
  })
  ok(`clients.js: ${clients.length} clients checked`)
}

// ── Source text: other providers, TODO(client) markers ─────
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
const sources = walk(join(root, 'src'))
  .filter((path) => /\.(jsx?|md|svg|css|html|json)$/.test(path))
  .map((path) => [relative(root, path).replaceAll('\\', '/'), readFileSync(path, 'utf8')])

console.log('\nOther providers')
let providerHits = 0
for (const [file, text] of sources) {
  for (const { label, pattern } of FORBIDDEN_PROVIDERS) {
    if (pattern.test(text)) {
      providerHits += 1
      bad(`${file}: contains ${label}`)
    }
  }
}
if (!providerHits) ok('no other provider names or domains under src/')

console.log('\nPlaces')
let placeHits = 0
for (const [file, text] of sources) {
  for (const { label, pattern } of FORBIDDEN_PLACES) {
    if (pattern.test(text)) {
      placeHits += 1
      bad(`${file}: contains ${label}`)
    }
  }
}
if (!placeHits) ok('no city names under src/ (South Africa only)')

// ── Photos (launch gate) ───────────────────────────────────
console.log('\nPhotos')
const { placeholderPhotos } = await data('photo-status.js')
const { eventTypes, galleryEvents } = await data('gallery-events.js')
const { sampleGalleryEvents, SAMPLE_GALLERY_MARKER } = await data(
  'fixtures/gallery-events.sample.js',
)
const { galleryPhotoIds } = await data('gallery.js')
const shown = [...new Set([...galleryPhotoIds, ...categories.map((c) => c.image).filter(Boolean)])]
const placeholders = shown.filter((id) => placeholderPhotos.includes(id))
if (!placeholders.length) ok('Training in action and category photos are all real')
else if (strict) bad(`placeholder photos still in use: ${placeholders.join(', ')} (launch gate)`)
else
  ok(
    `${placeholders.length} placeholder photos in use (${placeholders.join(', ')}): --strict fails until replaced`,
  )
if (!galleryEvents.length)
  ok('event gallery: no real events yet (production hides it; demo builds show the samples)')

// ── Event gallery (data, files, metadata) ──────────────────
console.log('\nEvent gallery')
const GALLERY_DIR = join(root, 'src/assets/gallery')
const MAX_PHOTO_BYTES = 400 * 1024
/** RIFF chunk ids of a WebP file (metadata lives in EXIF, XMP and ICCP chunks). */
const webpChunks = (buffer) => {
  const ids = []
  for (let i = 12; i + 8 <= buffer.length;) {
    const size = buffer.readUInt32LE(i + 4)
    ids.push(buffer.toString('latin1', i, i + 4))
    i += 8 + size + (size & 1)
  }
  return ids
}

/**
 * Validates one gallery data set: fields, alt text, every photo file present (under 400 KB,
 * metadata stripped). `assets` is the folder holding the event folders.
 */
function checkGallery(events, { file, assets, sample = false }) {
  let problems = 0
  const galleryBad = (msg) => {
    problems += 1
    bad(`${file} › ${msg}`)
  }
  const slugs = new Set()
  let photoCount = 0
  for (const event of events) {
    const where = event?.slug ?? '(no slug)'
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(event?.slug ?? ''))
      galleryBad(`${where}: slug must be kebab-case`)
    if (slugs.has(event.slug)) galleryBad(`${where}: duplicate slug`)
    slugs.add(event.slug)
    if (sample && event.sample !== SAMPLE_GALLERY_MARKER)
      galleryBad(`${where}: sample events need the sample marker`)
    if (!sample && event.sample) galleryBad(`${where}: sample event in the real data`)
    if (!event.title) galleryBad(`${where}: title is required`)
    if (
      event.month != null &&
      !(Number.isInteger(event.month) && event.month >= 1 && event.month <= 12)
    )
      galleryBad(`${where}: month must be 1–12 or null`)
    if (event.year != null && !Number.isInteger(event.year))
      galleryBad(`${where}: year must be a number or null`)
    if (event.type != null && !eventTypes[event.type])
      galleryBad(`${where}: unknown type "${event.type}"`)
    if (typeof event.consentConfirmed !== 'boolean')
      galleryBad(`${where}: consentConfirmed must be true or false`)
    if (strict && !sample && !event.consentConfirmed)
      galleryBad(`${where}: consent not confirmed (POPIA, launch gate)`)
    if (!Array.isArray(event.photos) || !event.photos.length) {
      galleryBad(`${where}: photos[] is empty`)
      continue
    }
    if (!event.photos.some((photo) => photo.file === event.cover))
      galleryBad(`${where}: cover is not one of its photos`)
    const dir = join(assets, event.slug)
    const files = existsSync(dir) ? readdirSync(dir) : []
    for (const photo of event.photos) {
      photoCount += 1
      const at = `${where}/${photo.file}`
      if (sample !== photo.file.startsWith('sample-'))
        galleryBad(`${at}: sample photo files (and only those) start with "sample-"`)
      if (
        !photo.alt ||
        photo.alt.trim().length < 15 ||
        /^(an? )?(event )?(photo|image|picture)\b/i.test(photo.alt)
      )
        galleryBad(`${at}: alt text must describe the action`)
      if (!Number.isInteger(photo.width) || !Number.isInteger(photo.height))
        galleryBad(`${at}: width and height are required`)
      const orientation =
        photo.width > photo.height
          ? 'landscape'
          : photo.width < photo.height
            ? 'portrait'
            : 'square'
      if (photo.orientation !== orientation)
        galleryBad(`${at}: orientation should be "${orientation}"`)
      if (!/^data:image\//.test(photo.blur ?? '')) galleryBad(`${at}: blur preview missing`)
      const prefix = `${photo.file}-`
      const sizes = files.filter(
        (name) => name.startsWith(prefix) && /^\d+\.webp$/.test(name.slice(prefix.length)),
      )
      if (!sizes.length) galleryBad(`${at}: no files in ${relative(root, dir)}`)
      for (const name of sizes) {
        const buffer = readFileSync(join(dir, name))
        if (buffer.length > MAX_PHOTO_BYTES)
          galleryBad(`${event.slug}/${name}: ${Math.round(buffer.length / 1024)} KB (max 400 KB)`)
        const meta = webpChunks(buffer).filter((id) => ['EXIF', 'XMP ', 'ICCP'].includes(id))
        if (meta.length)
          galleryBad(`${event.slug}/${name}: metadata not stripped (${meta.join(', ').trim()})`)
      }
    }
  }
  if (!problems) {
    const confirmed = events.filter((event) => event.consentConfirmed).length
    ok(
      `${file}: ${events.length} events, ${photoCount} photos, all valid` +
        (sample ? ' (demo samples)' : `; ${confirmed} with consent confirmed`),
    )
  }
}
checkGallery(galleryEvents, { file: 'gallery-events.js', assets: GALLERY_DIR })
checkGallery(sampleGalleryEvents, {
  file: 'fixtures/gallery-events.sample.js',
  assets: join(GALLERY_DIR, 'sample'),
  sample: true,
})

console.log('\nTODO(client) markers')
const counts = sources
  .map(([file, text]) => [file, (text.match(/TODO\(client\)/g) ?? []).length])
  .filter(([, n]) => n > 0)
  .sort(([a], [b]) => a.localeCompare(b))
const total = counts.reduce((sum, [, n]) => sum + n, 0)
const width = Math.max(...counts.map(([file]) => file.length), 0)
counts.forEach(([file, n]) => console.log(`  ${file.padEnd(width)}  ${String(n).padStart(3)}`))
console.log(`  ${'Total'.padEnd(width)}  ${String(total).padStart(3)}`)
if (strict && total > 0) bad(`${total} TODO(client) markers remain (launch gate requires none)`)

// ── Result ─────────────────────────────────────────────────
console.log(failures ? `\n✗ ${failures} problem(s) found.` : '\n✓ Content check passed.')
process.exit(failures ? 1 : 0)
