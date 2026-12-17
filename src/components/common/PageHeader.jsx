export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <header className="relative overflow-hidden border-b border-[#1e1e28] bg-grid">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(34, 211, 238,.35), transparent 70%)' }}
      />
      <div className="container-x relative py-12 sm:py-16">
        {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
        <h1 className="h-title text-3xl sm:text-5xl">{title}</h1>
        {subtitle && <p className="muted mt-4 max-w-2xl text-[0.98rem] leading-relaxed">{subtitle}</p>}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </header>
  )
}
