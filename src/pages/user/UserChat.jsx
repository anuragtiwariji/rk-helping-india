import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, Crown, Lock, MessageCircle, Send } from 'lucide-react'
import EmptyState from '../../components/common/EmptyState'
import { useData } from '../../context/DataContext'
import { classNames } from '../../utils/helpers'

function initials(name) {
  return String(name || '?')
    .split(' ')
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function roleBadge(role) {
  if (!role) return 'badge-muted'
  if (role.includes('Gold')) return 'badge-cyan'
  if (role.includes('Silver')) return 'badge-blue'
  return 'badge-muted'
}

const tinyBadge = { fontSize: '0.58rem', padding: '0.15rem 0.45rem', letterSpacing: '0.04em' }

export default function UserChat() {
  const { threads, sendMessage, markThreadRead } = useData()
  const [selectedId, setSelectedId] = useState(() => threads[0]?.id ?? null)
  const [draft, setDraft] = useState('')

  const active = threads.find((t) => t.id === selectedId) || null

  function selectThread(id) {
    setSelectedId(id)
    markThreadRead(id)
    setDraft('')
  }

  function handleSend(e) {
    e.preventDefault()
    if (!active || !draft.trim()) return
    sendMessage(active.id, draft.trim())
    setDraft('')
  }

  if (!threads.length) {
    return (
      <div>
        <div className="mb-8">
          <span className="eyebrow mb-3">Member chat</span>
          <h1 className="h-title text-3xl sm:text-4xl">Chat</h1>
        </div>
        <EmptyState
          icon={MessageCircle}
          title="कोई chat thread नहीं"
          text="RK team के साथ chat शुरू करने के लिए membership लें — direct access मिलेगा।"
          action={
            <Link to="/user/membership" className="btn btn-cyan btn-sm mt-1">
              <Crown size={14} /> Membership देखें
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div>
      {/* Page heading */}
      <div className="mb-6">
        <span className="eyebrow mb-3">Member chat</span>
        <h1 className="h-title text-3xl sm:text-4xl">Chat</h1>
        <p className="muted mt-3 max-w-2xl text-[0.97rem] leading-relaxed">
          RK team और community members के साथ बात करें — replies यहीं मिलेंगे।
        </p>
      </div>

      {/* Chat shell */}
      <div className="panel flex h-[70vh] min-h-[520px] overflow-hidden lg:h-[calc(100vh-150px)]">
        {/* Thread list */}
        <div
          className={classNames(
            'w-full shrink-0 flex-col border-r border-[#23232e] lg:flex lg:w-80',
            selectedId ? 'hidden' : 'flex'
          )}
        >
          <div className="border-b border-[#23232e] px-4 py-3.5">
            <h2 className="font-display text-base font-bold text-white">Conversations</h2>
            <p className="mt-0.5 text-xs muted">
              {threads.length} threads ·{' '}
              {threads.reduce((sum, t) => sum + (t.unread || 0), 0)} unread
            </p>
          </div>

          <div className="flex-1 overflow-y-auto">
            {threads.map((thread) => (
              <button
                key={thread.id}
                type="button"
                onClick={() => selectThread(thread.id)}
                className={classNames(
                  'flex w-full items-start gap-3 border-b border-[#1e1e28] px-4 py-3.5 text-left transition',
                  selectedId === thread.id
                    ? 'bg-cyan-500/[0.08] ring-1 ring-inset ring-cyan-500/40'
                    : 'hover:bg-white/[0.03]'
                )}
              >
                <span
                  className={classNames(
                    'grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white/90',
                    thread.avatarTone
                  )}
                >
                  {initials(thread.name)}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-white">{thread.name}</span>
                    {thread.unread > 0 && (
                      <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-cyan-500 px-1.5 text-[0.65rem] font-bold text-[#04212b]">
                        {thread.unread}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 flex items-center gap-2">
                    <span className={classNames('badge', roleBadge(thread.role))} style={tinyBadge}>
                      {thread.role}
                    </span>
                    <span className="text-[0.68rem] muted">{thread.lastSeen}</span>
                  </span>
                  <span className="mt-1 block truncate text-xs muted">{thread.preview}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Chat pane */}
        <div className={classNames('min-w-0 flex-1 flex-col', selectedId ? 'flex' : 'hidden lg:flex')}>
          {active ? (
            <>
              {/* Header */}
              <div className="flex items-center gap-3 border-b border-[#23232e] px-3 py-3 sm:px-4">
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Back to conversations"
                  className="rounded-lg p-1.5 text-[#a7a7b8] transition hover:text-white lg:hidden"
                >
                  <ChevronLeft size={18} />
                </button>
                <span
                  className={classNames(
                    'grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white/90',
                    active.avatarTone
                  )}
                >
                  {initials(active.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{active.name}</p>
                  <p className="text-xs muted">Last seen {active.lastSeen}</p>
                </div>
                <span className={classNames('badge shrink-0', roleBadge(active.role))}>{active.role}</span>
              </div>

              {/* Unlock prompt */}
              {active.unlockPrompt && (
                <div className="card card-cyan m-4 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[#e8e8f0]">
                    <Lock size={15} className="mt-0.5 shrink-0 text-cyan-300" />
                    <span>
                      <span className="font-semibold text-cyan-200">Premium membership के साथ direct chat unlock करें</span>{' '}
                      — RK team से बिना रुकावट बात करें और priority replies पाएँ।
                    </span>
                  </p>
                  <Link to="/membership" className="btn btn-cyan btn-sm shrink-0">
                    Membership देखें
                  </Link>
                </div>
              )}

              {/* Messages */}
              <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                {active.messages.map((m) => (
                  <div key={m.id} className={classNames('flex', m.from === 'me' ? 'justify-end' : 'justify-start')}>
                    <div
                      className={classNames(
                        'max-w-[78%] px-4 py-2.5 text-sm leading-relaxed',
                        m.from === 'me'
                          ? 'rounded-2xl rounded-br-sm border border-cyan-500/35 bg-gradient-to-br from-[rgba(34, 211, 238,.2)] to-[rgba(34, 211, 238,.07)] text-cyan-100'
                          : 'panel rounded-2xl rounded-bl-sm text-[#d7d7e2]'
                      )}
                    >
                      <p className="whitespace-pre-wrap break-words">{m.text}</p>
                      <span
                        className={classNames(
                          'mt-1.5 block text-[0.65rem]',
                          m.from === 'me' ? 'text-cyan-200/70' : 'text-[#8b8b9c]'
                        )}
                      >
                        {m.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input row */}
              <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-[#23232e] p-3">
                <input
                  type="text"
                  className="input"
                  placeholder={`${active.name} को message भेजें…`}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  aria-label="Message"
                />
                <button type="submit" className="btn btn-cyan shrink-0" disabled={!draft.trim()}>
                  <Send size={16} />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </form>
            </>
          ) : (
            <div className="hidden flex-1 flex-col items-center justify-center gap-3 p-6 text-center lg:flex">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/[0.04] text-cyan-300 ring-1 ring-[#2a2a36]">
                <MessageCircle size={24} />
              </span>
              <h3 className="font-display text-lg font-bold text-white">बाएँ से कोई chat चुनें</h3>
              <p className="muted max-w-xs text-sm">
                किसी conversation पर click करके messages पढ़ें और reply भेजें।
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
