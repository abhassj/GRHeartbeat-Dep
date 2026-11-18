import { m } from 'motion/react'
import { ArrowRight, House } from 'lucide-react'
import PulseLine from '@/components/brand/PulseLine'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Heading from '@/components/ui/Heading'
import { notFoundPage as copy } from '@/data/not-found'
import { useMotionPaused, useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { ease } from '@/lib/motion'

/**
 * A flat grey trace runs across the monitor, holds, then a red ECG beat draws over it (one
 * blip, no loop). Under reduced motion or paused motion it shows the recovered beat, static.
 */
function FlatlineToBeat() {
  const reduced = useReducedMotionSafe()
  const paused = useMotionPaused()
  const still = reduced || paused
  return (
    <div aria-hidden className="relative mx-auto h-28 w-full max-w-xl">
      {!still && (
        <m.span
          className="absolute inset-x-0 top-1/2 h-0.5 origin-left rounded-full bg-grey-300"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: [1, 1, 0] }}
          transition={{
            scaleX: { duration: 0.9, ease: ease.inOut },
            opacity: { duration: 2.2, times: [0, 0.75, 1] },
          }}
        />
      )}
      <PulseLine
        className="absolute inset-0"
        shape="ecg"
        beats={[0.5]}
        strokeWidth={2.5}
        draw={still ? 'none' : 'mount'}
        delay={1.3}
        drawDuration={1.2}
        loop={false}
        blip={!still}
      />
    </div>
  )
}

/** 404: also used for an unknown region or course slug (`kind="course"`). */
export default function NotFound({ kind = 'page' }) {
  const course = kind === 'course'
  return (
    <section className="bg-linear-to-b from-white to-surface py-16 sm:py-24">
      <title>{copy.title}</title>
      <meta name="robots" content="noindex" />
      <Container className="text-center">
        <div className="mx-auto max-w-2xl rounded-panel border border-line bg-white px-6 py-10 shadow-card sm:px-12">
          <p className="font-display text-sm font-bold tracking-[0.2em] text-navy">{copy.code}</p>
          <FlatlineToBeat />
          <Heading level={1} className="text-h2">
            {course ? copy.courseHeading : copy.heading}
          </Heading>
          <p className="mx-auto mt-3 max-w-md">{course ? copy.courseText : copy.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to={copy.coursesTo} icon={ArrowRight}>
              {copy.courses}
            </Button>
            <Button to="/" variant="secondary" iconStart={House}>
              {copy.home}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
