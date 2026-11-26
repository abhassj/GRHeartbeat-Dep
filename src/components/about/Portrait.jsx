import { getPhoto } from '@/data/photos'
import { cx } from '@/lib/cx'

/**
 * A neutral head-and-shoulders silhouette in brand navy on surface: the stand-in portrait
 * for sample people (never a stock face). Decorative; the card names the person.
 */
function Silhouette({ className }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 250"
      preserveAspectRatio="xMidYMax slice"
      className={cx('bg-surface text-navy', className)}
    >
      <defs>
        <linearGradient id="portrait-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.16" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="98" r="40" fill="url(#portrait-fade)" />
      <path d="M22 250c4-52 38-88 78-88s74 36 78 88z" fill="url(#portrait-fade)" />
    </svg>
  )
}

/**
 * A person's portrait: a photo by id (data/photos.js), or the silhouette for 'silhouette'
 * (sample people). Fills its box (className sets the shape).
 */
export default function Portrait({ photo: id, alt, sizes, className }) {
  if (id === 'silhouette') return <Silhouette className={className} />
  const photo = getPhoto(id)
  if (!photo) return <div aria-hidden className={cx('bg-grey-100', className)} />
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      alt={alt ?? photo.alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      className={cx('object-cover', className)}
    />
  )
}
