import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  Crown,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  Trash2,
  User,
} from 'lucide-react'
import Field from '../../components/common/Field'
import Modal from '../../components/common/Modal'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { demoUsers } from '../../data/users'
import { classNames, formatDate, planBadge, validateRequired } from '../../utils/helpers'

const COUNTRIES = ['India', 'United States', 'United Kingdom', 'UAE', 'Canada', 'Australia', 'Singapore']

function initials(name) {
  return String(name || 'U')
    .split(' ')
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function UserProfile() {
  const { user, updateProfile } = useAuth()
  const toast = useToast()

  const demoProfile = demoUsers.find((u) => u.email?.toLowerCase() === user?.email?.toLowerCase())

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
    country: user?.country || 'India',
  })
  const [errors, setErrors] = useState({})
  const [pwd, setPwd] = useState({ current: '', next: '', confirm: '' })
  const [confirmOpen, setConfirmOpen] = useState(false)

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  function handleSave(e) {
    e.preventDefault()
    const errs = validateRequired([
      { name: 'name', value: form.name, label: 'Full name' },
      { name: 'email', value: form.email, label: 'Email', type: 'email' },
    ])
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      toast.error('Name और Email ज़रूरी हैं')
      return
    }
    updateProfile(form)
    toast.success('Profile updated')
  }

  function handleChangePassword(e) {
    e.preventDefault()
    if (!pwd.current || !pwd.next) {
      toast.error('सभी password fields भरें')
      return
    }
    if (pwd.next.length < 6) {
      toast.error('New password कम से कम 6 characters का हो')
      return
    }
    if (pwd.next !== pwd.confirm) {
      toast.error('New passwords match नहीं कर रहे')
      return
    }
    setPwd({ current: '', next: '', confirm: '' })
    toast.success('Demo: password changed successfully ✅')
  }

  function handleDelete() {
    setConfirmOpen(false)
    toast.info('Demo only — account not deleted')
  }

  const memberSince = demoProfile?.joined || (user?.loggedInAt ? formatDate(user.loggedInAt) : '—')

  return (
    <div>
      {/* Page heading */}
      <div className="mb-8">
        <span className="eyebrow mb-3">My Profile</span>
        <h1 className="h-title text-3xl sm:text-4xl">Profile Settings</h1>
        <p className="muted mt-3 max-w-2xl text-[0.97rem] leading-relaxed">
          अपनी personal details update करें, password बदलें या account manage करें।
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left — identity card */}
        <aside className="anim-fade-up card h-fit p-6 text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-cyan-200 to-cyan-600 font-display text-2xl font-bold text-[#04212b]">
            {initials(form.name)}
          </span>
          <h2 className="mt-4 font-display text-xl font-bold text-white">{form.name || 'Guest'}</h2>
          <p className="muted mt-1 break-all text-sm">{form.email}</p>
          <span className={classNames('badge mt-3', planBadge(user?.planId))}>{user?.plan || 'Free'}</span>

          <div className="muted mt-5 space-y-1.5 border-t border-[#1f1f2a] pt-4 text-left text-sm">
            <p className="flex items-center gap-2">
              <Calendar size={14} className="text-cyan-300" /> Member since{' '}
              <span className="ml-auto font-medium text-white">{memberSince}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone size={14} className="text-cyan-300" />{' '}
              <span className="ml-auto font-medium text-white">{form.phone || '—'}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={14} className="text-cyan-300" />{' '}
              <span className="ml-auto font-medium text-white">{form.country}</span>
            </p>
          </div>

          <Link to="/user/membership" className="btn btn-outline btn-block btn-sm mt-5">
            <Crown size={14} /> Manage membership
          </Link>
        </aside>

        {/* Right — forms */}
        <div className="space-y-6 lg:col-span-2">
          {/* Profile form */}
          <form onSubmit={handleSave} className="anim-fade-up card p-6">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04] text-cyan-300 ring-1 ring-[#2a2a36]">
                <User size={16} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-white">Personal details</h2>
                <p className="text-xs muted">आपकी public और account profile information</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}>
                <input
                  type="text"
                  className="input"
                  value={form.name}
                  onChange={set('name')}
                  placeholder="आपका नाम"
                  autoComplete="name"
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <div className="relative">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6c6c80]"
                  />
                  <input
                    type="email"
                    className="input pl-9"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
              </Field>
              <Field label="Phone">
                <div className="relative">
                  <Phone
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6c6c80]"
                  />
                  <input
                    type="tel"
                    className="input pl-9"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                  />
                </div>
              </Field>
              <Field label="Country">
                <select className="select" value={form.country} onChange={set('country')}>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Bio" hint="छोटा सा intro — आप कौन हैं और आपको क्या पसंद है">
                  <textarea
                    className="textarea"
                    value={form.bio}
                    onChange={set('bio')}
                    placeholder="जैसे: RK helping India का regular viewer — motivation और education content पसंद है।"
                    maxLength={280}
                  />
                </Field>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-3 border-t border-[#1f1f2a] pt-5">
              <button type="submit" className="btn btn-cyan">
                <Save size={16} /> Save changes
              </button>
            </div>
          </form>

          {/* Change password */}
          <form onSubmit={handleChangePassword} className="anim-fade-up delay-1 card p-6">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04] text-cyan-300 ring-1 ring-[#2a2a36]">
                <KeyRound size={16} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-white">Change password</h2>
                <p className="text-xs muted">Demo mode — कोई असली password save नहीं होता</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Current password">
                <input
                  type="password"
                  className="input"
                  value={pwd.current}
                  onChange={(e) => setPwd((p) => ({ ...p, current: e.target.value }))}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
              </Field>
              <Field label="New password">
                <input
                  type="password"
                  className="input"
                  value={pwd.next}
                  onChange={(e) => setPwd((p) => ({ ...p, next: e.target.value }))}
                  placeholder="min 6 chars"
                  autoComplete="new-password"
                />
              </Field>
              <Field label="Confirm new password">
                <input
                  type="password"
                  className="input"
                  value={pwd.confirm}
                  onChange={(e) => setPwd((p) => ({ ...p, confirm: e.target.value }))}
                  placeholder="दोबारा डालें"
                  autoComplete="new-password"
                />
              </Field>
            </div>

            <div className="mt-5 flex justify-end border-t border-[#1f1f2a] pt-5">
              <button type="submit" className="btn btn-outline">
                <Lock size={16} /> Update password
              </button>
            </div>
          </form>

          {/* Danger zone */}
          <div className="anim-fade-up delay-2 rounded-xl border border-red-500/30 bg-red-500/[0.05] p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-red-500/10 text-red-400 ring-1 ring-red-500/30">
                  <Trash2 size={16} />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">Danger zone</h2>
                  <p className="muted mt-1 text-sm leading-relaxed">
                    Account delete करने से आपकी saved videos और history हमेशा के लिए remove हो जाएगी।
                  </p>
                </div>
              </div>
              <button type="button" className="btn btn-danger shrink-0" onClick={() => setConfirmOpen(true)}>
                <Trash2 size={16} /> Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete confirm modal */}
      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Delete Account?" size="sm">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red-500/10 text-red-400 ring-1 ring-red-500/30">
            <ShieldCheck size={18} />
          </span>
          <p className="muted text-sm leading-relaxed">
            क्या आप सचमुच अपना account delete करना चाहते हैं? यह action वापस नहीं होगा —{' '}
            <span className="font-semibold text-white">saved videos, history और membership</span> सब remove हो
            जाएँगे।
          </p>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" className="btn btn-ghost" onClick={() => setConfirmOpen(false)}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            <Trash2 size={16} /> Yes, delete
          </button>
        </div>
      </Modal>
    </div>
  )
}
