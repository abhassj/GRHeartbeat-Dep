import { useRef } from 'react'
import { useParams } from 'react-router'
import { useInView } from 'motion/react'
import { AppWindow, Check, Combine, Flame, FolderCheck, Laptop, Users } from 'lucide-react'
import CodeBadge from '@/components/courses/CodeBadge'
import AcceleratorCard from '@/components/courses/AcceleratorCard'
import { deliveryIcons } from '@/components/courses/delivery-icons'
import ProgrammeCard from '@/components/courses/ProgrammeCard'
import BookingBar from '@/components/courses/detail/BookingBar'
import Breadcrumbs from '@/components/courses/detail/Breadcrumbs'
import { NeedsReviewBadge, PendingNote } from '@/components/courses/detail/DevNote'
import EnquiryActions from '@/components/courses/detail/EnquiryActions'
import FactsPanel from '@/components/courses/detail/FactsPanel'
import SectionNav from '@/components/courses/detail/SectionNav'
import Reveal from '@/components/motion/Reveal'
import RevealStagger, { RevealItem } from '@/components/motion/RevealStagger'
import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import Container from '@/components/ui/Container'
import Heading from '@/components/ui/Heading'
import { accelerators } from '@/data/accelerators'
import { courseDetail as copy } from '@/data/course-pages'
import { courseLabels } from '@/data/course-labels'
import { regions } from '@/data/regions'
import { site } from '@/data/site'
import { getCourseDetail } from '@/lib/course-details'
import {
  getCategory,
  getCoursesByRegion,
  getRelatedCourses,
  isAccelerator,
  isPending,
} from '@/lib/courses'
import { PROBLEM_ICONS } from '@/components/courses/problem-icons'
import { getIcon } from '@/lib/icons'
import NotFound from '@/pages/NotFound'

const DEV = import.meta.env.DEV

export default function CourseDetail() {
  const { region, slug } = useParams()
  const course = regions[region] ? getCourseDetail(region, slug) : null
  if (!course) return <NotFound kind="course" />
  return <CoursePage key={course.slug} course={course} />
}

/** One meta description: the summary, trimmed at a word boundary. */
const describe = (course) => {
  const text = course.summary.replace(/\s+/g, ' ').trim()
  if (text.length <= 158) return text
  return `${text.slice(0, 155).replace(/\s+\S*$/, '')}…`
}

/** schema.org Course: only fields the data actually holds. */
const jsonLd = (course) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.summary,
    ...(course.programmeCode && { courseCode: course.programmeCode }),
    provider: {
      '@type': 'Organization',
      name: site.fullName,
      address: { '@type': 'PostalAddress', addressCountry: site.location.countryCode },
    },
  }).replace(/</g, '\\u003c')

function CoursePage({ course }) {
  const category = getCategory(course.category)
  const accelerator = isAccelerator(course)
  // The booking bar appears once the header's own actions have scrolled out of view.
  const actions = useRef(null)
  const actionsInView = useInView(actions, { amount: 0 })
  const regionName = regions[course.region].name

  const breadcrumb = (
    <Breadcrumbs
      items={[
        { label: copy.breadcrumb.courses, to: `/courses/${course.region}` },
        { label: regionName, to: `/courses/${course.region}` },
        category && {
          label: category.title,
          to: `/courses/${course.region}?category=${category.id}`,
        },
        { label: course.title },
      ].filter(Boolean)}
    />
  )
  // Title, badges and summary; on phones and tablets also the compact facts and actions.
  const intro = (
    <div>
      <Reveal className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2.5">
          {accelerator ? (
            <Badge tone="navy">{courseLabels.acceleratorBadge}</Badge>
          ) : (
            <>
              <CodeBadge code={course.programmeCode} />
              {category && <Badge tone="navy">{category.title}</Badge>}
            </>
          )}
          {DEV && course.needsReview && <NeedsReviewBadge />}
        </div>
        <Heading level={1} className="mt-4">
          {course.title}
        </Heading>
        <p className="mt-5 text-lead">{course.summary}</p>
      </Reveal>
      <div ref={actions} className="lg:hidden">
        {accelerator ? (
          <EnquiryActions course={course} className="mt-8" />
        ) : (
          <FactsPanel course={course} compact className="mt-8" />
        )}
      </div>
    </div>
  )

  return (
    <>
      <title>{copy.meta.title(course)}</title>
      <meta name="description" content={describe(course)} />
      <script type="application/ld+json">{jsonLd(course)}</script>

      {accelerator ? (
        <AcceleratorBody course={course} breadcrumb={breadcrumb} intro={intro} />
      ) : (
        <ProgrammeBody course={course} breadcrumb={breadcrumb} intro={intro} />
      )}

      <BookingBar course={course} active={!actionsInView} />
    </>
  )
}

/** A content section with an anchor and an h2. */
function Block({ id, title, children }) {
  return (
    <Reveal
      as="section"
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-(--nav-offset)"
    >
      <Heading id={`${id}-heading`} level={2} className="text-h3">
        {title}
      </Heading>
      <div className="mt-5">{children}</div>
    </Reveal>
  )
}

function ProgrammeBody({ course, breadcrumb, intro }) {
  const s = copy.sections
  const assessment = isPending(course.assessment) ? null : course.assessment
  const pendingAssessment = isPending(course.assessment) ? course.assessment : null
  const requirements = course.systemRequirements || course.requirements?.length
  const show = {
    overview: true,
    audience: course.audience?.length > 0,
    outcomes: course.outcomes?.length > 0,
    delivery: course.deliveryOptions.length > 0,
    assessment: Boolean(assessment || course.portfolioOfEvidence || (DEV && pendingAssessment)),
    requirements: Boolean(requirements),
  }
  const sections = Object.keys(s)
    .filter((id) => show[id])
    .map((id) => ({ id, label: s[id] }))
  const related = getRelatedCourses(course)

  return (
    <>
      <div className="bg-linear-to-b from-surface to-white to-40% pt-8 pb-12 sm:pt-12 sm:pb-16 lg:to-15%">
        <Container>
          {breadcrumb}
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_24rem]">
            <div className="min-w-0 space-y-14">
              {intro}
              <SectionNav sections={sections} />

              <Block id="overview" title={s.overview}>
                <p className="max-w-2xl">{copy.overview(course)}</p>
              </Block>

              {show.audience && (
                <Block id="audience" title={s.audience}>
                  <ul className="flex flex-wrap gap-2">
                    {course.audience.map((who) => (
                      <li
                        key={who}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[0.9375rem] font-medium text-ink"
                      >
                        <Users aria-hidden size={16} className="shrink-0 text-navy" />
                        {who}
                      </li>
                    ))}
                  </ul>
                </Block>
              )}

              {show.outcomes && (
                <Block id="outcomes" title={s.outcomes}>
                  <RevealStagger as="ul" className="grid gap-3 sm:grid-cols-2">
                    {course.outcomes.map((outcome) => (
                      <RevealItem
                        as="li"
                        key={outcome}
                        className="flex gap-3 rounded-card border border-line bg-white p-4 text-ink"
                      >
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                          <Check aria-hidden size={14} strokeWidth={3} />
                        </span>
                        {outcome}
                      </RevealItem>
                    ))}
                  </RevealStagger>
                </Block>
              )}

              <Block id="delivery" title={s.delivery}>
                <ul className="grid gap-4 md:grid-cols-2">
                  {course.deliveryOptions.map((option) => {
                    const Icon = deliveryIcons[option.type]
                    return (
                      <li key={option.type}>
                        <Card tone="surface" className="h-full">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex size-10 items-center justify-center rounded-full bg-white text-navy shadow-card">
                              <Icon aria-hidden size={20} strokeWidth={1.75} />
                            </span>
                            <Heading level={3} className="text-h4">
                              {courseLabels.delivery[option.type]}
                            </Heading>
                          </div>
                          <p className="mt-4 text-[0.9375rem]">{option.description}</p>
                        </Card>
                      </li>
                    )
                  })}
                </ul>
                {course.addOn && (
                  <div className="mt-6 flex flex-col gap-4 rounded-card border border-red-100 bg-red-tint p-6 sm:flex-row sm:items-start">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-pulse-red shadow-card">
                      <Flame aria-hidden size={24} strokeWidth={1.75} />
                    </span>
                    <div>
                      <Heading level={3} className="text-h4">
                        {course.addOn.title}
                      </Heading>
                      <p className="mt-2 text-ink">{course.addOn.description}</p>
                    </div>
                  </div>
                )}
              </Block>

              {show.assessment && (
                <Block id="assessment" title={s.assessment}>
                  {assessment && <p className="max-w-2xl">{assessment}</p>}
                  {DEV && pendingAssessment && <PendingNote text={pendingAssessment} />}
                  {course.portfolioOfEvidence && (
                    <div className="mt-5 flex gap-4 rounded-card border border-navy/15 bg-navy/[0.04] p-5">
                      <FolderCheck
                        aria-hidden
                        size={24}
                        strokeWidth={1.75}
                        className="shrink-0 text-navy"
                      />
                      <div>
                        <p className="font-display font-bold text-ink">{copy.poe.title}</p>
                        <p className="mt-1 text-[0.9375rem]">{copy.poe.text}</p>
                      </div>
                    </div>
                  )}
                </Block>
              )}

              {show.requirements && (
                <Block id="requirements" title={s.requirements}>
                  {course.systemRequirements && (
                    <>
                      <p className="sr-only">{copy.requirements.heading}</p>
                      <dl className="grid gap-4 md:grid-cols-2">
                        {[
                          [Laptop, copy.requirements.hardware, course.systemRequirements.hardware],
                          [
                            AppWindow,
                            copy.requirements.software,
                            course.systemRequirements.software,
                          ],
                        ].map(([Icon, label, text]) => (
                          <div key={label} className="rounded-card border border-line p-5">
                            <dt className="flex items-center gap-2.5 font-display font-bold text-ink">
                              <Icon
                                aria-hidden
                                size={20}
                                strokeWidth={1.75}
                                className="text-navy"
                              />
                              {label}
                            </dt>
                            <dd className="mt-2 text-[0.9375rem]">{text}</dd>
                          </div>
                        ))}
                      </dl>
                    </>
                  )}
                  {course.requirements?.length > 0 && (
                    <ul className="mt-4 list-disc space-y-1 pl-5">
                      {course.requirements.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </Block>
              )}
            </div>

            <div className="hidden lg:block">
              <FactsPanel course={course} className="sticky top-[calc(var(--nav-offset)+0.5rem)]" />
            </div>
          </div>
        </Container>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-surface py-14 sm:py-20">
          <Container>
            <Reveal>
              <Heading id="related-heading" level={2} className="text-h3">
                {copy.related.heading}
              </Heading>
              <p className="mt-2">{copy.related.lead}</p>
            </Reveal>
            <RevealStagger as="ul" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((other) => (
                <RevealItem as="li" key={other.slug} className="min-w-0">
                  <ProgrammeCard course={other} />
                </RevealItem>
              ))}
            </RevealStagger>
          </Container>
        </section>
      )}
    </>
  )
}

/** Workplace Accelerator track: problem intro, best for, modules, combine note, CTA. */
function AcceleratorBody({ course, breadcrumb, intro }) {
  const a = copy.accelerator
  const others = getCoursesByRegion(course.region).filter(
    (other) => isAccelerator(other) && other.slug !== course.slug,
  )

  return (
    <>
      <div className="bg-linear-to-b from-surface to-white to-40% pt-8 pb-12 sm:pt-12 sm:pb-16 lg:to-15%">
        <Container>
          {breadcrumb}
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_24rem]">
            <div className="min-w-0 space-y-14">
              {intro}
              <Reveal as="section" aria-labelledby="problem-heading">
                <Heading id="problem-heading" level={2} className="text-h3">
                  {accelerators.heading}
                </Heading>
                <p className="mt-3 max-w-2xl">{accelerators.intro}</p>
                <ul className="mt-6 grid gap-3 md:grid-cols-3">
                  {accelerators.problems.map((problem) => {
                    const Icon = getIcon(problem.icon, PROBLEM_ICONS)
                    return (
                      <li
                        key={problem.id}
                        className="rounded-card border border-navy/10 bg-navy/[0.035] p-5"
                      >
                        <Icon aria-hidden size={20} strokeWidth={1.75} className="text-navy" />
                        <p className="mt-3 font-display font-bold text-ink">{problem.title}</p>
                        <p className="mt-1 text-[0.9375rem]">{problem.text}</p>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>

              <Reveal as="section" aria-labelledby="best-for-heading">
                <Heading id="best-for-heading" level={2} className="text-h3">
                  {a.bestFor}
                </Heading>
                <p className="mt-3 flex max-w-2xl gap-3 text-lead text-ink">
                  <Users aria-hidden size={22} className="mt-1 shrink-0 text-navy" />
                  {course.bestFor}
                </p>
              </Reveal>

              <Reveal as="section" aria-labelledby="modules-heading">
                <Heading id="modules-heading" level={2} className="text-h3">
                  {a.modules}
                </Heading>
                <ol className="mt-5 space-y-3">
                  {course.modules.map((module, index) => (
                    <li
                      key={module}
                      className="flex gap-4 rounded-card border border-line bg-white p-5"
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm font-extrabold text-white">
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-display font-bold text-ink">{module}</p>
                        {course.outcomes?.[index] && (
                          <p className="mt-1 text-[0.9375rem]">{course.outcomes[index]}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal className="flex items-start gap-3 rounded-card border border-navy/10 bg-navy/[0.035] px-5 py-4">
                <Combine aria-hidden size={20} className="mt-0.5 shrink-0 text-navy" />
                <div>
                  <p className="font-display font-bold text-ink">{a.combineHeading}</p>
                  <p className="mt-1 text-[0.9375rem]">{accelerators.combine}</p>
                </div>
              </Reveal>
            </div>

            <div className="hidden lg:block">
              <aside className="sticky top-[calc(var(--nav-offset)+0.5rem)] rounded-panel border border-line bg-white p-6 shadow-card">
                <p className="font-display text-h4 font-bold text-ink">{course.title}</p>
                <p className="mt-2 text-sm">
                  <span className="font-semibold text-navy">{a.bestFor}: </span>
                  {course.bestFor}
                </p>
                <EnquiryActions course={course} stacked className="mt-6" />
              </aside>
            </div>
          </div>
        </Container>
      </div>

      {others.length > 0 && (
        <section aria-labelledby="other-tracks-heading" className="bg-surface py-14 sm:py-20">
          <Container>
            <Heading id="other-tracks-heading" level={2} className="text-h3">
              {a.otherTracks}
            </Heading>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {others.map((other) => (
                <li key={other.slug} className="min-w-0">
                  <AcceleratorCard course={other} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  )
}
