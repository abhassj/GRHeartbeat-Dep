import { home } from '@/data/home'
import { yearsOfHistory } from '@/data/site'
import { getRegionFacts } from '@/lib/courses'

/**
 * Trust-strip items, each computed or sourced from data (never typed in): years in business,
 * the accredited programme count, the sectors and the delivery options. Items whose data is
 * missing drop out.
 */
export function getTrustItems() {
  const copy = home.trustStrip
  const facts = getRegionFacts('sa')
  return [
    { key: 'years', icon: 'CalendarCheck', label: copy.years(yearsOfHistory()) },
    facts.programmes > 0 && {
      key: 'programmes',
      icon: 'BadgeCheck',
      label: copy.programmes(facts.programmes),
    },
    { key: 'sectors', icon: 'Building2', label: copy.sectors },
    facts.delivery.length > 1 && {
      key: 'delivery',
      icon: 'MonitorSmartphone',
      label: copy.delivery,
    },
  ].filter(Boolean)
}
