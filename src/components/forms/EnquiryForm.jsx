import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { CircleAlert, LoaderCircle, Mail, RotateCcw, Send } from 'lucide-react'
import WhatsAppIcon from '@/components/brand/WhatsAppIcon'
import SuccessPulse from '@/components/forms/SuccessPulse'
import Field, { Select } from '@/components/forms/Field'
import Button from '@/components/ui/Button'
import Heading from '@/components/ui/Heading'
import { courseSelect, enquiryForm as copy } from '@/data/forms'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { mailtoHref, whatsappLink } from '@/lib/contact'
import { getCourseSelectOptions } from '@/lib/courses'
import { cx } from '@/lib/cx'
import {
  buildPayload,
  emptyValues,
  enquiryText,
  FIELDS,
  REQUIRED,
  sendEnquiry,
  validateAll,
  validateField,
  web3formsKey,
} from '@/lib/enquiry'
import { focusElement } from '@/lib/focus'
import { controlClass, describedBy } from '@/lib/form-ui'
import { transition } from '@/lib/motion'

const TIMEOUT_MS = 15000
const f = copy.fields

/** ?course= may be a course slug or (with no courses) a category id; ignore anything else. */
function initialCourse(param, options) {
  return param && options.some((option) => option.value === param) ? param : ''
}

/**
 * The enquiry form (client brief, Nov 2026), sent with Web3Forms.
 * States: idle → sending → success | failure. Validation runs per field on blur (and on
 * every change once a field has shown an error), and on submit for all fields, with an
 * error summary that takes focus. The failure state keeps every value and offers email and
 * WhatsApp with the enquiry pre-filled, so a lead is never lost.
 */
export default function EnquiryForm() {
  const uid = useId()
  const id = (field) => `${uid}-${field}`
  const reduced = useReducedMotionSafe()
  const { scrollTo } = useSmoothScroll()
  // Bring an element on screen (below the navbar) and focus it for screen readers.
  const reveal = (element) => {
    if (!element) return
    scrollTo(element)
    focusElement(element)
  }
  const [searchParams] = useSearchParams()
  const select = useMemo(() => getCourseSelectOptions('sa'), [])

  const [values, setValues] = useState(() =>
    emptyValues(initialCourse(searchParams.get('course'), select.options)),
  )
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | failure
  const [summary, setSummary] = useState(0)
  const [sentName, setSentName] = useState('')

  const formRef = useRef(null)
  const summaryRef = useRef(null)
  const resultRef = useRef(null)
  const honeypotRef = useRef(null)

  // After each submit, move the visitor to what changed: the error summary, the result
  // (success or failure) or, after "Send another", the first field. Runs once the new state
  // has rendered, so the element exists; `n` makes repeated failures move focus again.
  const [focusTarget, setFocusTarget] = useState(null)
  const moveTo = (target) => setFocusTarget((current) => ({ target, n: (current?.n ?? 0) + 1 }))
  useEffect(() => {
    if (!focusTarget) return
    if (focusTarget.target === 'summary') reveal(summaryRef.current)
    else if (focusTarget.target === 'result') reveal(resultRef.current)
    else focusElement(formRef.current?.querySelector('input'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusTarget])

  const courseLabel =
    select.options.find((option) => option.value === values.course)?.label ?? values.course

  const update = (field) => (event) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [field]: value }))
    // Once a field has shown an error, re-check it as the visitor types so it clears.
    if (errors[field])
      setErrors((current) => ({ ...current, [field]: validateField(field, value) }))
  }
  const blur = (field) => (event) => {
    const value = event.target.value
    // Don't nag about an empty field the visitor only tabbed through.
    if (!value.trim() && !errors[field]) return
    setErrors((current) => ({ ...current, [field]: validateField(field, value) }))
  }

  const control = (field) => ({
    id: id(field),
    name: field,
    value: values[field],
    onChange: update(field),
    onBlur: blur(field),
    // Validation is our own (noValidate), so required is announced with aria-required.
    'aria-required': REQUIRED.includes(field) || undefined,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': describedBy(id(field), { hint: f[field]?.hint, error: errors[field] }),
  })

  async function onSubmit(event) {
    event.preventDefault()
    if (status === 'sending') return

    const all = validateAll(values)
    setErrors(all)
    const count = FIELDS.filter((field) => all[field]).length
    setSummary(count)
    if (count) {
      // Focus the summary first (it is announced), its links jump to each field.
      moveTo('summary')
      return
    }

    setStatus('sending')
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    try {
      const payload = buildPayload(values, {
        courseLabel,
        botcheck: Boolean(honeypotRef.current?.checked),
      })
      await sendEnquiry(payload, { signal: controller.signal })
      setSentName(values.name.trim().split(/\s+/)[0])
      setValues(emptyValues())
      setErrors({})
      setStatus('success')
    } catch (error) {
      if (import.meta.env.DEV) console.warn('[enquiry]', error)
      setStatus('failure')
    } finally {
      clearTimeout(timer)
      moveTo('result')
    }
  }

  const reset = () => {
    setStatus('idle')
    moveTo('input')
  }

  const fade = {
    initial: reduced ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: transition.base },
    exit: reduced ? undefined : { opacity: 0, y: -8, transition: transition.fast },
  }

  if (status === 'success') {
    return (
      <AnimatePresence mode="wait">
        <m.div key="success" {...fade} className="flex flex-col items-start py-6 sm:py-10">
          <SuccessPulse />
          <Heading
            ref={resultRef}
            level={3}
            as="h3"
            tabIndex={-1}
            className="mt-6 scroll-mt-[calc(var(--nav-offset)+8rem)] outline-none"
            aria-live="polite"
          >
            {copy.success.heading}
          </Heading>
          <p className="mt-3 max-w-md text-lead">{copy.success.text(sentName)}</p>
          <p className="mt-2 text-sm text-grey-600">{copy.responseNote}</p>
          <Button variant="secondary" className="mt-8" iconStart={RotateCcw} onClick={reset}>
            {copy.success.again}
          </Button>
        </m.div>
      </AnimatePresence>
    )
  }

  const sending = status === 'sending'
  const text = enquiryText(values, courseLabel)

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-busy={sending || undefined}>
      {import.meta.env.DEV && !web3formsKey() && (
        <p className="mb-6 flex gap-2 rounded-xl border border-dashed border-amber/40 bg-amber-50 px-4 py-3 text-sm text-amber">
          <CircleAlert aria-hidden size={16} className="mt-0.5 shrink-0" />
          <span>{copy.devNoKey}</span>
        </p>
      )}

      <p className="text-sm text-grey-600">{copy.requiredHint}</p>

      {/* Error summary: announced and focused on a failed submit; links jump to each field. */}
      <div aria-live="assertive">
        {summary > 0 && FIELDS.some((field) => errors[field]) && (
          <div
            ref={summaryRef}
            tabIndex={-1}
            className="mt-5 scroll-mt-[calc(var(--nav-offset)+1.5rem)] rounded-xl border border-pulse-red/30 bg-red-50 px-5 py-4 outline-none focus-visible:ring-4 focus-visible:ring-pulse-red/15"
          >
            <p className="flex items-center gap-2 font-semibold text-crimson">
              <CircleAlert aria-hidden size={18} />
              {copy.errorSummary(FIELDS.filter((field) => errors[field]).length)}
            </p>
            <ul className="mt-2 space-y-1 pl-7 text-sm">
              {FIELDS.filter((field) => errors[field]).map((field) => (
                <li key={field}>
                  <a
                    href={`#${id(field)}`}
                    onClick={(event) => {
                      event.preventDefault()
                      document.getElementById(id(field))?.focus()
                    }}
                    className="text-crimson underline underline-offset-2 hover:text-deep-crimson"
                  >
                    {errors[field]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field id={id('name')} label={f.name.label} error={errors.name}>
          <input
            {...control('name')}
            type="text"
            autoComplete={f.name.autoComplete}
            placeholder={f.name.placeholder}
            maxLength={120}
            className={cx(controlClass(errors.name), 'h-12')}
          />
        </Field>

        <Field
          id={id('company')}
          label={f.company.label}
          hint={f.company.hint}
          error={errors.company}
        >
          <input
            {...control('company')}
            type="text"
            autoComplete={f.company.autoComplete}
            placeholder={f.company.placeholder}
            maxLength={160}
            className={cx(controlClass(errors.company), 'h-12')}
          />
        </Field>

        <Field
          id={id('course')}
          label={select.kind === 'course' ? courseSelect.courseLabel : courseSelect.categoryLabel}
          error={errors.course}
          className="sm:col-span-2"
        >
          <Select {...control('course')} invalid={Boolean(errors.course)}>
            <option value="" disabled>
              {f.course.placeholder}
            </option>
            {select.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field id={id('participants')} label={f.participants.label} error={errors.participants}>
          <input
            {...control('participants')}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            placeholder={f.participants.placeholder}
            maxLength={4}
            className={cx(controlClass(errors.participants), 'h-12 tabular-nums')}
          />
        </Field>

        <Field
          id={id('location')}
          label={f.location.label}
          hint={f.location.hint}
          error={errors.location}
        >
          <input
            {...control('location')}
            type="text"
            autoComplete={f.location.autoComplete}
            placeholder={f.location.placeholder}
            maxLength={160}
            className={cx(controlClass(errors.location), 'h-12')}
          />
        </Field>

        <Field id={id('email')} label={f.email.label} error={errors.email}>
          <input
            {...control('email')}
            type="email"
            inputMode="email"
            autoComplete={f.email.autoComplete}
            autoCapitalize="off"
            spellCheck={false}
            placeholder={f.email.placeholder}
            maxLength={200}
            className={cx(controlClass(errors.email), 'h-12')}
          />
        </Field>

        <Field id={id('phone')} label={f.phone.label} error={errors.phone}>
          <input
            {...control('phone')}
            type="tel"
            inputMode="tel"
            autoComplete={f.phone.autoComplete}
            placeholder={f.phone.placeholder}
            maxLength={24}
            className={cx(controlClass(errors.phone), 'h-12')}
          />
        </Field>

        <Field
          id={id('message')}
          label={f.message.label}
          optional
          optionalLabel={copy.optional}
          className="sm:col-span-2"
        >
          <textarea
            {...control('message')}
            rows={4}
            placeholder={f.message.placeholder}
            maxLength={f.message.maxLength}
            className={cx(controlClass(false), 'min-h-28 resize-y py-3')}
          />
        </Field>
      </div>

      {/* Honeypot (Web3Forms botcheck): hidden from people and assistive tech; bots tick it. */}
      <input
        ref={honeypotRef}
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />

      <AnimatePresence initial={false}>
        {status === 'failure' && (
          <m.div
            key="failure"
            {...fade}
            ref={resultRef}
            tabIndex={-1}
            role="alert"
            className="mt-8 scroll-mt-[calc(var(--nav-offset)+1.5rem)] rounded-xl border border-pulse-red/30 bg-red-50 p-5 outline-none"
          >
            <p className="flex items-center gap-2 font-semibold text-crimson">
              <CircleAlert aria-hidden size={18} />
              {copy.failure.heading}
            </p>
            <p className="mt-2 text-sm text-ink">{copy.failure.text}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="secondary"
                href={mailtoHref({
                  subject: copy.subject({
                    company: values.company.trim(),
                    courseLabel,
                    participants: values.participants.trim(),
                  }),
                  body: text,
                })}
                iconStart={Mail}
              >
                {copy.failure.email}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                {...whatsappLink(text)}
                iconStart={WhatsAppIcon}
              >
                {copy.failure.whatsapp}
              </Button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-grey-600">
          {copy.privacy.lead}{' '}
          <Link
            to={copy.privacy.to}
            className="font-semibold text-navy underline underline-offset-2 hover:text-pulse-red"
          >
            {copy.privacy.link}
          </Link>
          .
        </p>
        <Button
          type="submit"
          size="lg"
          aria-disabled={sending || undefined}
          iconStart={sending ? Spinner : status === 'failure' ? RotateCcw : undefined}
          icon={sending || status === 'failure' ? undefined : Send}
          className="w-full sm:w-auto"
        >
          {sending ? copy.sending : status === 'failure' ? copy.failure.retry : copy.submit}
        </Button>
      </div>
      <p className="sr-only" aria-live="polite">
        {sending ? copy.sending : ''}
      </p>
    </form>
  )
}

function Spinner(props) {
  return <LoaderCircle {...props} className={cx(props.className, 'animate-spin')} />
}
