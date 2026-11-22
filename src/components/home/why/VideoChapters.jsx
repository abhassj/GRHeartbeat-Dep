import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ChevronDown } from 'lucide-react'
import VideoFacade from '@/components/media/VideoFacade'
import { home } from '@/data/home'
import { getPhoto } from '@/data/photos'
import { videoLabels } from '@/data/videos'
import { categoryUrl } from '@/lib/courses'
import { cx } from '@/lib/cx'
import { formatDuration, hasVideo } from '@/lib/videos'

/**
 * Lazy-loaded player for when at least one learning video can play. Left: one large
 * click-to-load player, then the chosen video's title, tagline, description, related-courses
 * link and transcript. Right (a swipeable row on phones): the chapter list. Choosing a
 * chapter swaps the player to that video's poster; it plays only when the visitor presses
 * play (no surprise sound). Videos that cannot play yet show "coming soon" in the player.
 */
export default function VideoChapters({ videos }) {
  const copy = home.whyItMatters.videos
  const [activeId, setActiveId] = useState((videos.find(hasVideo) ?? videos[0]).id)
  const active = videos.find((video) => video.id === activeId)

  return (
    // Source order is player → chapters → details, so on phones the other videos sit right
    // under the player; on desktop the chapters move to a column spanning both rows.
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-x-8 lg:gap-y-0">
      <VideoFacade key={active.id} video={active} className="min-w-0 lg:col-start-1" />

      <ul
        aria-label={copy.chaptersLabel}
        className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {videos.map((video, index) => {
          const selected = video.id === activeId
          const thumb = getPhoto(video.poster)
          const length = formatDuration(video.media?.duration)
          return (
            <li key={video.id} className="w-72 shrink-0 snap-start lg:w-auto">
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(video.id)}
                className={cx(
                  'flex w-full items-center gap-4 rounded-card border p-3 text-left transition-colors',
                  selected
                    ? 'border-pulse-red/60 bg-grey-900 ring-1 ring-pulse-red/40'
                    : 'border-white/10 bg-grey-900/60 hover:bg-grey-900',
                )}
              >
                <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-monitor-grid">
                  {thumb && (
                    <img
                      src={thumb.src}
                      srcSet={thumb.srcSet}
                      sizes="96px"
                      alt=""
                      width={thumb.width}
                      height={thumb.height}
                      loading="lazy"
                      decoding="async"
                      className={cx(
                        'size-full object-cover transition-opacity',
                        selected ? 'opacity-100' : 'opacity-70',
                      )}
                    />
                  )}
                  {length && (
                    <span
                      aria-hidden
                      className="absolute right-1 bottom-1 rounded bg-monitor/85 px-1.5 text-[11px] font-semibold text-white tabular-nums"
                    >
                      {length}
                    </span>
                  )}
                </span>
                <span className="min-w-0">
                  <span
                    aria-hidden
                    className="block font-display text-xs font-extrabold tracking-[0.12em] text-grey-300 tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="block font-display leading-snug font-bold text-white">
                    {video.title}
                  </span>
                  {video.tagline && (
                    <span className="mt-0.5 line-clamp-2 block text-xs text-grey-200">
                      {video.tagline}
                    </span>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="min-w-0 lg:col-start-1 lg:pt-6">
        <div aria-live="polite">
          <h4 className="font-display text-xl font-bold text-white sm:text-2xl">{active.title}</h4>
          {active.tagline && <p className="mt-1 font-semibold text-red-400">{active.tagline}</p>}
        </div>
        <p className="mt-3 max-w-prose text-grey-200">{active.description}</p>

        <Link
          to={categoryUrl('sa', active.relatedCategory)}
          className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-100"
        >
          {copy.relatedLabel}
          <ArrowRight
            aria-hidden
            size={15}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>

        {active.transcript && (
          <details className="group mt-5 rounded-card border border-white/10 bg-grey-900/60">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-card px-4 py-3 text-sm font-semibold text-white hover:bg-grey-900 [&::-webkit-details-marker]:hidden">
              {videoLabels.transcript}
              <ChevronDown
                aria-hidden
                size={16}
                className="shrink-0 transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="max-w-prose px-4 pb-4 text-sm text-grey-200">{active.transcript}</p>
          </details>
        )}
      </div>
    </div>
  )
}
