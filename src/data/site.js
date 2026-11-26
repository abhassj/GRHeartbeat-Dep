import { brand } from '@/data/brand'
import saCourses from '@/data/courses.sa?course-index'

/*
 * Business facts used across the site. Content rule: only facts the client has confirmed
 * (13+ years, South Africa, corporate and private sectors, SA live / UK coming soon, the
 * email) or that come from the plan's contact details. Everything else is null / [] with
 * TODO(client) and is simply not rendered until supplied. No city is named anywhere
 * (client brief, Nov 2026).
 */
export const site = {
  name: brand.name,
  fullName: brand.fullName,

  // Left null on purpose: years are the client's own figure (stats.years). Computing them
  // from a founding year would silently change the number every January.
  foundedYear: null,

  // Country only (client brief, Nov 2026: no city on the site).
  location: {
    country: 'South Africa',
    countryCode: 'ZA',
    label: 'South Africa',
  },

  // Who the training is for (client brief, Nov 2026). "Private sector" is read as private
  // individuals booking their own place. TODO(client): confirm that reading.
  sectors: ['corporate', 'private'],

  // From the plan / current site. TODO(client): confirm both numbers for the rebrand.
  phones: [
    { display: '+27 74 461 3719', tel: '+27744613719' },
    { display: '+27 84 011 6596', tel: '+27840116596' },
  ],

  // TODO(client): confirm the WhatsApp number (the plan uses the first phone number).
  whatsapp: {
    number: '27744613719',
    display: '+27 74 461 3719',
    // The QR code on the Contact page (src/assets/contact/whatsapp-qr.svg) encodes this
    // WhatsApp Business short link. It belongs to a shared V&R Group business account (GR Extra
    // Space, Heartbeat Training, Enspired Media). TODO(client): confirm it reaches the same
    // chat as `number` above. Set to null to hide the QR card.
    qrLink: 'https://wa.me/message/MD4FGEOP5EUKO1?src=qr',
  },

  // TODO(client): office hours, e.g. [{ days: 'Monday to Friday', hours: '08:00 to 16:30' }].
  // Hidden on the Contact page while empty.
  officeHours: [],

  // From the current site. TODO(client): confirm — the rebrand may change it.
  email: 'heartbeattraining@live.com',

  /*
   * Accreditations shown on the site: confirmed ones only. Shape:
   * { id, name, body, reference, description, logo, confirmed, source }.
   * The description of QCTO is computed from the course data (lib/accreditations.js).
   * Unconfirmed bodies from the old website live in fixtures/accreditations.unconfirmed.js
   * and appear in development only.
   * TODO(client): the official logo files, and permission to use them (logo: null until then).
   */
  accreditations: [
    {
      id: 'qcto',
      name: 'QCTO',
      body: 'Quality Council for Trades and Occupations',
      reference: null,
      description: null,
      logo: null,
      confirmed: true,
      source: 'client course list (Nov 2026)',
    },
  ],

  // Course pages show "QCTO accredited skills programme" with each programme code.
  // TODO(client): the provider's QCTO accreditation number (shown once supplied).
  qctoProviderNumber: null,

  stats: {
    // Computed from the course data: the number of accredited skills programmes (no "+").
    // Course-count copy ("View all 14 courses", "11 accredited programmes") uses this.
    courses: saCourses.filter((course) => course.type === 'skills-programme').length,
    // All courses offered, shown as "20+ Courses" on Home and About.
    // Source: client's previous website. TODO(client): confirm.
    coursesOffered: 20,
    // Client brief, Nov 2026: 13+ years (the previous website says 12; the brief wins).
    years: 13,
    // Shown as "7,000+ Individuals trained".
    // Source: client's previous website. TODO(client): confirm.
    peopleTrained: 7000,
    // TODO(client): number of companies trained, if they want it shown (left out until given).
    companiesTrained: null,
  },

  // TODO(client): social media links (none confirmed yet).
  social: [],

  // TODO(client): supply the company profile PDF (hidden in the footer until set).
  companyProfilePdf: null,
}

/** Years of history: computed from the founding year once confirmed, else the given figure. */
export const yearsOfHistory = () =>
  site.foundedYear ? new Date().getFullYear() - site.foundedYear : site.stats.years
