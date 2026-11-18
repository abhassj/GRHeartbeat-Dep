import { AnimatePresence, m } from 'motion/react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import Button from '@/components/ui/Button'
import { courseDetail, enquiry } from '@/data/course-pages'
import { useFabSlot } from '@/hooks/useFabVisibility'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { whatsappHref } from '@/lib/contact'
import { isAccelerator } from '@/lib/courses'
import { transition } from '@/lib/motion'

/**
 * Phones and tablets: a sticky "Enquire / book" bar at the bottom of a course page, shown
 * once the header's own buttons have scrolled away (`active`). While it shows, the floating
 * WhatsApp button stays hidden; it steps aside itself while the final CTA band or footer
 * (which carry the same actions) is on screen. Clears the iOS home indicator.
 */
export default function BookingBar({ course, active }) {
  const mobile = useMediaQuery('(max-width: 1023px)')
  const reduced = useReducedMotionSafe()
  const wants = mobile && active
  const othersShowing = useFabSlot(wants)
  const visible = wants && !othersShowing
  const message = isAccelerator(course) ? enquiry.accelerator(course) : enquiry.book(course)

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          key="booking-bar"
          data-booking-bar
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(26_26_26/0.08)] backdrop-blur-md"
          initial={reduced ? { opacity: 0 } : { y: '100%' }}
          animate={reduced ? { opacity: 1 } : { y: 0 }}
          exit={reduced ? { opacity: 0 } : { y: '100%' }}
          transition={reduced ? { duration: 0 } : transition.base}
        >
          <div className="mx-auto flex max-w-content items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">{course.title}</p>
              {course.programmeCode && (
                <p className="text-xs font-semibold text-navy tabular-nums">
                  {course.programmeCode}
                </p>
              )}
            </div>
            <Button
              href={whatsappHref(message)}
              target="_blank"
              rel="noopener noreferrer"
              iconStart={WhatsAppIcon}
            >
              {courseDetail.cta.primary}
            </Button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
