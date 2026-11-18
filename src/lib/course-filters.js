/*
 * Course list filters. The URL is the only state (?category=&level=&q=&view=), so filtered views
 * are shareable and survive refresh. Unknown values are ignored rather than erroring.
 */

const squash = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '')

/** Read the filters from URLSearchParams, keeping only values that exist in the data. */
export function readFilters(params, { categoryIds, levels }) {
  const category = params.get('category')
  const level = Number.parseInt(params.get('level') ?? '', 10)
  return {
    category: categoryIds.includes(category) ? category : null,
    level: levels.includes(level) ? level : null,
    q: (params.get('q') ?? '').slice(0, 80),
    // 'cards' (default) or 'level' (programmes laid out by NQF level).
    view: params.get('view') === 'level' ? 'level' : 'cards',
  }
}

/** New URLSearchParams with `changes` applied; empty values are removed. Other params stay. */
export function writeFilters(params, changes) {
  const next = new URLSearchParams(params)
  for (const [key, value] of Object.entries(changes)) {
    if (value === null || value === undefined || value === '') next.delete(key)
    else next.set(key, String(value))
  }
  return next
}

export const hasActiveFilters = ({ category, level, q }) => Boolean(category || level || q.trim())

/** Title or programme code contains the query (code matches with or without the hyphen). */
export function matchesQuery(course, q) {
  const query = q.trim().toLowerCase()
  if (!query) return true
  if (course.title.toLowerCase().includes(query)) return true
  const code = squash(query)
  return Boolean(code && course.programmeCode && squash(course.programmeCode).includes(code))
}

/** Apply the filters. A level filter only matches skills programmes (accelerators have none). */
export const filterCourses = (courses, { category, level, q }) =>
  courses.filter(
    (course) =>
      (!category || course.category === category) &&
      (!level || course.nqfLevel === level) &&
      matchesQuery(course, q),
  )

/** Course count per category id, for the chips (ignores the category filter itself). */
export const countByCategory = (courses) =>
  courses.reduce((counts, course) => {
    counts[course.category] = (counts[course.category] ?? 0) + 1
    return counts
  }, {})
