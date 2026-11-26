import { useRef } from 'react'
import { preload } from 'react-dom'
import { m, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import ScrollCue from '@/components/home/ScrollCue'
import CountUp from '@/components/motion/CountUp'
import Accent from '@/components/ui/Accent'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Eyebrow from '@/components/ui/Eyebrow'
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
  if (reduced) return <span className="block lg:whitespace-nowrap">{children}</span>
  return (
    <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em] lg:whitespace-nowrap">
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

/** "13+ years of training" on quiet frosted glass, with a short ECG trace (768px up). */
function YearsBadge({ reduced }) {
  return (
    <div className="absolute right-0 bottom-0 hidden items-center gap-3 rounded-2xl bg-navy/55 px-4 py-3 text-white ring-1 ring-white/15 backdrop-blur-md md:flex">
      <span className="font-display text-[1.75rem] leading-none font-extrabold tracking-tight">
        <CountUp value={yearsOfHistory()} suffix={copy.badge.suffix} />
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-xs leading-snug font-semibold text-grey-100">{copy.badge.label}</span>
        <svg aria-hidden viewBox="0 0 88 16" className="h-3 w-18 text-red-400" fill="none">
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
 * About hero: a full-bleed photo (about.hero.photo at about.hero.focus; the page's LCP,
 * preloaded), full viewport height, starting at the very top behind the floating navbar
 * and the sample banner. The text block sits bottom-left (offset below the navbar via
 * --nav-offset); the "13+ years" badge bottom-right from 768px; a scroll cue bottom centre.
 *
 * Overlay: a ~12% darkening over the whole photo plus a navy gradient from the bottom-left
 * (bottom-up on phones), strong behind the text and clear over the right half, so the photo
 * still reads as a photo while the text passes WCAG AA.
 *
 * Motion: a one-time slow zoom (1.00 → 1.06 over 12s), a gentle parallax (the image moves at
 * ~85% of scroll speed), the text fades and lifts as the hero scrolls away, and the headline
 * lines rise from masks. Transform and opacity only, clipped inside the hero. Reduced
 * motion: static.
 */
export default function AboutHero({ ref }) {
  const reduced = useReducedMotionSafe()
  const photo = getPhoto(copy.photo)
  const own = useRef(null)
  const section = ref ?? own
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.8], [0, -48])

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
    className: 'size-full object-cover',
    style: { objectPosition: copy.focus },
  }

  return (
    <section
      ref={section}
      data-tone="dark"
      aria-labelledby="about-heading"
      className="relative isolate -mt-(--nav-offset) h-[max(36rem,100svh)] overflow-hidden bg-navy"
    >
      {photo && (
        <m.div className="absolute inset-0" style={reduced ? undefined : { y: imageY }}>
          {reduced ? (
            <img {...imgProps} alt={photo.alt} />
          ) : (
            <m.img
              {...imgProps}
              alt={photo.alt}
              initial={{ scale: 1 }}
              animate={{ scale: 1.06 }}
              transition={{ duration: 12, ease: ease.out }}
            />
          )}
        </m.div>
      )}

      {/* Scrims: a light overall darkening, then navy from the bottom-left corner. */}
      <div aria-hidden className="absolute inset-0 bg-ink/12" />
      {/* Up to 1024px: bottom-up (the text spans the width at the foot). From 1024px: left to
          right, strongest behind the text block, fading to clear across the right half, plus a
          soft foot. Tuned on the real pixels for WCAG AA (AA-large for the red accent line). */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-navy/95 from-20% via-navy/88 via-55% to-navy/40 md:from-30% md:via-50% md:to-navy/0 md:to-85% lg:bg-linear-to-r lg:from-navy/95 lg:from-0% lg:via-navy/90 lg:via-50% lg:to-navy/0 lg:to-90%"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-linear-to-t from-navy/60 to-navy/0 lg:block"
      />

      <Container className="relative flex h-full flex-col justify-end pt-[calc(var(--nav-offset)+2rem)] pb-12 [--accent-color:var(--color-red-400)] [--eyebrow-color:var(--color-red-100)] sm:pb-16 lg:pb-20">
        <m.div
          className="relative"
          style={reduced ? undefined : { opacity: textOpacity, y: textY }}
        >
          <div className="max-w-[40rem]">
            <Eyebrow marker>{copy.eyebrow}</Eyebrow>
            <h1
              id="about-heading"
              className="mt-4 font-display text-[clamp(2.75rem,4.8vw,5rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-white"
            >
              <MaskLine delay={0.1} reduced={reduced}>
                {copy.heading.lead}
              </MaskLine>
              <MaskLine delay={0.22} reduced={reduced}>
                <Accent>{copy.heading.accent}</Accent>
              </MaskLine>
            </h1>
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
        </m.div>
      </Container>

      <ScrollCue label={copy.scrollCue} className="text-white/80" />
    </section>
  )
}
