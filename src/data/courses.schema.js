import { categories } from './categories.js'

/*
 * Course data model. Two kinds of course share it:
 * - 'skills-programme': a QCTO-accredited skills programme (code, NQF level, credits, delivery
 *   options, system requirements, assessment).
 * - 'accelerator': a short, non-accredited Workplace Accelerator track (best for, modules).
 *
 * Used by:
 * - lib/courses.js in development (console warnings on load; never in production builds)
 * - scripts/check-content.mjs (npm run check:content; part of the launch gate)
 * Relative imports only: plain Node runs this file.
 *
 * A value the client left blank is a placeholder string starting with the TODO marker (or is
 * omitted where optional). TODO strings count as present here; the pages hide them in
 * production (lib/courses.js › isPending) and check:content reports how many remain.
 * Optional and empty means the page section is hidden, never shown as a placeholder.
 */

/**
 * @typedef {'sa' | 'uk'} Region
 * @typedef {'skills-programme' | 'accelerator'} CourseType
 * @typedef {'blended' | 'distance'} DeliveryType
 *
 * @typedef {Object} Course
 * @property {string} slug                 From the title: lowercase, hyphens, no codes. Stable once published.
 * @property {Region} region
 * @property {CourseType} type
 * @property {string} title
 * @property {string} category             An id from categories.js
 * @property {string} summary              1–2 sentences
 * @property {string} [cardSummary]        Optional ≤ 110-char shortening of the summary for cards
 * @property {string} [shortTitle]         Optional ≤ 40-char title for tight spaces (level view)
 * @property {string[]} [audience]         Who it's for, 0–6 chips (empty hides the section)
 * @property {string[]} [outcomes]         What you'll learn, 0–6 points (empty hides the section).
 *                                         Accelerators: outcomes[i] describes modules[i].
 * @property {boolean} [featured]          Up to 6 per region on the home page
 * @property {boolean} [needsReview]       Source content is known to be wrong or incomplete
 *
 * Skills programmes:
 * @property {string} [programmeCode]      e.g. "SP-250603" (required, /^SP-\d{6}$/)
 * @property {string | null} [accreditation]  e.g. "QCTO" (required; null for accelerators)
 * @property {number} [nqfLevel]           1–10 (required)
 * @property {number} [credits]            (required)
 * @property {{ knowledge: number, practical: number } | null} [creditSplit]  Only where stated
 * @property {string} [durationRange]      As written, e.g. "2 to 5 days" (required)
 * @property {string | null} [durationNote]   e.g. "plus a workplace Portfolio of Evidence (PoE)"
 * @property {{ type: DeliveryType, description: string }[]} [deliveryOptions]  (required, ≥ 1)
 * @property {{ hardware: string, software: string } | null} [systemRequirements]
 * @property {{ title: string, description: string } | null} [addOn]
 * @property {boolean} [portfolioOfEvidence]
 * @property {string} [assessment]         Only what the client states (required; TODO if unstated)
 *
 * Accelerators:
 * @property {string} [bestFor]            (required)
 * @property {string[]} [modules]          (required, ≥ 1)
 * @property {string} [icon]               A lucide icon name (src/lib/icons.js) for the track card
 *
 * Optional for every course (section hidden when absent/empty):
 * @property {string[]} [unitStandards]   @property {string[]} [requirements]
 * @property {string[]} [whatToBring]     @property {string | null} [certificateValidity]
 * @property {string | null} [price]      null = "Enquire for pricing"
 * @property {boolean} [sample]           Development fixtures only
 */

export const REGIONS = ['sa', 'uk']

export const COURSE_TYPES = ['skills-programme', 'accelerator']

// Display labels for the delivery option types (replaces the retired deliveryMode).
export const DELIVERY_MODES = {
  blended: 'Blended learning',
  distance: 'Distance learning',
}

export const PROGRAMME_CODE = /^SP-\d{6}$/

/*
 * The fields every list view needs (navbar menu, footer, home, course list). The course-index
 * Vite plugin (vite.config.js) serves `courses.*.js?course-index` with only these fields, so
 * the long detail text (delivery descriptions, requirements, assessment…) stays out of the
 * shared bundle and loads with the course detail page (lib/course-details.js).
 */
export const LIST_FIELDS = [
  'slug',
  'region',
  'type',
  'title',
  'category',
  'summary',
  'cardSummary',
  'shortTitle',
  'icon',
  'programmeCode',
  'accreditation',
  'nqfLevel',
  'credits',
  'durationRange',
  'bestFor',
  'modules',
  'featured',
  'needsReview',
  'sample',
]

/** A course's list entry: LIST_FIELDS plus the delivery option types (no descriptions). */
export const toListEntry = (course) => {
  const entry = {}
  for (const field of LIST_FIELDS) if (course[field] !== undefined) entry[field] = course[field]
  entry.deliveryTypes = (course.deliveryOptions ?? []).map((option) => option.type)
  return entry
}

export const LIMITS = {
  cardSummary: 110,
  shortTitle: 40,
  audience: [0, 6],
  outcomes: [0, 6],
  featuredPerRegion: 6,
  nqfLevel: [1, 10],
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const COMMON_FIELDS = [
  'slug',
  'region',
  'type',
  'title',
  'category',
  'summary',
  'cardSummary',
  'shortTitle',
  'audience',
  'outcomes',
  'featured',
  'needsReview',
  'unitStandards',
  'requirements',
  'whatToBring',
  'certificateValidity',
  'price',
  'sample',
]
const PROGRAMME_FIELDS = [
  'programmeCode',
  'accreditation',
  'nqfLevel',
  'credits',
  'creditSplit',
  'durationRange',
  'durationNote',
  'deliveryOptions',
  'systemRequirements',
  'addOn',
  'portfolioOfEvidence',
  'assessment',
]
const ACCELERATOR_FIELDS = ['bestFor', 'modules', 'accreditation', 'icon']
const FIELDS = {
  'skills-programme': [...COMMON_FIELDS, ...PROGRAMME_FIELDS],
  accelerator: [...COMMON_FIELDS, ...ACCELERATOR_FIELDS],
}

const isText = (value) => typeof value === 'string' && value.trim().length > 0
const isTextList = (value) => Array.isArray(value) && value.every(isText)
const isCount = (value) => typeof value === 'number' && Number.isFinite(value) && value > 0
const nullable = (check) => (value) => value === null || value === undefined || check(value)
const isPair = (value, keys) =>
  value && typeof value === 'object' && keys.every((key) => isText(value[key]))

/**
 * Validate one course. Returns { valid, errors }, where each error is { field, message }.
 * @param {Course} course
 * @param {{ categoryIds?: string[] }} [options]
 */
export function validateCourse(course, { categoryIds = categories.map((c) => c.id) } = {}) {
  const errors = []
  const fail = (field, message) => errors.push({ field, message })

  if (!course || typeof course !== 'object') {
    return { valid: false, errors: [{ field: '(course)', message: 'must be an object' }] }
  }

  // Common
  if (!isText(course.slug)) fail('slug', 'is required')
  else if (!SLUG.test(course.slug)) fail('slug', 'must be lowercase words joined by hyphens')
  else if (/(^|-)sp-?\d/.test(course.slug)) fail('slug', 'must not contain a programme code')
  if (!REGIONS.includes(course.region)) fail('region', `must be one of: ${REGIONS.join(', ')}`)
  if (!COURSE_TYPES.includes(course.type)) {
    fail('type', `must be one of: ${COURSE_TYPES.join(', ')}`)
  }
  for (const field of ['title', 'summary']) {
    if (!isText(course[field])) fail(field, 'is required')
  }
  if (!categoryIds.includes(course.category)) {
    fail('category', `must be one of the categories in categories.js: ${categoryIds.join(', ')}`)
  }
  for (const field of ['cardSummary', 'shortTitle']) {
    if (course[field] === undefined) continue
    if (!isText(course[field])) fail(field, 'must be text (or left out)')
    else if (course[field].length > LIMITS[field]) {
      fail(field, `must be at most ${LIMITS[field]} characters (has ${course[field].length})`)
    }
  }
  if (course.icon !== undefined && !isText(course.icon)) fail('icon', 'must be a lucide icon name')
  for (const field of ['audience', 'outcomes']) {
    const [min, max] = LIMITS[field]
    const list = course[field]
    if (list === undefined) continue
    if (!isTextList(list)) fail(field, 'must be a list of text points')
    else if (list.length < min || list.length > max) {
      fail(field, `needs ${min}–${max} points (has ${list.length})`)
    }
  }
  for (const field of ['requirements', 'whatToBring', 'unitStandards']) {
    if (course[field] !== undefined && !isTextList(course[field])) {
      fail(field, 'must be a list of text points (or empty)')
    }
  }
  for (const field of ['certificateValidity', 'price']) {
    if (!nullable(isText)(course[field])) fail(field, 'must be text or null')
  }
  for (const field of ['featured', 'needsReview', 'sample']) {
    if (course[field] !== undefined && typeof course[field] !== 'boolean') {
      fail(field, 'must be true or false')
    }
  }

  if (course.type === 'skills-programme') {
    if (!isText(course.programmeCode)) fail('programmeCode', 'is required for a skills programme')
    else if (!PROGRAMME_CODE.test(course.programmeCode)) {
      fail('programmeCode', 'must look like SP-123456')
    }
    if (!isText(course.accreditation)) fail('accreditation', 'is required (e.g. "QCTO")')
    const [minLevel, maxLevel] = LIMITS.nqfLevel
    const level = course.nqfLevel
    if (!(Number.isInteger(level) && level >= minLevel && level <= maxLevel)) {
      fail('nqfLevel', `must be a whole number from ${minLevel} to ${maxLevel}`)
    }
    if (!isCount(course.credits)) fail('credits', 'must be a positive number')
    if (course.creditSplit !== null && course.creditSplit !== undefined) {
      const { knowledge, practical } = course.creditSplit
      if (!isCount(knowledge) || !isCount(practical)) {
        fail('creditSplit', 'must be { knowledge, practical } with positive numbers, or null')
      } else if (knowledge + practical !== course.credits) {
        fail('creditSplit', `knowledge + practical (${knowledge + practical}) must equal credits`)
      }
    }
    if (!isText(course.durationRange)) fail('durationRange', 'is required (e.g. "2 to 5 days")')
    if (!nullable(isText)(course.durationNote)) fail('durationNote', 'must be text or null')
    const options = course.deliveryOptions
    if (!Array.isArray(options) || options.length === 0) {
      fail('deliveryOptions', 'needs at least one { type, description }')
    } else {
      options.forEach((option, index) => {
        if (!(option?.type in DELIVERY_MODES)) {
          fail(`deliveryOptions[${index}].type`, `must be one of: ${Object.keys(DELIVERY_MODES)}`)
        }
        if (!isText(option?.description))
          fail(`deliveryOptions[${index}].description`, 'is required')
      })
      const types = options.map((option) => option?.type)
      if (new Set(types).size !== types.length) fail('deliveryOptions', 'lists a type twice')
    }
    if (!nullable((v) => isPair(v, ['hardware', 'software']))(course.systemRequirements)) {
      fail('systemRequirements', 'must be { hardware, software } or null')
    }
    if (!nullable((v) => isPair(v, ['title', 'description']))(course.addOn)) {
      fail('addOn', 'must be { title, description } or null')
    }
    if (typeof course.portfolioOfEvidence !== 'boolean') {
      fail('portfolioOfEvidence', 'must be true or false')
    }
    if (!isText(course.assessment)) fail('assessment', 'is required for a skills programme')
  }

  if (course.type === 'accelerator') {
    if (!isText(course.bestFor)) fail('bestFor', 'is required for an accelerator')
    if (!isTextList(course.modules) || course.modules.length === 0) {
      fail('modules', 'needs at least one module')
    }
    if (course.accreditation !== null && course.accreditation !== undefined) {
      fail('accreditation', 'must be null for an accelerator')
    }
    if (course.outcomes?.length && course.outcomes.length !== course.modules?.length) {
      fail('outcomes', 'must describe each module in order (same length as modules), or be empty')
    }
  }

  const known = FIELDS[course.type] ?? COMMON_FIELDS
  for (const field of Object.keys(course)) {
    if (!known.includes(field)) {
      fail(field, `is not a known field for type "${course.type}" (typo?)`)
    }
  }

  return { valid: errors.length === 0, errors }
}

/**
 * Validate a whole course file: every course, plus unique slugs and codes and the featured limit.
 * Returns { valid, invalid: [{ slug, errors }] }.
 */
export function validateCourseList(list, options) {
  const invalid = []
  if (!Array.isArray(list)) {
    return {
      valid: false,
      invalid: [{ slug: '(file)', errors: [{ field: '(file)', message: 'must export an array' }] }],
    }
  }

  const seen = new Map()
  const codes = new Map()
  list.forEach((course, index) => {
    const { errors } = validateCourse(course, options)
    const slug = course?.slug || `(entry ${index + 1})`
    if (seen.has(course?.slug)) {
      errors.push({ field: 'slug', message: `duplicates entry ${seen.get(course.slug) + 1}` })
    } else if (course?.slug) {
      seen.set(course.slug, index)
    }
    if (course?.programmeCode) {
      if (codes.has(course.programmeCode)) {
        errors.push({
          field: 'programmeCode',
          message: `duplicates entry ${codes.get(course.programmeCode) + 1}`,
        })
      } else codes.set(course.programmeCode, index)
    }
    if (errors.length) invalid.push({ slug, errors })
  })

  for (const region of REGIONS) {
    const featured = list.filter((course) => course?.region === region && course.featured).length
    if (featured > LIMITS.featuredPerRegion) {
      invalid.push({
        slug: `(region ${region})`,
        errors: [
          {
            field: 'featured',
            message: `${featured} courses are featured; the home page shows at most ${LIMITS.featuredPerRegion}`,
          },
        ],
      })
    }
  }

  return { valid: invalid.length === 0, invalid }
}
