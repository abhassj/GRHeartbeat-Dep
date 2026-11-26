import { Clock, Mail, MapPin, Phone, Share2 } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import WhatsAppQr from '@/components/contact/WhatsAppQr'
import { PendingNote } from '@/components/courses/detail/DevNote'
import Heading from '@/components/ui/Heading'
import { contactPage } from '@/data/contact'
import { enquiryContacts as copy } from '@/data/forms'
import { whatsappMessage } from '@/data/navigation'
import { site } from '@/data/site'
import { getOfficeHours, mailtoHref, telHref, whatsappLink } from '@/lib/contact'
import { cx } from '@/lib/cx'

const linkClass =
  'font-semibold break-words text-white underline-offset-4 decoration-white/40 hover:underline hover:decoration-white'

function ContactRow({ icon: Icon, label, children }) {
  return (
    <li className="flex items-start gap-4">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15">
        <Icon aria-hidden size={18} strokeWidth={1.9} />
      </span>
      <div className="min-w-0 pt-0.5">
        <p className="text-xs font-bold tracking-[0.12em] text-grey-200 uppercase">{label}</p>
        <div className="mt-1 space-y-0.5 text-white">{children}</div>
      </div>
    </li>
  )
}

/** The email address, breaking before the @ (never mid-word) if it has to wrap. */
function EmailText() {
  const [user, domain] = site.email.split('@')
  return (
    <>
      {user}
      <wbr />@{domain}
    </>
  )
}

/**
 * The navy contact card beside the enquiry form: both phone numbers, WhatsApp, email,
 * office hours, where we train and social links, then the WhatsApp QR (768px up). Rows with
 * no data yet (office hours, social links) are hidden; development builds show a pending
 * note in their place. A faint ECG trace runs along the foot of the panel.
 */
export default function ContactPanel({ className }) {
  // Real office hours once supplied, else the demo sample (lib/contact.js).
  const hours = getOfficeHours()
  const social = site.social ?? []
  // Development builds only: the branch, its text and PendingNote drop out of production.
  const pending = import.meta.env.DEV
    ? [
        !hours.length && 'TODO(client): office hours (site.officeHours).',
        !social.length && 'TODO(client): social media links (site.social).',
      ].filter(Boolean)
    : []

  return (
    <aside
      data-tone="dark"
      aria-labelledby="contact-panel-heading"
      className={cx(
        'relative overflow-hidden bg-navy p-7 pb-28 text-grey-200 [--heading-color:var(--color-white)] sm:p-10 sm:pb-32',
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 400 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-6 h-20 w-full text-white/[0.07]"
        fill="none"
      >
        <path
          d="M0 40h150l10-18 14 40 14-52 12 30h200"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative">
        <Heading id="contact-panel-heading" level={3} as="h2">
          {copy.heading}
        </Heading>
        {/* From 768px to 1024px the panel spans the card: details left, QR right. */}
        <div className="mt-7 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10 lg:block">
          <ul className="space-y-6">
            <ContactRow icon={Phone} label={copy.call}>
              {site.phones.map((phone) => (
                <p key={phone.tel}>
                  <a href={telHref(phone)} className={linkClass}>
                    {phone.display}
                  </a>
                </p>
              ))}
            </ContactRow>
            <ContactRow icon={WhatsAppIcon} label={copy.whatsapp}>
              <a {...whatsappLink(whatsappMessage)} className={linkClass}>
                {site.whatsapp.display}
              </a>
            </ContactRow>
            <ContactRow icon={Mail} label={copy.email}>
              <a href={mailtoHref({ subject: contactPage.emailSubject })} className={linkClass}>
                <EmailText />
              </a>
            </ContactRow>
            {hours.length > 0 && (
              <ContactRow icon={Clock} label={copy.hours}>
                {hours.map((row) => (
                  <p key={row.days}>
                    <span className="font-semibold">{row.days}</span>{' '}
                    <span className="text-grey-200">{row.hours}</span>
                  </p>
                ))}
              </ContactRow>
            )}
            <ContactRow icon={MapPin} label={copy.area}>
              <p className="font-semibold">{copy.areaText}</p>
            </ContactRow>
            {social.length > 0 && (
              <ContactRow icon={Share2} label={copy.social}>
                <p className="flex flex-wrap gap-x-4 gap-y-1">
                  {social.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {link.label}
                    </a>
                  ))}
                </p>
              </ContactRow>
            )}
          </ul>

          <WhatsAppQr className="lg:mt-10" />
        </div>

        {import.meta.env.DEV &&
          pending.map((text) => <PendingNote key={text} text={text} className="mt-6" />)}
      </div>
    </aside>
  )
}
