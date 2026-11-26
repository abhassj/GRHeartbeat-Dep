import { useRef } from 'react'
import { preload } from 'react-dom'
import { m, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import CountUp from '@/components/motion/CountUp'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import { about } from '@/data/about'
import { getPhoto } from '@/data/photos'
import { yearsOfHistory } from '@/data/site'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { whatsappLink } from '@/lib/contact'
import { ease } from '@/lib/motion'

const copy = about.hero
const SIZES = '100vw'

/** One headline line rising out of its own mask (static under reduced motion). */
function MaskLine({ delay, reduced, children }) {
  if (reduced) return <span className="block">{children}</span>
  return (
    <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
      <m.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.95, ease: ease.out, delay }}
      >
        {children}
      </m.span>
    </span>
  )
}

/** "13+ years of training" on frosted glass, with a short ECG trace that draws once. */
function YearsBadge({ reduced }) {
  return (
    <div className="mt-9 inline-flex w-fit items-center gap-4 rounded-2xl bg-white/10 px-5 py-4 text-white ring-1 ring-white/25 backdrop-blur-md lg:absolute lg:right-16 lg:bottom-16 lg:mt-0">
      <span className="font-display text-[2.5rem] leading-none font-extrabold tracking-tight">
        <CountUp value={yearsOfHistory()} suffix={copy.badge.suffix} />
      </span>
      <span className="flex flex-col gap-1.5">
        <span className="max-w-28 text-sm leading-snug font-semibold">{copy.badge.label}</span>
        <svg aria-hidden viewBox="0 0 88 16" className="h-4 w-22 text-red-400" fill="none">
          <m.path
            d="M1 9h30l4-6 5 11 5-13 4 8h38"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: ease.inOut, delay: 0.9 }}
          />
        </svg>
      </span>
    </div>
  )
}

/**
 * About hero: a large landscape photo (about.hero.photo, the page's LCP, preloaded) under a
 * navy-to-transparent gradient, with the eyebrow, a two-line headline, one sentence, the
 * enquiry and WhatsApp buttons, and a glass "13+ years" badge in the lower corner.
 *
 * Motion: the photo starts as an inset rounded card (aligned to the content column) and
 * opens to the full width as the first viewport scrolls by (clip-path, driven by
 * scrollYProgress); the image zooms slowly from 1.00 to 1.05 once on load; the headline
 * lines rise from a mask. Reduced motion: full width and static.
 *
 * Contrast: the gradient keeps at least 70% navy behind every line of text (bottom-up on
 * phones, left-to-right from 768px), so white text passes WCAG AA on any photo.
 */
export default function AboutHero({ ref }) {
  const reduced = useReducedMotionSafe()
  const photo = getPhoto(copy.photo)
  const own = useRef(null)
  const section = ref ?? own
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  // 1 = inset card, 0 = full width. Fully open after a little over half the hero.
  const inset = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  if (photo) {
    preload(photo.src, {
      as: 'image',
      imageSrcSet: photo.srcSet,
      imageSizes: SIZES,
      fetchPriority: 'high',
    })
  }

  const imgProps = photo && {
    src: photo.src,
    srcSet: photo.srcSet,
    sizes: SIZES,
    width: photo.width,
    height: photo.height,
    loading: 'eager',
    fetchPriority: 'high',
    decoding: 'async',
    className: 'absolute inset-0 size-full object-cover object-[60%_35%]',
  }

  return (
    <section ref={section} aria-labelledby="about-heading" className="bg-white">
      <m.div
        data-tone="dark"
        className="relative isolate h-[max(36rem,calc(100svh-var(--nav-offset)-1.5rem))] max-h-[54rem] overflow-hidden bg-navy [--gx:1.25rem] [clip-path:inset(0_calc(var(--t,0)*var(--gx))_round_calc(var(--t,0)*1.5rem))] sm:[--gx:2rem] xl:[--gx:max(2rem,calc((100%-77.5rem)/2+2rem))]"
        style={reduced ? undefined : { '--t': inset }}
      >
        {photo &&
          (reduced ? (
            <img {...imgProps} alt={photo.alt} />
          ) : (
            <m.img
              {...imgProps}
              alt={photo.alt}
              initial={{ scale: 1 }}
              animate={{ scale: 1.05 }}
              transition={{ duration: 12, ease: ease.out }}
            />
          ))}

        {/* Scrims: bottom-up on phones (text sits at the foot), left-to-right from 768px. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-navy from-20% via-navy/85 via-60% to-navy/70 md:bg-linear-to-r md:from-navy/95 md:from-10% md:via-navy/80 md:via-45% md:to-navy/0 md:to-80%"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-linear-to-t from-navy/60 to-transparent md:block"
        />

        <Container className="relative flex h-full flex-col justify-end px-10 pt-16 pb-10 [--accent-color:var(--color-red-400)] [--eyebrow-color:var(--color-red-100)] [--heading-color:var(--color-white)] sm:px-14 sm:pb-14 lg:px-16 lg:pb-16">
          <div className="max-w-2xl">
            <Eyebrow marker>{copy.eyebrow}</Eyebrow>
            <Heading id="about-heading" level={1} display className="mt-4">
              <MaskLine delay={0.1} reduced={reduced}>
                {copy.heading.lead}
              </MaskLine>
              <MaskLine delay={0.22} reduced={reduced}>
                <Accent>{copy.heading.accent}</Accent>
              </MaskLine>
            </Heading>
            <p className="mt-5 max-w-xl text-lead text-grey-100">{copy.intro}</p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <Button to={copy.primaryCta.to} size="lg" icon={ArrowRight}>
                {copy.primaryCta.label}
              </Button>
              <Button
                {...whatsappLink(copy.whatsappCta.message)}
                size="lg"
                variant="glass"
                iconStart={WhatsAppIcon}
              >
                {copy.whatsappCta.label}
              </Button>
            </div>
          </div>
          <YearsBadge reduced={reduced} />
        </Container>
      </m.div>
    </section>
  )
}
