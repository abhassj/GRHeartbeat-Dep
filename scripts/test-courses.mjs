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

/** A Vite plugin that replaces src/data/courses.sa.js with an empty list. */
const emptySa = {
  name: 'test-empty-sa',
  enforce: 'pre',
  load(id) {
    if (id.replaceAll('\\', '/').endsWith('/src/data/courses.sa.js')) return 'export default []'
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
    const { site } = await server.ssrLoadModule('/src/data/site.js')
    return { courses, site }
  } finally {
    await server.close()
  }
}

console.log('\n1. Real SA data (development)')
{
  const { courses, site } = await load()
  const sa = courses.getCoursesByRegion('sa')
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
  const { courses, site } = await load({ empty: true, production: true })
  check('no courses', courses.getCoursesByRegion('sa').length === 0)
  check(
    'Find your course falls back to categories',
    courses.getFindYourCourse('sa').mode === 'categories',
  )
  check('region facts are empty', courses.getRegionFacts('sa').programmes === 0)
  check('home stat hidden (0)', site.stats.courses === 0)
}

console.log(failures ? `\n✗ ${failures} check(s) failed.` : '\n✓ Course data tests passed.')
process.exit(failures ? 1 : 0)
