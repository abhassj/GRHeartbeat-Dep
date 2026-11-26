// SAMPLE people for the demo build: a founder quote, the founder and four team cards. Not
// real people: "Name Surname" and a silhouette portrait stand in until the client supplies
// names, roles and photos. Used only while SAMPLES_ENABLED and the real lists in
// data/people.js are empty. check:dist fails a normal production build containing the marker.

export const SAMPLE_PEOPLE_MARKER = 'gr-sample-people'

export const sampleFounderQuote = {
  sample: SAMPLE_PEOPLE_MARKER,
  quote:
    'When someone has practised CPR with their own hands, they do not freeze in an emergency. They act. That is why every course we run is practical.',
  name: null,
  role: 'Founder, GR Heartbeat',
  photo: 'silhouette',
}

export const sampleFounders = [
  {
    sample: SAMPLE_PEOPLE_MARKER,
    name: 'Name Surname',
    role: 'Founder, GR Heartbeat',
    background: 'Sample profile: the founder’s background and qualifications will appear here.',
    photo: 'silhouette',
  },
]

// A plain array (no top-level calls), so a normal production build drops it entirely.
export const sampleTeam = [
  {
    sample: SAMPLE_PEOPLE_MARKER,
    id: 'sample-team-1',
    name: 'Name Surname',
    role: 'Lead Facilitator, First Aid',
    photo: 'silhouette',
  },
  {
    sample: SAMPLE_PEOPLE_MARKER,
    id: 'sample-team-2',
    name: 'Name Surname',
    role: 'Assessor & Moderator',
    photo: 'silhouette',
  },
  {
    sample: SAMPLE_PEOPLE_MARKER,
    id: 'sample-team-3',
    name: 'Name Surname',
    role: 'OHS Facilitator',
    photo: 'silhouette',
  },
  {
    sample: SAMPLE_PEOPLE_MARKER,
    id: 'sample-team-4',
    name: 'Name Surname',
    role: 'Training Coordinator',
    photo: 'silhouette',
  },
]
