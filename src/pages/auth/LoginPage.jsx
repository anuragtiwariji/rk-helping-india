import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, Loader2, Lock, LogIn, Mail, ShieldCheck, Sparkles, User } from 'lucide-react'
import Logo from '../../components/common/Logo'
import Field from '../../components/common/Field'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { classNames, isValidEmail, validateRequired } from '../../utils/helpers'

const DEMO_USER_EMAIL = 'demo@example.com'
const DEMO_ADMIN_EMAIL = 'admin@rkhelpingindia.com'
const DEMO_PASSWORD = 'demo123'

export default function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [role, setRole] = useState(() => (searchParams.get('role') === 'admin' ? 'admin' : 'user'))
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from

  // Keep the pill tabs in sync with ?role=admin in the URL
  useEffect(() => {
    setRole(searchParams.get('role') === 'admin' ? 'admin' : 'user')
  }, [searchParams])

  function switchRole(nextRole) {
    setErrors({})
    setRole(nextRole)
    if (nextRole === 'admin') setSearchParams({ role: 'admin' }, { replace: true })
    else setSearchParams({}, { replace: true })
  }

  function fillDemo() {
    setEmail(role === 'admin' ? DEMO_ADMIN_EMAIL : DEMO_USER_EMAIL)
    setPassword(DEMO_PASSWORD)
    setErrors({})
    toast.info('Demo credentials fill हो गए — अब Sign in दबाएँ')
  }

  function handleSubmit(e) {
    e.preventDefault()

    const errs = validateRequired([
      { name: 'email', value: email, label: 'Email', type: 'email' },
      { name: 'password', value: password, label: 'Password' },
    ])
    if (email && !errs.email && !isValidEmail(email)) errs.email = 'Email सही नहीं है'
    setErrors(errs)

    if (Object.keys(errs).length > 0) {
      toast.error('Form में errors हैं — details check करें')
      return
    }

    setLoading(true)
    window.setTimeout(() => {
      const session = login({ email: email.trim(), role })
      setLoading(false)
      toast.success(`Welcome back, ${session.name} 🎉`)
      navigate(from || (role === 'admin' ? '/admin' : '/user'), { replace: true })
    }, 600)
  }

  const tabClass = (active) =>
    classNames(
      'flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition',
      active
        ? 'bg-gradient-to-r from-[rgba(34, 211, 238,.22)] to-transparent text-cyan-200 ring-1 ring-inset ring-cyan-500/40'
        : 'text-[#9c9cae] hover:text-white'
    )

  return (
    <div className="container-x">
      <div className="anim-fade-up mx-auto my-12 max-w-md">
        <div className="card p-6 sm:p-8">
          {/* Brand */}
          <div className="mb-6 flex flex-col items-center text-center">
            <Logo size={46} />
            <h1 className="h-title mt-5 text-3xl">Welcome back</h1>
            <p className="muted mt-2 text-sm leading-relaxed">
              RK helping India में दोबारा स्वागत है — अपने account में login करें।
            </p>
          </div>

          {/* Role pill tabs */}
          <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-[#23232e] bg-[#0c0c12] p-1">
            <button type="button" className={tabClass(role === 'user')} onClick={() => switchRole('user')}>
              <User size={15} /> User Login
            </button>
            <button type="button" className={tabClass(role === 'admin')} onClick={() => switchRole('admin')}>
              <ShieldCheck size={15} /> Admin Login
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Field label="Email" error={errors.email}>
              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6c6c80]"
                />
                <input
                  type="email"
                  className="input pl-9"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                />
              </div>
            </Field>

            <Field label="Password" error={errors.password}>
              <div className="relative">
                <Lock
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6c6c80]"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input pl-9 pr-11"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors.password)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#8b8b9c] transition hover:text-cyan-200"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </Field>

            <div className="flex items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-[#a7a7b8]">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 accent-[#22d3ee]"
                />
                Remember me
              </label>
              <button
                type="button"
                className="text-sm text-[#8b8b9c] transition hover:text-cyan-300"
                onClick={() => toast.info('Demo: password reset link आपके email पर भेजा गया')}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn btn-cyan btn-block btn-lg" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Signing in…
                </>
              ) : (
                <>
                  <LogIn size={16} /> {role === 'admin' ? 'Admin Sign in' : 'Sign in'}
                </>
              )}
            </button>
          </form>

          <p className="muted mt-5 text-center text-sm">
            नया member?{' '}
            <Link to="/register" className="font-semibold text-cyan-300 transition hover:text-cyan-200">
              Register करें
            </Link>
          </p>

          {/* Demo credentials box */}
          <div className="mt-6 rounded-xl border border-dashed border-cyan-500/35 bg-cyan-500/[0.05] p-4">
            <p className="mb-2.5 flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-cyan-300">
              <Sparkles size={13} /> Demo credentials
            </p>
            <ul className="space-y-1.5 text-xs leading-relaxed muted">
              <li>
                <span className="font-semibold text-white">{DEMO_USER_EMAIL}</span> — Free user (any password)
              </li>
              <li>
                <span className="font-semibold text-white">{DEMO_ADMIN_EMAIL}</span> — Admin panel (any password)
              </li>
            </ul>
            <button type="button" className="btn btn-ghost btn-sm mt-3" onClick={fillDemo}>
              <Sparkles size={14} /> Fill demo
            </button>
          </div>
        </div>

        <p className="muted mt-4 text-center text-[0.75rem]">
          Prototype — कोई असली authentication नहीं, सिर्फ demo data।
        </p>
      </div>
    </div>
  )
}
