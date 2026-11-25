#!/usr/bin/env node
// Enquiry form + learning video tests: npm run test:enquiry
//
// Loads the real modules through Vite's SSR loader (no extra dependencies), as
// test-courses.mjs does, and checks:
// 1. Enquiry links: enquiryPath() (the Contact page), the old /about#enquire redirect and
//    the ?course= preselect.
// 2. Validation: every field rule, with edge cases (the brief's 7 fields are required).
// 3. Payload: the readable keys Web3Forms emails, subject line, trimming, reply-to.
// 4. Sending: success, and every failure shape Web3Forms returns (fetch is stubbed; this
//    script never sends a real enquiry).
// 5. Fallback text for the email / WhatsApp buttons.
// 6. Learning videos: every published video has its file, poster, transcript and size.

import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
let failures = 0
const check = (label, condition, detail = '') => {
  console.log(`  ${condition ? '✓' : '✗'} ${label}${detail ? ` — ${detail}` : ''}`)
  if (!condition) failures += 1
}

const server = await createServer({
  root,
  configFile: `${root}vite.config.js`,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
  // A known key, so the payload test does not depend on the local .env files.
  // DEV false: production behaviour (real course options, no samples), and lib/courses.js
  // skips its development-only validation, whose background imports outlive the server.
  define: {
    'import.meta.env.VITE_WEB3FORMS_KEY': JSON.stringify('test-access-key'),
    'import.meta.env.DEV': 'false',
  },
})

try {
  const forms = await server.ssrLoadModule('/src/data/forms.js')
  const enquiry = await server.ssrLoadModule('/src/lib/enquiry.js')
  const videosLib = await server.ssrLoadModule('/src/lib/videos.js')
  const { getPhoto } = await server.ssrLoadModule('/src/data/photos.js')
  const { categories } = await server.ssrLoadModule('/src/data/categories.js')
  const { getCourseSelectOptions } = await server.ssrLoadModule('/src/lib/courses.js')

  console.log('\n1. Enquiry links')
  check('no course', forms.enquiryPath() === '/contact#enquire', forms.enquiryPath())
  check(
    'with a course',
    forms.enquiryPath('evacuation-marshal') === '/contact?course=evacuation-marshal#enquire',
  )
  check(
    'course slug is URL-encoded',
    forms.enquiryPath('a b&c') === '/contact?course=a%20b%26c#enquire',
  )
  check('section id is "enquire"', forms.ENQUIRY_ID === 'enquire')

  // Old links to the form on About are replaced with the matching Contact URL.
  const legacy = forms.legacyEnquiryRedirect
  check('/about#enquire → /contact#enquire', legacy('', '#enquire') === '/contact#enquire')
  check(
    '/about?course=x#enquire keeps the course',
    legacy('?course=evacuation-marshal', '#enquire') ===
      '/contact?course=evacuation-marshal#enquire',
    legacy('?course=evacuation-marshal', '#enquire'),
  )
  check(
    'other About URLs stay put',
    legacy('', '') === null && legacy('', '#faq') === null && legacy('?course=x', '') === null,
  )

  // /contact?course=<slug> preselects that course; anything unknown is ignored.
  const options = getCourseSelectOptions('sa').options
  const slug = options.find((option) => option.value !== 'not-sure')?.value
  check(
    '?course=<slug> preselects the course',
    Boolean(slug) && enquiry.initialCourse(slug, options) === slug,
    slug,
  )
  check(
    'an unknown ?course= is ignored',
    enquiry.initialCourse('no-such-course', options) === '' &&
      enquiry.initialCourse(null, options) === '',
  )

  console.log('\n2. Validation')
  check(
    "the brief's 7 fields are required, the message is optional",
    enquiry.REQUIRED.join() === 'name,company,course,participants,location,email,phone' &&
      !enquiry.REQUIRED.includes('message'),
  )
  const cases = [
    ['name', '', false],
    ['name', '   ', false],
    ['name', 'Thandi Mokoena', true],
    ['company', '', false],
    ['company', 'Private', true],
    ['course', '', false],
    ['course', 'not-sure', true],
    ['participants', '', false],
    ['participants', '0', false],
    ['participants', '1', true],
    ['participants', ' 12 ', true],
    ['participants', '1000', true],
    ['participants', '1001', false],
    ['participants', '1.5', false],
    ['participants', '-3', false],
    ['participants', '1e2', false],
    ['participants', 'twelve', false],
    ['location', '', false],
    ['location', 'Pietermaritzburg, KwaZulu-Natal', true],
    ['email', '', false],
    ['email', 'a@b.co', true],
    ['email', 'name@company.co.za', true],
    ['email', 'name@', false],
    ['email', '@company.co.za', false],
    ['email', 'name company@x.com', false],
    ['email', 'a@b', false],
    ['email', 'a@b.c', false],
    ['phone', '', false],
    ['phone', '+27 74 461 3719', true],
    ['phone', '074 461 3719', true],
    ['phone', '0744613719', true],
    ['phone', '(031) 555-1234', true],
    ['phone', '+44 20 7946 0958', true],
    ['phone', '12345678', false],
    ['phone', '074-abc-3719', false],
    ['phone', '1234567890123456', false],
    ['message', '', true],
  ]
  const wrong = cases.filter(
    ([field, value, ok]) => (enquiry.validateField(field, value) === '') !== ok,
  )
  check(
    `${cases.length} field cases`,
    wrong.length === 0,
    wrong.map(([f, v]) => `${f}="${v}"`).join(', '),
  )
  const empty = enquiry.validateAll(enquiry.emptyValues())
  check('an empty form has exactly 7 errors', Object.values(empty).filter(Boolean).length === 7)
  check(
    'every error message is written copy (no undefined)',
    Object.values(empty).every((message) => message === '' || /^Please /.test(message)),
  )

  console.log('\n3. Payload')
  const values = {
    name: '  Thandi Mokoena ',
    company: 'Acme Mining',
    course: 'evacuation-marshal',
    participants: '012',
    location: 'Pietermaritzburg, KwaZulu-Natal',
    email: ' thandi@acme.co.za ',
    phone: '+27 74 461 3719',
    message: '',
  }
  const payload = enquiry.buildPayload(values, { courseLabel: 'Evacuation Marshal' })
  check('access key comes from VITE_WEB3FORMS_KEY', payload.access_key === 'test-access-key')
  check(
    'subject names company, course and head count',
    payload.subject === 'Training enquiry: Acme Mining · Evacuation Marshal · 12 people',
    payload.subject,
  )
  check(
    'one participant reads "1 person"',
    enquiry
      .buildPayload({ ...values, participants: '1' }, { courseLabel: 'X' })
      .subject.endsWith('1 person'),
  )
  check('reply-to is the visitor (trimmed)', payload.replyto === 'thandi@acme.co.za')
  check('from name', payload.from_name === forms.enquiryForm.fromName)
  check('values are trimmed', payload['Full name'] === 'Thandi Mokoena')
  check('leading zeros dropped', payload['Number of participants'] === '12')
  check(
    'course shows its name, not the slug',
    payload['Course or training required'] === 'Evacuation Marshal',
  )
  check('empty message is sent as "-"', payload.Message === '-')
  check('honeypot defaults to false', payload.botcheck === false)
  check(
    'rows arrive in form order',
    Object.keys(payload).slice(5).join('|') ===
      'Full name|Company name|Course or training required|Number of participants|Location|Email|Phone|Message|Page',
  )

  console.log('\n4. Sending (fetch stubbed)')
  const realFetch = globalThis.fetch
  const respond = (status, body) => async (url, options) => {
    respond.last = { url, options }
    return new Response(typeof body === 'string' ? body : JSON.stringify(body), { status })
  }
  const outcome = async (stub, body = { access_key: 'k' }) => {
    globalThis.fetch = stub
    try {
      await enquiry.sendEnquiry(body)
      return 'ok'
    } catch (error) {
      return error.message
    } finally {
      globalThis.fetch = realFetch
    }
  }
  check('success resolves', (await outcome(respond(200, { success: true }))) === 'ok')
  check(
    'posts JSON to Web3Forms',
    respond.last.url === 'https://api.web3forms.com/submit' &&
      respond.last.options.method === 'POST' &&
      respond.last.options.headers['Content-Type'] === 'application/json',
  )
  check(
    '400 → its message',
    (await outcome(respond(400, { success: false, body: { message: 'Invalid access key' } }))) ===
      'Invalid access key',
  )
  check(
    '429 → its message',
    (await outcome(respond(429, { success: false, message: 'Too many requests' }))) ===
      'Too many requests',
  )
  check(
    '500 → its error',
    (await outcome(respond(500, { success: false, error: 'Server down' }))) === 'Server down',
  )
  check(
    'non-JSON error page → status',
    (await outcome(respond(502, '<html>Bad gateway</html>'))) === 'Web3Forms responded 502',
  )
  check(
    '200 with success:false still fails',
    (await outcome(respond(200, { success: false, message: 'Spam' }))) === 'Spam',
  )
  check(
    'network error fails',
    (await outcome(async () => {
      throw new TypeError('Failed to fetch')
    })) === 'Failed to fetch',
  )
  check(
    'no key fails before any request',
    (await outcome(respond(200, { success: true }), { access_key: '' })).includes('not set'),
  )

  console.log('\n5. Email / WhatsApp fallback text')
  const text = enquiry.enquiryText(
    { ...values, message: ' Weekend dates please ' },
    'Evacuation Marshal',
  )
  check(
    'one line per field, then the message',
    text.split('\n').length === 9,
    `${text.split('\n').length} lines`,
  )
  check(
    'includes the course name',
    text.includes('Course or training required: Evacuation Marshal'),
  )
  check('message is trimmed', text.endsWith('Weekend dates please'))

  console.log('\n6. Learning videos')
  const videos = videosLib.getVideos()
  const categoryIds = categories.map((c) => c.id)
  check('three videos', videos.length === 3)
  for (const video of videos) {
    const playable = videosLib.hasVideo(video)
    const file = video.media && join(root, 'public', video.media.src)
    check(
      `${video.id}: plays, file, poster, transcript, category`,
      playable &&
        existsSync(file) &&
        Boolean(getPhoto(video.poster)) &&
        video.transcript?.length > 100 &&
        categoryIds.includes(video.relatedCategory),
    )
    check(
      `${video.id}: title, tagline and description present`,
      Boolean(video.title && video.tagline && video.description),
    )
  }
  check('the fire clip is portrait', videosLib.isPortrait(videosLib.getVideo('fire')))
  check('the first-aid clip is landscape', !videosLib.isPortrait(videosLib.getVideo('first-aid')))
  check(
    'durations format as m:ss',
    videosLib.formatDuration(17.5) === '0:18' &&
      videosLib.formatDuration(44) === '0:44' &&
      videosLib.formatDuration(65) === '1:05' &&
      videosLib.formatDuration(null) === null,
  )
  check(
    'no YouTube embed without an ID',
    videos.every((video) => videosLib.embedUrl(video) === null),
  )
  check(
    'a malformed file path never plays',
    !videosLib.isSelfHosted({ media: { src: 'https://example.com/x.mp4' } }) &&
      !videosLib.isSelfHosted({ media: { src: '/media/videos/../secret.mp4' } }),
  )
} finally {
  await server.close()
}

console.log(failures ? `\n✗ ${failures} check(s) failed.` : '\n✓ Enquiry and video tests passed.')
process.exit(failures ? 1 : 0)
