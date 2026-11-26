import { about } from '@/data/about'
import { site } from '@/data/site'

/*
 * What the About page can show right now. Each section renders only once its content
 * exists (pages/About.jsx plans the order and tones from these).
 */

/**
 * By the numbers: courses offered, years and individuals trained (the same three as Home),
 * then companies trained once the client gives it. Each with its lucide icon name.
 */
export function getFigures() {
  const { stats } = site
  return [
    { key: 'coursesOffered', value: stats.coursesOffered, suffix: '+', icon: 'BookOpen' },
    { key: 'years', value: stats.years, suffix: '+', icon: 'CalendarCheck' },
    { key: 'peopleTrained', value: stats.peopleTrained, suffix: '+', icon: 'GraduationCap' },
    { key: 'companiesTrained', value: stats.companiesTrained, suffix: '+', icon: 'Building2' },
  ].filter((figure) => figure.value != null && figure.value > 0)
}

/** Our people: founders or team members supplied. */
export const hasPeople = () => about.founders.members.length > 0 || about.team.members.length > 0

/** What clients say: at least `min` testimonials (3). */
export const hasTestimonials = () => about.testimonials.items.length >= about.testimonials.min
