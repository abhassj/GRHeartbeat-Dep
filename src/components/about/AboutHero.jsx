import { ArrowDown, Building2, User } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import ChromeText from '@/components/motion/ChromeText'
import CountUp from '@/components/motion/CountUp'
import ImageReveal from '@/components/motion/ImageReveal'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import { about } from '@/data/about'
import { getPhoto } from '@/data/photos'
import { yearsOfHistory } from '@/data/site'
import { whatsappLink } from '@/lib/contact'
import { getIcon } from '@/lib/icons'

const ICONS = { Building2, User }
const copy = about.hero

/**
 * About hero: split layout. Text left (who we are, both sectors, enquiry + WhatsApp), photo
 * right with a floating "13+ years" badge. On phones the photo follows the text.
 */
export default function AboutHero() {
  const photo = getPhoto(copy.photo)

  return (
    <section
      aria-labelledby="about-heading"
      className="bg-white pt-8 pb-16 sm:pt-12 lg:pt-16 lg:pb-24"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
        <Reveal>
          <Eyebrow marker>{copy.eyebrow}</Eyebrow>
          <Heading id="about-heading" level={1} display className="mt-4">
            {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
          </Heading>
          <p className="mt-6 max-w-xl text-lead">{copy.intro}</p>

          <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Who we train">
            {copy.sectors.map((sector) => {
              const Icon = getIcon(sector.icon, ICONS)
              return (
                <li
                  key={sector.label}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink"
                >
                  <Icon aria-hidden size={16} strokeWidth={2} className="text-navy" />
                  {sector.label}
                </li>
              )
            })}
          </ul>

          <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
            <Button to={copy.primaryCta.to} size="lg" icon={ArrowDown}>
              {copy.primaryCta.label}
            </Button>
            <Button
              {...whatsappLink(copy.whatsappCta.message)}
              size="lg"
              variant="secondary"
              iconStart={WhatsAppIcon}
            >
              {copy.whatsappCta.label}
            </Button>
          </div>
        </Reveal>

        {photo && (
          <div className="relative">
            <ImageReveal
              src={photo.src}
              srcSet={photo.srcSet}
              sizes="(min-width: 1024px) 45vw, 100vw"
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="eager"
              fetchPriority="high"
              parallax
              rounded="rounded-panel"
              className="aspect-4/3 w-full sm:aspect-video lg:aspect-4/5"
            />
            <Reveal
              delay={0.4}
              className="absolute -bottom-6 left-4 flex items-center gap-4 rounded-card border border-line bg-white/95 px-5 py-4 shadow-card-hover backdrop-blur sm:left-6 lg:-left-8"
            >
              <ChromeText className="font-display text-[2.75rem] leading-none font-extrabold tracking-tight">
                <CountUp value={yearsOfHistory()} suffix={copy.badge.suffix} />
              </ChromeText>
              <span className="max-w-24 text-sm leading-snug font-semibold text-ink">
                {copy.badge.label}
              </span>
            </Reveal>
          </div>
        )}
      </Container>
    </section>
  )
}
