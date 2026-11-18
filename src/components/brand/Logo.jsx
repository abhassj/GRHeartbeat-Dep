import { brand } from '@/data/brand'
import { cx } from '@/lib/cx'

/**
 * The brand lockup (transparent WebP, 1x/2x). Size it by height in px (e.g. h-[42px] w-auto):
 * the exports are made for heights up to 64 px. Pass alt="" when a link labels it.
 */
export default function Logo({ alt = brand.logo.alt, className, ...props }) {
  return (
    <img
      src={brand.logo.src}
      srcSet={brand.logo.srcSet}
      alt={alt}
      width={brand.logo.width}
      height={brand.logo.height}
      decoding="async"
      className={className}
      {...props}
    />
  )
}

/**
 * The logo as the footer shows it on slate. `variant` 'chip' sits it on a white chip
 * (the default until a reversed logo exists); 'plain' puts it straight on the slate.
 */
export function FooterLogo({ variant = brand.footerLogo, className }) {
  return (
    <span
      className={cx(
        'inline-flex',
        variant === 'chip' && 'rounded-2xl bg-white px-5 py-4 shadow-card',
        className,
      )}
    >
      <Logo alt="" className="h-[64px] w-auto" />
    </span>
  )
}
