import { sampleTestimonials } from '@/data/fixtures/testimonials.sample'
import { testimonials, TESTIMONIALS_MIN } from '@/data/testimonials'
import { SAMPLES_ENABLED } from '@/lib/samples'

/**
 * Testimonials: the real ones once there are at least TESTIMONIALS_MIN (3); otherwise the
 * samples in demo and development builds (SAMPLES_ENABLED); otherwise none.
 */
export const getTestimonials = () => {
  if (testimonials.length >= TESTIMONIALS_MIN) return testimonials
  return SAMPLES_ENABLED ? sampleTestimonials : []
}

export const hasTestimonials = () => getTestimonials().length > 0

export const isUsingSampleTestimonials = () => getTestimonials().some((item) => item.sample)
