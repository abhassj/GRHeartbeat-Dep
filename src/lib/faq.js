import { about } from '@/data/about'

/**
 * The About FAQ entries that have an answer. Questions without one are drafts waiting on
 * the client and never render; the FAQ section (and links to it) hide while this is empty.
 */
export const answeredFaq = () => (about.faq?.items ?? []).filter((item) => item.answer)
