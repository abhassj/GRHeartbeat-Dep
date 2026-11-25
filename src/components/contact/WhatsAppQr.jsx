import { m } from 'motion/react'
import whatsappQr from '@/assets/contact/whatsapp-qr.svg'
import { enquiryContacts as copy } from '@/data/forms'
import { site } from '@/data/site'
import { useReducedMotionSafe } from '@/hooks/useReducedMotionSafe'
import { ease } from '@/lib/motion'
import { cx } from '@/lib/cx'

/**
 * The WhatsApp QR card inside the navy contact panel, from 768px only (on a phone the
 * WhatsApp button does the job; nobody scans their own screen). A white tile with the code,
 * then the caption and the number as text. The first time the card comes into view, a thin
 * Pulse Red scan line sweeps once from top to bottom, clipped to the tile (transform and
 * opacity only); with reduced motion there is no sweep. Hidden when site.whatsapp.qrLink is
 * null. The image is decorative (alt=""): the caption and number carry the meaning.
 */
export default function WhatsAppQr({ className }) {
  const reduced = useReducedMotionSafe()
  if (!site.whatsapp.qrLink) return null

  return (
    <figure className={cx('hidden md:block', className)}>
      <div className="relative w-fit overflow-hidden rounded-2xl bg-white p-3 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)]">
        <img src={whatsappQr} alt="" width={160} height={160} className="block size-40" />
        {!reduced && (
          <m.span
            aria-hidden
            className="pointer-events-none absolute inset-0 flex flex-col justify-end"
            initial={{ y: '-100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: [0, 1, 1, 0] }}
            viewport={{ once: true, amount: 0.9 }}
            transition={{
              y: { duration: 1.6, ease: ease.inOut, delay: 0.2 },
              opacity: { duration: 1.6, times: [0, 0.12, 0.85, 1], delay: 0.2 },
            }}
          >
            <span className="h-10 bg-linear-to-b from-transparent to-pulse-red/12" />
            <span className="h-0.5 bg-pulse-red shadow-[0_0_10px_1px_rgba(220,24,32,0.55)]" />
          </m.span>
        )}
      </div>
      <figcaption className="mt-4">
        <span className="block text-sm font-semibold text-white">{copy.qr.caption}</span>
        <span className="mt-0.5 block text-sm text-grey-200">{site.whatsapp.display}</span>
      </figcaption>
    </figure>
  )
}
