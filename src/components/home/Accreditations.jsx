import { Link } from 'react-router'
import { ArrowRight, CircleAlert } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { accreditationDevLabels } from '@/data/dev'
import { home } from '@/data/home'
import { getAccreditations, monogram } from '@/lib/accreditations'
import { categoryUrl, getCategories, getCoursesByCategory, isProgramme } from '@/lib/courses'
import { cx } from '@/lib/cx'

const copy = home.accreditations

/** A body's mark: its logo file once the client supplies one, else a clean monogram tile. */
function Mark({ item, large = false }) {
  if (item.logo) {
    return <img src={item.logo} alt="" className={large ? 'h-20 w-auto' : 'h-12 w-auto'} />
  }
  return (
    <span
      aria-hidden
      className={cx(
        'inline-flex shrink-0 rounded-2xl bg-chrome p-0.5 shadow-card',
        large ? 'h-24 min-w-24' : 'h-14 min-w-14',
      )}
    >
      <span
        className={cx(
          'flex size-full items-center justify-center rounded-[14px] bg-white px-2.5 font-display font-extrabold tracking-wide text-navy',
          large ? 'text-xl' : 'text-xs',
        )}
      >
        {monogram(item)}
      </span>
    </span>
  )
}

/** QCTO: accredited programme counts per category (links to the filtered list) + NQF range. */
function ProgrammesByArea({ levels }) {
  const areas = getCategories()
    .map((category) => ({
      category,
      count: getCoursesByCategory('sa', category.id).filter(isProgramme).length,
    }))
    .filter((area) => area.count > 0)
  if (!areas.length) return null
  return (
    <div className="mt-6">
      <p className="text-xs font-bold tracking-[0.12em] text-navy uppercase">
        {copy.byCategoryLabel}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {areas.map(({ category, count }) => (
          <li key={category.id}>
            <Link
              to={categoryUrl('sa', category.id)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-grey-300 hover:text-pulse-red"
            >
              {category.shortTitle}
              <span
                aria-hidden
                className="rounded-full bg-navy px-2 py-0.5 text-xs text-white tabular-nums"
              >
                {count}
              </span>
              <span className="sr-only">{copy.categoryCount(count)}</span>
            </Link>
          </li>
        ))}
        {levels && (
          <li className="inline-flex items-center rounded-full bg-navy/[0.06] px-3.5 py-2 text-sm font-semibold text-navy">
            {copy.levelsLabel(levels)}
          </li>
        )}
      </ul>
    </div>
  )
}

function UnconfirmedChip() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber">
      <CircleAlert aria-hidden size={13} />
      {accreditationDevLabels.unconfirmed}
    </span>
  )
}

/**
 * Accreditations (home, after Who we are; reusable on About). The first confirmed item is a
 * featured band (QCTO: programme count and NQF range from the data, CTA to the courses);
 * further items join a 2–4 card grid as the client confirms them. Production shows
 * confirmed items only; development also shows the unconfirmed ones, marked.
 */
export default function Accreditations({ tone = 'white' }) {
  const items = getAccreditations()
  if (!items.length) return null
  const [featured, ...rest] = items

  return (
    <Section tone={tone} aria-labelledby="accreditations-heading">
      <Reveal className="max-w-2xl">
        <Eyebrow marker>{copy.eyebrow}</Eyebrow>
        <Heading id="accreditations-heading" level={2} className="mt-3">
          {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
        </Heading>
        <p className="mt-4 text-lead">{copy.lead}</p>
      </Reveal>

      <Reveal className="mt-10 overflow-hidden rounded-panel border border-line bg-surface shadow-card">
        <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-12">
          <Mark item={featured} large />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-display text-h3 font-extrabold text-ink">{featured.name}</p>
              {import.meta.env.DEV && !featured.confirmed && <UnconfirmedChip />}
            </div>
            <p className="mt-1 font-semibold text-navy">{featured.body}</p>
            {featured.description?.programmes && (
              <p className="mt-4 text-lead text-ink">
                {copy.programmes(featured.description.programmes, featured.description.levels)}
              </p>
            )}
            {featured.reference && (
              <p className="mt-2 text-sm">{copy.providerNumber(featured.reference)}</p>
            )}
            {featured.id === 'qcto' && <ProgrammesByArea levels={featured.description?.levels} />}
          </div>
          <Button
            to={copy.featuredTo}
            variant="secondary"
            icon={ArrowRight}
            className="justify-self-start"
          >
            {copy.featuredCta}
          </Button>
        </div>
      </Reveal>

      {rest.length > 0 && (
        <RevealStagger
          as="ul"
          className={cx(
            'mt-6 grid gap-5 sm:grid-cols-2',
            rest.length >= 3 ? 'lg:grid-cols-3' : '',
            rest.length >= 4 ? 'xl:grid-cols-4' : '',
          )}
        >
          {rest.map((item) => (
            <RevealItem as="li" key={item.id} className="min-w-0">
              <div className="flex h-full gap-4 rounded-card border border-line bg-white p-5 shadow-card">
                <Mark item={item} />
                <div className="min-w-0">
                  <p className="font-display font-bold text-ink">{item.name}</p>
                  <p className="mt-0.5 text-sm">{item.body}</p>
                  {item.reference && (
                    <p className="mt-1 text-sm font-semibold text-navy">{item.reference}</p>
                  )}
                  {import.meta.env.DEV && !item.confirmed && (
                    <div className="mt-2">
                      <UnconfirmedChip />
                    </div>
                  )}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      )}
    </Section>
  )
}
