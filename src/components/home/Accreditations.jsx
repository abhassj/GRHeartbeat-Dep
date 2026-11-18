import { ArrowRight, CircleAlert } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { home } from '@/data/home'
import { getAccreditations, monogram } from '@/lib/accreditations'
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

function UnconfirmedChip() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber">
      <CircleAlert aria-hidden size={13} />
      {copy.unconfirmed}
    </span>
  )
}

/**
 * Accreditations (home, after Who we are; reusable on About). The first confirmed item is a
 * featured band (QCTO: programme count and NQF range from the data, CTA to the courses);
 * further items join a 2–4 card grid as the client confirms them. Production shows
 * confirmed items only; development also shows the unconfirmed ones, marked.
 */
export default function Accreditations() {
  const items = getAccreditations()
  if (!items.length) return null
  const [featured, ...rest] = items

  return (
    <Section tone="white" aria-labelledby="accreditations-heading">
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
              {!featured.confirmed && <UnconfirmedChip />}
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
                  {!item.confirmed && (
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
