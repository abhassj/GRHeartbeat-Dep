import { createElement, lazy, Suspense, useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router'
import { Mail, Phone, SearchX } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import AcceleratorCard from '@/components/courses/AcceleratorCard'
import AcceleratorsBand from '@/components/courses/AcceleratorsBand'
import CourseFilters from '@/components/courses/CourseFilters'
import LevelView from '@/components/courses/LevelView'
import ProgrammeCard from '@/components/courses/ProgrammeCard'
import { SectorStrip } from '@/components/home/WhoWeTrain'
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
import { coursesPage as copy } from '@/data/course-pages'
import { regions } from '@/data/regions'
import { telHref, whatsappLink } from '@/lib/contact'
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
import { enquiryPath } from '@/data/forms'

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
      {courses.length > 0 && <SectorStrip />}
    </>
  )
}

/**
 * Page header: eyebrow, H1, a two-line lead and an inline stats row (big number, small label,
 * thin hairlines between; no card boxes), all counted from the data. The eyebrow's ECG tick
 * is the header's one decorative trace.
 */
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
    <header className="bg-white pt-8 pb-12 sm:pt-12 sm:pb-14">
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow marker>{copy.eyebrow}</Eyebrow>
          <Heading level={1} className="mt-3">
            {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
          </Heading>
          <p className="mt-4 max-w-2xl text-lead">{copy.lead}</p>
        </Reveal>
        {stats.length > 0 && (
          <RevealStagger
            as="dl"
            className="mt-9 grid max-w-3xl grid-cols-3 divide-x divide-line sm:mt-10"
          >
            {stats.map((stat) => (
              <RevealItem
                key={stat.key}
                className="flex min-w-0 flex-col-reverse justify-end px-4 first:pl-0 last:pr-0 sm:px-8"
              >
                <dt className="mt-1.5 text-xs leading-snug text-grey-600 sm:text-sm">
                  {stat.label}
                  {stat.note && <span className="hidden sm:block">{stat.note}</span>}
                </dt>
                <dd className="font-display text-[1.75rem] leading-none font-extrabold text-ink sm:text-[2.25rem]">
                  <CountUp value={stat.value} from={stat.from} prefix={stat.prefix} />
                </dd>
              </RevealItem>
            ))}
          </RevealStagger>
        )}
      </Container>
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
  const levelView = filters.view === 'level'
  // Level view: the filtered programmes only (accelerators have no NQF level).
  const levelGroups = categories
    .map((category) => ({
      category,
      courses: results.filter((c) => c.category === category.id && isProgramme(c)).sort(byLevel),
    }))
    .filter((group) => group.courses.length)
  const shownLevels = levels.filter((level) => results.some((c) => c.nqfLevel === level))
  const levelCount = levelGroups.reduce((n, group) => n + group.courses.length, 0)

  const programmeGroups = categories
    .map((category) => ({
      category,
      courses: courses.filter((c) => c.category === category.id && isProgramme(c)).sort(byLevel),
    }))
    .filter((group) => group.courses.length)
  const tracks = courses.filter(isAccelerator)

  return (
    <>
      <div className="bg-surface pb-20 sm:pb-24 lg:pb-28">
        <Container className="pt-8 sm:pt-10">
          <CourseFilters
            filters={filters}
            categories={categories}
            counts={counts}
            total={Object.values(counts).reduce((a, b) => a + b, 0)}
            levels={levels}
            onChange={onChange}
          />
          <div className="mt-6 flex min-h-9 flex-wrap items-center justify-between gap-3 px-1">
            <output aria-live="polite" className="block text-[0.8125rem] text-grey-600">
              {levelView
                ? copy.filters.levelCount(levelCount)
                : copy.filters.count(results.length, courses.length)}
            </output>
            {active && (
              <Button variant="ghost" size="sm" onClick={clear}>
                {copy.filters.clear}
              </Button>
            )}
          </div>

          {levelView ? (
            levelCount ? (
              <div className="mt-8">
                <LevelView
                  groups={levelGroups}
                  levels={shownLevels}
                  showAcceleratorsNote={results.some(isAccelerator) || !filters.category}
                />
              </div>
            ) : (
              <NoResults onClear={clear} />
            )
          ) : !active ? (
            <div className="mt-10 space-y-20 lg:space-y-24">
              {programmeGroups.map((group) => (
                <CategoryGroup key={group.category.id} {...group} />
              ))}
            </div>
          ) : results.length ? (
            <section aria-label={copy.results.heading} className="mt-8">
              <RevealStagger
                as="ul"
                key={params.toString()}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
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
      {!active && !levelView && tracks.length > 0 && (
        <div className="bg-white pt-12 sm:pt-16">
          <AcceleratorsBand tracks={tracks} />
        </div>
      )}
    </>
  )
}

/**
 * One category in the unfiltered view: the H2 (with a small inline icon) and a one-line
 * description, the programme count as a quiet label on the right, a hairline, then the
 * programmes ordered by level.
 */
function CategoryGroup({ category, courses }) {
  const headingId = `group-${category.id}`
  return (
    <section aria-labelledby={headingId}>
      <Reveal className="flex flex-col gap-1.5 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <Heading id={headingId} level={2} className="flex items-center gap-2.5 text-h3">
            {createElement(getIcon(category.icon), {
              'aria-hidden': true,
              size: 22,
              strokeWidth: 1.75,
              className: 'shrink-0 text-navy',
            })}
            {category.title}
          </Heading>
          <p className="mt-1.5 text-[0.9375rem] text-grey-600">{category.line}</p>
        </div>
        <p className="shrink-0 text-sm text-grey-600">{copy.results.groupCount(courses.length)}</p>
      </Reveal>
      <RevealStagger as="ul" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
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
    <div className="mt-10 flex flex-col items-center px-6 py-16 text-center">
      <SearchX aria-hidden size={28} strokeWidth={1.5} className="text-grey-400" />
      <Heading level={2} className="mt-4 text-h4">
        {copy.results.noResults.heading}
      </Heading>
      <p className="mt-2 max-w-md text-[0.9375rem] text-grey-600">{copy.results.noResults.text}</p>
      <Button variant="secondary" size="sm" className="mt-6" onClick={onClear}>
        {copy.filters.clear}
      </Button>
    </div>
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
          {...whatsappLink(empty.whatsappMessage)}
          variant="secondary"
          iconStart={WhatsAppIcon}
        >
          {empty.whatsappLabel}
        </Button>
        <Button to={enquiryPath()} variant="secondary" iconStart={Mail}>
          {empty.contactLabel}
        </Button>
      </div>
    </Section>
  )
}
