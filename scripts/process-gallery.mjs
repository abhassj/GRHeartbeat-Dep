#!/usr/bin/env node
// Event gallery processing: npm run gallery:process [-- --src <folder>] [-- --dry-run]
//
// Reads the client's event photos from docs/media-src/gallery/ (gitignored), one folder per
// event, named YYYY-MM_event-name where known (e.g. 2026-03_first-aid-acme). Curate first:
// keep only the photos to publish in those folders (about 20 per event, 150 in total; no
// blurry, dark or near-duplicate shots, nothing showing poor first-aid technique).
//
// For every photo it:
// - auto-rotates from EXIF, then strips ALL metadata (sharp writes none by default);
// - exports WebP at 800w and 1600w (never upscaled: the original width if smaller), each
//   under 400 KB, to src/assets/gallery/<event-slug>/<file>-<width>.webp;
// - makes a 16px blurred preview (data URI);
// - rewrites src/data/gallery-events.js, keeping the hand-edited fields of existing events
//   and photos (title, type, cover, consentConfirmed, alt, highlight). New events start with
//   consentConfirmed: false and alt text marked TODO(client).
// It prints a curation report: sizes, and photos that look dark, soft or near-duplicate.
//
// Needs sharp (approved as a devDependency for this script): npm install --save-dev sharp

import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { basename, extname, join, relative } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const args = process.argv.slice(2)
const flag = (name) => args.includes(name)
const option = (name, fallback) => {
  const i = args.indexOf(name)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const SRC = join(root, option('--src', 'docs/media-src/gallery'))
const ASSETS = join(root, 'src/assets/gallery')
const DATA = join(root, 'src/data/gallery-events.js')
const DRY = flag('--dry-run')
const WIDTHS = [800, 1600]
const MAX_BYTES = 400 * 1024
const IMAGE = /\.(jpe?g|png|webp|tiff?|heic|heif|avif)$/i

let sharp
try {
  sharp = (await import('sharp')).default
} catch {
  console.error('✗ sharp is not installed. Run: npm install --save-dev sharp')
  process.exit(1)
}
if (!existsSync(SRC) || !readdirSync(SRC).length) {
  console.error(`✗ No event folders in ${relative(root, SRC)} (one folder per event).`)
  process.exit(1)
}

const kebab = (text) =>
  text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
const titleCase = (slug) =>
  slug.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())

/** "2026-03_first-aid-acme" → { slug: 'first-aid-acme', year: 2026, month: 3 }. */
function parseFolder(name) {
  const match = name.match(/^(\d{4})-(\d{2})[_\s-]+(.+)$/)
  if (!match) return { slug: kebab(name), year: null, month: null }
  return { slug: kebab(match[3]), year: Number(match[1]), month: Number(match[2]) }
}

/** WebP under MAX_BYTES: lowers the quality step by step (never below 50). */
async function encode(image, width) {
  for (let quality = 82; ; quality -= 6) {
    const buffer = await image.clone().resize({ width }).webp({ quality, effort: 6 }).toBuffer()
    if (buffer.length <= MAX_BYTES || quality <= 50) return buffer
  }
}

/** 64-bit difference hash, for near-duplicate detection. */
async function dhash(image) {
  const pixels = await image.clone().greyscale().resize(9, 8, { fit: 'fill' }).raw().toBuffer()
  let bits = ''
  for (let y = 0; y < 8; y += 1) {
    for (let x = 0; x < 8; x += 1) bits += pixels[y * 9 + x] > pixels[y * 9 + x + 1] ? '1' : '0'
  }
  return bits
}
const distance = (a, b) => [...a].filter((bit, i) => bit !== b[i]).length

const existing = existsSync(DATA)
  ? await import(`${pathToFileURL(DATA).href}?v=${statSync(DATA).mtimeMs}`)
  : { eventTypes: {}, galleryEvents: [] }
const previous = new Map(existing.galleryEvents.map((event) => [event.slug, event]))

const report = []
const hashes = []
const events = []
for (const folder of readdirSync(SRC).sort()) {
  const dir = join(SRC, folder)
  if (!statSync(dir).isDirectory()) continue
  const { slug, year, month } = parseFolder(folder)
  const old = previous.get(slug)
  const oldPhotos = new Map((old?.photos ?? []).map((photo) => [photo.file, photo]))
  const photos = []
  for (const name of readdirSync(dir)
    .filter((n) => IMAGE.test(n))
    .sort()) {
    const file = kebab(basename(name, extname(name)))
    // Auto-rotate from EXIF into a clean buffer: no metadata is carried over.
    const { data, info } = await sharp(join(dir, name))
      .rotate()
      .toBuffer({ resolveWithObject: true })
    const image = sharp(data)
    const { width, height } = info
    const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))]
    const sizes = []
    for (const w of widths) {
      const buffer = await encode(image, w)
      sizes.push(`${w}w ${Math.round(buffer.length / 1024)} KB`)
      if (!DRY) {
        mkdirSync(join(ASSETS, slug), { recursive: true })
        writeFileSync(join(ASSETS, slug, `${file}-${w}.webp`), buffer)
      }
    }
    const preview = await image
      .clone()
      .resize({ width: 16 })
      .blur(0.8)
      .webp({ quality: 40 })
      .toBuffer()
    const stats = await image.clone().stats()
    const brightness =
      (stats.channels[0].mean + stats.channels[1].mean + stats.channels[2].mean) / 3
    const flags = []
    if (brightness < 55) flags.push('dark')
    if (stats.sharpness < 1.2) flags.push('soft')
    const hash = await dhash(image)
    const twin = hashes.find((h) => distance(h.hash, hash) <= 6)
    if (twin) flags.push(`near-duplicate of ${twin.id}`)
    hashes.push({ id: `${slug}/${file}`, hash })
    report.push(
      `${slug}/${file}  ${width}×${height}  ${sizes.join(', ')}${flags.length ? `  ⚠ ${flags.join(', ')}` : ''}`,
    )

    const kept = oldPhotos.get(file)
    photos.push({
      file,
      alt: kept?.alt ?? 'TODO(client): describe the action in this photo',
      width,
      height,
      orientation: width > height ? 'landscape' : width < height ? 'portrait' : 'square',
      ...(kept?.highlight ? { highlight: true } : {}),
      blur: `data:image/webp;base64,${preview.toString('base64')}`,
    })
  }
  if (!photos.length) continue
  events.push({
    slug,
    title: old?.title ?? titleCase(slug),
    month: old?.month ?? month,
    year: old?.year ?? year,
    type: old?.type ?? null,
    cover: photos.some((photo) => photo.file === old?.cover) ? old.cover : photos[0].file,
    // TODO(client): confirm the people shown agreed to appear online (POPIA).
    consentConfirmed: old?.consentConfirmed ?? false,
    photos,
  })
}

const header = `/*
 * Event gallery (About, #gallery) and its highlights on Home ("Training in action").
 * Generated by \`npm run gallery:process\` from docs/media-src/gallery/; hand-edited fields
 * (title, type, cover, consentConfirmed, alt, highlight) are kept when it runs again.
 * Plain data with no imports, so the Node content check can read it. Photos live in
 * src/assets/gallery/<slug>/<file>-<width>.webp. A normal production build shows only events
 * with consentConfirmed: true (POPIA). TODO(client): review titles, alt text and consent.
 */
`
const source = `${header}
export const eventTypes = ${JSON.stringify(existing.eventTypes ?? {}, null, 2)}

export const galleryEvents = ${JSON.stringify(events, null, 2)}
`
console.log(
  `\nEvent gallery: ${events.length} events, ${report.length} photos${DRY ? ' (dry run)' : ''}\n`,
)
report.forEach((line) => console.log(`  ${line}`))
if (!DRY) {
  writeFileSync(DATA, source)
  execFileSync(process.execPath, [
    join(root, 'node_modules/prettier/bin/prettier.cjs'),
    '--write',
    DATA,
  ])
  console.log(
    `\n✓ Wrote ${relative(root, DATA)}. Review alt text, highlights and consent, then run npm run check:content.`,
  )
}
