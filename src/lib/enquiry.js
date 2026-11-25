import { enquiryForm as copy } from '@/data/forms'

/*
 * Enquiry form logic, kept free of React so it is easy to test: field order, validation
 * and the Web3Forms request. The form component owns the state and the UI.
 */

export const FIELDS = [
  'name',
  'company',
  'course',
  'participants',
  'location',
  'email',
  'phone',
  'message',
]
export const REQUIRED = FIELDS.filter((field) => field !== 'message')

/** ?course= may be a course slug or (with no courses) a category id; ignore anything else. */
export const initialCourse = (param, options) =>
  param && options.some((option) => option.value === param) ? param : ''

export const emptyValues = (course = '') => ({
  name: '',
  company: '',
  course,
  participants: '',
  location: '',
  email: '',
  phone: '',
  message: '',
})

// Deliberately lenient: one @, something either side, a dot in the domain, no spaces.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** The error message for one field, or '' when it is valid. */
export function validateField(field, raw) {
  const value = String(raw ?? '').trim()
  const errors = copy.fields[field]?.errors
  if (!errors) return ''
  if (!value) return errors.missing

  if (field === 'participants') {
    const { min, max } = copy.fields.participants
    const n = Number(value)
    if (!/^\d+$/.test(value) || n < min || n > max) return errors.invalid
  }
  if (field === 'email' && !EMAIL.test(value)) return errors.invalid
  if (field === 'phone') {
    // Allow +, spaces, brackets, dots and dashes; count the digits (SA numbers have 9–11).
    if (!/^[+\d\s().-]+$/.test(value)) return errors.invalid
    const digits = value.replace(/\D/g, '').length
    if (digits < 9 || digits > 15) return errors.invalid
  }
  return ''
}

/** Every field's error ('' when valid), in form order. */
export const validateAll = (values) =>
  Object.fromEntries(FIELDS.map((field) => [field, validateField(field, values[field])]))

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
export const web3formsKey = () => import.meta.env.VITE_WEB3FORMS_KEY?.trim() || ''

/**
 * The payload, with readable keys: Web3Forms emails every key/value as a row, in this order.
 * `courseLabel` is the visible option text (the email shows the course name, not its slug).
 */
export function buildPayload(values, { courseLabel, botcheck = false } = {}) {
  const trimmed = Object.fromEntries(FIELDS.map((f) => [f, String(values[f] ?? '').trim()]))
  // Validated as digits only, so this just drops leading zeros ("012" → "12").
  if (/^\d+$/.test(trimmed.participants))
    trimmed.participants = String(Number(trimmed.participants))
  return {
    access_key: web3formsKey(),
    subject: copy.subject({
      company: trimmed.company,
      courseLabel,
      participants: trimmed.participants,
    }),
    from_name: copy.fromName,
    replyto: trimmed.email,
    botcheck,
    'Full name': trimmed.name,
    'Company name': trimmed.company,
    'Course or training required': courseLabel,
    'Number of participants': trimmed.participants,
    Location: trimmed.location,
    Email: trimmed.email,
    Phone: trimmed.phone,
    Message: trimmed.message || '-',
    Page: typeof window === 'undefined' ? '' : window.location.href,
  }
}

/** Sends the enquiry. Resolves on success; throws on any failure (including no key). */
export async function sendEnquiry(payload, { signal } = {}) {
  if (!payload.access_key) throw new Error('VITE_WEB3FORMS_KEY is not set')
  const response = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal,
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || result.success === false) {
    // 400s carry { body: { message } }, 429 carries { message }, 500 carries { error }.
    const reason = result.body?.message || result.message || result.error
    throw new Error(reason || `Web3Forms responded ${response.status}`)
  }
  return result
}

/** Plain-text version of the enquiry, for the email and WhatsApp fallbacks. */
export function enquiryText(values, courseLabel) {
  const f = copy.fields
  const lines = [
    `${f.name.label}: ${values.name}`,
    `${f.company.label}: ${values.company}`,
    `Course or training required: ${courseLabel}`,
    `${f.participants.label}: ${values.participants}`,
    `${f.location.label}: ${values.location}`,
    `${f.email.label}: ${values.email}`,
    `${f.phone.label}: ${values.phone}`,
  ]
  if (values.message.trim()) lines.push('', values.message.trim())
  return lines.map((line) => line.trim()).join('\n')
}
