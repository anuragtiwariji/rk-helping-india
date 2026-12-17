import { Link } from 'react-router-dom'
import { Compass, House } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-grid">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(34, 211, 238,.25), transparent 70%)' }}
      />

      <div className="container-x relative flex min-h-[72vh] flex-col items-center justify-center py-24 text-center">
        <span className="anim-pop grad-text font-display text-[7rem] leading-none font-bold sm:text-[9rem]">
          404
        </span>

        <span className="eyebrow mt-5">
          <Compass size={14} /> Page नहीं मिली
        </span>

        <h1 className="h-title mt-4 text-3xl sm:text-4xl">यह page कहीं खो गया लगता है</h1>

        <p className="muted mt-4 max-w-md leading-relaxed">
          लगता है आप गलत रास्ते चले गए — कोई बात नहीं, वापस home चलते हैं और fresh videos देखते हैं।
        </p>

        <Link to="/" className="btn btn-cyan btn-lg mt-8">
          <House size={17} /> Home पर वापस जाएं
        </Link>
      </div>
    </section>
  )
}
