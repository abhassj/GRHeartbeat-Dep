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
    // Shown (as the large opening line) until `paragraphs` arrive.
    intro: `For more than ${yearsOfHistory()} years we have been training people across ${site.location.country}, from company teams who need accredited, compliant training to individuals who want to know what to do in an emergency.`,
    // TODO(client): the company story, one string per paragraph. The first is set large.
    paragraphs: [],
    // TODO(client): a short quote from the founder (shown large, with founder.name and role).
    quote: null,
    // TODO(client): the founder's name, role and portrait (a photo id from data/photos.js).
    founder: { name: null, role: null, photo: null },
    pending: {
      paragraphs: 'The company story (story.paragraphs, one string per paragraph).',
      quote: 'A founder quote with name and role (story.quote, story.founder).',
      portrait: 'A founder portrait (story.founder.photo).',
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

  // TODO(client): one or two founders: { name, role, background, photo, alt }.
  founders: { members: [] },

  team: {
    // TODO(client): team members: { name, role, qualifications: [], photo, alt }.
    members: [],
  },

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
    contactLink: { label: 'Ask us a question', to: enquiryPath() },
    // Drafted questions. Only those with an answer are shown, and the section is hidden
    // while none have one. TODO(client): answer each question (or remove it).
    items: [
      { id: 'workplace', question: 'Can you train a whole team at our workplace?', answer: null },
      { id: 'group-size', question: 'Is there a minimum or maximum group size?', answer: null },
      {
        id: 'certificates',
        question: 'What do learners receive when they complete a course?',
        answer: null,
      },
      { id: 'validity', question: 'How long is a certificate valid?', answer: null },
      {
        id: 'distance',
        question: 'Can I study by distance learning, and is there a practical assessment?',
        answer: null,
      },
      { id: 'booking', question: 'How do I book and pay?', answer: null },
      {
        id: 'cancellation',
        question: 'What is your cancellation or rescheduling policy?',
        answer: null,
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
