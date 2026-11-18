import { lazy } from 'react'
import EcgDivider from '@/components/brand/EcgDivider'
import FindYourCourse from '@/components/home/FindYourCourse'
import Hero from '@/components/home/Hero'
import TrustStrip from '@/components/home/TrustStrip'
import WhatWeDo from '@/components/home/WhatWeDo'
import WhoWeAre from '@/components/home/WhoWeAre'
import WhyItMatters from '@/components/home/why/WhyItMatters'
import LazySection from '@/components/layout/LazySection'
import { home } from '@/data/home'
import { hasClients } from '@/lib/clients'

/*
 * Home page, sections 4.1–4.8. Background rhythm: white hero → surface trust strip → white →
 * surface → white → dark monitor panel (inset) → white → surface clients → red CTA band →
 * slate footer. At most three EcgDividers (4.9), each drawing once, never looping.
 */
// Lower sections load on demand (~600px before view) to keep the home first-load small.
const HowItWorks = lazy(() => import('@/components/home/HowItWorks'))
const Clients = lazy(() => import('@/components/home/Clients'))

// Placeholder heights per breakpoint, measured from the rendered sections (no layout jump).
const SKELETON = {
  howItWorks: 'h-[770px] md:h-[556px] lg:h-[630px]',
  clients: 'h-[300px]',
}

export default function Home() {
  const clients = hasClients()
  return (
    <>
      <title>{home.meta.title}</title>
      <meta name="description" content={home.meta.description} />
      <Hero />
      <TrustStrip />
      <WhoWeAre />
      <EcgDivider className="-mt-6 mb-0 bg-white" />
      <WhatWeDo />
      <FindYourCourse />
      <EcgDivider className="bg-white pb-6" />
      <WhyItMatters />
      <LazySection component={HowItWorks} id="how-it-works" skeleton={SKELETON.howItWorks} />
      {clients && <EcgDivider className="bg-white pb-6" />}
      {clients && (
        <LazySection
          component={Clients}
          id="clients"
          skeleton={SKELETON.clients}
          tone="bg-surface"
        />
      )}
    </>
  )
}
