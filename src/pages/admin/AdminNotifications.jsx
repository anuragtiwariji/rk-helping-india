import { useState } from 'react'
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  CreditCard,
  Film,
  Megaphone,
  MessageCircle,
  Send,
  User,
  Video,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Modal from '../../components/common/Modal'
import Field from '../../components/common/Field'
import EmptyState from '../../components/common/EmptyState'
import { useToast } from '../../context/ToastContext'
import { adminNotifications } from '../../data/notifications'
import { classNames, validateRequired } from '../../utils/helpers'

const TYPE_META = {
  broadcast: { icon: Megaphone, tone: 'bg-violet-400/10 text-violet-400 ring-violet-400/30' },
  alert: { icon: AlertTriangle, tone: 'bg-rose-400/10 text-rose-400 ring-rose-400/30' },
  video: { icon: Video, tone: 'bg-emerald-400/10 text-emerald-400 ring-emerald-400/30' },
  payment: { icon: CreditCard, tone: 'bg-sky-400/10 text-sky-400 ring-sky-400/30' },
  chat: { icon: MessageCircle, tone: 'bg-cyan-500/10 text-cyan-300 ring-cyan-500/30' },
  user: { icon: User, tone: 'bg-sky-400/10 text-sky-400 ring-sky-400/30' },
  content: { icon: Film, tone: 'bg-emerald-400/10 text-emerald-400 ring-emerald-400/30' },
}

const emptyForm = {
  title: '',
  body: '',
  audience: 'All Users',
  type: 'broadcast',
}

export default function AdminNotifications() {
  const toast = useToast()

  const [list, setList] = useState(adminNotifications)
  const [filter, setFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const visible = filter === 'unread' ? list.filter((n) => n.unread) : list
  const unreadCount = list.filter((n) => n.unread).length

  function patch(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function openSend() {
    setForm(emptyForm)
    setErrors({})
    setModalOpen(true)
  }

  function submit(e) {
    e.preventDefault()
    const errs = validateRequired([
      { name: 'title', value: form.title, label: 'Title' },
      { name: 'body', value: form.body, label: 'Message' },
    ])
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setList((prev) => [
      {
        id: `a-${Date.now()}`,
        type: form.type,
        title: form.title.trim(),
        body: form.body.trim(),
        audience: form.audience,
        time: 'Just now',
        unread: true,
      },
      ...prev,
    ])
    toast.success('Notification queued (demo)')
    setModalOpen(false)
    setForm(emptyForm)
    setErrors({})
  }

  function markAllRead() {
    setList((prev) => prev.map((n) => ({ ...n, unread: false })))
    toast.success('Sab notifications marked read (demo)')
  }

  return (
    <>
      <PageHeader
        eyebrow="Engagement"
        title="Notifications"
        subtitle="Platform updates bhejo aur admin alerts ki activity dekho."
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            <span className="badge badge-cyan">{unreadCount} unread</span>
            <span className="badge badge-muted">{list.length} total</span>
          </div>
          <button className="btn btn-cyan" onClick={openSend}>
            <Send size={16} /> Send Notification
          </button>
        </div>
      </PageHeader>

      <div className="anim-fade-up space-y-6 pt-6">
        {/* ---------- Filter tabs ---------- */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {[
              ['all', 'All'],
              ['unread', 'Unread'],
            ].map(([key, label]) => (
              <button
                key={key}
                className={classNames('btn btn-sm', filter === key ? 'btn-cyan' : 'btn-ghost')}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={15} /> Mark all read
          </button>
        </div>

        {/* ---------- List ---------- */}
        {visible.length === 0 ? (
          <EmptyState
            icon={Bell}
            title={filter === 'unread' ? 'Koi unread notification nahi' : 'Koi notification nahi'}
            text="Sab clear hai — naya notification bhejne ke liye upar wala button use karo."
            action={
              filter === 'unread' ? (
                <button className="btn btn-outline btn-sm mt-1" onClick={() => setFilter('all')}>
                  All notifications dekho
                </button>
              ) : null
            }
          />
        ) : (
          <ul className="panel divide-y divide-[#1c1c26] overflow-hidden">
            {visible.map((n) => {
              const meta = TYPE_META[n.type] || TYPE_META.broadcast
              const Icon = meta.icon
              return (
                <li
                  key={n.id}
                  className="flex items-start gap-4 px-4 py-4 transition hover:bg-white/[0.03] sm:px-5"
                >
                  <span
                    className={classNames(
                      'grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1',
                      meta.tone
                    )}
                  >
                    <Icon size={18} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-white">{n.title}</h3>
                      {n.audience && <span className="badge badge-blue">{n.audience}</span>}
                    </div>
                    <p className="muted mt-1 text-sm leading-relaxed">{n.body}</p>
                    <p className="mt-1.5 text-[0.7rem] text-[#6c6c80]">{n.time}</p>
                  </div>

                  {n.unread && (
                    <span
                      className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34, 211, 238,.55)]"
                      title="Unread"
                      aria-label="Unread"
                    />
                  )}
                </li>
              )
            })}
          </ul>
        )}

        <p className="muted text-center text-[0.75rem]">
          Demo notifications — real push / email delivery backend phase me.
        </p>
      </div>

      {/* ---------- Send modal ---------- */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Send Notification"
        size="md"
      >
        <form onSubmit={submit} className="space-y-4">
          <Field label="Title" error={errors.title}>
            <input
              className="input"
              placeholder="Jaise: नई video released"
              value={form.title}
              onChange={(e) => patch('title', e.target.value)}
            />
          </Field>

          <Field label="Message" error={errors.body}>
            <textarea
              className="textarea"
              placeholder="Notification ka message…"
              value={form.body}
              onChange={(e) => patch('body', e.target.value)}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Audience">
              <select
                className="select"
                value={form.audience}
                onChange={(e) => patch('audience', e.target.value)}
              >
                <option>All Users</option>
                <option>Premium Members</option>
                <option>Free Users</option>
              </select>
            </Field>

            <Field label="Type">
              <select
                className="select"
                value={form.type}
                onChange={(e) => patch('type', e.target.value)}
              >
                <option value="broadcast">Broadcast</option>
                <option value="alert">Alert</option>
                <option value="video">Video</option>
                <option value="payment">Payment</option>
                <option value="chat">Chat</option>
              </select>
            </Field>
          </div>

          <div className="flex gap-3 border-t border-[#23232e] pt-4">
            <button type="submit" className="btn btn-cyan flex-1">
              <Send size={15} /> Queue Notification
            </button>
            <button
              type="button"
              className="btn btn-ghost flex-1"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </>
  )
}
