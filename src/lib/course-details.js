import saCourses from '@/data/courses.sa'
import ukCourses from '@/data/courses.uk'
import { sampleCourses } from '@/data/fixtures/courses.sample'
import { courseSource } from '@/lib/course-source'
import { SAMPLES_ENABLED } from '@/lib/samples'

/*
 * Full course records (delivery descriptions, requirements, assessment…), for the course
 * detail page only. Everything else uses the slim list entries from lib/courses.js, so this
 * module, and the full data files, load with the detail route's chunk.
 */
// The ternary folds at build time, so production bundles never reference the fixtures.
const source = courseSource({ sa: saCourses, uk: ukCourses }, SAMPLES_ENABLED ? sampleCourses : [])

export const getCourseDetail = (region, slug) =>
  source(region).find((course) => course.slug === slug) ?? null
