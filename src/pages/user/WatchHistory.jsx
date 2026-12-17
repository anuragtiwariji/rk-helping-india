import { Link } from 'react-router-dom'
import { History, Play, Trash2 } from 'lucide-react'
import EmptyState from '../../components/common/EmptyState'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { classNames, timeAgo } from '../../utils/helpers'

export default function WatchHistory() {
  const { videos, watchHistory } = useData()
  const toast = useToast()

  const entries = watchHistory
    .map((h) => ({ ...h, video: videos.find((v) => v.id === h.videoId) }))
    .filter((h) => h.video)

  function handleClear() {
    // DataContext has no clearHistory — demo toast only
    toast.info('Demo: history cleared')
  }

  return (
    <div>
      {/* Page heading */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow mb-3">Recently watched</span>
          <h1 className="h-title text-3xl sm:text-4xl">Watch History</h1>
          <p className="muted mt-3 max-w-2xl text-[0.97rem] leading-relaxed">
            आपने जो videos देखी हैं वो यहाँ मिलेंगी — कभी भी दोबारा play करें।
          </p>
        </div>
        {entries.length > 0 && (
          <button type="button" className="btn btn-ghost btn-sm shrink-0" onClick={handleClear}>
            <Trash2 size={14} /> Clear history
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <EmptyState
          icon={History}
          title="Watch history अभी खाली है"
          text="जो videos आप देखेंगे, वो यहाँ automatically दिखेंगी — ताकि आप उन्हें आसानी से दोबारा देख सकें।"
          action={
            <Link to="/videos" className="btn btn-cyan btn-sm mt-1">
              <Play size={14} /> Videos देखें
            </Link>
          }
        />
      ) : (
        <>
          <p className="muted mb-5 text-sm">{entries.length} watched video{entries.length === 1 ? '' : 's'}</p>

          <div className="space-y-4">
            {entries.map((entry) => {
              const video = entry.video
              return (
                <article
                  key={`${entry.videoId}-${entry.watchedAt}`}
                  className="card card-hover flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                >
                  {/* Thumb tile */}
                  <div
                    className={classNames(
                      'thumb relative aspect-video w-full shrink-0 rounded-lg sm:w-40',
                      video.thumb
                    )}
                  >
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-[rgba(34, 211, 238,.5)] bg-black/55 text-cyan-300">
                        <Play size={17} fill="currentColor" />
                      </span>
                    </span>
                    <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[0.65rem] font-semibold text-white">
                      {video.duration}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="badge badge-muted">{video.category}</span>
                      <span className={classNames('badge', video.isPremium ? 'badge-cyan' : 'badge-green')}>
                        {video.isPremium ? 'Premium' : 'Free'}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-bold leading-snug text-white transition hover:text-cyan-200">
                      {video.title}
                    </h2>
                    <p className="mt-1.5 text-[0.78rem] muted">
                      Watched {timeAgo(entry.watchedAt)} · {video.duration}
                    </p>
                  </div>

                  {/* Action */}
                  <button
                    type="button"
                    className="btn btn-outline btn-sm shrink-0"
                    onClick={() => toast.info('Playing…')}
                  >
                    <Play size={14} /> Watch again
                  </button>
                </article>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
