import { categories } from '@/data/categories'
import { galleryPhotoIds } from '@/data/gallery'
import { home } from '@/data/home'
import { photos } from '@/data/photos'
import { videos } from '@/data/videos'

/*
 * Page-level photo allocation: the one place that decides which photo each slot on a page
 * shows. In production a photo appears at most once per page: slots are filled in page
 * order, and a slot whose photo is already used gets null (the section then shows its
 * designed fallback tile). Development allows repeats, so every slot can be reviewed.
 *
 * "Training in action" needs at least GALLERY_MIN real (non-placeholder) photos to appear in
 * production; development always shows it.
 */
const ONCE_PER_PAGE = !import.meta.env.DEV
export const GALLERY_MIN = 4

const exists = (id) => Boolean(id && photos[id])
export const isRealPhoto = (id) => exists(id) && !photos[id].placeholder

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
  const gallerySlots = galleryPhotoIds.map((id, i) => [`gallery.${i}`, id])
  const showGallery = !ONCE_PER_PAGE || galleryPhotoIds.filter(isRealPhoto).length >= GALLERY_MIN
  const plan = allocate([
    // The hero shows its own poster frame; the fallback photo is used only without one.
    ['hero.fallback', home.heroVideo.poster ? null : home.heroVideo.fallbackPhoto],
    ['whoWeAre.tall', tall],
    ['whoWeAre.wide', wide],
    ['whoWeAre.square', square],
    ...categories.map((category) => [`whatWeDo.${category.id}`, category.image]),
    // Video cards use their own poster photo only (never a category photo), else a tile.
    ...videos.map((video) => [`video.${video.id}`, video.poster]),
    ...(showGallery ? gallerySlots : []),
  ])
  plan.gallery = showGallery ? gallerySlots.map(([slot]) => plan[slot]).filter(Boolean) : []
  return plan
}

/** /courses/sa uses category icons, not photos: an empty plan (listed for the audit). */
export const getCoursesPhotoPlan = () => ({})
