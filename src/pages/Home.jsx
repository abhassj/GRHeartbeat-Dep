import { lazy } from 'react'
import EcgDivider from '@/components/brand/EcgDivider'
import Hero from '@/components/home/Hero'
import TrustStrip from '@/components/home/TrustStrip'
import WhatWeDo from '@/components/home/WhatWeDo'
import WhoWeTrain from '@/components/home/WhoWeTrain'
import WhyItMatters from '@/components/home/why/WhyItMatters'
import LazySection from '@/components/layout/LazySection'
import { home } from '@/data/home'
import { hasClients } from '@/lib/clients'
import { getHomePhotoPlan } from '@/lib/photo-plan'

/*
 * Home page. Order and background rhythm (never two dark blocks touching; at most three
 * EcgDividers, each drawing once):
 *   Hero (white) → Trust strip (surface band) → Who we train (white) → Who we are (surface)
 *   → Accreditations (white) → divider → What we do (surface, sticky) → Find your course
 *   (white) → divider → Why it matters (dark monitor panel, inset) → How training works
 *   (white) → Training in action (surface) → [dev: divider → Clients] → red CTA → footer.
 * Hero, trust strip and Who we train are in the initial bundle; every LazySection below loads
 * ~600px before it scrolls into view (Who we are is lazy too: its count-up and chrome-text
 * code are the largest pieces below the fold).
 */
const WhoWeAre = lazy(() => import('@/components/home/WhoWeAre'))
// Find your course is lazy too: with the featured-courses slider it is the largest piece of
// home code below the fold.
const FindYourCourse = lazy(() => import('@/components/home/FindYourCourse'))
const Accreditations = lazy(() => import('@/components/home/Accreditations'))
const HowItWorks = lazy(() => import('@/components/home/HowItWorks'))
const TrainingInAction = lazy(() => import('@/components/home/TrainingInAction'))
const Clients = lazy(() => import('@/components/home/Clients'))

// Placeholder heights per breakpoint, measured from the rendered sections (no layout jump).
const SKELETON = {
  whoWeAre: 'h-[1800px] sm:h-[1690px] md:h-[1770px] lg:h-[1290px] xl:h-[1340px]',
  accreditations: 'h-[840px] sm:h-[800px] md:h-[810px] lg:h-[780px] xl:h-[740px]',
  howItWorks: 'h-[786px] sm:h-[775px] md:h-[556px] lg:h-[621px] xl:h-[640px]',
  trainingInAction: 'h-[1080px] sm:h-[1660px] md:h-[900px] lg:h-[1065px] xl:h-[1120px]',
  findYourCourse: 'h-[787px] sm:h-[792px] md:h-[789px] lg:h-[827px] xl:h-[880px]',
  clients: 'h-[300px]',
}

export default function Home() {
  const clients = hasClients()
  // The gallery shows only when the photo plan gives it photos (4+ real ones in production).
  const gallery = getHomePhotoPlan().gallery.length > 0
  return (
    <>
      <title>{home.meta.title}</title>
      <meta name="description" content={home.meta.description} />
      <Hero />
      <TrustStrip />
      <WhoWeTrain />
      <LazySection
        component={WhoWeAre}
        id="who-we-are"
        skeleton={SKELETON.whoWeAre}
        tone="bg-surface"
      />
      <LazySection
        component={Accreditations}
        id="accreditations"
        skeleton={SKELETON.accreditations}
      />
      <EcgDivider className="bg-white pb-6" />
      <WhatWeDo />
      <LazySection
        component={FindYourCourse}
        id="find-your-course"
        skeleton={SKELETON.findYourCourse}
      />
      <EcgDivider className="bg-white pb-6" />
      <WhyItMatters />
      <LazySection component={HowItWorks} id="how-it-works" skeleton={SKELETON.howItWorks} />
      {gallery && (
        <LazySection
          component={TrainingInAction}
          id="training-in-action"
          skeleton={SKELETON.trainingInAction}
          tone="bg-surface"
        />
      )}
      {clients && <EcgDivider className="bg-surface pb-6" />}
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
