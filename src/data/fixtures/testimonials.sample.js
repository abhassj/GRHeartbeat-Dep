// SAMPLE testimonials for the demo build. Not real quotes: attributed by role and sector or
// course only (no names, no companies, no ratings). Used only while SAMPLES_ENABLED and the
// real list (about.testimonials.items) has fewer than three entries. check:dist fails a
// normal production build containing the marker below.

export const SAMPLE_TESTIMONIAL_MARKER = 'gr-sample-testimonial'

export const sampleTestimonials = [
  {
    sample: SAMPLE_TESTIMONIAL_MARKER,
    kind: 'company',
    quote:
      'They trained our whole warehouse team on site. Everyone had real time on the manikins, and by the end of the day people felt confident, not just certified.',
    role: 'HSE Manager',
    sector: 'Logistics',
  },
  {
    sample: SAMPLE_TESTIMONIAL_MARKER,
    kind: 'company',
    quote:
      'The OHS risk assessment training gave our supervisors a clear method they now use every week. It was built around our own workplace, not a generic slide deck.',
    role: 'Operations Manager',
    sector: 'Manufacturing',
  },
  {
    sample: SAMPLE_TESTIMONIAL_MARKER,
    kind: 'individual',
    quote:
      'Hands-on from start to finish. Practising CPR and the recovery position on proper equipment made it stick in a way reading never could.',
    role: 'Learner',
    sector: 'Intermediate First Responder',
  },
  {
    sample: SAMPLE_TESTIMONIAL_MARKER,
    kind: 'company',
    quote:
      'After the evacuation marshal course our next drill was the smoothest we have had. Every marshal knew exactly where to stand and what to do.',
    role: 'Facilities Manager',
    sector: 'Corporate office',
  },
  {
    sample: SAMPLE_TESTIMONIAL_MARKER,
    kind: 'company',
    quote:
      'They planned the dates around our shifts and came to our site. The facilitator was patient with every question and kept the whole group involved.',
    role: 'HR Manager',
    sector: 'Construction',
  },
  {
    sample: SAMPLE_TESTIMONIAL_MARKER,
    kind: 'individual',
    quote:
      'I booked a first aid course for myself and left knowing what to do in an emergency. Practical, calm and very clear.',
    role: 'Learner',
    sector: 'Basic Emergency First Responder',
  },
]
