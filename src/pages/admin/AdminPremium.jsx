import { ArrowLeft, Crown, Gem, Info, LayoutDashboard, Unlock } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { classNames, formatNumber } from '../../utils/helpers'

function VideoRow({ video, onMove, target }) {
  const isPremiumTarget = target === 'premium'
  return (
    <li className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
      <div
        className={classNames('thumb h-12 w-20 shrink-0 rounded-md', video.thumb)}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-white">{video.title}</p>
        <p className="text-[0.72rem] text-[#7c7c90]">
          {formatNumber(video.views)} views · {video.duration} · {video.category}
        </p>
      </div>
      <button
        className={classNames('btn btn-sm shrink-0', isPremiumTarget ? 'btn-cyan' : 'btn-ghost')}
        onClick={() => onMove(video, isPremiumTarget)}
        title={isPremiumTarget ? 'Free se premium me move karo' : 'Premium se free me move karo'}
      >
        {isPremiumTarget ? (
          <>
            <Crown size={14} /> Make Premium
          </>
        ) : (
          <>
            <ArrowLeft size={14} /> Make Free
          </>
        )}
      </button>
    </li>
  )
}

export default function AdminPremium() {
  const { videos, updateVideo } = useData()
  const toast = useToast()

  const freeList = videos.filter((v) => !v.isPremium)
  const premiumList = videos.filter((v) => v.isPremium)

  function moveTo(video, isPremium) {
    updateVideo(video.id, { isPremium })
    toast.success(
      isPremium ? 'Video premium me move ho gayi (demo)' : 'Video free me move ho gayi (demo)'
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Content Access"
        title="Premium Content"
        subtitle="Free aur premium videos ke beech access rule manage karo — ek click me move karo."
      >
        <div className="flex flex-wrap gap-3">
          <span className="badge badge-green">{freeList.length} free</span>
          <span className="badge badge-cyan">{premiumList.length} premium</span>
          <span className="badge badge-muted">{videos.length} total</span>
        </div>
      </PageHeader>

      <div className="anim-fade-up space-y-6 pt-6">
        {/* ---------- Rule explanation ---------- */}
        <div className="card-cyan rounded-2xl p-5">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/40">
              <Info size={20} />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Rule: पहली 2 videos free, बाकी premium
              </h2>
              <p className="muted mt-2 text-sm leading-relaxed">
                Free users sirf pehli 2 eligible videos dekh sakte hain — baaki sab premium
                membership ke saath unlock hoti hain. Neeche har video ko Free ↔ Premium ke beech
                move kar sakte ho; changes turant user panel me apply ho jayenge.
              </p>
            </div>
          </div>
        </div>

        {/* ---------- Stats strip ---------- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={Unlock}
            label="Free Videos"
            value={String(freeList.length)}
            hint="Sabke liye available"
            tone="green"
          />
          <StatCard
            icon={Gem}
            label="Premium Videos"
            value={String(premiumList.length)}
            hint="Membership required"
            tone="gold"
          />
          <StatCard
            icon={LayoutDashboard}
            label="Total Library"
            value={String(videos.length)}
            hint="Demo catalogue"
            tone="blue"
          />
        </div>

        {/* ---------- Two columns ---------- */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="panel overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#23232e] px-5 py-4">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Unlock size={17} className="text-emerald-400" /> Free Videos
              </h2>
              <span className="badge badge-green">{freeList.length}</span>
            </div>
            <ul className="divide-y divide-[#1c1c26]">
              {freeList.map((v) => (
                <VideoRow key={v.id} video={v} target="premium" onMove={moveTo} />
              ))}
              {freeList.length === 0 && (
                <li className="px-5 py-10 text-center text-sm text-[#7c7c90]">
                  Abhi koi free video nahi hai — premium list dekho.
                </li>
              )}
            </ul>
          </div>

          <div className="panel overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#23232e] px-5 py-4">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Crown size={17} className="text-cyan-300" /> Premium Videos
              </h2>
              <span className="badge badge-cyan">{premiumList.length}</span>
            </div>
            <ul className="divide-y divide-[#1c1c26]">
              {premiumList.map((v) => (
                <VideoRow key={v.id} video={v} target="free" onMove={moveTo} />
              ))}
              {premiumList.length === 0 && (
                <li className="px-5 py-10 text-center text-sm text-[#7c7c90]">
                  Koi premium video nahi — pehle koi video premium me move karo.
                </li>
              )}
            </ul>
          </div>
        </div>

        <p className="muted text-center text-[0.78rem]">
          Demo note: real locking logic backend phase me enforce ki jayegi.
        </p>
      </div>
    </>
  )
}
