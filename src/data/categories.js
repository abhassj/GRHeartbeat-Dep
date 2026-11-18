// Course categories, from the client's course list (docs/client/qcto_course_overview.md).
// Nothing outside this file may hard-code an id.
//
// - shortTitle: the compact label for filter chips
// - icon: a lucide icon name (resolved in src/lib/icons.js)
// - image: a photo id from src/data/photos.js, or null (a neutral placeholder shows)
// - accent: a brand colour token; Workplace Accelerators use navy, never red
// - line / description: drafted copy, kept generic. TODO(client): review the category wording.
// This file must not import anything: the Node content check (npm run check:content) reads it.

export const categories = [
  {
    id: 'first-aid',
    title: 'First Aid',
    shortTitle: 'First Aid',
    line: 'Respond with confidence when someone is hurt or ill.',
    description:
      'Accredited first responder programmes, from basic emergency first response to advanced first aid.',
    icon: 'HeartPulse',
    image: 'cprClass',
    accent: 'pulse-red',
  },
  {
    id: 'ohs',
    title: 'Occupational Health & Safety',
    shortTitle: 'OHS',
    line: 'Identify hazards, manage risk and investigate incidents.',
    description:
      'Accredited programmes in workplace risk assessment, OHS compliance and incident investigation.',
    icon: 'ShieldCheck',
    // A workplace first aid kit (placeholder). TODO(client): a real OHS training photo.
    image: 'firstAidKit',
    accent: 'navy',
  },
  {
    id: 'emergency-response',
    title: 'Emergency Response & Fire',
    shortTitle: 'Emergency & Fire',
    line: 'Prepare your team to act fast in a fire or emergency.',
    description:
      'Accredited programmes for evacuation marshals and the people who co-ordinate an emergency response.',
    icon: 'Flame',
    // TODO(client): a photo for this category (none suitable on the old site).
    image: null,
    accent: 'crimson',
  },
  {
    id: 'workplace-accelerators',
    title: 'Workplace Accelerators',
    shortTitle: 'Workplace Accelerators',
    line: 'Targeted, fast upskilling for everyday office skills.',
    description:
      'Short, non-accredited tracks in business communication, administration, and finance and HR basics.',
    icon: 'Briefcase',
    image: null,
    accent: 'navy',
  },
]
