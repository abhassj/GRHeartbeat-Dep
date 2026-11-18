import { lazy, Suspense, useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router'
import { Mail, Phone, SearchX } from 'lucide-react'
import EcgDivider from '@/components/brand/EcgDivider'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import AcceleratorCard from '@/components/courses/AcceleratorCard'
import AcceleratorsBand from '@/components/courses/AcceleratorsBand'
import CourseFilters from '@/components/courses/CourseFilters'
import LevelsAtAGlance from '@/components/courses/LevelsAtAGlance'
import ProgrammeCard from '@/components/courses/ProgrammeCard'
import CountUp from '@/components/motion/CountUp'
import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Container from '@/components/ui/Container'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import IconRing from '@/components/ui/IconRing'
import Section from '@/components/ui/Section'
import { coursesPage as copy, enquiry } from '@/data/course-pages'
import { regions } from '@/data/regions'
import { telHref, whatsappHref } from '@/lib/contact'
import {
  countByCategory,
  filterCourses,
  hasActiveFilters,
  readFilters,
  writeFilters,
} from '@/lib/course-filters'
import {
  byLevel,
  getCategories,
  getCoursesByRegion,
  getLevels,
  getRegionFacts,
  isAccelerator,
  isProgramme,
} from '@/lib/courses'
import { getIcon } from '@/lib/icons'
import NotFound from '@/pages/NotFound'

// The UK page (and any region not yet live) is its own chunk.
const ComingSoon = lazy(() => import('@/pages/CoursesComingSoon'))

export default function CoursesRegion() {
  const { region } = useParams()
  const config = regions[region]
  if (!config) return <NotFound />
  if (config.status !== 'live') {
    return (
      <Suspense fallback={<div className="min-h-[70vh]" />}>
        <ComingSoon region={region} />
      </Suspense>
    )
  }
  return <RegionCourses region={region} />
}

function RegionCourses({ region }) {
  const courses = getCoursesByRegion(region)
  const facts = getRegionFacts(region)

  return (
    <>
      <title>{copy.meta.title}</title>
      <meta name="description" content={copy.meta.description(facts.programmes)} />
      <PageHeader facts={facts} />
      {courses.length ? <CourseBrowser region={region} courses={courses} /> : <NoCourses />}
    </>
  )
}

/** White → surface header band: eyebrow, h1, lead and three count-up facts from the data. */
function PageHeader({ facts }) {
  const stats = facts.programmes
    ? [
        { key: 'programmes', value: facts.programmes, label: copy.facts.programmes },
        facts.levels && {
          key: 'levels',
          value: facts.levels[1],
          from: facts.levels[0],
          prefix: `${facts.levels[0]}–`,
          label: copy.facts.levels,
        },
        facts.delivery.length && {
          key: 'delivery',
          value: facts.delivery.length,
          label: copy.facts.delivery,
          note: copy.facts.deliveryNote,
        },
      ].filter(Boolean)
    : []

  return (
    <header className="bg-linear-to-b from-white to-surface pt-10 pb-6 sm:pt-14">
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow marker>{copy.eyebrow}</Eyebrow>
          <Heading level={1} className="mt-3">
            {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
          </Heading>
          <p className="mt-5 max-w-2xl text-lead">{copy.lead}</p>
        </Reveal>
        {stats.length > 0 && (
          <RevealStagger as="dl" className="mt-10 grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <RevealItem
                key={stat.key}
                className="flex flex-col-reverse justify-end rounded-card border border-line bg-white px-5 py-4 shadow-card"
              >
                <dt className="mt-1 text-sm font-semibold text-navy">
                  {stat.label}
                  {stat.note && <span className="block font-normal text-body">{stat.note}</span>}
                </dt>
                <dd className="font-display text-h2 font-extrabold text-ink">
                  <CountUp value={stat.value} from={stat.from} prefix={stat.prefix} />
                </dd>
              </RevealItem>
            ))}
          </RevealStagger>
        )}
      </Container>
      <EcgDivider className="mt-8" />
    </header>
  )
}

function CourseBrowser({ region, courses }) {
  const [params, setParams] = useSearchParams()
  const categories = useMemo(
    () => getCategories().filter((category) => courses.some((c) => c.category === category.id)),
    [courses],
  )
  const levels = getLevels(region)
  const filters = readFilters(params, { categoryIds: categories.map((c) => c.id), levels })
  const active = hasActiveFilters(filters)

  // Chip counts follow the level and search filters, but not the category filter itself.
  const counts = countByCategory(filterCourses(courses, { ...filters, category: null }))
  const results = filterCourses(courses, filters)

  const onChange = (changes) =>
    setParams((current) => writeFilters(current, changes), {
      replace: true,
      preventScrollReset: true,
    })
  const clear = () => onChange({ category: null, level: null, q: null })

  const programmeGroups = categories
    .map((category) => ({
      category,
      courses: courses.filter((c) => c.category === category.id && isProgramme(c)).sort(byLevel),
    }))
    .filter((group) => group.courses.length)
  const tracks = courses.filter(isAccelerator)

  return (
    <>
      <div className="bg-surface pb-16 sm:pb-20">
        <Container className="pt-6">
          <CourseFilters
            filters={filters}
            categories={categories}
            counts={counts}
            total={Object.values(counts).reduce((a, b) => a + b, 0)}
            levels={levels}
            onChange={onChange}
          />
          <div className="mt-4 flex min-h-10 flex-wrap items-center justify-between gap-3 px-1">
            <output aria-live="polite" className="block text-sm font-medium text-grey-600">
              {copy.filters.count(results.length, courses.length)}
            </output>
            {active && (
              <Button variant="ghost" size="sm" onClick={clear}>
                {copy.filters.clear}
              </Button>
            )}
          </div>

          {!active ? (
            <div className="mt-6 space-y-16">
              {programmeGroups.map((group) => (
                <CategoryGroup key={group.category.id} {...group} />
              ))}
            </div>
          ) : results.length ? (
            <section aria-label={copy.results.heading} className="mt-6">
              <RevealStagger
                as="ul"
                key={params.toString()}
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {results.map((course) => (
                  <RevealItem as="li" key={course.slug} className="min-w-0">
                    {isAccelerator(course) ? (
                      <AcceleratorCard course={course} headingLevel={2} />
                    ) : (
                      <ProgrammeCard course={course} headingLevel={2} />
                    )}
                  </RevealItem>
                ))}
              </RevealStagger>
            </section>
          ) : (
            <NoResults onClear={clear} />
          )}
        </Container>
      </div>
      {!active && tracks.length > 0 && (
        <div className="bg-white pt-10 sm:pt-14">
          <AcceleratorsBand tracks={tracks} />
        </div>
      )}

      <LevelsAtAGlance groups={programmeGroups} levels={levels} />
      <GroupBooking />
    </>
  )
}

/** One category in the unfiltered view: heading + one-liner, then its programmes by level. */
function CategoryGroup({ category, courses }) {
  const headingId = `group-${category.id}`
  return (
    <section aria-labelledby={headingId}>
      <Reveal className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <IconRing icon={getIcon(category.icon)} />
          <div>
            <Heading id={headingId} level={2} className="text-h3">
              {category.title}
            </Heading>
            <p className="mt-1 text-[0.9375rem]">{category.line}</p>
          </div>
        </div>
        <p className="shrink-0 text-sm font-semibold text-navy">
          {copy.results.groupCount(courses.length)}
        </p>
      </Reveal>
      <RevealStagger as="ul" className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <RevealItem as="li" key={course.slug} className="min-w-0">
            <ProgrammeCard course={course} />
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  )
}

function NoResults({ onClear }) {
  return (
    <div className="mt-6 flex flex-col items-center rounded-card border border-dashed border-grey-300 bg-white px-6 py-14 text-center">
      <SearchX aria-hidden size={32} strokeWidth={1.5} className="text-grey-500" />
      <Heading level={2} className="mt-4 text-h3">
        {copy.results.noResults.heading}
      </Heading>
      <p className="mt-2 max-w-md">{copy.results.noResults.text}</p>
      <Button variant="secondary" className="mt-6" onClick={onClear}>
        {copy.filters.clear}
      </Button>
    </div>
  )
}

/** Group / corporate booking line before the final CTA band. */
function GroupBooking() {
  const group = copy.group
  return (
    <Section tone="white" spacing="compact" className="pt-0 sm:pt-0 lg:pt-0">
      <Reveal className="flex flex-col gap-6 rounded-panel border border-line bg-surface p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <Heading level={2} className="text-h3">
            {group.heading}
          </Heading>
          <p className="mt-2">{group.text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            href={whatsappHref(enquiry.group)}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            iconStart={WhatsAppIcon}
          >
            {group.whatsappLabel}
          </Button>
          <Button href={telHref()} variant="secondary" iconStart={Phone}>
            {group.callLabel}
          </Button>
        </div>
      </Reveal>
    </Section>
  )
}

/** No courses in this build (real list empty, samples off): categories + contact actions. */
function NoCourses() {
  const empty = copy.empty
  return (
    <Section tone="surface" spacing="compact">
      <Reveal className="max-w-2xl">
        <Heading level={2}>{empty.heading}</Heading>
        <p className="mt-3 text-lead">{empty.text}</p>
      </Reveal>
      <p className="mt-10 text-xs font-bold tracking-[0.12em] text-navy uppercase">
        {empty.categoriesHeading}
      </p>
      <RevealStagger as="ul" className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {getCategories().map((category) => (
          <RevealItem as="li" key={category.id} className="min-w-0">
            <Card tone="white" className="h-full shadow-card">
              <IconRing icon={getIcon(category.icon)} />
              <Heading level={3} className="mt-5 text-h4">
                {category.title}
              </Heading>
              <p className="mt-2 text-[0.9375rem]">{category.line}</p>
            </Card>
          </RevealItem>
        ))}
      </RevealStagger>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href={telHref()} iconStart={Phone}>
          {empty.callLabel}
        </Button>
        <Button
          href={whatsappHref(empty.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          iconStart={WhatsAppIcon}
        >
          {empty.whatsappLabel}
        </Button>
        <Button to="/contact" variant="secondary" iconStart={Mail}>
          {empty.contactLabel}
        </Button>
      </div>
    </Section>
  )
}
