// Generic SAMPLE courses for building and testing the UI. Not real courses.
// Used only in development (or with VITE_SAMPLE_CONTENT=true) while a region's real list is
// empty; production builds never include this file. Every sample must pass validateCourse()
// (npm run check:content checks them).

// Plain constants (not object properties) so unused fixtures tree-shake out completely.
const SUMMARY =
  'Sample summary text. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.'
const LONG =
  'Sample paragraph. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'

// Calls are marked pure so production builds (which never read the fixtures) drop them.
const programme = (overrides) => ({
  sample: true,
  region: 'sa',
  type: 'skills-programme',
  accreditation: 'Sample body',
  creditSplit: null,
  durationNote: null,
  summary: SUMMARY,
  audience: ['Sample audience one', 'Sample audience two'],
  outcomes: ['Sample outcome one', 'Sample outcome two', 'Sample outcome three'],
  deliveryOptions: [
    { type: 'blended', description: 'Sample blended description.' },
    { type: 'distance', description: 'Sample distance description.' },
  ],
  systemRequirements: { hardware: 'Sample hardware.', software: 'Sample software.' },
  addOn: null,
  portfolioOfEvidence: false,
  assessment: SUMMARY,
  featured: false,
  ...overrides,
})

export const sampleCourses = [
  /* @__PURE__ */ programme({
    slug: 'sample-first-aid-level-two',
    title: 'Sample course — First aid (level 2)',
    category: 'first-aid',
    programmeCode: 'SP-000001',
    nqfLevel: 2,
    credits: 2,
    durationRange: '2 to 3 days',
    featured: true,
  }),
  /* @__PURE__ */ programme({
    slug: 'sample-first-aid-long-title',
    title:
      'Sample course — First aid with an intentionally long title that wraps onto several lines',
    category: 'first-aid',
    programmeCode: 'SP-000002',
    nqfLevel: 4,
    credits: 6,
    creditSplit: { knowledge: 3, practical: 3 },
    durationRange: '5 to 8 days',
    durationNote: 'Sample duration note',
    summary: LONG,
    outcomes: [
      'Sample outcome one',
      'Sample outcome two',
      'Sample outcome three',
      'Sample outcome four',
      'Sample outcome five',
      'Sample outcome six',
    ],
    portfolioOfEvidence: true,
    featured: true,
  }),
  /* @__PURE__ */ programme({
    slug: 'sample-ohs-level-three',
    title: 'Sample course — OHS (level 3)',
    category: 'ohs',
    programmeCode: 'SP-000003',
    nqfLevel: 3,
    credits: 2,
    durationRange: '2 to 5 days',
    featured: true,
  }),
  /* @__PURE__ */ programme({
    slug: 'sample-ohs-level-five',
    title: 'Sample course — OHS (level 5)',
    category: 'ohs',
    programmeCode: 'SP-000004',
    nqfLevel: 5,
    credits: 5,
    durationRange: '3 to 7 days',
    audience: [],
    outcomes: [],
    systemRequirements: null,
  }),
  /* @__PURE__ */ programme({
    slug: 'sample-emergency-response-level-two',
    title: 'Sample course — Emergency response (level 2)',
    category: 'emergency-response',
    programmeCode: 'SP-000005',
    nqfLevel: 2,
    credits: 2,
    durationRange: '2 to 3 days',
    addOn: { title: 'Sample add-on', description: SUMMARY },
    featured: true,
  }),
  {
    sample: true,
    slug: 'sample-accelerator-track',
    region: 'sa',
    type: 'accelerator',
    category: 'workplace-accelerators',
    title: 'Sample course — Accelerator track',
    accreditation: null,
    summary: SUMMARY,
    bestFor: 'Sample audience.',
    modules: ['Sample module one', 'Sample module two', 'Sample module three'],
    outcomes: ['Sample detail one.', 'Sample detail two.', 'Sample detail three.'],
    featured: false,
  },
]
