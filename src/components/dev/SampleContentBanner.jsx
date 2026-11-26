import { useLayoutEffect, useRef } from 'react'
import { FlaskConical } from 'lucide-react'
import { sampleBannerText } from '@/data/dev'
import { isUsingSampleClients } from '@/lib/clients'
import { isUsingSampleOfficeHours } from '@/lib/contact'
import { isUsingSampleCourses } from '@/lib/courses'
import { isUsingSampleGallery } from '@/lib/gallery-summary'
import { isUsingSamplePeople } from '@/lib/people'
import { SAMPLES_ENABLED } from '@/lib/samples'
import { isUsingSampleTestimonials } from '@/lib/testimonials'

/**
 * Thin amber bar shown whenever sample fixtures stand in for real content (development, and
 * demo builds made with VITE_SAMPLE_CONTENT=true). It names only what is actually sampled, wraps on narrow screens, and publishes its real height as
 * --banner-h so the navbar sits below it. Never renders in production builds.
 */
export default function SampleContentBanner() {
  const ref = useRef(null)
  const using = SAMPLES_ENABLED && {
    courses: isUsingSampleCourses(),
    clients: isUsingSampleClients(),
    testimonials: isUsingSampleTestimonials(),
    gallery: isUsingSampleGallery(),
    team: isUsingSamplePeople(),
    story: isUsingSamplePeople(),
    contact: isUsingSampleOfficeHours(),
  }
  const show = Boolean(using && Object.values(using).some(Boolean))

  useLayoutEffect(() => {
    const node = ref.current
    if (!show || !node) return
    const root = document.documentElement
    const update = () => root.style.setProperty('--banner-h', `${node.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--banner-h')
    }
  }, [show])

  if (!show) return null
  return (
    <div
      ref={ref}
      role="note"
      className="fixed inset-x-0 top-0 z-[60] flex items-center justify-center gap-2 border-b border-amber/20 bg-amber-50 px-4 py-1.5 text-center text-xs leading-snug font-semibold text-amber"
    >
      <FlaskConical aria-hidden size={14} className="shrink-0" />
      <span className="min-w-0">{sampleBannerText(using)}</span>
    </div>
  )
}
