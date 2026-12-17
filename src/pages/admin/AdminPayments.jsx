import { useState } from 'react'
import { CreditCard, IndianRupee, Search, TrendingUp, Wallet, XCircle } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import EmptyState from '../../components/common/EmptyState'
import Modal from '../../components/common/Modal'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { revenueStats } from '../../data/payments'
import { classNames, formatDate, formatMoney } from '../../utils/helpers'

const STATUS_BADGE = {
  success: 'badge-green',
  pending: 'badge-cyan',
  failed: 'badge-red',
  refunded: 'badge-blue',
}

export default function AdminPayments() {
  const { payments } = useData()
  const toast = useToast()

  const [status, setStatus] = useState('all')
  const [query, setQuery] = useState('')
  const [viewing, setViewing] = useState(null)

  const failedCount = payments.filter((p) => p.status === 'failed').length

  const filtered = payments.filter((p) => {
    const q = query.trim().toLowerCase()
    const matchesQuery = !q || p.id.toLowerCase().includes(q) || p.user.toLowerCase().includes(q)
    const matchesStatus = status === 'all' || p.status === status
    return matchesQuery && matchesStatus
  })

  return (
    <>
      <PageHeader
        eyebrow="Finance"
        title="Payments"
        subtitle="Saare demo transactions — status filter, search aur detail view ke saath."
      >
        <div className="flex flex-wrap gap-3">
          <span className="badge badge-green">{payments.filter((p) => p.status === 'success').length} success</span>
          <span className="badge badge-red">{failedCount} failed</span>
          <span className="badge badge-muted">{payments.length} total</span>
        </div>
      </PageHeader>

      <div className="anim-fade-up space-y-6 pt-6">
        {/* ---------- Stats ---------- */}
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <StatCard
            icon={IndianRupee}
            label="Revenue (Month)"
            value={formatMoney(revenueStats.month)}
            hint="+18% vs last month"
            tone="gold"
          />
          <StatCard
            icon={Wallet}
            label="Revenue (Year)"
            value={formatMoney(revenueStats.year)}
            hint="Year to date"
            tone="blue"
          />
          <StatCard
            icon={TrendingUp}
            label="Success Rate"
            value={`${revenueStats.successRate}%`}
            hint="Payment success ratio"
            tone="green"
          />
          <StatCard
            icon={XCircle}
            label="Failed Txns"
            value={String(failedCount)}
            hint="Retry / refund required"
            tone="red"
          />
        </div>

        {/* ---------- Filters ---------- */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7c7c90]"
            />
            <input
              className="input pl-10"
              placeholder="Txn ID ya user se search karo…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search transactions"
            />
          </div>
          <select
            className="select sm:w-52"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            <option value="success">Success</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>

        {/* ---------- Table ---------- */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={CreditCard}
            title="Koi transaction nahi mila"
            text="Status ya search filter change karo."
          />
        ) : (
          <div className="panel overflow-hidden">
            <div className="scroll-x">
              <table className="w-full min-w-[960px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#23232e] bg-white/[0.02] text-[0.68rem] uppercase tracking-wider text-[#7c7c90]">
                    <th className="px-4 py-3.5 font-semibold">Txn ID</th>
                    <th className="px-4 py-3.5 font-semibold">User</th>
                    <th className="px-4 py-3.5 font-semibold">Plan</th>
                    <th className="px-4 py-3.5 font-semibold">Amount</th>
                    <th className="px-4 py-3.5 font-semibold">Method</th>
                    <th className="px-4 py-3.5 font-semibold">Date</th>
                    <th className="px-4 py-3.5 font-semibold">Status</th>
                    <th className="px-4 py-3.5 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-[#1c1c26] transition last:border-0 hover:bg-cyan-500/[0.05]"
                    >
                      <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-cyan-200">
                        {p.id}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-white">{p.user}</p>
                        <p className="text-[0.72rem] text-[#7c7c90]">{p.email}</p>
                      </td>
                      <td className="px-4 py-3.5 text-[#c7c7d4]">{p.plan}</td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-white">
                        {formatMoney(p.amount)}
                      </td>
                      <td className="px-4 py-3.5 text-[#c7c7d4]">{p.method}</td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[#c7c7d4]">
                        {formatDate(p.date)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={classNames('badge', STATUS_BADGE[p.status])}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          className="btn btn-sm btn-ghost"
                          onClick={() => setViewing(p)}
                          aria-label={`View ${p.id}`}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-[#23232e] px-4 py-3 text-xs text-[#7c7c90]">
              Showing {filtered.length} of {payments.length} transactions · demo records only
            </div>
          </div>
        )}
      </div>

      {/* ---------- Transaction detail ---------- */}
      <Modal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title="Transaction Details"
        size="md"
      >
        {viewing && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-sm font-semibold text-cyan-200">{viewing.id}</span>
              <span className={classNames('badge', STATUS_BADGE[viewing.status])}>
                {viewing.status}
              </span>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-cyan-500/10 to-transparent p-4 ring-1 ring-cyan-500/30">
              <p className="text-[0.68rem] uppercase tracking-wider text-[#8b8b9c]">Amount</p>
              <p className="mt-1 font-display text-3xl font-bold text-white">
                {formatMoney(viewing.amount)}
              </p>
              <p className="mt-1 text-xs text-[#7c7c90]">
                {viewing.plan} · {viewing.method}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3">
              {[
                ['User', viewing.user],
                ['Email', viewing.email],
                ['Date', formatDate(viewing.date)],
                ['Method', viewing.method],
                ['Plan', viewing.plan],
                ['Status', viewing.status],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-white/[0.03] p-3">
                  <dt className="text-[0.66rem] uppercase tracking-wider text-[#7c7c90]">{k}</dt>
                  <dd className="mt-1 truncate text-sm font-semibold text-white">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="muted text-[0.72rem]">
              Demo transaction — yahan koi real payment gateway nahi juda.
            </p>

            <div className="flex gap-3 border-t border-[#23232e] pt-4">
              <button
                className="btn btn-outline flex-1"
                onClick={() => toast.info(`Refund initiated for ${viewing.id} (demo)`)}
              >
                Refund (demo)
              </button>
              <button className="btn btn-ghost flex-1" onClick={() => setViewing(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
