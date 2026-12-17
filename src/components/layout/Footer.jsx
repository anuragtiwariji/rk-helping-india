import { Link } from 'react-router-dom'
import { Youtube, Instagram, Facebook, Twitter, Mail, Phone, MapPin, Heart } from 'lucide-react'
import Logo from '../common/Logo'
import { influencer, contactInfo } from '../../data/site'

const nav = [
  { to: '/about', label: 'About RK' },
  { to: '/videos', label: 'Video Gallery' },
  { to: '/photos', label: 'Photo Gallery' },
  { to: '/membership', label: 'Membership' },
  { to: '/contact', label: 'Contact Us' },
]

const socialIcons = [
  { Icon: Youtube, href: influencer.socials[0]?.url, label: 'YouTube' },
  { Icon: Instagram, href: influencer.socials[1]?.url, label: 'Instagram' },
  { Icon: Facebook, href: influencer.socials[2]?.url, label: 'Facebook' },
  { Icon: Twitter, href: influencer.socials[3]?.url, label: 'X' },
]

export default function Footer() {
  return (
    <footer className="border-t border-[#1c1c26] bg-[#08080c]">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo size={44} />
          <p className="muted mt-4 max-w-xs text-sm leading-relaxed">
            Premium creator platform — content जो प्रेरित करे, सेवा जो बदलाव लाए।
          </p>
          <div className="mt-4 flex gap-2">
            {socialIcons.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href || '#'}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04] text-[#a7a7b8] ring-1 ring-[#262630] transition hover:bg-[rgba(34, 211, 238,.16)] hover:text-cyan-200 hover:ring-cyan-500/50"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-bold tracking-[0.2em] text-cyan-400 uppercase">Explore</h4>
          <ul className="space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-[#a7a7b8] transition hover:text-cyan-200">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-bold tracking-[0.2em] text-cyan-400 uppercase">Account</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/login" className="text-[#a7a7b8] transition hover:text-cyan-200">User Login</Link></li>
            <li><Link to="/register" className="text-[#a7a7b8] transition hover:text-cyan-200">Free Registration</Link></li>
            <li><Link to="/user" className="text-[#a7a7b8] transition hover:text-cyan-200">User Dashboard</Link></li>
            <li><Link to="/login?role=admin" className="text-[#a7a7b8] transition hover:text-cyan-200">Admin Panel</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-bold tracking-[0.2em] text-cyan-400 uppercase">Contact</h4>
          <ul className="space-y-3 text-sm text-[#a7a7b8]">
            <li className="flex items-start gap-2.5">
              <Mail size={15} className="mt-0.5 shrink-0 text-cyan-400" /> {contactInfo.email}
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={15} className="mt-0.5 shrink-0 text-cyan-400" /> {contactInfo.phone}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="mt-0.5 shrink-0 text-cyan-400" /> {contactInfo.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#16161f]">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-[#75758a] sm:flex-row">
          <p>© 2026 RK helping India. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart size={12} className="text-cyan-400" fill="currentColor" /> for the community
          </p>
        </div>
      </div>
    </footer>
  )
}
