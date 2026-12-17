export default function SectionHeading({ eyebrow, title, subtitle, center = false, action = null }) {
  return (
    <div
      className={`mb-10 flex flex-col gap-4 ${
        center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'
      }`}
    >
      <div className={center ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
        <h2 className="h-title text-3xl sm:text-4xl">{title}</h2>
        {subtitle && <p className="muted mt-3 text-[0.97rem] leading-relaxed">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
