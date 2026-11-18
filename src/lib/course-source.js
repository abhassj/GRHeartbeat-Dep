import { SAMPLES_ENABLED } from '@/lib/samples'

/**
 * The data source rule, per region (shared by lib/courses.js and lib/course-details.js):
 * 1. If the region's real data file is non-empty, use only real data.
 * 2. Otherwise use the sample fixtures, but only in development or with VITE_SAMPLE_CONTENT=true.
 * 3. Otherwise there are no courses ([]), and every consumer shows its empty state.
 * SAMPLES_ENABLED is a build-time constant, so production builds drop the fixtures entirely.
 */
export const courseSource = (real, samples) => (region) => {
  const list = real[region] ?? []
  if (list.length) return list
  if (SAMPLES_ENABLED) return samples.filter((course) => course.region === region)
  return []
}
