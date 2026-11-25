import { createElement, useRef } from 'react'
import { ArrowRight, Building2, Check, UserRound } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { home } from '@/data/home'
import { useHidesFab } from '@/hooks/useFabVisibility'
import { whatsappLink } from '@/lib/contact'
import { getRegionFacts } from '@/lib/courses'
import { cx } from '@/lib/cx'
import { getIcon } from '@/lib/icons'

const copy = home.whoWeTrain
const ICONS = { Building2, UserRound }
const sectors = [copy.corporate, copy.private]

/** A sector CTA: a WhatsApp link (pre-filled per sector) or an internal link. */
function SectorButton({ action, variant, size = 'md' }) {
  if (action.whatsappMessage) {
    return (
      <Button
        {...whatsappLink(action.whatsappMessage)}
        variant={variant}
        size={size}
        iconStart={WhatsAppIcon}
      >
        {action.label}
      </Button>
    )
  }
  return (
    <Button to={action.to} variant={variant} size={size} icon={ArrowRight}>
      {action.label}
    </Button>
  )
}

/** The sector's icon, looked up by name from the data (lib/icons.js). */
function SectorIcon({ name, ...props }) {
  return createElement(getIcon(name, ICONS), { 'aria-hidden': true, ...props })
}

function SectorPanel({ sector, facts, headingLevel = 3 }) {
  const points = sector.points.map((point) => point(facts.programmes, facts.levels)).filter(Boolean)
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-panel border border-line bg-white shadow-card transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative flex items-center gap-4 border-b border-navy/10 bg-navy/[0.05] px-6 py-6 sm:px-8">
        <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-navy shadow-card">
          <SectorIcon name={sector.icon} size={28} strokeWidth={1.6} />
        </span>
        <div>
          <p className="text-eyebrow font-bold tracking-[0.12em] text-navy uppercase">
            {sector.eyebrow}
          </p>
          <Heading level={headingLevel} className="mt-1 text-h3">
            {sector.title}
          </Heading>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-6 py-6 sm:px-8 sm:py-7">
        <p className="text-[1.0625rem]">{sector.text}</p>
        <ul className="mt-5 space-y-2.5">
          {points.map((point) => (
            <li key={point} className="flex gap-2.5 text-[0.9375rem] text-ink">
              <Check
                aria-hidden
                size={18}
                strokeWidth={2.5}
                className="mt-0.5 shrink-0 text-success"
              />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <SectorButton
            action={sector.primary}
            variant={sector.id === 'corporate' ? 'primary' : 'secondary'}
          />
          <SectorButton action={sector.secondary} variant="secondary" />
        </div>
      </div>
    </article>
  )
}

/** Who we train: corporate and private sectors, side by side (stacked on phones). */
export default function WhoWeTrain() {
  const facts = getRegionFacts('sa')
  // The panels carry their own WhatsApp buttons: the floating one steps aside meanwhile.
  const ref = useRef(null)
  useHidesFab(ref)
  return (
    <Section ref={ref} tone="white" spacing="compact" aria-labelledby="who-we-train-heading">
      <Reveal className="max-w-2xl">
        <Eyebrow marker>{copy.eyebrow}</Eyebrow>
        <Heading id="who-we-train-heading" level={2} className="mt-3">
          {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
        </Heading>
        <p className="mt-4 text-lead">{copy.lead}</p>
      </Reveal>
      <RevealStagger as="ul" className="mt-10 grid gap-6 md:grid-cols-2">
        {sectors.map((sector) => (
          <RevealItem as="li" key={sector.id} className="min-w-0">
            <SectorPanel sector={sector} facts={facts} />
          </RevealItem>
        ))}
      </RevealStagger>
    </Section>
  )
}

/**
 * Courses page: a compact two-column corporate / private strip with the same CTAs, on a
 * light surface so it stays distinct from the red final CTA band below it.
 */
export function SectorStrip({ className }) {
  return (
    <section
      aria-labelledby="sector-strip-heading"
      className={cx('bg-white pt-4 pb-16 sm:pb-20', className)}
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8">
        <h2 id="sector-strip-heading" className="sr-only">
          {copy.eyebrow}
        </h2>
        <ul className="grid divide-y divide-line border-y border-line lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {sectors.map((sector) => {
            const Icon = getIcon(sector.icon, ICONS)
            return (
              <li
                key={sector.id}
                className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-start gap-3">
                  <Icon
                    aria-hidden
                    size={24}
                    strokeWidth={1.75}
                    className="mt-0.5 shrink-0 text-navy"
                  />
                  <div>
                    <p className="text-eyebrow font-bold tracking-[0.12em] text-navy uppercase">
                      {sector.eyebrow}
                    </p>
                    <p className="mt-1 font-display text-h4 font-bold text-ink">{sector.title}</p>
                  </div>
                </div>
                <div className="flex min-w-0 flex-wrap gap-2">
                  <SectorButton action={sector.primary} variant="secondary" size="sm" />
                  <SectorButton action={sector.secondary} variant="ghost" size="sm" />
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
