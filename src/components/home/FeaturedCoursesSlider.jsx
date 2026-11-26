import CourseCard from '@/components/courses/CourseCard'
import { SliderArrow, SliderPositions } from '@/components/ui/SliderControls'
import { home } from '@/data/home'
import { useSnapSlider } from '@/hooks/useSnapSlider'

const copy = home.findCourse.slider

/*
 * One row of featured courses: 3 visible from 1024px, 2 from 768px, 1 (with a peek of the
 * next) on phones. The mechanics (scroll-snap track, arrows, position lines, autoplay every
 * 5s held by hover, focus, touch, a hidden tab, reduced motion and the site-wide pause, and
 * an 8s hold after a manual move) live in hooks/useSnapSlider.js, shared with the About
 * testimonials. Lenis: data-lenis-prevent-horizontal lets horizontal-dominant wheel and
 * trackpad gestures scroll the track natively; vertical wheel still scrolls the page.
 */
export default function FeaturedCoursesSlider({ courses }) {
  const count = courses.length
  const { root, track, trackId, index, positions, goTo, onWheel, cycle, announcement } =
    useSnapSlider({ count, group: 'course-slider', announce: copy.showing })

  const arrows = (className) => (
    <>
      <SliderArrow
        direction="previous"
        label={copy.previous}
        controls={trackId}
        onClick={() => goTo(index - 1, { user: true })}
        className={className?.prev}
      />
      <SliderArrow
        direction="next"
        label={copy.next}
        controls={trackId}
        onClick={() => goTo(index + 1, { user: true })}
        className={className?.next}
      />
    </>
  )
  return (
    <section ref={root} aria-roledescription="carousel" aria-label={copy.label}>
      <div className="relative">
        {/* Track: vertical padding (offset by a negative margin) keeps card shadows, the hover
            lift and the tilt from being clipped. Below 1024px it bleeds to the screen edges
            (matching the container gutter), so the peeking card runs off-screen naturally;
            from 1024px a small inset only protects the outer shadows. */}
        <div
          ref={track}
          id={trackId}
          data-lenis-prevent-horizontal
          onWheel={onWheel}
          className="-mx-5 -my-6 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-5 overflow-x-auto overscroll-x-contain px-5 py-6 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-3 lg:scroll-px-3 lg:gap-6 lg:px-3 [&::-webkit-scrollbar]:hidden"
        >
          {courses.map((course, i) => (
            <div
              key={course.slug}
              // WAI-ARIA carousel pattern: each slide is a group described as a "slide".
              // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
              role="group"
              aria-roledescription="slide"
              aria-label={copy.slide(i + 1, count)}
              className="flex shrink-0 basis-[82%] snap-start md:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
            >
              <div className="w-full">
                <CourseCard course={course} />
              </div>
            </div>
          ))}
        </div>

        {/* ≥1024px: arrows centred on the track's edges, half over the card edge at most. */}
        {positions > 1 && (
          <div className="hidden lg:block">
            {arrows({
              prev: 'absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
              next: 'absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
            })}
          </div>
        )}
      </div>

      {positions > 1 && (
        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <span aria-hidden />
          <SliderPositions
            positions={positions}
            index={index}
            cycle={cycle}
            label={copy.positionsLabel}
            goToLabel={copy.goTo}
            onSelect={(i) => goTo(i, { user: true })}
          />
          <div className="flex justify-end gap-2 lg:hidden">{arrows()}</div>
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  )
}
