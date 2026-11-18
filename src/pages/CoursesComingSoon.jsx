import { ArrowRight, Globe2, Mail } from 'lucide-react'
import PulseLine from '@/components/brand/PulseLine'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Container from '@/components/ui/Container'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import { ukPage as copy } from '@/data/course-pages'
import { whatsappHref } from '@/lib/contact'

/**
 * A region that is not live yet (the UK): status, contact actions and a link to the South
 * African programmes. No email capture and no claims about UK courses. Launching the region
 * is a data change (regions.js status + courses.uk.js), after which CoursesRegion renders the
 * course list instead.
 */
export default function CoursesComingSoon() {
  return (
    <>
      <title>{copy.meta.title}</title>
      <meta name="description" content={copy.meta.description} />
      <section className="bg-linear-to-b from-white to-surface pt-10 pb-16 sm:pt-14 sm:pb-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow marker>{copy.eyebrow}</Eyebrow>
              <Badge tone="amber" dot>
                {copy.status}
              </Badge>
            </div>
            <Heading level={1} className="mt-4">
              {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
            </Heading>
            <p className="mt-5 max-w-xl text-lead">{copy.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                href={whatsappHref(copy.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                iconStart={WhatsAppIcon}
              >
                {copy.whatsappLabel}
              </Button>
              <Button size="lg" to={copy.contactTo} variant="secondary" iconStart={Mail}>
                {copy.contactLabel}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              aria-hidden
              className="relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-panel bg-monitor-grid shadow-card"
            >
              <Globe2 size={120} strokeWidth={1} className="text-white/20" />
              <PulseLine
                className="absolute inset-x-8 top-1/2 h-20 -translate-y-1/2"
                shape="spike"
                beats={[0.62]}
                color="var(--color-red-400)"
                blipColor="var(--color-white)"
                draw="view"
                drawDuration={2}
                loop={false}
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <Reveal>
            <Card
              tone="surface"
              className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <Heading level={2} className="text-h3">
                  {copy.saHeading}
                </Heading>
                <p className="mt-1">{copy.saText}</p>
              </div>
              <Button to={copy.saTo} variant="secondary" icon={ArrowRight}>
                {copy.saLink}
              </Button>
            </Card>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
