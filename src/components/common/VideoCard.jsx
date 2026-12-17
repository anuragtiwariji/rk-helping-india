import { Lock, Play, Clock, Eye, ThumbsUp, Bookmark, BookmarkCheck } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from './Modal'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { canWatch, formatNumber, formatDate, classNames } from '../../utils/helpers'

export default function VideoCard({ video, compact = false }) {
  const navigate = useNavigate()
  const { isAuthenticated, isPremiumMember } = useAuth()
  const { isSaved, toggleSaved, markWatched } = useData()
  const toast = useToast()
  const [preview, setPreview] = useState(false)

  if (!video) return null

  const allowed = canWatch(video, isPremiumMember)
  const locked = !allowed
  const saved = isSaved(video.id)

  function handleOpen() {
    if (locked) {
      if (!isAuthenticated) {
        toast.info('Premium video देखने के लिए login करें')
        navigate('/login')
      } else {
        toast.info('यह video premium है — membership लें')
        navigate('/membership')
      }
      return
    }
    setPreview(true)
  }

  function handleSave(e) {
    e.stopPropagation()
    if (!isAuthenticated) {
      toast.info('सेव करने के लिए login करें')
      navigate('/login')
      return
    }
    toggleSaved(video.id)
    toast.success(saved ? 'Video removed from saved' : 'Video saved')
  }

  function play() {
    markWatched(video.id)
    toast.success('Demo player: video playing…')
    setPreview(false)
  }

  return (
    <>
      <article
        className="card card-hover group cursor-pointer overflow-hidden"
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
      >
        <div className={classNames('thumb relative aspect-video', video.thumb)}>
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-[rgba(34, 211, 238,.5)] bg-black/55 text-cyan-300 backdrop-blur transition group-hover:scale-110 group-hover:bg-[rgba(34, 211, 238,.25)]">
              {locked ? <Lock size={22} /> : <Play size={22} fill="currentColor" />}
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/85 to-transparent p-3">
            <span
              className={classNames('badge', video.isPremium ? 'badge-cyan' : 'badge-green')}
            >
              {video.isPremium ? 'Premium' : 'Free'}
            </span>
            <span className="flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-[0.7rem] font-semibold text-white">
              <Clock size={11} /> {video.duration}
            </span>
          </div>

          {locked && (
            <div className="absolute inset-0 grid place-items-center bg-black/55 backdrop-blur-[2px]">
              <span className="rounded-full border border-cyan-500/60 bg-black/70 px-4 py-2 text-xs font-bold tracking-wider text-cyan-200 uppercase">
                {isAuthenticated ? 'Premium — Membership Required' : 'Login & Membership Required'}
              </span>
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="badge badge-muted">{video.category}</span>
            <span className="text-[0.72rem] text-[#7c7c90]">{formatDate(video.date)}</span>
          </div>
          <h3
            className={classNames(
              'font-display font-bold text-white transition group-hover:text-cyan-200',
              compact ? 'text-sm' : 'text-[1.02rem] leading-snug'
            )}
          >
            {video.title}
          </h3>
          {!compact && (
            <p className="muted mt-2 line-clamp-2 text-sm leading-relaxed">{video.description}</p>
          )}
          <div className="mt-3 flex items-center justify-between border-t border-[#1f1f2a] pt-3 text-[0.78rem] text-[#8b8b9c]">
            <span className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Eye size={13} /> {formatNumber(video.views)}
              </span>
              <span className="flex items-center gap-1">
                <ThumbsUp size={13} /> {formatNumber(video.likes)}
              </span>
            </span>
            <button
              onClick={handleSave}
              aria-label={saved ? 'Unsave video' : 'Save video'}
              className={classNames(
                'rounded-md p-1.5 transition hover:bg-white/10',
                saved ? 'text-cyan-300' : 'text-[#8b8b9c] hover:text-white'
              )}
            >
              {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            </button>
          </div>
        </div>
      </article>

      {/* Video preview modal */}
      <Modal open={preview} onClose={() => setPreview(false)} title={video.title} size="lg">
        <div className={classNames('thumb relative mb-4 grid aspect-video place-items-center rounded-lg', video.thumb)}>
          <button
            onClick={play}
            className="grid h-16 w-16 place-items-center rounded-full border border-cyan-500/60 bg-black/70 text-cyan-200 transition hover:scale-110 hover:bg-[rgba(34, 211, 238,.3)]"
            aria-label="Play video"
          >
            <Play size={26} fill="currentColor" />
          </button>
          <span className="absolute bottom-3 left-3 badge badge-cyan">Demo Preview</span>
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="badge badge-muted">{video.category}</span>
          <span className={classNames('badge', video.isPremium ? 'badge-cyan' : 'badge-green')}>
            {video.isPremium ? 'Premium' : 'Free'}
          </span>
          <span className="text-xs text-[#8b8b9c]">
            {video.duration} · {formatNumber(video.views)} views · {formatDate(video.date)}
          </span>
        </div>
        <p className="muted text-sm leading-relaxed">{video.description}</p>
        <div className="mt-5 flex gap-3">
          <button className="btn btn-cyan" onClick={play}>
            <Play size={16} /> Play (Demo)
          </button>
          <button className="btn btn-ghost" onClick={handleSave}>
            {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </Modal>
    </>
  )
}
