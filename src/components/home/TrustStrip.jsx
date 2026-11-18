import { BadgeCheck, Building2, CalendarCheck, MonitorSmartphone } from 'lucide-react'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Container from '@/components/ui/Container'
import { home } from '@/data/home'
import { getIcon } from '@/lib/icons'
import { getTrustItems } from '@/lib/trust'

const ICONS = { BadgeCheck, Building2, CalendarCheck, MonitorSmartphone }

/**
 * 4.2 Trust strip (surface band under the hero): four facts, each computed or sourced from
 * data (lib/trust.js). One row on desktop; a static 2 × 2 grid on phones (no marquee, so no
 * extra loop next to the hero). Hidden if fewer than two facts qualify.
 */
export default function TrustStrip({ items = getTrustItems() }) {
  if (items.length < 2) return null
  return (
    <section aria-label={home.trustStrip.label} className="border-y border-line bg-surface">
      <Container>
        <RevealStagger
          as="ul"
          className="grid grid-cols-2 gap-x-4 gap-y-3 py-5 md:flex md:flex-wrap md:items-center md:justify-center md:gap-x-10 md:py-6"
        >
          {items.map((item) => {
            const Icon = getIcon(item.icon, ICONS)
            return (
              <RevealItem
                as="li"
                key={item.key}
                className="flex items-center gap-2.5 text-sm font-semibold text-ink md:text-[0.9375rem]"
              >
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-navy shadow-card">
                  <Icon aria-hidden size={16} strokeWidth={2} />
                </span>
                {item.label}
              </RevealItem>
            )
          })}
        </RevealStagger>
      </Container>
    </section>
  )
}
