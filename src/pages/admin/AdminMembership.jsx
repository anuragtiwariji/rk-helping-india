import { useState } from 'react'
import { Check, Crown, Pencil, Percent, TrendingUp, Users } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import Modal from '../../components/common/Modal'
import Field from '../../components/common/Field'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { classNames, formatDate, formatMoney } from '../../utils/helpers'

// Demo renewals queue (static — no backend)
const renewals = [
  { id: 'r1', user: 'Amit Sharma', plan: 'Gold Member', renews: '2027-01-14', status: 'success', label: 'Auto-renew ON' },
  { id: 'r2', user: 'Priya Verma', plan: 'Silver Member', renews: '2026-12-28', status: 'pending', label: 'Due soon' },
  { id: 'r3', user: 'Rahul Kumar', plan: 'Gold Member', renews: '2026-12-20', status: 'failed', label: 'Card failed' },
]

const RENEW_BADGE = {
  success: 'badge-green',
  pending: 'badge-cyan',
  failed: 'badge-red',
}

export default function AdminMembership() {
  const { plans, updatePlan } = useData()
  const toast = useToast()

  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState('')

  function openEdit(plan) {
    setEditing(plan)
    setDraft({
      id: plan.id,
      name: plan.name,
      price: String(plan.price),
      tagline: plan.tagline || '',
      benefits: (plan.benefits || []).join('\n'),
    })
    setError('')
  }

  function patch(key, value) {
    setDraft((prev) => ({ ...prev, [key]: value }))
  }

  function submit(e) {
    e.preventDefault()
    if (!draft.name.trim()) {
      setError('Plan name zaroori hai')
      return
    }
    updatePlan(draft.id, {
      name: draft.name.trim(),
      price: Number(draft.price) || 0,
      tagline: draft.tagline,
      benefits: draft.benefits
        .split('\n')
        .map((b) => b.trim())
        .filter(Boolean),
    })
    toast.success('Plan updated (demo)')
    setEditing(null)
  }

  return (
    <>
      <PageHeader
        eyebrow="Membership"
        title="Membership Plans"
        subtitle="Plans ke price, tagline aur benefits edit karo — user panel par live dikhega."
      >
        <div className="flex flex-wrap gap-3">
          <span className="badge badge-muted">{plans.length} plans</span>
          <span className="badge badge-cyan">Payments demo only</span>
        </div>
      </PageHeader>

      <div className="anim-fade-up space-y-6 pt-6">
        {/* ---------- Stats strip ---------- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={Users}
            label="Total Members"
            value="12,480"
            hint="+842 is mahine me"
            tone="gold"
          />
          <StatCard
            icon={Crown}
            label="Premium Members"
            value="4,310"
            hint="Silver + Gold + Yearly"
            tone="purple"
          />
          <StatCard
            icon={Percent}
            label="Conversion Rate"
            value="34.5%"
            hint="Free → paid conversion"
            tone="green"
          />
        </div>

        {/* ---------- Plan cards ---------- */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={classNames(
                'card relative flex flex-col p-6',
                plan.highlight && 'card-cyan'
              )}
            >
              {plan.highlight && (
                <span className="badge badge-cyan absolute -top-3 left-6 shadow-lg">
                  Most Popular
                </span>
              )}

              <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
              <p className="muted mt-1.5 min-h-[24px] text-sm leading-snug">{plan.tagline}</p>

              <p className="mt-4 font-display text-3xl font-bold text-cyan-200">
                {Number(plan.price) === 0 ? 'Free' : formatMoney(plan.price)}
                {Number(plan.price) > 0 && (
                  <span className="ml-1 align-middle text-sm font-medium text-[#7c7c90]">
                    {plan.period}
                  </span>
                )}
              </p>

              <div className="cyan-divider my-4" />

              <ul className="flex-1 space-y-2.5">
                {(plan.benefits || []).map((benefit, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-[#c7c7d4]">
                    <Check size={15} className="mt-0.5 shrink-0 text-cyan-300" />
                    <span className="leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>

              <button className="btn btn-ghost btn-sm btn-block mt-5" onClick={() => openEdit(plan)}>
                <Pencil size={14} /> Edit Plan
              </button>
            </div>
          ))}
        </div>

        {/* ---------- Renewals ---------- */}
        <div className="panel overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#23232e] px-5 py-4">
            <div>
              <h2 className="font-display text-lg font-bold text-white">Upcoming Renewals</h2>
              <p className="muted mt-0.5 text-xs">Next 30 days ki demo renewal queue</p>
            </div>
            <span className="badge badge-blue">
              <TrendingUp size={12} /> 3 scheduled
            </span>
          </div>
          <div className="scroll-x">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#23232e] text-[0.68rem] uppercase tracking-wider text-[#7c7c90]">
                  <th className="px-5 py-3 font-semibold">User</th>
                  <th className="px-5 py-3 font-semibold">Plan</th>
                  <th className="px-5 py-3 font-semibold">Renews On</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {renewals.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-[#1c1c26] transition last:border-0 hover:bg-white/[0.03]"
                  >
                    <td className="px-5 py-3.5 font-semibold text-white">{r.user}</td>
                    <td className="px-5 py-3.5 text-[#c7c7d4]">{r.plan}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-[#c7c7d4]">
                      {formatDate(r.renews)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={classNames('badge', RENEW_BADGE[r.status])}>{r.label}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ---------- Edit plan modal ---------- */}
      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={editing ? `Edit: ${editing.name}` : 'Edit Plan'}
        size="md"
      >
        {draft && (
          <form onSubmit={submit} className="space-y-4">
            <Field label="Plan Name" error={error}>
              <input
                className="input"
                value={draft.name}
                onChange={(e) => patch('name', e.target.value)}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Price (₹)" hint="0 = free plan">
                <input
                  className="input"
                  type="number"
                  min="0"
                  step="1"
                  value={draft.price}
                  onChange={(e) => patch('price', e.target.value)}
                />
              </Field>
              <Field label="Tagline">
                <input
                  className="input"
                  placeholder="Regular viewers ke liye"
                  value={draft.tagline}
                  onChange={(e) => patch('tagline', e.target.value)}
                />
              </Field>
            </div>

            <Field label="Benefits" hint="Har line ek benefit — ek line me ek point likho.">
              <textarea
                className="textarea"
                placeholder={'Sabhi premium videos unlock\nHD quality streaming'}
                value={draft.benefits}
                onChange={(e) => patch('benefits', e.target.value)}
              />
            </Field>

            <div className="flex gap-3 border-t border-[#23232e] pt-4">
              <button type="submit" className="btn btn-cyan flex-1">
                Save Plan
              </button>
              <button
                type="button"
                className="btn btn-ghost flex-1"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </Modal>
    </>
  )
}
