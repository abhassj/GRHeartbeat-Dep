import { useId, useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { about } from '@/data/about'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { cx } from '@/lib/cx'
import { answeredFaq } from '@/lib/faq'

const copy = about.faq

function FaqItem({ item, open, onToggle, reduced }) {
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`
  return (
    <li>
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-start justify-between gap-6 rounded-lg py-6 text-left font-display text-h4 font-bold text-ink transition-colors outline-none hover:text-pulse-red focus-visible:text-pulse-red focus-visible:ring-2 focus-visible:ring-pulse-red/35 focus-visible:ring-offset-4"
        >
          {item.question}
          <span
            aria-hidden
            className={cx(
              'mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-navy transition-[rotate,background-color,border-color,color] duration-300 group-hover:border-pulse-red group-hover:text-pulse-red',
              open && 'rotate-45 border-pulse-red bg-pulse-red text-white group-hover:text-white',
              reduced && 'transition-none',
            )}
          >
            <Plus size={16} strokeWidth={2.25} />
          </span>
        </button>
      </h3>
      {/* Height animates through grid rows (0fr → 1fr); closed panels are inert. */}
      <div
        className={cx(
          'grid',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
          !reduced && 'transition-[grid-template-rows] duration-300 ease-out',
        )}
        inert={!open}
      >
        <section id={panelId} aria-labelledby={buttonId} className="min-h-0 overflow-hidden">
          <p className="max-w-2xl pr-12 pb-6 text-[1.0625rem] leading-relaxed">{item.answer}</p>
        </section>
      </div>
    </li>
  )
}

/**
 * FAQ (#faq): heading on the left, an accordion on the right, one item open at a time.
 * Only answered questions are shown; the section is not rendered while none are.
 */
export default function Faq({ tone = 'white', className }) {
  const reduced = useReducedMotionSafe()
  const items = answeredFaq()
  const [openId, setOpenId] = useState(items[0]?.id ?? null)
  if (!items.length) return null

  return (
    <Section id="faq" tone={tone} aria-labelledby="faq-heading" className={className}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-[calc(var(--nav-offset)+5rem)] lg:self-start">
          <Eyebrow marker>{copy.eyebrow}</Eyebrow>
          <Heading id="faq-heading" level={2} className="mt-3">
            {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
          </Heading>
          <p className="mt-4 max-w-md text-lead">{copy.lead}</p>
          <Button to={copy.contactLink.to} variant="secondary" icon={ArrowRight} className="mt-7">
            {copy.contactLink.label}
          </Button>
        </Reveal>
        <ul className="divide-y divide-line border-y border-line">
          {items.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              open={openId === item.id}
              reduced={reduced}
              onToggle={() => setOpenId((current) => (current === item.id ? null : item.id))}
            />
          ))}
        </ul>
      </div>
    </Section>
  )
}
