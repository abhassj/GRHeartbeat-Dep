// Workplace Accelerators: the section intro from the client's course list
// (docs/client/qcto_course_overview.md, "Workplace Accelerator"). The three tracks themselves
// are courses in courses.sa.js (type 'accelerator'). Copy edits are logged in
// docs/content/course-import-notes.md.

export const accelerators = {
  eyebrow: 'Workplace Accelerators',
  heading: 'Small skill gaps, big bottlenecks',
  intro:
    'Every day, minor skill gaps cause big bottlenecks in your operations. Think about how much time your business loses to:',
  problems: [
    {
      id: 'email',
      icon: 'Mail',
      title: 'The email drag',
      text: 'Staff spending 20 minutes drafting an internal email or client response that should take three.',
    },
    {
      id: 'chaos',
      icon: 'CalendarX',
      title: 'Operational chaos',
      text: 'Disorganised diaries, missed meeting conflicts, and lost files because there is no archiving structure.',
    },
    {
      id: 'risk',
      icon: 'Receipt',
      title: 'Financial & compliance risks',
      text: 'Inefficiencies in basic bookkeeping, sloppy procurement processes, or poorly handled customer complaints.',
    },
  ],
  solution: {
    lead: "The solution isn't a six-month accredited course.",
    accent: "It's targeted, fast, actionable upskilling.",
  },
  combine:
    'Select a specific track to upskill a department, or combine all three for a complete staff onboarding solution.',
  bestForLabel: 'Best for',
  modulesLabel: 'Modules',
  enquire: 'Enquire',
  enquireAbout: (title) => `Enquire about ${title}`,
}
