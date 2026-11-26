import { enquiryPath } from '@/data/forms'
import { mission, vision } from '@/data/mission'
import { site, yearsOfHistory } from '@/data/site'

/*
 * About page copy and placeholders. All wording here is DRAFTED and deliberately generic.
 * Rule: never invent facts. Anything unconfirmed is null / [] and is not rendered in
 * production; development builds show an amber "Pending client input" note in its place.
 * TODO(client): review this file and supply the items marked below.
 */

export const about = {
  meta: {
    title: `About us | ${site.name}`,
    description: `${site.name} is a South African health and safety training academy: ${yearsOfHistory()}+ years of experience, ${site.stats.coursesOffered}+ courses and more than ${site.stats.peopleTrained.toLocaleString('en-GB')} individuals trained. Our story, our people and answers to common questions.`,
  },

  hero: {
    eyebrow: 'About us',
    // Two lines: lead, then accent. TODO(client): review the headline (drafted).
    heading: { lead: 'Practical training,', accent: 'for when it matters' },
    intro: `A South African health and safety training academy with ${yearsOfHistory()}+ years of experience, training the corporate and private sectors.`,
    primaryCta: { label: 'Send an enquiry', to: enquiryPath() },
    whatsappCta: {
      label: 'WhatsApp us',
      message: `Hi ${site.name}, I'd like to enquire about your training.`,
    },
    // Fills the full-bleed hero (object-cover). Swap the id for the strongest landscape event
    // photo once the gallery has the client's photos: people training, a calm left side.
    // TODO(client): a landscape photo of your own training (see the gallery).
    photo: 'cprClass',
    // Focal point (CSS object-position) keeping faces and hands in frame from 390 to 1920px.
    focus: '58% 42%',
    badge: { suffix: '+', label: 'years of training' },
    scrollCue: 'Scroll',
  },

  story: {
    eyebrow: 'Our story',
    heading: { lead: `${yearsOfHistory()}+ years of`, accent: 'training people' },
    // Shown only if `paragraphs` is emptied.
    intro: `For more than ${yearsOfHistory()} years we have been training people across ${site.location.country}, from company teams who need accredited, compliant training to individuals who want to know what to do in an emergency.`,
    // Drafted only from confirmed facts; the first paragraph is set large.
    // TODO(client): replace with your story brief.
    paragraphs: [
      `For more than ${yearsOfHistory()} years, ${site.name} has been training people across ${site.location.country} to act with confidence when it matters most.`,
      `We train company teams in the corporate sector who need accredited, compliant training, and private individuals who want to be ready for an emergency at work or at home. Our QCTO-accredited skills programmes cover first aid, occupational health and safety, and emergency response and fire, alongside our Workplace Accelerators.`,
      `Every course is practical, instructor-led and hands-on, so learners leave with skills they can use, not just a certificate. We offer blended or distance learning, and we plan each programme with you: the right courses, dates and venue for your people, at our venue or on site at your workplace. And we are growing, with training in the United Kingdom coming soon.`,
    ],
    // The founder quote and portrait are in data/people.js (lib/people.js).
    pending: {
      quote: 'A founder quote with name, role and portrait (data/people.js › founderQuote).',
    },
    // TODO(client): milestones for the timeline, oldest first: { year, title, text }.
    // The Milestones section is hidden while this is empty.
    milestones: [],
    milestonesPending:
      'Timeline milestones (year, title, one line each), e.g. founding year, first accreditation, first corporate client.',
  },

  numbers: {
    heading: 'By the numbers',
    // Figures come from site.stats: courses, years, individuals trained (and companies
    // trained once given).
    labels: {
      coursesOffered: 'Courses',
      years: 'Years of experience',
      peopleTrained: 'Individuals trained',
      companiesTrained: 'Companies trained',
    },
  },

  milestonesSection: {
    eyebrow: 'Milestones',
    heading: { lead: 'How we', accent: 'got here' },
  },

  people: {
    eyebrow: 'Our people',
    heading: { lead: 'The people behind', accent: 'the training' },
    qualificationsLabel: 'Qualifications',
    pending:
      'Founders and team: name, role, a background line or qualifications, and a portrait. The plan mentions emergency care practitioners with 25+ years at the KZN Department of Health; confirm before it is shown.',
  },

  // Founders and team: data/people.js (lib/people.js).

  // Event gallery (photos and events in data/gallery-events.js). Drafted copy.
  // Event gallery (events and photos in data/gallery-events.js; samples in demo builds).
  gallery: {
    eyebrow: 'Event gallery',
    heading: { lead: 'Moments from our', accent: 'training days' },
    lead: 'Hands-on first aid, workplace safety and emergency training, at our venue and on our clients’ sites.',
    stats: (photos, events) =>
      `${photos} ${photos === 1 ? 'photo' : 'photos'} · ${events} ${events === 1 ? 'event' : 'events'}`,
    albumsLabel: 'Choose an event',
    allEvents: 'All events',
    photoCount: (n) => `${n} ${n === 1 ? 'photo' : 'photos'}`,
    pageSize: 12,
    showMore: 'Show more photos',
    showing: (n, total) => `Showing ${n} of ${total}`,
    open: (alt) => `Open photo: ${alt}`,
    pendingConsent:
      'Development only: these events are hidden in production until the client confirms consent (gallery-events.js › consentConfirmed, POPIA).',
    lightbox: {
      label: 'Photo viewer',
      close: 'Close',
      previous: 'Previous photo',
      next: 'Next photo',
      counter: (n, total) => `${n} / ${total}`,
      counterLabel: (n, total) => `Photo ${n} of ${total}`,
      thumbnails: 'All photos',
      show: (n) => `Show photo ${n}`,
    },
  },

  testimonials: {
    eyebrow: 'Testimonials',
    heading: { lead: 'What our', accent: 'clients say' },
    // The testimonials themselves are in data/testimonials.js (lib/testimonials.js).
    pending: 'At least three client testimonials (quote, role, sector), with permission.',
    slider: {
      label: 'Client testimonials',
      previous: 'Previous testimonial',
      next: 'Next testimonial',
      positionsLabel: 'Choose a testimonial',
      goTo: (n, total) => `Show testimonial ${n} of ${total}`,
      showing: (n, total) => `Showing testimonial ${n} of ${total}`,
    },
  },

  faq: {
    eyebrow: 'FAQ',
    heading: { lead: 'Questions,', accent: 'answered' },
    lead: 'Something else on your mind? Send us an enquiry and we will help.',
    // Goes to the Contact page (the enquiry form).
    contactLink: { label: 'Ask us a question', to: enquiryPath() },
    // Answers drafted only from confirmed facts, shown in production. Only answered items
    // render (and go into the FAQPage structured data).
    // TODO(client): review FAQ answers.
    items: [
      {
        id: 'individuals',
        question: 'Do you train individuals as well as companies?',
        answer:
          'Yes. We train company teams in the corporate sector, and private individuals can book a place on a course for themselves.',
      },
      {
        id: 'workplace',
        question: 'Can you train a whole team at our workplace?',
        answer:
          "Yes. Tell us how many people need training and which courses you're interested in, and we'll plan the right programme, dates and venue with you, including training on site at your workplace.",
      },
      {
        id: 'where',
        question: 'Where do you offer training?',
        answer:
          "Across South Africa. We're also preparing to offer training in the United Kingdom. Get in touch and we'll let you know when it opens.",
      },
      {
        id: 'certificates',
        question: 'What do learners receive when they complete a course?',
        answer:
          'Learners who complete a course receive a certificate. Our skills programmes are QCTO accredited, and each course page shows its programme code, NQF level and credits.',
      },
      {
        id: 'distance',
        question: 'Can I study by distance learning?',
        answer:
          'Our programmes are offered through blended learning or distance learning, and each course page shows which options are available. Programmes with a practical component, such as Intermediate and Advanced First Aid, include a practical assessment.',
      },
      {
        id: 'group-size',
        question: 'Is there a minimum or maximum group size?',
        answer:
          "We run courses for individuals and for groups. For a group booking, tell us your numbers when you enquire and we'll recommend the best format and dates.",
      },
      {
        id: 'booking',
        question: 'How do I book a course?',
        answer:
          "Send us an enquiry with the course and the number of learners, or call or WhatsApp us. We'll confirm dates, the delivery option and a quote.",
      },
    ],
    pending: 'Answers to the drafted FAQ questions (faq.items[].answer).',
  },

  // In-page navigation (768px up). Only sections that are shown get a link.
  pageNav: {
    label: 'On this page',
    links: { story: 'Story', people: 'People', gallery: 'Gallery', faq: 'FAQ' },
  },

  // Shown on Home; defined in data/mission.js (Home loads that, not this file).
  mission,
  vision,
}
