// Client testimonials (real), shown on About once there are at least TESTIMONIALS_MIN.
// Until then demo and development builds show the samples in
// data/fixtures/testimonials.sample.js (lib/testimonials.js). Kept apart from about.js so the
// sample banner (on every page) can check them without loading the About copy.
//
// TODO(client): client testimonials, with permission to publish:
// { quote, role, sector (industry, or the course for a learner), kind: 'company' |
// 'individual', name? }. No star ratings.
export const testimonials = []

export const TESTIMONIALS_MIN = 3
