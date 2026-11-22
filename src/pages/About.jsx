import { lazy } from 'react'
import AboutHero from '@/components/about/AboutHero'
import EnquirySection from '@/components/about/EnquirySection'
import Story from '@/components/about/Story'
import ValuesAndTeam from '@/components/about/ValuesAndTeam'
import EcgDivider from '@/components/brand/EcgDivider'
import LazySection from '@/components/layout/LazySection'
import { about } from '@/data/about'
import { hasClients } from '@/lib/clients'

/*
 * About page (Phase 6) — and the home of the enquiry form.
 *   Hero (white) → Our story + mission/vision (white, divided) → How we train + team
 *   (surface) → Accreditations (white) → [Clients (surface)] → divider (on the tone above) → Enquiry (surface).
 * The enquiry section is NOT lazy: #enquire links (navbar, course pages, /contact redirect)
 * must find it on first render to scroll to it.
 */
const Accreditations = lazy(() => import('@/components/home/Accreditations'))
const Clients = lazy(() => import('@/components/home/Clients'))

export default function About() {
  const clients = hasClients()
  return (
    <>
      <title>{about.meta.title}</title>
      <meta name="description" content={about.meta.description} />
      <AboutHero />
      <EcgDivider className="bg-white pb-6" />
      <Story />
      <ValuesAndTeam />
      <LazySection
        component={Accreditations}
        id="accreditations"
        skeleton="h-[840px] sm:h-[800px] md:h-[810px] lg:h-[780px] xl:h-[740px]"
      />
      {clients && (
        <LazySection component={Clients} id="clients" skeleton="h-[300px]" tone="bg-surface" />
      )}
      {/* The divider's fade mask also fades its own background, so the band sits behind it. */}
      <div className={clients ? 'bg-surface' : 'bg-white'}>
        <EcgDivider className="pb-6" />
      </div>
      <EnquirySection />
    </>
  )
}
