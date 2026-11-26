import { about } from '@/data/about'

/**
 * The About FAQ entries that have an answer. Questions without one are drafts waiting on
 * the client and never render; the FAQ section (and links to it) hide while this is empty.
 */
export const answeredFaq = () => (about.faq?.items ?? []).filter((item) => item.answer)

/** FAQPage structured data for the answered questions only (null when there are none). */
export function faqJsonLd() {
  const items = answeredFaq()
  if (!items.length) return null
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }).replace(/</g, '\\u003c')
}
