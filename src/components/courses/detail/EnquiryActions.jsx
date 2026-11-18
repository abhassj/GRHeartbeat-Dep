import { useRef } from 'react'
import { Send } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import Button from '@/components/ui/Button'
import { courseDetail, enquiry } from '@/data/course-pages'
import { whatsappHref } from '@/lib/contact'
import { useHidesFab } from '@/hooks/useFabVisibility'
import { cx } from '@/lib/cx'
import { isAccelerator } from '@/lib/courses'

/**
 * WhatsApp "Enquire / book" (pre-filled with the course) + "Send an enquiry" (contact form).
 * While these are on screen the floating WhatsApp button hides (it would duplicate them and,
 * on desktop, sit on top of the facts panel).
 */
export default function EnquiryActions({ course, stacked = false, className }) {
  const ref = useRef(null)
  useHidesFab(ref)
  const message = isAccelerator(course) ? enquiry.accelerator(course) : enquiry.book(course)
  return (
    <div ref={ref} className={cx('flex gap-3', stacked ? 'flex-col' : 'flex-wrap', className)}>
      <Button
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        iconStart={WhatsAppIcon}
        title={courseDetail.cta.whatsappHint}
        className={stacked ? 'w-full' : undefined}
      >
        {courseDetail.cta.primary}
      </Button>
      <Button
        to={enquiry.contactUrl(course)}
        variant="secondary"
        iconStart={Send}
        className={stacked ? 'w-full' : undefined}
      >
        {courseDetail.cta.secondary}
      </Button>
    </div>
  )
}
