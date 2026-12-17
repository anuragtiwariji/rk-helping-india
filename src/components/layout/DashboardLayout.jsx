import { NavLink, Link, useNavigate } from 'react-router-dom'
import { LogOut, Menu, X, Bell, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import Logo from '../common/Logo'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

/**
 * Shared shell for User Panel and Admin Panel.
 * items: [{ to, label, icon, end? }]
 */
export default function DashboardLayout({ items, children, panelLabel, headerExtra = null }) {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-[#1e1e28] px-5">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo size={34} showText={false} />
          <span className="ml-2 text-sm font-bold text-white">{panelLabel}</span>
        </Link>
        <button className="text-[#9c9cae] lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-gradient-to-r from-[rgba(34, 211, 238,.2)] to-transparent text-cyan-200 ring-1 ring-inset ring-cyan-500/30'
                  : 'text-[#a7a7b8] hover:bg-white/[0.05] hover:text-white'
              }`
            }
          >
            {Icon && <Icon size={17} />}
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-[#1e1e28] p-3">
        <Link
          to="/"
          className="mb-1 flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm text-[#a7a7b8] transition hover:bg-white/[0.05] hover:text-white"
        >
          <ExternalLink size={17} /> View Website
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm text-[#f0a3a3] transition hover:bg-rose-500/10"
        >
          <LogOut size={17} /> Logout
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-ink-950">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-[#1e1e28] bg-[#0b0b10] lg:block">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <aside className="anim-fade-in absolute inset-y-0 left-0 w-72 border-r border-[#1e1e28] bg-[#0b0b10]">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-3 border-b border-[#1e1e28] bg-[#07070a]/90 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 text-white ring-1 ring-[#2a2a36] lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <div className="hidden sm:block">{headerExtra}</div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to={panelLabel === 'Admin Panel' ? '/admin/notifications' : '/user/notifications'}
              className="relative grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04] text-[#a7a7b8] ring-1 ring-[#262630] transition hover:text-cyan-200"
              aria-label="Notifications"
            >
              <Bell size={16} />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400" />
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-cyan-200 to-cyan-600 text-sm font-bold text-[#04212b]">
                {String(user?.name || 'U').charAt(0).toUpperCase()}
              </span>
              <span className="hidden leading-tight sm:block">
                <span className="block text-sm font-semibold text-white">{user?.name || 'Guest'}</span>
                <span className="block text-[0.68rem] text-[#8b8b9c]">{user?.plan || 'Free'} · {user?.email}</span>
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  )
}
