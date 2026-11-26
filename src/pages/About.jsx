import { lazy, useRef } from 'react'
import { Navigate, useLocation } from 'react-router'
import AboutHero from '@/components/about/AboutHero'
import Faq from '@/components/about/Faq'
import Milestones from '@/components/about/Milestones'
import Numbers from '@/components/about/Numbers'
import PageNav from '@/components/about/PageNav'
import People from '@/components/about/People'
import Story from '@/components/about/Story'
import Testimonials from '@/components/about/Testimonials'
import { PendingNote } from '@/components/courses/detail/DevNote'
import LazySection from '@/components/layout/LazySection'
import Container from '@/components/ui/Container'
import { about } from '@/data/about'
import { brand } from '@/data/brand'
import { legacyEnquiryRedirect } from '@/data/forms'
import { site } from '@/data/site'
import { getFigures, hasPeople, hasTestimonials } from '@/lib/about'
import { getAccreditations } from '@/lib/accreditations'
import { hasClients } from '@/lib/clients'
import { answeredFaq, faqJsonLd } from '@/lib/faq'
import { getGalleryPhotos } from '@/lib/gallery'

/*
 * About page:
 *   Hero → Our story → By the numbers → [Milestones] → [Our people] → Accreditations →
 *   [Event gallery] → [What clients say + client logos] → [FAQ] → final red CTA band.
 * [Bracketed] sections render only once their content exists. Backgrounds alternate white /
 * surface over the sections actually shown, so hiding one never puts two of the same tone
 * side by side. In development, a hidden section shows its pending note in its place, on
 * the tone of the section above it.
 *
 * The enquiry form lives on /contact (Nov 2026): old /about#enquire links are replaced with
 * the matching /contact URL, keeping ?course= (data/forms.js › legacyEnquiryRedirect).
 */
const Accreditations = lazy(() => import('@/components/home/Accreditations'))
const Clients = lazy(() => import('@/components/home/Clients'))
const EventGallery = lazy(() => import('@/components/gallery/EventGallery'))

// From 768px the in-page nav sits under the navbar, so anchor jumps leave room for both.
const ANCHOR = 'md:scroll-mt-[calc(var(--nav-offset)+3.75rem)]'
const BG = { white: 'bg-white', surface: 'bg-surface' }

/** Which sections show, in page order, and the tone each one gets. */
function planSections() {
  const shown = [
    ['story', true],
    ['numbers', getFigures().length > 0],
    ['milestones', about.story.milestones.length > 0],
    ['people', hasPeople()],
    ['accreditations', getAccreditations().length > 0],
    ['gallery', getGalleryPhotos().length > 0],
    ['clientsSay', hasTestimonials() || hasClients()],
    ['faq', answeredFaq().length > 0],
  ]
  const tones = {}
  let last = 'white'
  let n = 0
  for (const [id, visible] of shown) {
    if (visible) {
      last = n % 2 ? 'surface' : 'white'
      n += 1
    }
    // A hidden section records the tone above it (where its dev note goes).
    tones[id] = { visible, tone: last }
  }
  return tones
}

/** Development only: the pending notes for a hidden section, on the tone above it. */
function DevPending({ tone, notes }) {
  if (!import.meta.env.DEV) return null
  return (
    <div className={BG[tone]}>
      <Container className="space-y-3 pb-10">
        {notes.map((text) => (
          <PendingNote key={text} text={text} className="max-w-2xl" />
        ))}
      </Container>
    </div>
  )
}

/** AboutPage + Organization structured data (social profiles once supplied). */
function jsonLd() {
  const origin = typeof window === 'undefined' ? '' : window.location.origin
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: about.meta.title,
        description: about.meta.description,
        about: { '@id': '#organization' },
      },
      {
        '@type': 'Organization',
        '@id': '#organization',
        name: site.fullName,
        alternateName: site.name,
        ...(origin && { url: origin, logo: new URL(brand.logo.src, origin).href }),
        email: site.email,
        telephone: site.phones.map((phone) => phone.tel),
        address: { '@type': 'PostalAddress', addressCountry: site.location.countryCode },
        areaServed: site.location.country,
        ...(site.social.length && { sameAs: site.social.map((link) => link.url) }),
      },
    ],
  }).replace(/</g, '\\u003c')
}

export default function About() {
  const { search, hash } = useLocation()
  const hero = useRef(null)
  const legacy = legacyEnquiryRedirect(search, hash)
  if (legacy) return <Navigate to={legacy} replace />

  const s = planSections()
  const faqLd = faqJsonLd()
  const navLinks = [
    { id: 'story', label: about.pageNav.links.story },
    s.people.visible && { id: 'people', label: about.pageNav.links.people },
    s.gallery.visible && { id: 'gallery', label: about.pageNav.links.gallery },
    s.faq.visible && { id: 'faq', label: about.pageNav.links.faq },
  ].filter(Boolean)

  return (
    <>
      <title>{about.meta.title}</title>
      <meta name="description" content={about.meta.description} />
      <script type="application/ld+json">{jsonLd()}</script>
      {faqLd && <script type="application/ld+json">{faqLd}</script>}

      <AboutHero ref={hero} />
      <PageNav links={navLinks} hero={hero} />

      <Story tone={s.story.tone} className={ANCHOR} />
      {s.numbers.visible && <Numbers tone={s.numbers.tone} />}

      {s.milestones.visible ? (
        <Milestones tone={s.milestones.tone} />
      ) : (
        <DevPending tone={s.milestones.tone} notes={[about.story.milestonesPending]} />
      )}

      {s.people.visible ? (
        <People tone={s.people.tone} className={ANCHOR} />
      ) : (
        <DevPending tone={s.people.tone} notes={[about.people.pending]} />
      )}

      {s.accreditations.visible && (
        <LazySection
          component={Accreditations}
          id="accreditations"
          skeleton="h-[840px] sm:h-[800px] md:h-[810px] lg:h-[780px] xl:h-[740px]"
          tone={BG[s.accreditations.tone]}
          props={{ tone: s.accreditations.tone }}
        />
      )}

      {/* Event gallery: consent-confirmed events only in production (lib/gallery.js). */}
      {s.gallery.visible && (
        <LazySection
          component={EventGallery}
          id="gallery"
          className={ANCHOR}
          skeleton="h-[760px] sm:h-[820px] md:h-[700px] lg:h-[760px]"
          tone={BG[s.gallery.tone]}
          props={{ tone: s.gallery.tone }}
        />
      )}

      {/* What clients say: testimonials (3+), with the client logos underneath. */}
      {hasTestimonials() ? (
        <Testimonials tone={s.clientsSay.tone} />
      ) : (
        <DevPending tone={s.clientsSay.tone} notes={[about.testimonials.pending]} />
      )}
      {hasClients() && (
        <LazySection
          component={Clients}
          id="clients"
          skeleton="h-[300px]"
          tone={BG[s.clientsSay.tone]}
          props={{ tone: s.clientsSay.tone }}
        />
      )}

      {s.faq.visible ? (
        <Faq tone={s.faq.tone} className={ANCHOR} />
      ) : (
        <DevPending tone={s.faq.tone} notes={[about.faq.pending]} />
      )}
    </>
  )
}
