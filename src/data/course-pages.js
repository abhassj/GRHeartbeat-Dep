import { enquiryPath } from '@/data/forms'
import { site } from '@/data/site'

const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1)
const listOr = (items) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} or ${items.at(-1)}` : (items[0] ?? '')

/*
 * Copy for the course pages (Phase 5): the region list, course detail, UK coming soon and
 * 404. Drafted wording, no new facts: everything about a programme comes from the course
 * data. TODO(client): review the page wording.
 */

export const coursesPage = {
  meta: {
    title: `Courses in South Africa | ${site.name}`,
    description: (n) =>
      `${n} QCTO-accredited skills programmes in first aid, occupational health and safety, and emergency response, plus short Workplace Accelerator tracks. Blended or distance learning.`,
  },
  eyebrow: 'South Africa',
  heading: { lead: 'Accredited training,', accent: 'built for the workplace' },
  lead: 'QCTO skills programmes in first aid, occupational health and safety and emergency response, plus short Workplace Accelerator tracks, for the corporate and private sectors: book for a team or a place for yourself.',
  facts: {
    programmes: 'QCTO-accredited programmes',
    levels: 'NQF levels',
    delivery: 'Ways to learn',
    deliveryNote: 'Blended or distance learning',
  },

  filters: {
    label: 'Filter programmes',
    categoriesLabel: 'Category',
    all: 'All',
    levelLabel: 'NQF level',
    allLevels: 'All levels',
    searchLabel: 'Search programmes',
    searchPlaceholder: 'Title or code',
    clear: 'Clear filters',
    clearSearch: 'Clear search',
    viewLabel: 'View',
    views: { cards: 'Cards', level: 'By NQF level' },
    levelCount: (n) => `Showing ${n} ${n === 1 ? 'programme' : 'programmes'} by NQF level`,
    count: (shown, total) =>
      shown === total
        ? `Showing all ${total} courses`
        : `Showing ${shown} of ${total} ${total === 1 ? 'course' : 'courses'}`,
  },
  results: {
    heading: 'Programmes',
    groupCount: (n) => `${n} ${n === 1 ? 'programme' : 'programmes'}`,
    trackCount: (n) => `${n} ${n === 1 ? 'track' : 'tracks'}`,
    noResults: {
      heading: 'No courses match those filters',
      text: 'Try another category or level, or clear the search.',
    },
  },

  // The "By NQF level" view. Must not suggest prerequisites or a set path.
  levels: {
    lead: 'Where each programme sits on the National Qualifications Framework. The level reflects a programme’s complexity; each programme is booked on its own, with no prerequisites implied.',
    acceleratorsNote:
      'Workplace Accelerators are not NQF-rated, so they are not shown in this view.',
    axisLabel: 'NQF level',
  },

  group: {
    heading: 'Booking for a team?',
    text: 'Tell us how many people need training and which programmes interest you, and we will plan dates and delivery with you.',
    whatsappLabel: 'WhatsApp us',
    callLabel: 'Call us',
  },

  // Shown when the region has no courses yet (real list empty, no samples).
  empty: {
    heading: 'Our course list is being updated',
    text: 'Call or WhatsApp us for the courses we currently offer.',
    categoriesHeading: 'Areas of training',
    whatsappMessage: `Hi ${site.name}, I'd like to know which courses you currently offer.`,
    callLabel: 'Call us',
    whatsappLabel: 'WhatsApp us',
    contactLabel: 'Contact us',
  },
}

export const courseDetail = {
  breadcrumb: { label: 'Breadcrumb', courses: 'Courses' },
  meta: {
    title: (course) =>
      `${course.title}${course.programmeCode ? ` (${course.programmeCode})` : ''} | ${site.name}`,
  },
  sectionNavLabel: 'On this page',
  // One plain sentence built only from the programme's facts (no new claims).
  overview: (course) => {
    const split = course.creditSplit
      ? ` (${course.creditSplit.knowledge} knowledge, ${course.creditSplit.practical} practical)`
      : ''
    const note = course.durationNote ? ` (${lowerFirst(course.durationNote)})` : ''
    const delivery = listOr(course.deliveryOptions.map((option) => option.type))
    return `${course.title} is a ${course.accreditation}-accredited skills programme (${course.programmeCode}) at NQF Level ${course.nqfLevel}, worth ${course.credits} credits${split}. It runs over ${course.durationRange}${note} and is available as ${delivery} learning.`
  },
  sections: {
    overview: 'Overview',
    audience: 'Who it’s for',
    outcomes: 'What you’ll learn',
    delivery: 'Delivery',
    assessment: 'Assessment',
    requirements: 'Requirements',
  },
  facts: {
    heading: 'Programme facts',
    level: 'NQF level',
    credits: 'Credits',
    knowledge: 'Knowledge',
    practical: 'Practical',
    duration: 'Duration',
    delivery: 'Delivery',
    accreditation: 'Accreditation',
    certificateValidity: 'Certificate validity',
  },
  cta: {
    primary: 'Enquire / book',
    secondary: 'Send an enquiry',
    whatsappHint: 'Opens WhatsApp with the programme filled in',
  },
  poe: {
    title: 'Portfolio of Evidence',
    text: 'This programme includes a workplace Portfolio of Evidence (PoE).',
  },
  requirements: {
    heading: 'System requirements',
    hardware: 'Hardware',
    software: 'Software',
  },
  related: { heading: 'Related programmes', lead: 'Other programmes in this category.' },
  accelerator: {
    bestFor: 'Best for',
    modules: 'Modules',
    combineHeading: 'Combine tracks',
    otherTracks: 'Other tracks',
  },
}

export const ukPage = {
  meta: {
    title: `United Kingdom: coming soon | ${site.name}`,
    description: `${site.name} is preparing to offer training in the United Kingdom. Get in touch to hear when it opens.`,
  },
  eyebrow: 'United Kingdom',
  status: 'In progress',
  heading: { lead: `We're bringing ${site.name}`, accent: 'to the UK' },
  lead: 'UK training is on its way. Get in touch and we will let you know when it opens.',
  whatsappLabel: 'Ask on WhatsApp',
  whatsappMessage: `Hi ${site.name}, please let me know when UK training opens.`,
  contactLabel: 'Contact us',
  contactTo: enquiryPath(),
  saHeading: 'Training in South Africa?',
  saText: 'Our accredited programmes are available now.',
  saLink: 'Browse South African courses',
  saTo: '/courses/sa',
}

// Enquiry messages. WhatsApp text is URL-encoded by lib/contact.js. TODO(client): review wording.
export const enquiry = {
  book: (course) =>
    `Hi ${site.name}, I'd like to book ${course.title}${
      course.programmeCode ? ` (${course.programmeCode})` : ''
    }. Please let me know the next available dates.`,
  accelerator: (course) =>
    `Hi ${site.name}, I'd like to enquire about the ${course.title} for my team.`,
  group: `Hi ${site.name}, I'd like to book training for a group. Can we discuss programmes and dates?`,
  contactUrl: (course) => enquiryPath(course.slug),
}
