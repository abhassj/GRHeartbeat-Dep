import { ArrowRight } from 'lucide-react'
import ImageReveal from '@/components/motion/ImageReveal'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { home } from '@/data/home'
import { cx } from '@/lib/cx'
import { getHomeHighlights } from '@/lib/gallery-home'

const copy = home.gallery

/** Split into bento groups of three; a remainder of 1–2 photos becomes a final row. */
const groupsOf3 = (list) =>
  Array.from({ length: Math.ceil(list.length / 3) }, (_, i) => list.slice(i * 3, i * 3 + 3))

function Tile({ photo, className, sizes }) {
  return (
    <figure
      className={cx(
        'group relative min-w-0 overflow-hidden rounded-card bg-grey-100 shadow-card',
        className,
      )}
    >
      <ImageReveal
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        rounded=""
        className="size-full"
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {photo.caption && (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/75 to-transparent px-4 pt-10 pb-3 text-sm font-semibold text-white">
          {photo.caption}
        </figcaption>
      )}
    </figure>
  )
}

/**
 * Training in action: a bento of the event gallery's highlights (data/gallery-events.js, the
 * same source as the About gallery; captions are the event title and date). Each group of three is one large photo beside two stacked
 * ones, alternating sides; a remainder of one or two photos fills a last row. Every tile is
 * a fixed box (aspect ratio on phones, fixed row heights from md), so images never shift the
 * layout, and images load lazily.
 */
export default function TrainingInAction() {
  // 4–6 event gallery highlights: empty in production until 4+ real, consent-confirmed
  // photos exist (lib/gallery-home.js).
  const photos = getHomeHighlights()
  if (!photos.length) return null
  const groups = groupsOf3(photos)

  return (
    <Section tone="surface" aria-labelledby="training-in-action-heading">
      <Reveal className="max-w-2xl">
        <Eyebrow marker>{copy.eyebrow}</Eyebrow>
        <Heading id="training-in-action-heading" level={2} className="mt-3">
          {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
        </Heading>
        <p className="mt-4 text-lead">{copy.lead}</p>
        <Button to={copy.link.to} variant="ghost" icon={ArrowRight} className="mt-4">
          {copy.link.label}
        </Button>
      </Reveal>
      <div className="mt-10 space-y-4 md:space-y-5">
        {groups.map((group, index) => {
          const flip = index % 2 === 1
          if (group.length < 3) {
            return (
              <div
                key={group[0].id}
                className={cx('grid gap-4 md:gap-5', group.length === 2 && 'md:grid-cols-2')}
              >
                {group.map((photo) => (
                  <Tile
                    key={photo.id}
                    photo={photo}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="aspect-4/3 md:aspect-auto md:h-[22rem]"
                  />
                ))}
              </div>
            )
          }
          const [big, ...small] = group
          return (
            <div
              key={big.id}
              className="grid gap-4 md:grid-cols-2 md:grid-rows-[15rem_15rem] md:gap-5 lg:grid-rows-[17rem_17rem]"
            >
              <Tile
                photo={big}
                sizes="(min-width: 768px) 50vw, 100vw"
                className={cx('aspect-4/3 md:row-span-2 md:aspect-auto', flip && 'md:col-start-2')}
              />
              {small.map((photo) => (
                <Tile
                  key={photo.id}
                  photo={photo}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={cx('aspect-4/3 md:aspect-auto', flip && 'md:col-start-1')}
                />
              ))}
            </div>
          )
        })}
      </div>
    </Section>
  )
}
