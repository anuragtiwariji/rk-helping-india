import { Inbox } from 'lucide-react'

export default function EmptyState({ icon: Icon = Inbox, title = 'कुछ नहीं मिला', text = '', action = null }) {
  return (
    <div className="panel flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/[0.04] text-cyan-300 ring-1 ring-[#2a2a36]">
        <Icon size={24} />
      </span>
      <h3 className="font-display text-lg font-bold text-white">{title}</h3>
      {text && <p className="muted max-w-md text-sm">{text}</p>}
      {action}
    </div>
  )
}
