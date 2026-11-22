import { videos } from '@/data/videos'

// YouTube IDs are 11 characters of letters, digits, "-" and "_".
const YOUTUBE_ID = /^[\w-]{11}$/
// Self-hosted clips live in public/media/videos/ (scripts/check-content.mjs checks the file).
const LOCAL_FILE = /^\/media\/videos\/[\w-]+\.(mp4|webm)$/

/** True when the video is a file served from this site (public/media/videos/). */
export const isSelfHosted = (video) =>
  typeof video?.media?.src === 'string' && LOCAL_FILE.test(video.media.src)

/** True when the video has a real YouTube ID. */
export const isYouTube = (video) =>
  typeof video?.youtubeId === 'string' && YOUTUBE_ID.test(video.youtubeId)

/** True when the video can play (a self-hosted file or a YouTube ID); else "coming soon". */
export const hasVideo = (video) => isSelfHosted(video) || isYouTube(video)

/** A portrait clip (e.g. made for phones) is letterboxed inside the 16:9 player. */
export const isPortrait = (video) => Boolean(video?.media && video.media.height > video.media.width)

/** Privacy-enhanced embed URL, or null when there is no YouTube video (never a broken iframe). */
export const embedUrl = (video) =>
  isYouTube(video)
    ? `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`
    : null

/** 17.5 → "0:18". null when the length is unknown. */
export function formatDuration(seconds) {
  if (typeof seconds !== 'number' || !(seconds > 0)) return null
  const total = Math.round(seconds)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

export const getVideos = () => videos

export const getVideo = (id) => videos.find((video) => video.id === id) ?? null
