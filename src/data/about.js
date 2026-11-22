import { enquiryPath } from '@/data/forms'
import { site, yearsOfHistory } from '@/data/site'

/*
 * About page copy and placeholders (Phase 6). The enquiry form lives at the bottom of this
 * page (data/forms.js). All wording here is DRAFTED and deliberately generic.
 * Rule: never invent facts. Anything unconfirmed is null / [] and is not rendered in
 * production; development builds show an amber "Pending client input" note in its place.
 * TODO(client): review this file and supply the items marked below.
 */

export const about = {
  meta: {
    title: `About us | ${site.name}`,
    description: `${site.name} is a South African health and safety training academy with ${yearsOfHistory()}+ years of experience, training the corporate and private sectors. Send us your training requirements.`,
  },

  hero: {
    eyebrow: 'About us',
    // TODO(client): review the headline (drafted).
    heading: { lead: 'Practical training,', accent: 'for when it matters' },
    intro: `${site.name} is a South African health and safety training academy with ${yearsOfHistory()}+ years of experience, training the corporate and private sectors.`,
    sectors: [
      { label: 'Corporate teams', icon: 'Building2' },
      { label: 'Private individuals', icon: 'User' },
    ],
    primaryCta: { label: 'Send an enquiry', to: enquiryPath() },
    whatsappCta: {
      label: 'WhatsApp us',
      message: `Hi ${site.name}, I'd like to enquire about your training.`,
    },
    photo: 'cprClass',
    badge: { suffix: '+', label: 'years of training' },
  },

  story: {
    eyebrow: 'Our story',
    heading: { lead: `${yearsOfHistory()}+ years of`, accent: 'training people' },
    intro: `For more than ${yearsOfHistory()} years we have been training people across ${site.location.country}, from company teams who need accredited, compliant training to individuals who want to know what to do in an emergency.`,
    // TODO(client): milestones for the timeline, oldest first: { year, title, text }.
    // The timeline is hidden while this is empty.
    milestones: [],
    milestonesPending:
      'Timeline milestones (year, title, one line each), e.g. founding year, first accreditation, first corporate client.',
  },

  // TODO(client): founders' background. The plan mentions emergency care practitioners with
  // 25+ years at the KZN Department of Health, and qualified assessors, facilitators and
  // moderators. Not shown until confirmed.
  founders: {
    heading: 'Our founders',
    text: null,
    pending:
      "Founders' background (the plan mentions emergency care practitioners with 25+ years at the KZN Department of Health). Confirm before it is shown.",
  },

  // TODO(client): your mission statement (this is a generic placeholder).
  mission: {
    title: 'Our mission',
    text: 'To give people the practical skills and confidence to keep themselves and others safe.',
  },

  // TODO(client): your vision statement (this is a generic placeholder).
  vision: {
    title: 'Our vision',
    text: 'Safer workplaces and communities, where more people know what to do in an emergency.',
  },

  valuesHeading: { eyebrow: 'How we train', lead: 'What we', accent: 'stand for' },
  // Drafted values. TODO(client): review or replace.
  values: [
    {
      title: 'Practical',
      text: 'Hands-on practice with real equipment, so the skills are there when you need them.',
      icon: 'HeartPulse',
    },
    {
      title: 'Clear',
      text: 'Plain language and step-by-step instruction, whatever your starting point.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Safety first',
      text: 'Safe habits for work and home, in line with current standards.',
      icon: 'Flame',
    },
  ],

  team: {
    heading: 'Meet the team',
    // TODO(client): team members: { name, role, photo, alt }. Until then the empty state shows.
    members: [],
    emptyState: {
      title: 'Our team',
      text: 'Team profiles are coming soon. In the meantime, send us an enquiry and we will gladly help.',
      cta: { label: 'Send an enquiry', to: enquiryPath() },
    },
  },

  accreditationsHeading: 'Accreditations',
  companyProfileLabel: 'Download our company profile (PDF)',
}
