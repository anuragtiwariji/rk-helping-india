import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bookmark,
  Crown,
  CreditCard,
  History,
  MessageCircle,
  Play,
  Radio,
  Sparkles,
} from 'lucide-react'
import VideoCard from '../../components/common/VideoCard'
import StatCard from '../../components/common/StatCard'
import SectionHeading from '../../components/common/SectionHeading'
import EmptyState from '../../components/common/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { userNotifications } from '../../data/notifications'
import { demoUsers } from '../../data/users'
import { classNames, formatNumber, planBadge } from '../../utils/helpers'

const NOTIFICATION_ICONS = {
  video: Play,
  membership: Crown,
  payment: CreditCard,
  chat: MessageCircle,
  live: Radio,
}

export default function UserDashboard() {
  const { user, isPremiumMember } = useAuth()
  const { videos, savedVideoIds, watchHistory } = useData()

  // Fallback demo numbers for accounts without session history
  const demoProfile = demoUsers.find((u) => u.email?.toLowerCase() === user?.email?.toLowerCase())
  const watchedCount = watchHistory.length || demoProfile?.videosWatched || 0

  const recommended = [
    ...videos.filter((v) => !v.isPremium),
    ...videos.filter((v) => v.isPremium),
  ].slice(0, 4)

  const savedVideos = savedVideoIds
    .map((id) => videos.find((v) => v.id === id))
    .filter(Boolean)
    .slice(0, 4)

  const updates = userNotifications.slice(0, 4)

  return (
    <div>
      {/* Page heading */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow mb-3">My Dashboard</span>
          <h1 className="h-title text-3xl sm:text-4xl">नमस्ते, {user?.name} 👋</h1>
          <p className="muted mt-3 max-w-2xl text-[0.97rem] leading-relaxed">
            आपका personal hub — videos, membership, saved library और latest updates सब एक जगह।
          </p>
        </div>
        <Link to="/user/membership" className="btn btn-outline btn-sm shrink-0">
          <Crown size={15} /> Membership
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="anim-fade-up">
          <StatCard
            icon={History}
            label="Total Videos Watched"
            value={formatNumber(watchedCount)}
            hint={watchHistory.length ? `${watchHistory.length} इस session में` : 'Demo profile data'}
            tone="gold"
          />
        </div>
        <div className="anim-fade-up delay-1">
          <StatCard
            icon={Crown}
            label="Membership Status"
            value={user?.plan || 'Free'}
            hint={
              <span className={classNames('badge', planBadge(user?.planId))}>
                {isPremiumMember ? 'Active member' : 'Free plan'}
              </span>
            }
            tone={isPremiumMember ? 'green' : 'blue'}
          />
        </div>
        <div className="anim-fade-up delay-2">
          <StatCard
            icon={Bookmark}
            label="Saved Videos"
            value={savedVideoIds.length}
            hint="आपकी personal library"
            tone="purple"
          />
        </div>
        <div className="anim-fade-up delay-3">
          <StatCard
            icon={Sparkles}
            label="Recommended"
            value={recommended.length}
            hint="आपके लिए चुनी हुई videos"
            tone="blue"
          />
        </div>
      </div>

      {/* Membership upsell / status */}
      {!isPremiumMember ? (
        <div className="card card-cyan mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/40">
              <Crown size={20} />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-white">
                पहली 2 videos free — तीसरी से premium
              </p>
              <p className="muted mt-1 text-sm leading-relaxed">
                Free access सिर्फ पहली 2 videos तक है। Premium membership लेकर सारी videos + live sessions unlock करें।
              </p>
            </div>
          </div>
          <Link to="/user/membership" className="btn btn-cyan shrink-0">
            Upgrade <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="card card-cyan mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/40">
              <Crown size={20} />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-white">
                आपका {user?.plan} membership active है 🎉
              </p>
              <p className="muted mt-1 text-sm leading-relaxed">
                सभी premium videos, exclusive live sessions और member chat — सब unlocked।
              </p>
            </div>
          </div>
          <Link to="/user/membership" className="btn btn-outline shrink-0">
            Manage plan <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {/* Recommended */}
      <section className="mt-12">
        <SectionHeading
          eyebrow="Picked for you"
          title="Recommended for you"
          subtitle="आपकी viewing history और plan के हिसाब से चुनी हुई videos।"
          action={
            <Link to="/videos" className="btn btn-ghost btn-sm">
              सभी videos <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {recommended.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      {/* Updates + Saved */}
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <section>
          <SectionHeading eyebrow="Stay updated" title="Latest updates" />
          <div className="panel overflow-hidden">
            {updates.map((n) => {
              const Icon = NOTIFICATION_ICONS[n.type] || Play
              return (
                <div
                  key={n.id}
                  className="flex items-start gap-3 border-b border-[#1e1e28] px-4 py-4 last:border-0"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/25">
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-white">{n.title}</p>
                      <span className="shrink-0 text-[0.7rem] muted">{n.time}</span>
                    </div>
                    <p className="muted mt-1 text-[0.83rem] leading-relaxed">{n.body}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <Link
            to="/user/notifications"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            सभी notifications देखें <ArrowRight size={14} />
          </Link>
        </section>

        <section>
          <SectionHeading eyebrow="Your library" title="Saved videos" />
          {savedVideos.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {savedVideos.map((video) => (
                <VideoCard key={video.id} video={video} compact />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Bookmark}
              title="अभी कुछ save नहीं किया"
              text="किसी video पर bookmark icon दबाकर उसे यहाँ save करें।"
              action={
                <Link to="/videos" className="btn btn-cyan btn-sm mt-1">
                  <Play size={14} /> Videos देखें
                </Link>
              }
            />
          )}
        </section>
      </div>
    </div>
  )
}
