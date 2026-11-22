import TeamGrid from '@/components/about/TeamGrid'
import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Accent from '@/components/ui/Accent'
import Card from '@/components/ui/Card'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import IconRing from '@/components/ui/IconRing'
import Section from '@/components/ui/Section'
import { about } from '@/data/about'
import { getIcon } from '@/lib/icons'

/** How we train: three value cards, then the team (or its empty state). */
export default function ValuesAndTeam() {
  const { valuesHeading: heading, values, team } = about
  return (
    <Section tone="surface" aria-labelledby="values-heading">
      <Reveal className="max-w-2xl">
        <Eyebrow marker>{heading.eyebrow}</Eyebrow>
        <Heading id="values-heading" level={2} className="mt-3">
          {heading.lead} <Accent>{heading.accent}</Accent>
        </Heading>
      </Reveal>

      <RevealStagger as="ul" className="mt-10 grid gap-5 md:grid-cols-3">
        {values.map((value, index) => (
          <RevealItem as="li" key={value.title}>
            <Card tone="white" padding="lg" interactive className="h-full shadow-card">
              <div className="flex items-center justify-between">
                <IconRing icon={getIcon(value.icon)} size="md" />
                <span
                  aria-hidden
                  className="font-display text-sm font-extrabold text-grey-300 tabular-nums"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <Heading level={3} className="mt-6 transition-colors group-hover:text-pulse-red">
                {value.title}
              </Heading>
              <p className="mt-2">{value.text}</p>
            </Card>
          </RevealItem>
        ))}
      </RevealStagger>

      <div className="mt-20">
        <Reveal>
          <Heading level={2} className="text-h3">
            {team.heading}
          </Heading>
        </Reveal>
        <Reveal className="mt-6">
          <TeamGrid team={team} />
        </Reveal>
      </div>
    </Section>
  )
}
