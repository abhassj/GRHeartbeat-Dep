import { about } from '@/data/about'
import { site } from '@/data/site'

/*
 * What the About page can show right now. Each section renders only once its content
 * exists (pages/About.jsx plans the order and tones from these).
 */

/** By the numbers: years and programmes always; people and companies once the client gives them. */
export function getFigures() {
  const { stats } = site
  return [
    { key: 'years', value: stats.years, suffix: '+' },
    { key: 'courses', value: stats.courses },
    { key: 'peopleTrained', value: stats.peopleTrained, suffix: '+' },
    { key: 'companiesTrained', value: stats.companiesTrained, suffix: '+' },
  ].filter((figure) => figure.value != null && figure.value > 0)
}

/** Our people: founders or team members supplied. */
export const hasPeople = () => about.founders.members.length > 0 || about.team.members.length > 0

/** What clients say: at least `min` testimonials (3). */
export const hasTestimonials = () => about.testimonials.items.length >= about.testimonials.min
