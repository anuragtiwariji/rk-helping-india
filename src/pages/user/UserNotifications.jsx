import { useState } from 'react'
import { Bell, CheckCheck, Crown, CreditCard, MessageCircle, Play, Radio } from 'lucide-react'
import EmptyState from '../../components/common/EmptyState'
import { useToast } from '../../context/ToastContext'
import { userNotifications } from '../../data/notifications'
import { classNames } from '../../utils/helpers'

const TYPE_ICONS = {
  video: Play,
  membership: Crown,
  payment: CreditCard,
  chat: MessageCircle,
  live: Radio,
}

const TABS = ['All', 'Unread', 'Video', 'Membership']

export default function UserNotifications() {
  const toast = useToast()
  const [items, setItems] = useState(userNotifications)
  const [tab, setTab] = useState('All')

  const unreadCount = items.filter((n) => n.unread).length

  const filtered = items.filter((n) => {
    if (tab === 'Unread') return n.unread
    if (tab === 'Video') return n.type === 'video'
    if (tab === 'Membership') return n.type === 'membership'
    return true
  })

  function markAllRead() {
    setItems((prev) => prev.map((n) => (n.unread ? { ...n, unread: false } : n)))
    toast.success('सभी notifications marked as read ✓')
  }

  function markRead(id) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)))
  }

  return (
    <div>
      {/* Page heading */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow mb-3">Stay in loop</span>
          <h1 className="h-title text-3xl sm:text-4xl">Notifications</h1>
          <p className="muted mt-3 max-w-2xl text-[0.97rem] leading-relaxed">
            नई videos, membership updates और payment alerts — सब यहाँ।
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <span className={classNames('badge', unreadCount > 0 ? 'badge-cyan' : 'badge-muted')}>
            {unreadCount} unread
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={14} /> Mark all read
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="mb-5 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={classNames(
              'rounded-full border px-4 py-2 text-sm font-semibold transition',
              tab === t
                ? 'border-cyan-500/60 bg-gradient-to-r from-[rgba(34, 211, 238,.2)] to-transparent text-cyan-200'
                : 'border-[#2a2a36] bg-white/[0.03] text-[#a7a7b8] hover:border-cyan-500/40 hover:text-white'
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="कोई notification नहीं"
          text={
            tab === 'Unread'
              ? 'सभी notifications read हो चुकी हैं — कोई नई update नहीं।'
              : 'इस category में अभी कोई notification नहीं है। नई updates आने पर यहाँ दिखेंगी।'
          }
        />
      ) : (
        <div className="panel overflow-hidden">
          {filtered.map((n) => {
            const Icon = TYPE_ICONS[n.type] || Bell
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => markRead(n.id)}
                className={classNames(
                  'flex w-full items-start gap-3.5 border-b border-[#1e1e28] px-4 py-4 text-left transition last:border-0 hover:bg-white/[0.02]',
                  n.unread && 'bg-cyan-500/[0.04]'
                )}
              >
                <span
                  className={classNames(
                    'grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1',
                    n.unread
                      ? 'bg-cyan-500/15 text-cyan-300 ring-cyan-500/40'
                      : 'bg-white/[0.04] text-[#9c9cae] ring-[#2a2a36]'
                  )}
                >
                  <Icon size={17} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3">
                    <span className="flex items-center gap-2">
                      {n.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400" />}
                      <span className="text-sm font-bold text-white">{n.title}</span>
                    </span>
                    <span className="shrink-0 text-[0.72rem] muted">{n.time}</span>
                  </span>
                  <span className="mt-1 block text-[0.85rem] leading-relaxed muted">{n.body}</span>
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
