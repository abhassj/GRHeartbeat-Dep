// Development-only copy.
export const sampleBannerText = ({ courses, clients, trust }) => {
  const parts = [
    courses && 'courses',
    clients && 'client logos',
    trust && 'accreditation badges',
  ].filter(Boolean)
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}` : parts[0]
  const note = courses ? '' : ' (courses are real)'
  return `Dev preview: sample ${list}${note}. Real content pending.`
}

// Course page markers for content that still needs the client (development builds only).
export const courseDevLabels = {
  needsReview: 'Needs client review (dev only)',
  pending: 'Pending client input (dev only)',
}
