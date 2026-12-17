import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Crown, Info, Play, Sparkles } from 'lucide-react'
import VideoCard from '../../components/common/VideoCard'
import EmptyState from '../../components/common/EmptyState'
import { useData } from '../../context/DataContext'
import { classNames } from '../../utils/helpers'

const TABS = ['All', 'Free', 'Premium', 'Saved']

export default function MyVideos() {
  const { videos, savedVideoIds } = useData()
  const [tab, setTab] = useState('All')

  const freeCount = videos.filter((v) => !v.isPremium).length
  const premiumCount = videos.filter((v) => v.isPremium).length

  const counts = {
    All: videos.length,
    Free: freeCount,
    Premium: premiumCount,
    Saved: savedVideoIds.length,
  }

  const filtered = useMemo(() => {
    if (tab === 'Free') return videos.filter((v) => !v.isPremium)
    if (tab === 'Premium') return videos.filter((v) => v.isPremium)
    if (tab === 'Saved') return savedVideoIds.map((id) => videos.find((v) => v.id === id)).filter(Boolean)
    return videos
  }, [tab, videos, savedVideoIds])

  return (
    <div>
      {/* Page heading */}
      <div className="mb-6">
        <span className="eyebrow mb-3">My Library</span>
        <h1 className="h-title text-3xl sm:text-4xl">My Videos</h1>
        <p className="muted mt-3 max-w-2xl text-[0.97rem] leading-relaxed">
          सभी videos, free और premium — एक ही जगह। अपनी पसंद की videos bookmark करें।
        </p>
      </div>

      {/* Free-access rule banner */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/[0.07] px-4 py-3.5">
        <Info size={17} className="mt-0.5 shrink-0 text-cyan-300" />
        <p className="text-sm leading-relaxed text-[#d7d7e2]">
          <span className="font-semibold text-cyan-200">Free access सिर्फ पहली 2 videos तक</span> — पहली 2 videos
          (v1, v2) free हैं, तीसरी से premium membership ज़रूरी है।{' '}
          <Link
            to="/user/membership"
            className="font-semibold text-cyan-300 underline-offset-2 transition hover:text-cyan-200 hover:underline"
          >
            Membership देखें →
          </Link>
        </p>
      </div>

      {/* Filter tabs */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={classNames(
              'flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition',
              tab === t
                ? 'border-cyan-500/60 bg-gradient-to-r from-[rgba(34, 211, 238,.2)] to-transparent text-cyan-200'
                : 'border-[#2a2a36] bg-white/[0.03] text-[#a7a7b8] hover:border-cyan-500/40 hover:text-white'
            )}
          >
            {t === 'Saved' && <Bookmark size={13} />}
            {t === 'Premium' && <Crown size={13} />}
            {t === 'Free' && <Play size={13} />}
            {t === 'All' && <Sparkles size={13} />}
            {t}
            <span
              className={classNames(
                'grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[0.65rem] font-bold',
                tab === t ? 'bg-cyan-500 text-[#04212b]' : 'bg-white/[0.07] text-[#8b8b9c]'
              )}
            >
              {counts[t]}
            </span>
          </button>
        ))}
      </div>

      {/* Count text */}
      <p className="muted mb-5 text-sm">
        {filtered.length} video{filtered.length === 1 ? '' : 's'} — {tab} tab में
        {tab === 'Saved' && savedVideoIds.length === 0 ? ' (कुछ saved नहीं)' : ''}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={tab === 'Saved' ? Bookmark : Crown}
          title={tab === 'Saved' ? 'आपकी saved library अभी खाली है' : 'इस filter में कोई video नहीं'}
          text={
            tab === 'Saved'
              ? 'किसी video पर bookmark icon दबाकर उसे यहाँ save करें — बाद में आसानी से देखें।'
              : 'जल्द ही नई videos यहाँ उपलब्ध होंगी। अभी free videos देखें।'
          }
          action={
            <Link to="/videos" className="btn btn-cyan btn-sm mt-1">
              <Play size={14} /> Browse videos
            </Link>
          }
        />
      )}
    </div>
  )
}
