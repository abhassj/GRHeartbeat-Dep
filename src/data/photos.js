import classWhiteboard800 from '@/assets/photos/cpr-class-whiteboard-800.webp'
import classWhiteboard1200 from '@/assets/photos/cpr-class-whiteboard-1200.webp'
import compressions800 from '@/assets/photos/cpr-compressions-manikin-800.webp'
import compressions1200 from '@/assets/photos/cpr-compressions-manikin-1200.webp'
import firstAidKit800 from '@/assets/photos/first-aid-kit-800.webp'
import firstAidKit1200 from '@/assets/photos/first-aid-kit-1200.webp'
import videoFire360 from '@/assets/photos/video-fire-360.jpg'
import videoFire576 from '@/assets/photos/video-fire-576.jpg'
import videoFirstAid640 from '@/assets/photos/video-first-aid-640.jpg'
import videoFirstAid1024 from '@/assets/photos/video-first-aid-1024.jpg'
import videoOhs640 from '@/assets/photos/video-ohs-640.jpg'
import videoOhs1024 from '@/assets/photos/video-ohs-1024.jpg'
import { placeholderPhotos } from '@/data/photo-status'

/*
 * Photos, referenced elsewhere in src/data by id (so data files stay importable by the
 * Node content check). All three are PLACEHOLDERS taken from the old site and appear to be
 * stock photography — see src/assets/photos/MANIFEST.md.
 * TODO(client): supply real training photos (and confirm we may use any we keep).
 * Originals are 1200px wide, so 1200w is the largest size (no upscaling).
 */
const photo = (id, small, large, width, height, alt, caption) => ({
  id,
  src: large,
  srcSet: `${small} 800w, ${large} 1200w`,
  width,
  height,
  alt,
  caption,
  placeholder: placeholderPhotos.includes(id),
})

/*
 * Video posters: one frame from each learning video (src/data/videos.js), so they are the
 * client's own footage, not placeholders. The clips are 1024 px on the long side, so that is
 * the largest size. JPEG because there is no WebP encoder in the toolchain; ~40-85 KB each,
 * and they only load near the videos section.
 */
const poster = (id, sources, width, height, alt) => ({
  id,
  src: sources.at(-1)[0],
  srcSet: sources.map(([src, w]) => `${src} ${w}w`).join(', '),
  width,
  height,
  alt,
  caption: null,
  placeholder: false,
})

export const photos = {
  cprCompressions: photo(
    'cprCompressions',
    compressions800,
    compressions1200,
    1200,
    1200,
    'Close-up of hands in blue gloves giving chest compressions to a CPR training manikin',
    'Chest compressions on a CPR manikin',
  ),
  cprClass: photo(
    'cprClass',
    classWhiteboard800,
    classWhiteboard1200,
    1200,
    1200,
    'A trainee checks a CPR manikin for breathing while an instructor points to the steps on a whiteboard',
    'Checking for breathing, step by step',
  ),
  firstAidKit: photo(
    'firstAidKit',
    firstAidKit800,
    firstAidKit1200,
    1200,
    675,
    'An open red first aid kit with bandages, gloves, scissors and masks laid out on a white surface',
    'Knowing your first aid kit',
  ),
  videoFirstAid: poster(
    'videoFirstAid',
    [
      [videoFirstAid640, 640],
      [videoFirstAid1024, 1024],
    ],
    1024,
    576,
    'A trainer in a Heartbeat shirt smiles beside a trainee practising on a CPR manikin, with the words "Be ready"',
  ),
  videoOhs: poster(
    'videoOhs',
    [
      [videoOhs640, 640],
      [videoOhs1024, 1024],
    ],
    1024,
    576,
    'A team of workers in hard hats and high-visibility vests walks out of an industrial plant at sunrise with two managers',
  ),
  videoFire: poster(
    'videoFire',
    [
      [videoFire360, 360],
      [videoFire576, 576],
    ],
    576,
    1024,
    'A red fire extinguisher with a Heartbeat label hangs on a white wall below a fire-equipment sign',
  ),
}

export const getPhoto = (id) => (id ? (photos[id] ?? null) : null)
