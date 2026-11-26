// Development-only copy.
// The demo / development banner. `using` flags what is sampled; the list names each one.
// "Demo preview:" is a check:dist marker (a normal production build must not contain it).
const SAMPLED = [
  ['courses', 'courses'],
  ['testimonials', 'testimonials'],
  ['team', 'team'],
  ['story', 'founder quote'],
  ['contact', 'office hours'],
  ['gallery', 'event photos'],
  ['clients', 'client logos'],
]
export const sampleBannerText = (using) => {
  const parts = SAMPLED.filter(([key]) => using[key]).map(([, label]) => label)
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : parts[0]
  const note = using.courses ? '' : ' (courses are real)'
  return `Demo preview: sample ${list}${note}. Real content to follow.`
}

// Accreditation chip for bodies not yet confirmed (development builds only).
export const accreditationDevLabels = { unconfirmed: 'Unconfirmed (dev only)' }

// Course page markers for content that still needs the client (development builds only).
export const courseDevLabels = {
  needsReview: 'Needs client review (dev only)',
  pending: 'Pending client input (dev only)',
}
