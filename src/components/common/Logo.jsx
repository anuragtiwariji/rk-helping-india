import { useState } from 'react'

/**
 * Brand logo. Drop the official file at `public/images/logo.png`.
 * Falls back to a cyan RK monogram if the image is missing.
 */
export default function Logo({ size = 40, showText = true, className = '' }) {
  const [failed, setFailed] = useState(false)

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {failed ? (
        <span
          className="grid shrink-0 place-items-center rounded-full font-display font-bold"
          style={{
            width: size,
            height: size,
            fontSize: size * 0.4,
            color: '#04212b',
            background: 'linear-gradient(135deg,#a5f3fc,#22d3ee 55%,#0891b2)',
          }}
          aria-hidden="true"
        >
          RK
        </span>
      ) : (
        <img
          src="/images/logo.png"
          alt="RK helping India logo"
          width={size}
          height={size}
          onError={() => setFailed(true)}
          style={{
            width: size,
            height: size,
            objectFit: 'contain',
            borderRadius: '50%',
            boxShadow: '0 0 0 1px rgba(34, 211, 238,.35)',
          }}
        />
      )}
      {showText && (
        <span className="leading-none">
          <span className="block font-display text-[1.02rem] font-bold text-white">
            RK <span className="grad-text">helping India</span>
          </span>
          <span className="block text-[0.6rem] font-semibold tracking-[0.28em] text-[#8b8b9c] uppercase">
            Premium Creator
          </span>
        </span>
      )}
    </span>
  )
}
