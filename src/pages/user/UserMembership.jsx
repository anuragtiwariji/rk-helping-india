import { Link } from 'react-router-dom'
import { Check, Crown, ShieldCheck, Sparkles, Wallet } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { classNames, formatDate, formatMoney } from '../../utils/helpers'

const DEMO_DAYS_USED = 9
const DEMO_TOTAL_DAYS = 30

export default function UserMembership() {
  const { user, isPremiumMember } = useAuth()
  const { plans } = useData()
  const toast = useToast()

  const currentPlan = plans.find((p) => p.id === (user?.planId || 'free')) || plans[0]
  const isFree = currentPlan?.id === 'free'

  const pct = Math.min(100, Math.round((DEMO_DAYS_USED / DEMO_TOTAL_DAYS) * 100))
  const expiryDate = formatDate(new Date(Date.now() + (DEMO_TOTAL_DAYS - DEMO_DAYS_USED) * 86400000))

  function choosePlan(plan) {
    toast.success('Demo: plan change request sent ✅')
  }

  return (
    <div>
      {/* Page heading */}
      <div className="mb-8">
        <span className="eyebrow mb-3">Membership</span>
        <h1 className="h-title text-3xl sm:text-4xl">My Membership</h1>
        <p className="muted mt-3 max-w-2xl text-[0.97rem] leading-relaxed">
          आपका current plan, benefits और upgrade options — सब एक जगह।
        </p>
      </div>

      {/* Current plan */}
      <div className="card card-cyan p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/40">
              <Crown size={26} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-2xl font-bold text-white">{currentPlan?.name}</h2>
                <span className={classNames('badge', isFree ? 'badge-muted' : 'badge-cyan')}>
                  {isFree ? 'Free plan' : 'Active'}
                </span>
                {!isFree && <span className="badge badge-green">Auto-renew demo</span>}
              </div>
              <p className="muted mt-1.5 text-sm">{currentPlan?.tagline}</p>
              <p className="mt-2 text-sm text-[#d7d7e2]">
                {isFree ? (
                  <>
                    Free plan पर आप सिर्फ पहली <span className="font-semibold text-cyan-200">2 videos</span> देख सकते
                    हैं।
                  </>
                ) : (
                  <>
                    Expiry (demo):{' '}
                    <span className="font-semibold text-cyan-200">{expiryDate}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="sm:text-right">
            <p className="font-display text-3xl font-bold text-white">
              {currentPlan?.price === 0 ? 'Free' : formatMoney(currentPlan?.price)}
            </p>
            <p className="muted text-xs">{currentPlan?.price === 0 ? 'forever' : currentPlan?.period}</p>
          </div>
        </div>

        {/* Progress bar */}
        {!isFree && (
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="muted">
                {DEMO_DAYS_USED} / {DEMO_TOTAL_DAYS} days used
              </span>
              <span className="font-semibold text-cyan-300">{pct}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-cyan-600"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}

        {/* Benefits checklist */}
        <div className="mt-6 border-t border-cyan-500/20 pt-5">
          <p className="mb-3 flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-cyan-300">
            <Sparkles size={13} /> Your plan benefits
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {(currentPlan?.benefits || []).map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-sm text-[#d7d7e2]">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan-500/15 text-cyan-300">
                  <Check size={12} strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Plans grid */}
      <div className="mt-10 mb-5 flex items-end justify-between gap-4">
        <div>
          <span className="eyebrow mb-3">Upgrade or downgrade</span>
          <h2 className="h-title text-2xl sm:text-3xl">Choose your plan</h2>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => {
          const isCurrent = plan.id === (user?.planId || 'free')
          return (
            <div
              key={plan.id}
              className={classNames(
                'card flex flex-col p-5 transition',
                plan.highlight && !isCurrent && 'card-cyan glow-cyan',
                isCurrent && 'border-cyan-500/50'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-white">{plan.name}</h3>
                {plan.highlight && <span className="badge badge-cyan">Popular</span>}
                {isCurrent && <span className="badge badge-blue">Yours</span>}
              </div>
              <p className="muted mt-1 text-xs">{plan.tagline}</p>
              <p className="mt-4">
                <span className="font-display text-3xl font-bold text-white">
                  {plan.price === 0 ? 'Free' : formatMoney(plan.price)}
                </span>
                <span className="muted text-sm"> {plan.price === 0 ? '' : plan.period}</span>
              </p>

              <ul className="mt-4 mb-5 flex-1 space-y-2 border-t border-[#1f1f2a] pt-4">
                {plan.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[0.83rem] text-[#c3c3d2]">
                    <Check size={13} className="mt-0.5 shrink-0 text-cyan-300" strokeWidth={3} />
                    {b}
                  </li>
                ))}
              </ul>

              {isCurrent ? (
                <button type="button" className="btn btn-ghost btn-block" disabled>
                  Current plan
                </button>
              ) : (
                <button
                  type="button"
                  className={classNames('btn btn-block', plan.highlight ? 'btn-cyan' : 'btn-outline')}
                  onClick={() => choosePlan(plan)}
                >
                  {plan.price === 0 ? 'Switch to Free' : `Choose ${plan.name}`}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Payment note */}
      <div className="panel mt-8 flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2.5 text-sm leading-relaxed muted">
          <ShieldCheck size={17} className="mt-0.5 shrink-0 text-cyan-300" />
          <span>
            <span className="font-semibold text-white">Prototype — असली payment नहीं होगा।</span> सभी plan changes
            और transactions सिर्फ demo हैं, कोई पैसे नहीं लगेंगे।
          </span>
        </p>
        <Link to="/user/payments" className="btn btn-outline btn-sm shrink-0">
          <Wallet size={14} /> Payment history देखें
        </Link>
      </div>

      {!isPremiumMember && (
        <p className="muted mt-4 text-center text-sm">
          Premium लेते ही सारी videos unlock —{' '}
          <Link to="/videos" className="font-semibold text-cyan-300 hover:text-cyan-200">
            free catalog देखें
          </Link>
        </p>
      )}
    </div>
  )
}
