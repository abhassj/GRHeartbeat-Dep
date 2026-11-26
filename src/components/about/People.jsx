import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Accent from '@/components/ui/Accent'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { about } from '@/data/about'
import { getPhoto } from '@/data/photos'
import { cx } from '@/lib/cx'

const copy = about.people

function Portrait({ person, sizes, className }) {
  const photo = getPhoto(person.photo)
  if (!photo) return <div aria-hidden className={cx('bg-grey-100', className)} />
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      alt={person.alt ?? `${person.name}, ${person.role}`}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      className={cx('object-cover', className)}
    />
  )
}

/** One or two founders: a large portrait, then name, role and a background line. */
function Founders({ founders }) {
  const single = founders.length === 1
  return (
    <RevealStagger as="ul" className={cx('mt-12 grid gap-10', !single && 'md:grid-cols-2')}>
      {founders.map((founder) => (
        <RevealItem
          as="li"
          key={founder.name}
          className={cx(
            'grid gap-6',
            single && 'md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-end md:gap-12',
          )}
        >
          <Portrait
            person={founder}
            sizes={single ? '(min-width: 768px) 40vw, 100vw' : '(min-width: 768px) 50vw, 100vw'}
            className="aspect-4/5 w-full rounded-panel shadow-card"
          />
          <div className={single ? 'md:pb-6' : undefined}>
            <Heading level={3} className="text-h2">
              {founder.name}
            </Heading>
            <p className="mt-1.5 font-semibold text-navy">{founder.role}</p>
            {founder.background && (
              <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed">{founder.background}</p>
            )}
          </div>
        </RevealItem>
      ))}
    </RevealStagger>
  )
}

/**
 * A team member: a 4:5 portrait, name and role below. Where a mouse can hover, the photo
 * zooms slightly and the qualifications slide up over it (also on keyboard focus); on touch
 * screens they are always shown below the role.
 */
function TeamCard({ member }) {
  const quals = member.qualifications ?? []
  return (
    <article
      // Focusable when it has qualifications, so keyboard users can reveal the overlay too.
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={quals.length ? 0 : undefined}
      className="group rounded-card outline-none focus-visible:ring-4 focus-visible:ring-pulse-red/20"
    >
      <div className="relative aspect-4/5 overflow-hidden rounded-card bg-grey-100">
        <Portrait
          person={member}
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="size-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {quals.length > 0 && (
          // Visual only: screen readers get the list below the role (sr-only where hovering).
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-linear-to-t from-navy via-navy/90 to-navy/0 px-5 pt-10 pb-5 text-white transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:hover)]:block"
          >
            <p className="text-xs font-bold tracking-[0.12em] text-red-100 uppercase">
              {copy.qualificationsLabel}
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {quals.map((qual) => (
                <li key={qual}>{qual}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <Heading level={3} className="mt-4 text-h4">
        {member.name}
      </Heading>
      <p className="mt-0.5 text-sm text-navy">{member.role}</p>
      {quals.length > 0 && (
        <ul className="mt-2 space-y-0.5 text-sm text-grey-600 [@media(hover:hover)]:sr-only">
          {quals.map((qual) => (
            <li key={qual}>{qual}</li>
          ))}
        </ul>
      )}
    </article>
  )
}

/** Our people: founders, then the team. Not rendered while both lists are empty. */
export default function People({ tone = 'white', className }) {
  const founders = about.founders.members
  const team = about.team.members
  if (!founders.length && !team.length) return null

  return (
    <Section id="people" tone={tone} aria-labelledby="people-heading" className={className}>
      <Reveal className="max-w-2xl">
        <Eyebrow marker>{copy.eyebrow}</Eyebrow>
        <Heading id="people-heading" level={2} className="mt-3">
          {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
        </Heading>
      </Reveal>
      {founders.length > 0 && <Founders founders={founders} />}
      {team.length > 0 && (
        <RevealStagger
          as="ul"
          className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4"
        >
          {team.map((member) => (
            <RevealItem as="li" key={member.name} className="min-w-0">
              <TeamCard member={member} />
            </RevealItem>
          ))}
        </RevealStagger>
      )}
    </Section>
  )
}
