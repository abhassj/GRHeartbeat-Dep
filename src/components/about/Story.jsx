import { useRef } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import { Quote } from 'lucide-react'
import { PendingNote } from '@/components/courses/detail/DevNote'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { about } from '@/data/about'
import { getPhoto } from '@/data/photos'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { cx } from '@/lib/cx'

const copy = about.story

/** One word: grey underneath, an ink copy on top whose opacity follows the scroll. */
function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0, 1])
  return (
    <span className="relative">
      <span className="text-grey-300">{children}</span>
      <m.span className="absolute inset-0 text-ink" style={{ opacity }}>
        {children}
      </m.span>
    </span>
  )
}

/**
 * The opening line, set large: its words go from grey to ink as it scrolls past (opacity
 * only). Screen readers get the sentence once, as plain text; reduced motion shows it in ink.
 */
function ScrollWords({ text, className }) {
  const reduced = useReducedMotionSafe()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 50%'] })
  const words = text.split(' ')

  return (
    <p ref={ref} className={cx('text-ink', className)}>
      {reduced ? (
        text
      ) : (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden>
            {words.map((word, i) => (
              <span key={`${i}-${word}`}>
                <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                  {word}
                </Word>{' '}
              </span>
            ))}
          </span>
        </>
      )}
    </p>
  )
}

/**
 * Our story. From 1024px, two columns: the heading and the founder portrait on the left
 * (sticky while the story scrolls), the story and a large founder quote on the right.
 * The opening line is the first story paragraph, or today's intro until the story arrives.
 * Unconfirmed parts are hidden; development builds show a pending note in their place.
 */
export default function Story({ tone = 'white', className }) {
  const dev = import.meta.env.DEV
  const [opening, ...rest] = copy.paragraphs.length ? copy.paragraphs : [copy.intro]
  const founder = copy.founder
  const portrait = getPhoto(founder.photo)

  return (
    <Section id="story" tone={tone} aria-labelledby="story-heading" className={className}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--nav-offset)+5rem)] lg:self-start">
          <Reveal>
            <Eyebrow marker>{copy.eyebrow}</Eyebrow>
            <Heading id="story-heading" level={2} className="mt-3">
              {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
            </Heading>
          </Reveal>
          {portrait ? (
            <Reveal className="mt-10 hidden max-w-sm lg:block">
              <img
                src={portrait.src}
                srcSet={portrait.srcSet}
                sizes="24rem"
                alt={founder.name ? `${founder.name}, ${founder.role}` : portrait.alt}
                width={portrait.width}
                height={portrait.height}
                loading="lazy"
                className="aspect-4/5 w-full rounded-panel object-cover shadow-card"
              />
            </Reveal>
          ) : (
            dev && <PendingNote text={copy.pending.portrait} className="mt-8 max-w-sm" />
          )}
        </div>

        <div>
          <ScrollWords
            text={opening}
            className="font-display text-[clamp(1.5rem,1.15rem+1.3vw,2.25rem)] leading-[1.3] font-bold tracking-[-0.015em]"
          />
          {rest.length > 0 && (
            <div className="mt-8 max-w-2xl space-y-5 text-[1.0625rem] leading-relaxed">
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          )}
          {dev && !copy.paragraphs.length && (
            <PendingNote text={copy.pending.paragraphs} className="mt-8 max-w-2xl" />
          )}

          {copy.quote ? (
            <Reveal as="figure" className="mt-14 border-t border-line pt-10">
              <Quote aria-hidden size={36} strokeWidth={1.5} className="text-pulse-red" />
              <blockquote className="mt-5 font-display text-h2 font-bold text-balance text-ink">
                <p>{copy.quote}</p>
              </blockquote>
              {founder.name && (
                <figcaption className="mt-6 flex items-center gap-4">
                  {portrait && (
                    <img
                      src={portrait.src}
                      alt=""
                      width={48}
                      height={48}
                      loading="lazy"
                      className="size-12 rounded-full object-cover lg:hidden"
                    />
                  )}
                  <span>
                    <span className="block font-bold text-ink">{founder.name}</span>
                    {founder.role && (
                      <span className="block text-sm text-grey-600">{founder.role}</span>
                    )}
                  </span>
                </figcaption>
              )}
            </Reveal>
          ) : (
            dev && <PendingNote text={copy.pending.quote} className="mt-8 max-w-2xl" />
          )}
        </div>
      </div>
    </Section>
  )
}
