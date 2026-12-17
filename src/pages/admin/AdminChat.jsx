import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Crown, MessageCircle, Send, Settings } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import EmptyState from '../../components/common/EmptyState'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { classNames } from '../../utils/helpers'

const initialsOf = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default function AdminChat() {
  const { threads, sendMessage, markThreadRead, settings } = useData()
  const toast = useToast()

  const [activeId, setActiveId] = useState(threads[0]?.id ?? null)
  const [draft, setDraft] = useState('')
  const [showSettings, setShowSettings] = useState(false)

  const scrollRef = useRef(null)

  const active = threads.find((t) => t.id === activeId) || null
  const unreadTotal = threads.reduce((sum, t) => sum + (t.unread || 0), 0)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [activeId, active?.messages?.length])

  function selectThread(id) {
    setActiveId(id)
    markThreadRead(id)
  }

  function handleSend(e) {
    e.preventDefault()
    if (!active || !draft.trim()) return
    sendMessage(active.id, draft)
    setDraft('')
    toast.success('Message sent (demo)')
  }

  if (threads.length === 0) {
    return (
      <>
        <PageHeader
          eyebrow="Chat Management"
          title="Member Chat"
          subtitle="Users se baat karo, questions jawab do aur membership upsell bhejo."
        />
        <div className="pt-6">
          <EmptyState
            icon={MessageCircle}
            title="Koi chat thread nahi"
            text="Jaise hi koi member message karega, thread yahan dikhega."
          />
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Chat Management"
        title="Member Chat Inbox"
        subtitle="Members ke messages ka jawab do — demo chat, real messaging backend phase me."
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            <span className="badge badge-cyan">{unreadTotal} unread</span>
            <span className="badge badge-muted">{threads.length} threads</span>
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setShowSettings((v) => !v)}
            aria-expanded={showSettings}
          >
            <Settings size={15} /> Chat settings
          </button>
        </div>
      </PageHeader>

      <div className="anim-fade-up space-y-4 pt-6">
        {/* ---------- Chat settings (display-only) ---------- */}
        {showSettings && (
          <div className="panel anim-fade-in flex flex-wrap items-center justify-between gap-4 p-4">
            <div>
              <p className="text-sm font-semibold text-white">Member chat</p>
              <p className="muted mt-0.5 text-xs">
                Users ko RK team ke saath chat karne de (Website Settings se control hota hai).
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={classNames('badge', settings.chatEnabled ? 'badge-green' : 'badge-red')}
              >
                {settings.chatEnabled ? 'Enabled' : 'Disabled'}
              </span>
              {/* Display-only switch — actual value settings.chatEnabled se aata hai */}
              <span
                className={classNames(
                  'relative inline-flex h-6 w-11 shrink-0 rounded-full transition',
                  settings.chatEnabled ? 'bg-cyan-500' : 'bg-[#2a2a36]'
                )}
                aria-hidden="true"
              >
                <span
                  className={classNames(
                    'absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all',
                    settings.chatEnabled ? 'left-[22px]' : 'left-0.5'
                  )}
                />
              </span>
            </div>
          </div>
        )}

        {/* ---------- Inbox ---------- */}
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          {/* Thread list */}
          <div
            className={classNames(
              'panel max-h-[70vh] min-h-[440px] flex-col overflow-hidden',
              active ? 'hidden lg:flex' : 'flex'
            )}
          >
            <div className="flex items-center justify-between border-b border-[#23232e] px-4 py-3.5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#8b8b9c]">
                Inbox
              </h2>
              <span className="text-[0.68rem] text-[#7c7c90]">{threads.length} threads</span>
            </div>

            <div className="flex-1 overflow-y-auto">
              {threads.map((t) => (
                <button
                  key={t.id}
                  onClick={() => selectThread(t.id)}
                  className={classNames(
                    'flex w-full items-start gap-3 border-b border-[#1a1a24] px-4 py-3.5 text-left transition',
                    activeId === t.id
                      ? 'bg-cyan-500/[0.12] shadow-[inset_2px_0_0_0_var(--accent)]'
                      : 'hover:bg-white/[0.04]'
                  )}
                >
                  <span
                    className={classNames(
                      'thumb grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold text-white ring-1 ring-[#2a2a36]',
                      t.avatarTone
                    )}
                  >
                    {initialsOf(t.name)}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-semibold text-white">{t.name}</span>
                      {t.unread > 0 && (
                        <span className="grid h-5 min-w-[20px] shrink-0 place-items-center rounded-full bg-cyan-500 px-1.5 text-[0.62rem] font-bold text-[#04212b]">
                          {t.unread}
                        </span>
                      )}
                    </span>
                    <span className="mt-1 flex items-baseline gap-1.5 text-xs">
                      <span className="shrink-0 text-[0.66rem] font-semibold text-cyan-300/80">
                        {t.role}
                      </span>
                      <span className="truncate text-[#8b8b9c]">{t.preview}</span>
                    </span>
                    <span className="mt-0.5 block text-[0.64rem] text-[#6c6c80]">
                      {t.lastSeen}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Conversation pane */}
          <div
            className={classNames(
              'panel max-h-[70vh] min-h-[440px] flex-col overflow-hidden',
              active ? 'flex' : 'hidden lg:flex'
            )}
          >
            {active ? (
              <>
                <div className="flex items-center justify-between gap-3 border-b border-[#23232e] px-4 py-3.5 sm:px-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <button
                      className="btn btn-ghost btn-sm shrink-0 lg:hidden"
                      onClick={() => setActiveId(null)}
                      aria-label="Back to inbox"
                    >
                      <ArrowLeft size={15} />
                    </button>
                    <span
                      className={classNames(
                        'thumb grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold text-white ring-1 ring-[#2a2a36]',
                        active.avatarTone
                      )}
                    >
                      {initialsOf(active.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">{active.name}</p>
                      <p className="truncate text-[0.7rem] text-[#8b8b9c]">
                        {active.role} · Last seen {active.lastSeen}
                      </p>
                    </div>
                  </div>
                  <span className="badge badge-green shrink-0">Demo</span>
                </div>

                {active.unlockPrompt && (
                  <div className="card-cyan mx-4 mt-4 flex items-start gap-3 rounded-xl p-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cyan-500/15 text-cyan-300">
                      <Crown size={16} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Free user — membership upsell sent
                      </p>
                      <p className="muted mt-1 text-xs leading-relaxed">
                        3rd video unlock ke liye is member ko premium plan suggest kar diya gaya
                        hai. Reply karo aur upgrade ka link bhejo.
                      </p>
                    </div>
                  </div>
                )}

                <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5">
                  {active.messages.map((m) => (
                    <div
                      key={m.id}
                      className={classNames('flex', m.from === 'me' ? 'justify-end' : 'justify-start')}
                    >
                      <div
                        className={classNames(
                          'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm sm:max-w-[75%]',
                          m.from === 'me'
                            ? 'rounded-br-sm bg-gradient-to-br from-cyan-400 to-cyan-600 text-[#04212b]'
                            : 'rounded-bl-sm bg-[#1a1a23] text-[#d7d7e2] ring-1 ring-[#262630]'
                        )}
                      >
                        <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                        <p
                          className={classNames(
                            'mt-1.5 text-right text-[0.64rem]',
                            m.from === 'me' ? 'text-[#04212b]/70' : 'text-[#7c7c90]'
                          )}
                        >
                          {m.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#23232e] p-4">
                  <form onSubmit={handleSend} className="flex gap-2.5">
                    <input
                      className="input flex-1"
                      placeholder="Type a reply…"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      aria-label="Message"
                    />
                    <button
                      type="submit"
                      className="btn btn-cyan"
                      disabled={!draft.trim()}
                      aria-label="Send message"
                    >
                      <Send size={16} />
                      <span className="hidden sm:inline">Send</span>
                    </button>
                  </form>
                  <p className="muted mt-2.5 text-center text-[0.7rem]">
                    Demo chat — असली users के साथ backend phase में।
                  </p>
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                <MessageCircle size={28} className="text-cyan-300" />
                <p className="text-sm text-[#8b8b9c]">Baatsheet dekhne ke liye thread chuno.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
