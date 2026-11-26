import { categories } from '@/data/categories'
import { home } from '@/data/home'
import { photos } from '@/data/photos'
import { videos } from '@/data/videos'
import { getGalleryHighlights } from '@/lib/gallery'

/*
 * Page-level photo allocation: the one place that decides which photo each slot on a page
 * shows. In production a photo appears at most once per page: slots are filled in page
 * order, and a slot whose photo is already used gets null (the section then shows its
 * designed fallback tile). Development allows repeats, so every slot can be reviewed.
 *
 * "Training in action" shows 4–6 highlights from the event gallery (data/gallery-events.js,
 * lib/gallery.js), which are event photos, never the photos above. Production needs at least
 * GALLERY_MIN real (consent-confirmed, non-placeholder) highlights; development always shows it.
 */
const ONCE_PER_PAGE = !import.meta.env.DEV
export const GALLERY_MIN = 4

const exists = (id) => Boolean(id && photos[id])

function allocate(slots) {
  const used = new Set()
  const plan = {}
  for (const [slot, id] of slots) {
    if (!exists(id) || (ONCE_PER_PAGE && used.has(id))) plan[slot] = null
    else {
      used.add(id)
      plan[slot] = id
    }
  }
  return plan
}

/** Slot → photo id (or null) for the home page, in page order. */
export function getHomePhotoPlan() {
  const { tall, wide, square } = home.whoWeAre.photos
  const highlights = getGalleryHighlights(6)
  const real = highlights.filter((photo) => !photo.placeholder && !photo.unconfirmed)
  const showGallery = !ONCE_PER_PAGE || real.length >= GALLERY_MIN
  const plan = allocate([
    // The hero shows its own poster frame; the fallback photo is used only without one.
    ['hero.fallback', home.heroVideo.poster ? null : home.heroVideo.fallbackPhoto],
    ['whoWeAre.tall', tall],
    ['whoWeAre.wide', wide],
    ['whoWeAre.square', square],
    ...categories.map((category) => [`whatWeDo.${category.id}`, category.image]),
    // Video cards use their own poster photo only (never a category photo), else a tile.
    ...videos.map((video) => [`video.${video.id}`, video.poster]),
  ])
  // Photo objects (not photos.js ids): the event gallery's own highlights.
  plan.gallery = showGallery ? highlights : []
  return plan
}

/** /courses/sa uses category icons, not photos: an empty plan (listed for the audit). */
export const getCoursesPhotoPlan = () => ({})
