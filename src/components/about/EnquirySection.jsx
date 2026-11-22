import { useRef } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import EnquiryForm from '@/components/forms/EnquiryForm'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import Section from '@/components/ui/Section'
import { ENQUIRY_ID, enquiryContacts as contacts, enquiryForm as copy } from '@/data/forms'
import { whatsappMessage } from '@/data/navigation'
import { useHidesFab } from '@/hooks/useFabVisibility'
import { site } from '@/data/site'
import { mailtoHref, telHref, whatsappLink } from '@/lib/contact'

function ContactRow({ icon: Icon, label, children }) {
  return (
    <li className="flex items-start gap-4">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15">
        <Icon aria-hidden size={18} strokeWidth={1.9} />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-bold tracking-[0.12em] text-grey-200 uppercase">{label}</p>
        <div className="mt-1 space-y-0.5 text-white">{children}</div>
      </div>
    </li>
  )
}

const linkClass =
  'font-semibold break-words text-white underline-offset-4 decoration-white/40 hover:underline hover:decoration-white'

/**
 * The enquiry section at the foot of About (id #enquire; every "Get in touch" link and the
 * /contact redirect land here). One card: a navy panel with the direct contact options,
 * and the form on white. On phones the form comes first and the contact panel follows.
 * The floating WhatsApp button hides while the card is on screen.
 */
export default function EnquirySection() {
  // The card has its own WhatsApp link, and on phones the floating button would sit on top
  // of the form fields, so it hides while the card is on screen.
  const card = useRef(null)
  useHidesFab(card)

  return (
    <Section
      id={ENQUIRY_ID}
      tone="surface"
      aria-labelledby="enquiry-heading"
      className="scroll-mt-(--nav-offset)"
    >
      <Reveal className="max-w-2xl">
        <Eyebrow marker>{copy.eyebrow}</Eyebrow>
        <Heading id="enquiry-heading" level={2} className="mt-3">
          {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
        </Heading>
        <p className="mt-4 text-lead">{copy.lead}</p>
      </Reveal>

      <div ref={card} className="mt-10">
        <Reveal className="grid overflow-hidden rounded-panel border border-line bg-white shadow-card lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <aside
            data-tone="dark"
            aria-labelledby="enquiry-contacts-heading"
            className="relative order-2 overflow-hidden bg-navy p-7 pb-28 text-grey-200 sm:p-10 sm:pb-32 lg:order-1"
          >
            {/* A faint ECG trace along the foot of the panel (below the content): decoration. */}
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
              <Heading id="enquiry-contacts-heading" level={3} className="text-white">
                {contacts.heading}
              </Heading>
              <p className="mt-2 text-sm text-grey-200">{copy.responseNote}</p>

              <ul className="mt-8 space-y-6">
                <ContactRow icon={Phone} label={contacts.call}>
                  {site.phones.map((phone) => (
                    <p key={phone.tel}>
                      <a href={telHref(phone)} className={linkClass}>
                        {phone.display}
                      </a>
                    </p>
                  ))}
                </ContactRow>
                <ContactRow icon={WhatsAppIcon} label={contacts.whatsapp}>
                  <a {...whatsappLink(whatsappMessage)} className={linkClass}>
                    {site.whatsapp.display}
                  </a>
                </ContactRow>
                <ContactRow icon={Mail} label={contacts.email}>
                  <a href={mailtoHref({ subject: 'Training enquiry' })} className={linkClass}>
                    {/* If the address must wrap, it breaks before the @, never mid-word. */}
                    {site.email.split('@')[0]}
                    <wbr />@{site.email.split('@')[1]}
                  </a>
                </ContactRow>
                <ContactRow icon={MapPin} label={contacts.area}>
                  <p className="font-semibold">{contacts.areaText}</p>
                </ContactRow>
              </ul>
            </div>
          </aside>

          <div className="order-1 p-6 sm:p-10 lg:order-2 lg:p-12">
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
