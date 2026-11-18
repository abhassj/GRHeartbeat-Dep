// Labels for course cards and facts (home, course list and detail pages). No imports, so the
// home page's course cards pull in nothing else. Enquiry messages live in course-pages.js.

export const courseLabels = {
  nqf: (level) => `NQF ${level}`,
  nqfLevel: (level) => `NQF Level ${level}`,
  nqfMarker: (level, max) => `NQF level ${level} of ${max}`,
  credits: (n) => `${n} ${n === 1 ? 'credit' : 'credits'}`,
  viewCourse: 'View course',
  viewProgramme: 'View programme',
  viewTrack: 'View track',
  // Display labels for the delivery option types (keys: courses.schema.js › DELIVERY_MODES).
  delivery: { blended: 'Blended learning', distance: 'Distance learning' },
  deliveryShort: { blended: 'Blended', distance: 'Distance' },
  acceleratorBadge: 'Workplace Accelerator',
  // Shown with the programme code. TODO(client) for the provider number lives in site.js.
  accreditation: (body) => `${body} accredited skills programme`,
  providerNumber: (number) => `Provider accreditation no. ${number}`,
}
