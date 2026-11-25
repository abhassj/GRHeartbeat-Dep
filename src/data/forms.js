// Form copy. The course select options are built in lib/courses.js (getCourseSelectOptions).
// This file must not import anything: other data files import the enquiry links from it.

export const courseSelect = {
  courseLabel: 'Course or training required',
  categoryLabel: 'Training required',
  notSure: 'Not sure yet, please advise',
  notSureValue: 'not-sure',
}

/*
 * The enquiry form lives on the Contact page, in the block with this id. Every "Get in
 * touch" / "Send an enquiry" link goes through enquiryPath(), so the navbar, footer, CTA
 * band and course pages all change in one place.
 */
export const ENQUIRY_ID = 'enquire'

export const enquiryPath = (courseSlug) =>
  `/contact${courseSlug ? `?course=${encodeURIComponent(courseSlug)}` : ''}#${ENQUIRY_ID}`

/**
 * The form used to live on About. Old links (/about#enquire, /about?course=x#enquire) land
 * there with a hash, which never reaches a route loader, so the About page calls this on
 * load and replaces the URL with the result (null: stay on About).
 */
export const legacyEnquiryRedirect = (search, hash) =>
  hash === `#${ENQUIRY_ID}` ? enquiryPath(new URLSearchParams(search).get('course')) : null

/*
 * Enquiry form (client brief, Nov 2026): full name, company name, course or training
 * required, number of participants, location, email, phone. "Anything else" is an optional
 * extra. Sent with Web3Forms (VITE_WEB3FORMS_KEY). Drafted wording. TODO(client): review.
 */
export const enquiryForm = {
  eyebrow: 'Enquire',
  heading: { lead: 'Tell us what', accent: 'you need' },
  lead: 'Send us your training requirements and we will get back to you with dates and a quote. For a team or for yourself.',
  responseNote: 'We usually reply within one working day.', // TODO(client): confirm the promise

  required: 'Required',
  optional: 'Optional',
  requiredHint: 'All fields are required unless marked optional.',

  fields: {
    name: {
      label: 'Full name',
      autoComplete: 'name',
      placeholder: 'Your full name',
      errors: { missing: 'Please enter your full name.' },
    },
    company: {
      label: 'Company name',
      autoComplete: 'organization',
      placeholder: 'Company or organisation',
      hint: 'Booking for yourself? Type "Private".',
      errors: { missing: 'Please enter your company name, or "Private" if it is just for you.' },
    },
    course: {
      // label comes from courseSelect (course or category list)
      placeholder: 'Choose a course',
      errors: { missing: 'Please choose a course, or "Not sure yet".' },
    },
    participants: {
      label: 'Number of participants',
      placeholder: 'e.g. 12',
      min: 1,
      max: 1000,
      errors: {
        missing: 'Please enter the number of participants.',
        invalid: 'Please enter a whole number from 1 to 1000.',
      },
    },
    location: {
      label: 'Location',
      autoComplete: 'address-level2',
      placeholder: 'Town or city, province',
      hint: 'Where the training should take place.',
      errors: { missing: 'Please enter where the training should take place.' },
    },
    email: {
      label: 'Email address',
      autoComplete: 'email',
      placeholder: 'you@company.co.za',
      errors: {
        missing: 'Please enter your email address.',
        invalid: 'Please enter a valid email address, like name@example.com.',
      },
    },
    phone: {
      label: 'Phone number',
      autoComplete: 'tel',
      placeholder: '+27 ...',
      errors: {
        missing: 'Please enter your phone number.',
        invalid: 'Please enter a valid phone number (at least 9 digits).',
      },
    },
    message: {
      label: 'Anything else we should know?',
      placeholder: 'Preferred dates, on-site or at our venue, questions...',
      maxLength: 2000,
    },
  },

  errorSummary: (count) =>
    count === 1 ? 'Please fix 1 field below.' : `Please fix ${count} fields below.`,
  submit: 'Send enquiry',
  sending: 'Sending...',
  privacy: {
    lead: 'We only use your details to reply to this enquiry. See our',
    link: 'privacy notice',
    to: '/privacy',
  },

  success: {
    heading: 'Thank you, your enquiry is on its way',
    text: (name) =>
      `${name ? `Thanks, ${name}. ` : ''}We have received your training requirements and will be in touch soon.`,
    again: 'Send another enquiry',
  },
  failure: {
    heading: 'Your enquiry could not be sent',
    text: 'Something went wrong on our side. Your details are still in the form: please try again, or send them by email or WhatsApp instead.',
    retry: 'Try again',
    email: 'Send by email',
    whatsapp: 'Send on WhatsApp',
  },

  // Email subject and the "from" name Web3Forms shows in the inbox.
  // e.g. "Training enquiry: Acme Mining · Intermediate First Responder · 12 people"
  subject: ({ company, courseLabel, participants }) =>
    `Training enquiry: ${[company, courseLabel, `${participants} ${participants === '1' ? 'person' : 'people'}`].filter(Boolean).join(' · ')}`,
  fromName: 'GR Heartbeat website',

  // Development only: shown while VITE_WEB3FORMS_KEY is not set.
  devNoKey:
    'VITE_WEB3FORMS_KEY is not set (.env.local), so submitting shows the failure state with the email and WhatsApp fallbacks.',
}

// The contact card beside the form (Contact page). Rows with no data are hidden.
export const enquiryContacts = {
  heading: 'Prefer to talk?',
  call: 'Call us',
  whatsapp: 'WhatsApp',
  whatsappText: 'Chat with us',
  email: 'Email',
  hours: 'Office hours',
  area: 'Where we train',
  // No city is named (client brief, Nov 2026). TODO(client): review the wording.
  areaText: 'Training across South Africa, at your venue or ours',
  social: 'Follow us',
  qr: {
    caption: 'Scan to chat on WhatsApp',
  },
}
