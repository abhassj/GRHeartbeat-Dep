#!/usr/bin/env node
// Course data-source test: npm run test:courses
//
// Loads src/lib/courses.js through Vite's SSR module loader (no extra dependencies) in three
// set-ups and checks the data-source rules from lib/courses.js:
// 1. Real SA data, development: only real courses, never a sample fixture, no sample banner.
// 2. SA data emptied (a plugin swaps courses.sa.js for []), development: samples stand in.
// 3. SA data emptied, production (samples compiled out): no courses at all, empty states.
// Plus the computed facts the pages rely on (stat count, levels, related order).

import { createServer } from 'vite'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
let failures = 0
const check = (label, condition, detail = '') => {
  console.log(`  ${condition ? '✓' : '✗'} ${label}${detail ? ` — ${detail}` : ''}`)
  if (!condition) failures += 1
}

/** A Vite plugin that replaces src/data/courses.sa.js (full and list index) with []. */
const SA_FILE = /\/src\/data\/courses\.sa\.js(\?course-index)?$/
const emptySa = {
  name: 'test-empty-sa',
  enforce: 'pre',
  load(id) {
    if (SA_FILE.test(id.replaceAll('\\', '/'))) return 'export default []'
  },
}

async function load({ empty = false, production = false } = {}) {
  const server = await createServer({
    root,
    configFile: `${root}vite.config.js`,
    logLevel: 'error',
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: 'custom',
    plugins: empty ? [emptySa] : [],
    define: production ? { 'import.meta.env.DEV': 'false' } : {},
  })
  try {
    const courses = await server.ssrLoadModule('/src/lib/courses.js')
    const details = await server.ssrLoadModule('/src/lib/course-details.js')
    const photoPlan = await server.ssrLoadModule('/src/lib/photo-plan.js')
    const galleryHome = await server.ssrLoadModule('/src/lib/gallery-home.js')
    const { categories } = await server.ssrLoadModule('/src/data/categories.js')
    const { site } = await server.ssrLoadModule('/src/data/site.js')
    return { courses, details, site, photoPlan, galleryHome, categories }
  } finally {
    await server.close()
  }
}

console.log('\n1. Real SA data (development)')
{
  const { courses, details, site } = await load()
  const sa = courses.getCoursesByRegion('sa')
  check(
    'list entries are slim (no detail text)',
    sa.every(
      (c) => !('deliveryOptions' in c) && !('assessment' in c) && Array.isArray(c.deliveryTypes),
    ),
  )
  const full = details.getCourseDetail('sa', 'evacuation-marshal')
  check(
    'detail records are complete',
    full?.addOn?.title && full.deliveryOptions.length === 2 && full.systemRequirements?.hardware,
  )
  check('SA list is the real data', sa.length === 14, `${sa.length} courses`)
  check(
    'no sample fixture mixed in',
    sa.every((c) => !c.sample),
  )
  check('sample banner off for courses', courses.isUsingSampleCourses() === false)
  check('featured = the 6 chosen programmes', courses.getFeaturedCourses('sa').length === 6)
  check('home stat counts skills programmes', site.stats.courses === 11, `${site.stats.courses}`)
  const facts = courses.getRegionFacts('sa')
  check(
    'region facts',
    facts.programmes === 11 && facts.levels.join('–') === '2–6' && facts.delivery.length === 2,
    `${facts.programmes} programmes, NQF ${facts.levels.join('–')}, ${facts.delivery.join(' + ')}`,
  )
  const marshal = courses.getCourseBySlug('sa', 'evacuation-marshal')
  const related = courses.getRelatedCourses(marshal).map((c) => c.nqfLevel)
  check('related: same category, by level', related.join() === '5', related.join())
  const ohs = courses.getRelatedCourses(
    courses.getCourseBySlug('sa', 'incident-investigation-team-leader'),
  )
  check(
    'related: max 3, ascending level',
    ohs.length === 3 && ohs.every((c, i, list) => i === 0 || list[i - 1].nqfLevel <= c.nqfLevel),
    ohs.map((c) => c.nqfLevel).join(','),
  )
  check('unknown slug → null', courses.getCourseBySlug('sa', 'nope') === null)
  check('UK has no courses', courses.getCoursesByRegion('uk').length === 0)
}

console.log('\n2. SA data emptied (development)')
{
  const { courses } = await load({ empty: true })
  const sa = courses.getCoursesByRegion('sa')
  check('samples stand in', sa.length > 0 && sa.every((c) => c.sample), `${sa.length} samples`)
  check('sample banner on for courses', courses.isUsingSampleCourses() === true)
}

console.log('\n3. SA data emptied (production: samples compiled out)')
{
  const { courses, details, site } = await load({ empty: true, production: true })
  check('no courses', courses.getCoursesByRegion('sa').length === 0)
  check('no detail record', details.getCourseDetail('sa', 'evacuation-marshal') === null)
  check(
    'Find your course falls back to categories',
    courses.getFindYourCourse('sa').mode === 'categories',
  )
  check('region facts are empty', courses.getRegionFacts('sa').programmes === 0)
  check('home stat hidden (0)', site.stats.courses === 0)
}

console.log('\n4. Photo reuse (production: each photo at most once per page)')
{
  const { photoPlan, galleryHome, categories } = await load({ production: true })
  const plan = photoPlan.getHomePhotoPlan()
  const ids = Object.entries(plan)
    .filter(([, id]) => id)
    .map(([, id]) => id)
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i)
  check(
    'home: no photo shown twice',
    dupes.length === 0,
    dupes.length ? `repeated: ${dupes}` : ids.join(', '),
  )
  const categoryPhotos = categories.map((c) => c.image).filter(Boolean)
  const videoPosters = Object.entries(plan).filter(([slot, id]) => slot.startsWith('video.') && id)
  check(
    'video cards never use a category photo',
    videoPosters.every(([, id]) => !categoryPhotos.includes(id)),
  )
  check('gallery hidden until 4+ real photos', galleryHome.getHomeHighlights().length === 0)
  check('/courses/sa uses no photos', Object.keys(photoPlan.getCoursesPhotoPlan()).length === 0)
}
{
  const { galleryHome } = await load()
  check('development still shows the gallery', galleryHome.getHomeHighlights().length > 0)
}

console.log(failures ? `\n✗ ${failures} check(s) failed.` : '\n✓ Course data tests passed.')
process.exit(failures ? 1 : 0)
