import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, LayoutDashboard, LogOut, User, Crown } from 'lucide-react'
import Logo from '../common/Logo'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About RK' },
  { to: '/videos', label: 'Videos' },
  { to: '/photos', label: 'Photos' },
  { to: '/membership', label: 'Membership' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    setOpen(false)
    toast.success('Logged out successfully')
    navigate('/')
  }

  const dashHref = isAdmin ? '/admin' : '/user'

  return (
    <header className="sticky top-0 z-50 border-b border-[#1c1c26] bg-[#07070a]/88 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="RK helping India home" onClick={() => setOpen(false)}>
          <Logo size={38} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[rgba(34, 211, 238,.13)] text-cyan-200'
                    : 'text-[#b6b6c6] hover:bg-white/[0.05] hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {isAuthenticated ? (
            <>
              <Link to={dashHref} className="btn btn-ghost btn-sm">
                <LayoutDashboard size={15} /> Dashboard
              </Link>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                <LogOut size={15} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                <User size={15} /> Login
              </Link>
              <Link to="/register" className="btn btn-cyan btn-sm">
                <Crown size={15} /> Join Free
              </Link>
            </>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-white ring-1 ring-[#2a2a36] lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="anim-fade-in border-t border-[#1c1c26] bg-[#0a0a0f] px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-[rgba(34, 211, 238,.13)] text-cyan-200' : 'text-[#b6b6c6]'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-3 flex gap-2 border-t border-[#1c1c26] pt-3">
            {isAuthenticated ? (
              <>
                <Link to={dashHref} onClick={() => setOpen(false)} className="btn btn-ghost btn-sm flex-1">
                  <LayoutDashboard size={15} /> Dashboard
                </Link>
                <button className="btn btn-outline btn-sm flex-1" onClick={handleLogout}>
                  <LogOut size={15} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="btn btn-ghost btn-sm flex-1">
                  Login
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn btn-cyan btn-sm flex-1">
                  Join Free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
