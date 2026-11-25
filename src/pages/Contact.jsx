import { useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Clock } from 'lucide-react'
import ContactPanel from '@/components/contact/ContactPanel'
import QuickActions from '@/components/contact/QuickActions'
import { PendingNote } from '@/components/courses/detail/DevNote'
import EnquiryForm from '@/components/forms/EnquiryForm'
import Reveal from '@/components/motion/Reveal'
import Accent from '@/components/ui/Accent'
import Container from '@/components/ui/Container'
import Eyebrow from '@/components/ui/Eyebrow'
import Heading from '@/components/ui/Heading'
import { contactPage as copy } from '@/data/contact'
import { ENQUIRY_ID, enquiryForm } from '@/data/forms'
import { site } from '@/data/site'
import { useHidesFab } from '@/hooks/useFabVisibility'
import { answeredFaq } from '@/lib/faq'

const jsonLd = () =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: copy.meta.title,
    description: copy.meta.description,
    mainEntity: {
      '@type': 'Organization',
      name: site.fullName,
      email: site.email,
      telephone: site.phones.map((phone) => phone.tel),
      address: { '@type': 'PostalAddress', addressCountry: site.location.countryCode },
      contactPoint: site.phones.map((phone) => ({
        '@type': 'ContactPoint',
        telephone: phone.tel,
        email: site.email,
        contactType: 'customer service',
        areaServed: site.location.countryCode,
      })),
      ...(site.social?.length && { sameAs: site.social.map((link) => link.url) }),
    },
  }).replace(/</g, '\\u003c')

/*
 * Contact page: the home of the enquiry form. Every "Get in touch" / "Send an enquiry" link
 * lands on #enquire here (data/forms.js › enquiryPath), with ?course= preselecting the course.
 *   Header (white) → [phones: quick actions] → the card: navy contact panel + form (surface)
 *   → a link to the About FAQ once it has answers. No final CTA band (routes.jsx).
 * The form is NOT lazy: #enquire links must find it on first render to scroll to it.
 */
export default function Contact() {
  // The panel has its own WhatsApp link, and on phones the floating button would sit on
  // top of the form fields, so it hides while the card is on screen.
  const card = useRef(null)
  useHidesFab(card)
  const showFaqLink = answeredFaq().length > 0

  return (
    <>
      <title>{copy.meta.title}</title>
      <meta name="description" content={copy.meta.description} />
      <script type="application/ld+json">{jsonLd()}</script>

      <header className="bg-white pt-8 pb-12 sm:pt-12 sm:pb-16">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow marker>{copy.eyebrow}</Eyebrow>
            <Heading level={1} className="mt-3">
              {copy.heading.lead} <Accent>{copy.heading.accent}</Accent>
            </Heading>
            <p className="mt-4 max-w-2xl text-lead">{copy.intro}</p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-grey-600">
              <Clock aria-hidden size={16} className="shrink-0 text-navy" />
              {copy.responseNote}
            </p>
          </Reveal>
        </Container>
      </header>

      <div className="bg-surface pt-8 pb-20 sm:pt-12 sm:pb-24 lg:pb-28">
        <Container>
          <QuickActions className="mb-8" />

          <section
            ref={card}
            id={ENQUIRY_ID}
            aria-labelledby="enquiry-heading"
            className="scroll-mt-[calc(var(--nav-offset)+1rem)]"
          >
            <Reveal className="grid overflow-hidden rounded-panel border border-line bg-white shadow-card lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <ContactPanel className="order-2 lg:order-1" />

              <div className="order-1 p-6 sm:p-10 lg:order-2 lg:p-12">
                <Heading id="enquiry-heading" level={3} as="h2">
                  {enquiryForm.heading.lead} <Accent>{enquiryForm.heading.accent}</Accent>
                </Heading>
                <p className="mt-2 mb-8 max-w-xl text-[0.9375rem] text-grey-600">
                  {enquiryForm.lead}
                </p>
                <EnquiryForm />
              </div>
            </Reveal>
          </section>

          {showFaqLink && (
            <p className="mt-10 text-center text-[0.9375rem] text-grey-600">
              {copy.faq.lead}{' '}
              <Link
                to={copy.faq.to}
                className="group inline-flex items-center gap-1 font-semibold text-pulse-red underline-offset-4 hover:text-crimson hover:underline"
              >
                {copy.faq.link}
                <ArrowRight
                  aria-hidden
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </p>
          )}
          {import.meta.env.DEV && !showFaqLink && (
            <PendingNote
              className="mx-auto mt-10 max-w-xl"
              text="TODO(client): a link to the About FAQ appears here once a question has an answer (data/about.js › faq)."
            />
          )}
        </Container>
      </div>
    </>
  )
}
