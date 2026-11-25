import { lazy } from 'react'
import { Navigate, useLocation } from 'react-router'
import AboutHero from '@/components/about/AboutHero'
import Story from '@/components/about/Story'
import ValuesAndTeam from '@/components/about/ValuesAndTeam'
import EcgDivider from '@/components/brand/EcgDivider'
import LazySection from '@/components/layout/LazySection'
import { about } from '@/data/about'
import { legacyEnquiryRedirect } from '@/data/forms'
import { hasClients } from '@/lib/clients'

/*
 * About page (Phase 6). Ends with the global red final CTA band.
 *   Hero (white) → Our story + mission/vision (white, divided) → How we train + team
 *   (surface) → Accreditations (white) → [Clients (surface)].
 * The enquiry form moved to /contact (Nov 2026): old /about#enquire links are replaced
 * with the matching /contact URL, keeping ?course= (data/forms.js › legacyEnquiryRedirect).
 */
const Accreditations = lazy(() => import('@/components/home/Accreditations'))
const Clients = lazy(() => import('@/components/home/Clients'))

export default function About() {
  const { search, hash } = useLocation()
  const clients = hasClients()
  const legacy = legacyEnquiryRedirect(search, hash)
  if (legacy) return <Navigate to={legacy} replace />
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
    </>
  )
}
