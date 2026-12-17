import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check, Eye, EyeOff, Loader2, Lock, Mail, Phone, User, UserPlus } from 'lucide-react'
import Logo from '../../components/common/Logo'
import Field from '../../components/common/Field'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { plans as allPlans } from '../../data/plans'
import { formatMoney, isValidEmail, validateRequired } from '../../utils/helpers'

const planOptions = allPlans.filter((p) => ['free', 'gold', 'yearly'].includes(p.id))

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
    plan: 'Free',
  })
  const [terms, setTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const { register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  function handleSubmit(e) {
    e.preventDefault()

    const errs = validateRequired([
      { name: 'name', value: form.name, label: 'Name' },
      { name: 'email', value: form.email, label: 'Email', type: 'email' },
      { name: 'phone', value: form.phone, label: 'Phone' },
      { name: 'password', value: form.password, label: 'Password' },
      { name: 'confirm', value: form.confirm, label: 'Confirm password' },
    ])
    if (form.email && !errs.email && !isValidEmail(form.email)) errs.email = 'Email सही नहीं है'
    if (!errs.password && form.password.length < 6) errs.password = 'Password कम से कम 6 characters का हो'
    if (!errs.confirm && form.password !== form.confirm) errs.confirm = 'Passwords match नहीं कर रहे'
    if (!terms) errs.terms = 'Terms & conditions accept करना ज़रूरी है'
    setErrors(errs)

    if (Object.keys(errs).length > 0) {
      toast.error('Form में errors हैं — details check करें')
      return
    }

    setLoading(true)
    window.setTimeout(() => {
      register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        plan: form.plan,
      })
      setLoading(false)
      toast.success('Registration complete — welcome to RK helping India 🎉')
      navigate('/user')
    }, 600)
  }

  return (
    <div className="container-x">
      <div className="anim-fade-up mx-auto my-12 max-w-md">
        <div className="card p-6 sm:p-8">
          {/* Brand */}
          <div className="mb-6 flex flex-col items-center text-center">
            <Logo size={46} />
            <h1 className="h-title mt-5 text-3xl">Create account</h1>
            <p className="muted mt-2 text-sm leading-relaxed">
              RK helping India community में शामिल हों — premium creator content के साथ।
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Field label="Full name" error={errors.name}>
              <div className="relative">
                <User
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6c6c80]"
                />
                <input
                  type="text"
                  className="input pl-9"
                  placeholder="आपका नाम"
                  value={form.name}
                  onChange={set('name')}
                  autoComplete="name"
                />
              </div>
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
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={set('email')}
                  autoComplete="email"
                />
              </div>
            </Field>

            <Field label="Phone" error={errors.phone} hint="+91 format में डालें">
              <div className="relative">
                <Phone
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6c6c80]"
                />
                <input
                  type="tel"
                  className="input pl-9"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={set('phone')}
                  autoComplete="tel"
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
                  placeholder="कम से कम 6 characters"
                  value={form.password}
                  onChange={set('password')}
                  autoComplete="new-password"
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

            <Field label="Confirm password" error={errors.confirm}>
              <div className="relative">
                <Lock
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6c6c80]"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input pl-9 pr-11"
                  placeholder="दोबारा डालें"
                  value={form.confirm}
                  onChange={set('confirm')}
                  autoComplete="new-password"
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

            <Field label="Choose plan" hint="बाद में membership भी upgrade कर सकते हैं">
              <select className="select" value={form.plan} onChange={set('plan')}>
                {planOptions.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} — {p.price === 0 ? 'Free' : `${formatMoney(p.price)} ${p.period}`}
                  </option>
                ))}
              </select>
            </Field>

            <div>
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#a7a7b8]">
                <input
                  type="checkbox"
                  checked={terms}
                  onChange={(e) => setTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#22d3ee]"
                />
                <span>
                  मैं <span className="text-cyan-300">Terms & conditions</span> और Privacy Policy accept करता/करती हूँ।
                </span>
              </label>
              {errors.terms && <p className="field-error">{errors.terms}</p>}
            </div>

            <button type="submit" className="btn btn-cyan btn-block btn-lg" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Creating account…
                </>
              ) : (
                <>
                  <UserPlus size={16} /> Create free account
                </>
              )}
            </button>
          </form>

          <p className="muted mt-5 text-center text-sm">
            पहले से account है?{' '}
            <Link to="/login" className="font-semibold text-cyan-300 transition hover:text-cyan-200">
              Login करें
            </Link>
          </p>

          <p className="mt-4 flex items-center justify-center gap-1.5 rounded-lg border border-[#23232e] bg-[#0c0c12] px-3 py-2.5 text-center text-[0.75rem] muted">
            <Check size={13} className="shrink-0 text-cyan-300" />
            Prototype: data सिर्फ demo में save होता है
          </p>
        </div>

        <p className="muted mt-4 text-center text-[0.75rem]">
          कोई असली payment नहीं — Gold plans भी सिर्फ demo हैं।
        </p>
      </div>
    </div>
  )
}
