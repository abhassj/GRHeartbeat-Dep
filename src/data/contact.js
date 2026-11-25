import { enquiryForm } from '@/data/forms'
import { site } from '@/data/site'

/*
 * Contact page copy. The form, its heading-free copy and the contact card text live in
 * data/forms.js (shared). Drafted wording, no new facts. TODO(client): review this file.
 */
export const contactPage = {
  meta: {
    title: `Contact us | ${site.name}`,
    description: `Contact ${site.name}: call, WhatsApp or email us, or send your training requirements for a team or for yourself. Training across ${site.location.country}.`,
  },
  eyebrow: 'Contact',
  // TODO(client): review the headline (drafted).
  heading: { lead: "Let's plan your", accent: 'training' },
  intro:
    'Tell us who needs training and what you need. For a team or for yourself, we will help you find the right programme.',
  responseNote: enquiryForm.responseNote,

  // Phones only: large buttons above the form.
  quickActionsLabel: 'Contact us directly',
  quickActions: { call: 'Call', whatsapp: 'WhatsApp', email: 'Email' },

  // Shown under the card once the About FAQ has answered questions in production.
  faq: { lead: 'Have a question first?', link: 'Read our FAQ', to: '/about#faq' },

  emailSubject: 'Training enquiry',
}
