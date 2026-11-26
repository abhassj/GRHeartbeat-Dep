import { sampleOfficeHours } from '@/data/fixtures/contact.sample'
import { site } from '@/data/site'
import { SAMPLES_ENABLED } from '@/lib/samples'

export const telHref = (phone = site.phones[0]) => `tel:${phone.tel}`

export const whatsappHref = (message) =>
  `https://wa.me/${site.whatsapp.number}${message ? `?text=${encodeURIComponent(message)}` : ''}`

/**
 * Props for every WhatsApp link on the site: one place builds them all. The number comes
 * from site.whatsapp, the message is per context (pre-filled, URL-encoded), and the chat
 * opens in a new tab without giving it access to this page.
 */
export const whatsappLink = (message) => ({
  href: whatsappHref(message),
  target: '_blank',
  rel: 'noopener noreferrer',
})

export const mailtoHref = ({ subject, body } = {}) => {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString().replace(/\+/g, '%20')
  return `mailto:${site.email}${query ? `?${query}` : ''}`
}

/**
 * Office hours for the Contact page: the real ones (site.officeHours) once supplied,
 * otherwise sample hours in development and demo builds, otherwise none.
 */
export const getOfficeHours = () =>
  site.officeHours.length || !SAMPLES_ENABLED ? site.officeHours : sampleOfficeHours

export const isUsingSampleOfficeHours = () => SAMPLES_ENABLED && !site.officeHours.length
