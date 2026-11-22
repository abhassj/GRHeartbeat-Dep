import { useEffect, useRef, useState } from 'react'
import { Clapperboard, Play } from 'lucide-react'
import { getPhoto } from '@/data/photos'
import { videoLabels } from '@/data/videos'
import { cx } from '@/lib/cx'
import { embedUrl, formatDuration, isPortrait, isSelfHosted } from '@/lib/videos'

/**
 * Click-to-load player. Nothing heavy loads until the visitor presses play:
 * - a self-hosted clip (video.media) becomes a native <video> with controls, playing at once;
 * - a YouTube video becomes a youtube-nocookie iframe.
 * Focus moves into the player when it starts, so keyboard users land on its controls.
 *
 * A portrait clip is letterboxed in the 16:9 frame over a blurred copy of its poster, so
 * the frame never shows empty bars.
 *
 * Null contract: with neither a file nor a YouTube ID, it renders the poster with a
 * "Video coming soon" chip — no player, no play button, nothing clickable.
 */
export default function VideoFacade({ video, className }) {
  const [playing, setPlaying] = useState(false)
  const player = useRef(null)
  const local = isSelfHosted(video)
  const url = embedUrl(video)
  const playable = local || Boolean(url)
  const poster = getPhoto(video.poster)
  const portrait = isPortrait(video)
  const length = formatDuration(video.media?.duration)

  useEffect(() => {
    if (playing && local) player.current?.focus()
  }, [playing, local])

  const posterImage = (extra) =>
    poster && (
      <img
        src={poster.src}
        srcSet={poster.srcSet}
        sizes={portrait ? '(min-width: 1024px) 24vw, 56vw' : '(min-width: 1024px) 66vw, 100vw'}
        alt=""
        width={poster.width}
        height={poster.height}
        loading="lazy"
        decoding="async"
        className={cx('absolute inset-0 size-full', extra)}
      />
    )

  return (
    <div
      className={cx('relative aspect-video overflow-hidden rounded-card bg-monitor', className)}
      role={playable ? undefined : 'img'}
      aria-label={playable ? undefined : `${video.title}: ${videoLabels.comingSoon}`}
    >
      {/* Portrait clips: a blurred, dimmed copy of the poster fills the frame behind them. */}
      {portrait && posterImage('scale-110 object-cover opacity-50 blur-2xl')}

      {playing && local ? (
        // The <track> is added when a captions file exists. The current clips have no known
        // spoken words; their text alternative is the transcript shown under the player.
        // oxlint-disable-next-line jsx-a11y/media-has-caption
        <video
          ref={player}
          controls
          autoPlay
          playsInline
          preload="auto"
          poster={poster?.src}
          aria-label={video.title}
          className="absolute inset-0 size-full object-contain"
        >
          <source src={video.media.src} type={video.media.type} />
          {video.captions && (
            <track kind="captions" src={video.captions} srcLang="en" label="English" default />
          )}
        </video>
      ) : playing && url ? (
        <iframe
          src={url}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          // The visitor asked to play: move focus into the player once it has loaded.
          onLoad={(event) => event.currentTarget.focus()}
          className="absolute inset-0 size-full"
        />
      ) : (
        <>
          {posterImage(portrait ? 'object-contain' : 'object-cover') || (
            <div aria-hidden className="absolute inset-0 bg-monitor-grid" />
          )}
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-monitor/75 via-monitor/10 to-transparent"
          />

          {playable ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={videoLabels.play(video.title, length)}
              className="group absolute inset-0 flex items-center justify-center"
            >
              <span className="flex size-18 items-center justify-center rounded-full bg-white/90 text-ink shadow-card-hover transition duration-200 group-hover:scale-105 group-hover:bg-pulse-red group-hover:text-white group-focus-visible:bg-pulse-red group-focus-visible:text-white">
                <Play aria-hidden size={28} className="translate-x-0.5" fill="currentColor" />
              </span>
              {length && (
                <span
                  aria-hidden
                  className="absolute bottom-4 left-4 rounded-full bg-monitor/80 px-3 py-1 text-xs font-semibold text-white tabular-nums backdrop-blur-sm"
                >
                  {length}
                </span>
              )}
            </button>
          ) : (
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-card">
              <Clapperboard aria-hidden size={14} className="text-navy" />
              {videoLabels.comingSoon}
            </span>
          )}
        </>
      )}
    </div>
  )
}
