// South African courses: 11 QCTO-accredited skills programmes and 3 Workplace Accelerator
// tracks, imported from the client's course list (docs/client/qcto_course_overview.md, the
// only source for course facts). Every copy edit, removal and open question is logged in
// docs/content/course-import-notes.md.
//
// Kept verbatim: codes, NQF levels, credits and splits, duration ranges, target audiences,
// hardware/software requirements, delivery options and the fire add-on (grammar and
// "through our online learning platform" edits only). Outcomes only restate claims the
// client's summary already makes.

const QCTO = 'QCTO'
const PLATFORM = 'through our online learning platform'

const blended = (description) => ({ type: 'blended', description })
const distance = (description) => ({ type: 'distance', description })
const requirements = (hardware, software) => ({ hardware, software })

const TODO_ASSESSMENT = 'TODO(client): describe how learners are assessed on this programme.'

export default [
  // ── First Aid ────────────────────────────────────────────────────────────
  {
    slug: 'basic-emergency-first-responder',
    region: 'sa',
    type: 'skills-programme',
    category: 'first-aid',
    title: 'Basic Emergency First Responder',
    programmeCode: 'SP-230801',
    accreditation: QCTO,
    nqfLevel: 2,
    credits: 2,
    creditSplit: null,
    // TODO(client): the source summary never mentions first aid (it describes generic
    // workplace skills). This neutral line is written from the title only; please supply one.
    summary: 'A foundational skills programme in basic emergency first response.',
    durationRange: '2 to 3 days',
    durationNote: 'Active core training',
    audience: [
      'Frontline personnel',
      'General workers',
      'Entry-level administrators',
      'Interns entering the enterprise ecosystem',
    ],
    outcomes: [],
    deliveryOptions: [
      blended(
        'Digital foundational theory modules combined with virtual or on-site facilitator-led coaching sessions for practical skill verification.',
      ),
      // TODO(client): confirm the practical assessment requirement. This option is 100% remote
      // with no practical assessment, unlike Intermediate and Advanced (SP-230802/3).
      distance(
        `100% remote, self-paced access ${PLATFORM}, suited to onboarding entry-level employees on a flexible timeline.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop, desktop or tablet with a webcam/microphone for automated digital tracking, plus a stable 5 Mbps internet connection.',
      'Standard web browser (Chrome/Edge), PDF reader, a basic word processor (Microsoft Word or a Google Docs equivalent), and Zoom or Teams.',
    ),
    addOn: null,
    portfolioOfEvidence: false,
    assessment:
      'Blended learners have their practical skills verified in facilitator-led coaching sessions.',
    featured: true,
    needsReview: true,
  },
  {
    slug: 'intermediate-first-responder',
    cardSummary:
      'Stabilise severe medical emergencies, manage multiple casualties and coordinate with incoming EMS.',
    region: 'sa',
    type: 'skills-programme',
    category: 'first-aid',
    title: 'Intermediate First Responder',
    programmeCode: 'SP-230802',
    accreditation: QCTO,
    nqfLevel: 3,
    credits: 5,
    creditSplit: { knowledge: 3, practical: 2 },
    summary:
      'Bridges the gap between basic life support and advanced trauma management, training designated workplace responders to stabilise severe medical emergencies, manage multiple casualties and coordinate with incoming emergency medical services (EMS).',
    durationRange: '3 to 5 days',
    durationNote: 'Active core training, plus practical assessment simulations',
    audience: [
      'Workplace first aid captains',
      'Emergency response team members',
      'Safety officers',
      'High-risk environment supervisors',
    ],
    outcomes: [
      'Stabilise severe medical emergencies',
      'Manage multiple casualties',
      'Coordinate with incoming emergency medical services (EMS)',
    ],
    deliveryOptions: [
      blended(
        'Digital interactive theory modules completed online, combined with mandatory physical masterclasses for hands-on medical equipment handling, triage drills and CPR simulations.',
      ),
      distance(
        `100% remote, self-paced access ${PLATFORM} for the theory, with a scheduled external assessment block at an approved site for the mandatory practical evaluation.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop, desktop or tablet with a built-in webcam/microphone for verified digital tracking, plus a stable 5 Mbps internet connection.',
      'Modern web browser (Chrome/Edge), PDF reader, Microsoft Word/Excel for viewing emergency logging matrices, and Zoom or Teams.',
    ),
    addOn: null,
    portfolioOfEvidence: false,
    assessment:
      'Practical assessment simulations. Distance learners complete the mandatory practical evaluation in a scheduled external assessment block at an approved site.',
    featured: true,
  },
  {
    slug: 'advanced-first-aid-responder',
    cardSummary:
      'Manage major multi-casualty incidents, apply advanced life-support protocols and lead site triage teams.',
    region: 'sa',
    type: 'skills-programme',
    category: 'first-aid',
    title: 'Advanced First Aid Responder',
    programmeCode: 'SP-230803',
    accreditation: QCTO,
    nqfLevel: 4,
    credits: 6,
    creditSplit: { knowledge: 3, practical: 3 },
    summary:
      'For safety personnel in high-risk sectors: manage major multi-casualty incidents, apply advanced life-support protocols, administer emergency oxygen and lead site triage teams under pressure.',
    durationRange: '5 to 8 days',
    durationNote: 'Instruction, medical scenarios and practical portfolio completion',
    audience: [
      'Chief first aid officers',
      'Rescue team leads',
      'High-risk industrial safety specialists',
      'Remote site medical marshals',
    ],
    outcomes: [
      'Manage major multi-casualty incidents',
      'Apply advanced life-support protocols',
      'Administer emergency oxygen',
      'Lead site triage teams under pressure',
    ],
    deliveryOptions: [
      blended(
        'Interactive online theory, combined with mandatory, intensive on-site physical simulation camps for advanced trauma management, airway management drills and complex triage simulations.',
      ),
      distance(
        `100% remote, self-paced access ${PLATFORM} for the theory, with a booked, hands-on practical assessment block at a registered clinical training facility.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop, desktop or tablet with a webcam and microphone for identity verification, plus a stable 5 Mbps internet connection.',
      'Modern web browser (Chrome/Edge), PDF reader, Microsoft Word/Excel for advanced emergency incident log analysis, and Zoom or Teams.',
    ),
    addOn: null,
    // TODO(client): is the "practical portfolio" a Portfolio of Evidence (PoE)?
    portfolioOfEvidence: false,
    assessment:
      'A practical portfolio and a hands-on practical assessment. Distance learners book this assessment block at a registered clinical training facility.',
    featured: false,
  },

  // ── Occupational Health & Safety ─────────────────────────────────────────
  {
    slug: 'operational-ohs-risk-assessor',
    cardSummary:
      'Identify workplace hazards, reduce legal liability and manage day-to-day safety risks.',
    region: 'sa',
    type: 'skills-programme',
    category: 'ohs',
    title: 'Operational OHS Risk Assessor',
    programmeCode: 'SP-250603',
    accreditation: QCTO,
    nqfLevel: 3,
    credits: 2,
    creditSplit: null,
    summary:
      'Equips your team to identify workplace hazards, reduce legal liability and manage day-to-day safety risks before accidents happen.',
    durationRange: '2 to 5 days',
    durationNote: 'With minimal work disruption',
    audience: ['Supervisors', 'Managers', 'Safety representatives'],
    outcomes: [
      'Identify workplace hazards',
      'Reduce legal liability',
      'Manage day-to-day safety risks before accidents happen',
    ],
    deliveryOptions: [
      blended('Flexible online theory combined with practical virtual or face-to-face coaching.'),
      distance('100% remote, self-paced study designed for busy professionals.'),
    ],
    systemRequirements: requirements(
      'Laptop, desktop or tablet with a webcam, microphone and a stable 5 Mbps internet connection.',
      'Google Chrome/Edge browser, a PDF reader, Microsoft Word/Excel, and Zoom or Teams.',
    ),
    addOn: null,
    portfolioOfEvidence: false,
    assessment: TODO_ASSESSMENT,
    featured: true,
  },
  {
    slug: 'workplace-ohs-risk-assessment-specialist',
    shortTitle: 'OHS Risk Assessment Specialist',
    cardSummary: 'Lead professional hazard identification and build comprehensive risk profiles.',
    region: 'sa',
    type: 'skills-programme',
    category: 'ohs',
    title: 'Workplace Occupational Health and Safety Risk Assessment Specialist',
    programmeCode: 'SP-250602',
    accreditation: QCTO,
    nqfLevel: 5,
    credits: 6,
    creditSplit: { knowledge: 3, practical: 3 },
    summary:
      'An advanced programme that prepares OHS practitioners and line managers to lead professional hazard identification on an ongoing basis and build comprehensive risk profiles.',
    durationRange: '5 to 10 days',
    durationNote: 'Structured instruction, plus compiling a workplace Portfolio of Evidence (PoE)',
    audience: ['OHS practitioners', 'Compliance officers', 'Risk managers', 'Senior line managers'],
    outcomes: ['Lead professional hazard identification', 'Build comprehensive risk profiles'],
    deliveryOptions: [
      blended(
        'Digital interactive theory combined with virtual or face-to-face masterclasses for complex risk-modelling exercises.',
      ),
      distance(
        `100% remote, self-paced access ${PLATFORM}, for senior professionals managing tight schedules.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop or desktop computer, webcam/microphone for virtual verification, and a stable 5 Mbps internet connection.',
      'Updated web browser (Chrome/Edge), PDF reader, Microsoft Word/Excel for advanced safety reporting templates, and Zoom or Teams.',
    ),
    addOn: null,
    portfolioOfEvidence: true,
    assessment:
      'A workplace Portfolio of Evidence (PoE), compiled after the structured instruction.',
    featured: false,
  },
  {
    slug: 'advanced-ohs-compliance-ensurer',
    shortTitle: 'Advanced OHS Compliance Ensurer',
    cardSummary:
      'Design advanced hazard mitigation strategies, audit corporate frameworks and ensure legal alignment.',
    region: 'sa',
    type: 'skills-programme',
    category: 'ohs',
    title: 'Advanced Occupational Health and Safety (OHS) Compliance Ensurer',
    programmeCode: 'SP-250601',
    accreditation: QCTO,
    nqfLevel: 6,
    credits: 5,
    creditSplit: null,
    summary:
      'A senior-level programme that trains safety professionals and compliance directors to design advanced hazard mitigation strategies, audit corporate frameworks and ensure legal alignment with national safety frameworks.',
    durationRange: '5 to 8 days',
    durationNote:
      'Core interactive instruction, plus developing a workplace Portfolio of Evidence (PoE)',
    audience: [
      'Chief safety officers',
      'Compliance directors',
      'Senior OHS auditors',
      'Enterprise risk executives',
    ],
    outcomes: [
      'Design advanced hazard mitigation strategies',
      'Audit corporate frameworks',
      'Ensure legal alignment with national safety frameworks',
    ],
    deliveryOptions: [
      blended(
        'Digital interactive theory paired with executive masterclasses (virtual or in-person) focusing on legal liability and high-level corporate auditing.',
      ),
      distance(
        `100% remote, self-paced access ${PLATFORM}, suited to busy, travelling corporate executives.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop or desktop computer, webcam/microphone for virtual verification, and a stable 5 Mbps internet connection.',
      'Updated web browser (Chrome/Edge), PDF reader, Microsoft Word/Excel for advanced corporate governance templates, and Zoom or Teams.',
    ),
    addOn: null,
    portfolioOfEvidence: true,
    assessment:
      'A workplace Portfolio of Evidence (PoE), developed alongside the core instruction.',
    featured: false,
  },
  {
    slug: 'incident-investigation-team-leader',
    cardSummary:
      'Leadership, legal frameworks and root-cause analysis to direct workplace incident investigations.',
    region: 'sa',
    type: 'skills-programme',
    category: 'ohs',
    title: 'Incident Investigation Team Leader',
    programmeCode: 'SP-250818',
    accreditation: QCTO,
    nqfLevel: 5,
    credits: 5,
    creditSplit: { knowledge: 2, practical: 3 },
    summary:
      'Equips senior safety officers and supervisors with the leadership capability, legal frameworks and root-cause analysis skills needed to direct complex workplace accident and incident investigations.',
    durationRange: '3 to 7 days',
    durationNote: 'Structured instruction, plus a mandatory workplace Portfolio of Evidence (PoE)',
    audience: [
      'Safety managers',
      'Risk leads',
      'Line supervisors',
      'OHS representatives preparing to command investigation teams',
    ],
    outcomes: [
      'Direct complex workplace accident and incident investigations',
      'Apply the legal frameworks that govern investigations',
      'Use root-cause analysis',
    ],
    deliveryOptions: [
      blended(
        'Digital interactive theory paired with virtual or in-person workshop simulations focusing on evidence handling, interviewing techniques and legal reporting.',
      ),
      distance(
        `100% remote, self-paced access ${PLATFORM}, so senior managers can study around active shifts.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop or desktop computer, webcam/microphone for identity verification during final assessments, and a stable 5 Mbps internet connection.',
      'Modern web browser (Chrome/Edge), PDF reader, Microsoft Word/Excel for safety log templates, and Zoom or Teams.',
    ),
    addOn: null,
    portfolioOfEvidence: true,
    assessment: 'Final assessments, plus a mandatory workplace Portfolio of Evidence (PoE).',
    featured: false,
  },
  {
    slug: 'incident-investigation-team-member',
    cardSummary:
      'Secure accident scenes, preserve physical evidence and conduct uncontaminated witness interviews.',
    region: 'sa',
    type: 'skills-programme',
    category: 'ohs',
    title: 'Incident Investigation Team Member',
    programmeCode: 'SP-250906',
    accreditation: QCTO,
    nqfLevel: 4,
    credits: 2,
    creditSplit: null,
    summary:
      'Trains frontline supervisors, health and safety representatives and team leaders to secure accident scenes quickly, preserve physical evidence and conduct uncontaminated witness interviews to find the true root causes.',
    durationRange: '2 to 3 days',
    durationNote: 'Active core training, plus practical assessment simulations',
    audience: [
      'Health & Safety (SHE) reps',
      'Frontline supervisors',
      'Shift leads',
      'Compliance assistants',
    ],
    outcomes: [
      'Secure an accident scene',
      'Preserve physical evidence',
      'Conduct uncontaminated witness interviews',
      'Uncover the true root causes',
    ],
    deliveryOptions: [
      blended(
        'Interactive online theory mixed with virtual or on-site workshops practising evidence gathering and structured interview techniques.',
      ),
      distance(
        `100% remote, self-paced access ${PLATFORM}, suited to operations running continuous shifts.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop, desktop or tablet with a built-in webcam/microphone for verified assessments, and a stable 5 Mbps internet connection.',
      'Modern web browser (Chrome/Edge), PDF reader, Microsoft Word/Excel for drafting standard proforma incident report logs, and Zoom or Teams.',
    ),
    addOn: null,
    portfolioOfEvidence: false,
    assessment: 'Practical assessment simulations.',
    featured: true,
  },
  {
    slug: 'ohs-representative-high-risk-work-area',
    shortTitle: 'OHS Rep: High Risk Work Area',
    region: 'sa',
    type: 'skills-programme',
    category: 'ohs',
    title: 'OHS Representative High Risk Work Area',
    programmeCode: 'SP-230816',
    accreditation: QCTO,
    nqfLevel: 4,
    credits: 6,
    creditSplit: null,
    // TODO(client): the source summary, audience and blended text describe a generic
    // workplace-skills course. This neutral line is written from the title only; please supply
    // the real summary, audience and outcomes.
    summary: 'A skills programme for OHS representatives working in high-risk work areas.',
    durationRange: '5 to 10 days',
    durationNote: null,
    // TODO(client): target audience (the source text describes entry-level administrators).
    audience: [],
    outcomes: [],
    deliveryOptions: [
      // TODO(client): the source lists generic workplace topics here; confirm the content.
      blended('Digital interactive theory modules paired with short practical workshops.'),
      distance(
        `100% remote, self-paced access ${PLATFORM}, suited to training decentralised or remote teams without halting productivity.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop, desktop or tablet with a built-in webcam/microphone for identity verification, backed by a stable 5 Mbps internet connection.',
      'Modern web browser (Chrome/Edge), PDF reader, basic Microsoft Word/Excel processing applications, and Zoom or Teams.',
    ),
    addOn: null,
    portfolioOfEvidence: false,
    assessment: TODO_ASSESSMENT,
    featured: false,
    needsReview: true,
  },

  // ── Emergency Response & Fire ────────────────────────────────────────────
  {
    slug: 'evacuation-marshal',
    cardSummary:
      'Manage panic, guide people along designated escape routes and clear areas during structural emergencies.',
    region: 'sa',
    type: 'skills-programme',
    category: 'emergency-response',
    title: 'Evacuation Marshal',
    programmeCode: 'SP-250817',
    accreditation: QCTO,
    nqfLevel: 2,
    credits: 2,
    creditSplit: null,
    summary:
      'Trains floor wardens and safety personnel to manage panic, guide people along designated escape routes and clear areas effectively during structural emergencies.',
    durationRange: '2 to 3 days',
    durationNote: 'With minimal workforce disruption',
    audience: [
      'Designated evacuation marshals',
      'Floor wardens',
      'Facility guards',
      'Corporate health and safety representatives',
    ],
    outcomes: [
      'Manage panic during an emergency',
      'Guide people along designated escape routes',
      'Clear areas effectively during structural emergencies',
    ],
    deliveryOptions: [
      blended(
        'Interactive digital theory covering evacuation pathways and emergency detection systems, combined with live, physical masterclasses for controlled fire extinguisher deployment drills.',
      ),
      distance(
        `100% remote, self-paced access ${PLATFORM} for the theory, with a scheduled external assessment block for the mandatory practical evaluation.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop, desktop or tablet with a webcam/microphone for verified digital tracking, plus a stable 5 Mbps internet connection.',
      'Web browser (Chrome/Edge), PDF reader, Microsoft Word/Excel for viewing evacuation matrix logs, and Zoom or Teams.',
    ),
    addOn: {
      title: 'Fire extinguisher practical',
      description:
        'An additional fire practical component gives hands-on training in the safe selection and practical use of fire extinguishers, so your marshals can deal with small, contained fires and keep escape paths clear.',
    },
    portfolioOfEvidence: false,
    assessment:
      'A mandatory practical evaluation. Distance learners attend a scheduled external assessment block for it.',
    featured: true,
  },
  {
    slug: 'emergency-response-and-evacuation-co-ordinator',
    shortTitle: 'Emergency & Evacuation Co-ordinator',
    cardSummary:
      'Oversee, implement and test emergency readiness plans before, during and after a workplace emergency.',
    region: 'sa',
    type: 'skills-programme',
    category: 'emergency-response',
    title: 'Emergency Response and Evacuation Co-ordinator',
    programmeCode: 'SP-250707',
    accreditation: QCTO,
    nqfLevel: 5,
    credits: 4,
    creditSplit: null,
    summary:
      'Develops the coordination skills needed to oversee, implement and test emergency readiness plans, so your organisation responds together before, during and after a workplace emergency.',
    durationRange: '2 to 5 days',
    durationNote: 'Active core instruction, plus emergency simulation planning',
    audience: [
      'Emergency controllers',
      'Facilities managers',
      'Chief fire wardens',
      'Enterprise safety commanders',
    ],
    outcomes: [
      'Oversee emergency readiness plans',
      'Implement and test emergency readiness plans',
      'Coordinate the response before, during and after a workplace emergency',
    ],
    deliveryOptions: [
      blended(
        'Digital interactive theory paired with virtual or in-person tactical masterclasses focusing on stakeholder coordination and crisis command execution.',
      ),
      distance(
        `100% remote, self-paced access ${PLATFORM}, suited to risk executives managing multi-site facilities.`,
      ),
    ],
    systemRequirements: requirements(
      'Laptop or desktop computer, webcam/microphone for verified digital tracking, and a stable 5 Mbps internet connection.',
      'Modern web browser (Chrome/Edge), PDF reader, Microsoft Word/Excel for structuring emergency response plan matrices, and Zoom or Teams.',
    ),
    addOn: null,
    portfolioOfEvidence: false,
    assessment: TODO_ASSESSMENT,
    featured: true,
  },

  // ── Workplace Accelerators (not accredited) ──────────────────────────────
  // Module names follow the client's "book now" list of 12, grouped as the tracks group them.
  {
    slug: 'professional-communicator-accelerator',
    icon: 'MessagesSquare',
    region: 'sa',
    type: 'accelerator',
    category: 'workplace-accelerators',
    title: 'Professional Communicator Accelerator',
    accreditation: null,
    summary:
      'Targeted upskilling in business email, business writing and customer inquiry handling.',
    bestFor: 'Customer service teams, project coordinators and client-facing staff.',
    modules: [
      'Writing an effective business email',
      'Business memos & business writing',
      'What is an effective customer inquiry handling process',
    ],
    outcomes: [
      'Structure, professional tone and email etiquette.',
      'Crafting clear, actionable internal briefs and documentation.',
      'Resolving complaints and maintaining professional standards.',
    ],
    featured: false,
  },
  {
    slug: 'administrative-coordinator-accelerator',
    icon: 'CalendarClock',
    region: 'sa',
    type: 'accelerator',
    category: 'workplace-accelerators',
    title: 'Administrative Coordinator Accelerator',
    accreditation: null,
    summary:
      'Targeted upskilling in diary management, planning and coordination, and document archiving.',
    bestFor: 'Executive assistants, office administrators and team leads.',
    modules: [
      'What is diary management',
      'Plan, book and coordinate',
      'How do I archive documents',
    ],
    outcomes: [
      'Calendar optimisation, conflict resolution and strategic time blocking.',
      'Planning and running events, travel and logistics.',
      'Setting up accessible physical and digital data retrieval systems.',
    ],
    featured: false,
  },
  {
    slug: 'financial-and-hr-foundations-accelerator',
    icon: 'Calculator',
    region: 'sa',
    type: 'accelerator',
    category: 'workplace-accelerators',
    title: 'Financial & HR Foundations Accelerator',
    accreditation: null,
    summary:
      'Targeted upskilling in bookkeeping and procurement, payroll basics, onboarding and workplace policies.',
    bestFor: 'Junior operational staff, new supervisors and small business administrators.',
    modules: [
      'Basic bookkeeping & procurement processes',
      'What is the meaning of payroll',
      'Onboarding new employees & workplace policies',
    ],
    outcomes: [
      'Tracking basic financial transactions and managing corporate buying.',
      'Demystifying wage calculations, compliance and compensation basics.',
      'Integrating new hires smoothly while making sure workplace policies are followed.',
    ],
    featured: false,
  },
]
