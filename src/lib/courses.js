import { categories } from '@/data/categories'
import saCourses from '@/data/courses.sa?course-index'
import ukCourses from '@/data/courses.uk?course-index'
import { courseSelect } from '@/data/forms'
import { sampleCourses } from '@/data/fixtures/courses.sample?course-index'
import { courseSource } from '@/lib/course-source'
import { SAMPLES_ENABLED } from '@/lib/samples'

/*
 * The only way components reach course data (plan rule 8: never reference a slug directly).
 *
 * These are the slim list entries (courses.schema.js › LIST_FIELDS, plus deliveryTypes):
 * enough for menus, cards, filters and counts. The course detail page reads full records
 * through lib/course-details.js, which loads with its own route chunk.
 *
 * Data source rule per region: real data if the file is non-empty, else the sample fixtures
 * in development only, else [] (lib/course-source.js).
 */
export { SAMPLES_ENABLED }

const realCourses = { sa: saCourses, uk: ukCourses }
// The ternary folds at build time, so production bundles never reference the fixtures.
const source = courseSource(realCourses, SAMPLES_ENABLED ? sampleCourses : [])

// Development only: validate every full course file on load and warn (never throw). The
// dynamic imports sit inside a build-time-false branch, so production never includes them.
if (import.meta.env.DEV) {
  Promise.all([
    import('@/data/courses.schema'),
    import('@/data/courses.sa'),
    import('@/data/courses.uk'),
    import('@/data/fixtures/courses.sample'),
  ]).then(([{ validateCourseList }, sa, uk, fixtures]) => {
    const files = {
      'courses.sa.js': sa.default,
      'courses.uk.js': uk.default,
      'fixtures/courses.sample.js': fixtures.sampleCourses,
    }
    for (const [file, list] of Object.entries(files)) {
      for (const { slug, errors } of validateCourseList(list).invalid) {
        for (const { field, message } of errors) {
          console.warn(`[courses] ${file} › ${slug} › ${field}: ${message}`)
        }
      }
    }
  })
}

export const getCoursesByRegion = (region) => source(region)

export const hasCourses = (region) => source(region).length > 0

/** True when any region is currently showing sample fixtures (drives the dev banner). */
export const isUsingSampleCourses = () =>
  Object.keys(realCourses).some((region) => source(region).some((course) => course.sample))

export const getCourseBySlug = (region, slug) =>
  source(region).find((course) => course.slug === slug) ?? null

export const getFeaturedCourses = (region, limit = 6) =>
  source(region)
    .filter((course) => course.featured)
    .slice(0, limit)

export const getCoursesByCategory = (region, categoryId, limit = Infinity) =>
  source(region)
    .filter((course) => course.category === categoryId)
    .slice(0, limit)

/** Order by NQF level (accelerators, with no level, last), keeping data order within a level. */
export const byLevel = (a, b) => (a.nqfLevel ?? 99) - (b.nqfLevel ?? 99)

/** Same category, ordered by NQF level, excluding the course itself. */
export const getRelatedCourses = (course, limit = 3) =>
  source(course.region)
    .filter((other) => other.category === course.category && other.slug !== course.slug)
    .sort(byLevel)
    .slice(0, limit)

export const isProgramme = (course) => course.type === 'skills-programme'
export const isAccelerator = (course) => course.type === 'accelerator'

/**
 * A required value the client has not supplied yet is a placeholder string starting with the
 * client TODO marker (built in two parts below, so this code is not counted as an open TODO by
 * check:content and never blocks the --strict launch gate).
 * Pages hide pending values in production and flag them in development.
 */
const PENDING = 'TODO' + '(client)'
export const isPending = (value) => typeof value === 'string' && value.startsWith(PENDING)

/** Headline facts for a region's course list, computed from the data. */
export function getRegionFacts(region) {
  const programmes = source(region).filter(isProgramme)
  const levels = programmes.map((course) => course.nqfLevel)
  const delivery = new Set(programmes.flatMap((course) => course.deliveryTypes))
  return {
    programmes: programmes.length,
    accelerators: source(region).filter(isAccelerator).length,
    levels: levels.length ? [Math.min(...levels), Math.max(...levels)] : null,
    delivery: [...delivery],
  }
}

/** The NQF levels that occur in a region, ascending. */
export const getLevels = (region) =>
  [
    ...new Set(
      source(region)
        .filter(isProgramme)
        .map((course) => course.nqfLevel),
    ),
  ].sort((a, b) => a - b)

export const getCategories = () => categories

export const getCategory = (id) => categories.find((category) => category.id === id) ?? null

export const courseUrl = (course) => `/courses/${course.region}/${course.slug}`

export const categoryUrl = (region, categoryId) => `/courses/${region}?category=${categoryId}`

/*
 * Selectors for the course consumers built in later phases. Each one already returns a
 * usable shape with zero courses, so its section can never render empty.
 */

/** What we do (4.4): one pillar per category, with up to `chips` course links (may be []). */
export const getPillars = (region, chips = 3) =>
  categories.map((category) => ({
    ...category,
    courses: getCoursesByCategory(region, category.id, chips),
    url: categoryUrl(region, category.id),
  }))

/**
 * Find your course (4.5): featured courses when there are any, otherwise the categories
 * (the "course list is being updated" state).
 */
export function getFindYourCourse(region, limit = 6) {
  const featured = getFeaturedCourses(region, limit)
  if (featured.length) {
    return { mode: 'courses', courses: featured, total: getCoursesByRegion(region).length }
  }
  return {
    mode: 'categories',
    categories: categories.map((category) => ({
      ...category,
      url: categoryUrl(region, category.id),
    })),
  }
}

/**
 * Contact form (Phase 6): a course select, or a category select when there are no courses.
 * Always ends with "Not sure yet".
 */
export function getCourseSelectOptions(region) {
  const courses = getCoursesByRegion(region)
  const notSure = { value: courseSelect.notSureValue, label: courseSelect.notSure }
  if (courses.length) {
    return {
      kind: 'course',
      label: courseSelect.courseLabel,
      options: [...courses.map((course) => ({ value: course.slug, label: course.title })), notSure],
    }
  }
  return {
    kind: 'category',
    label: courseSelect.categoryLabel,
    options: [
      ...categories.map((category) => ({ value: category.id, label: category.title })),
      notSure,
    ],
  }
}
