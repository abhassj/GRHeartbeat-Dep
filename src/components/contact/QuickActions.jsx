import { Mail, Phone } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import { contactPage as copy } from '@/data/contact'
import { whatsappMessage } from '@/data/navigation'
import { mailtoHref, telHref, whatsappLink } from '@/lib/contact'
import { cx } from '@/lib/cx'

const tile =
  'flex min-h-24 flex-col items-center justify-center gap-2.5 rounded-2xl border border-line bg-white px-2 py-4 text-sm font-semibold text-ink shadow-card transition-[border-color,box-shadow] duration-200 active:border-navy/30 active:shadow-none'

const badge = 'inline-flex size-11 items-center justify-center rounded-full text-white'

/**
 * Phones only (under 768px): three large buttons above the form, so a visitor can call,
 * WhatsApp or email in one tap without scrolling past the form. Call uses the first number.
 */
export default function QuickActions({ className }) {
  return (
    <nav aria-label={copy.quickActionsLabel} className={cx('md:hidden', className)}>
      <ul className="grid grid-cols-3 gap-3">
        <li>
          <a href={telHref()} className={tile}>
            <span className={cx(badge, 'bg-pulse-red')}>
              <Phone aria-hidden size={20} strokeWidth={2} />
            </span>
            {copy.quickActions.call}
          </a>
        </li>
        <li>
          <a {...whatsappLink(whatsappMessage)} className={tile}>
            <span className={cx(badge, 'bg-whatsapp')}>
              <WhatsAppIcon size={21} />
            </span>
            {copy.quickActions.whatsapp}
          </a>
        </li>
        <li>
          <a href={mailtoHref({ subject: copy.emailSubject })} className={tile}>
            <span className={cx(badge, 'bg-navy')}>
              <Mail aria-hidden size={20} strokeWidth={2} />
            </span>
            {copy.quickActions.email}
          </a>
        </li>
      </ul>
    </nav>
  )
}
