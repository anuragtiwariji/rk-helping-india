export default function StatCard({ icon: Icon, label, value, hint, tone = 'gold' }) {
  const tones = {
    gold: 'text-cyan-300',
    green: 'text-emerald-400',
    blue: 'text-sky-400',
    purple: 'text-violet-400',
    red: 'text-rose-400',
  }

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[0.72rem] font-bold tracking-[0.14em] text-[#8b8b9c] uppercase">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold text-white">{value}</p>
          {hint && <p className="mt-1.5 text-xs text-[#7c7c90]">{hint}</p>}
        </div>
        {Icon && (
          <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-[#2a2a36] ${tones[tone]}`}>
            <Icon size={20} />
          </span>
        )}
      </div>
    </div>
  )
}
