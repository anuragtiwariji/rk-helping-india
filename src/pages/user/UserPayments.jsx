import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, CreditCard, Crown, Receipt, Wallet } from 'lucide-react'
import StatCard from '../../components/common/StatCard'
import EmptyState from '../../components/common/EmptyState'
import { useData } from '../../context/DataContext'
import { classNames, formatDate, formatMoney } from '../../utils/helpers'

const STATUS_BADGE = {
  success: 'badge-green',
  pending: 'badge-cyan',
  failed: 'badge-red',
  refunded: 'badge-blue',
}

export default function UserPayments() {
  const { payments } = useData()

  const rows = Array.isArray(payments) ? payments : []
  const successful = rows.filter((p) => p.status === 'success')
  const pending = rows.filter((p) => p.status === 'pending')
  const totalSpent = successful.reduce((sum, p) => sum + Number(p.amount || 0), 0)

  return (
    <div>
      {/* Page heading */}
      <div className="mb-8">
        <span className="eyebrow mb-3">Billing</span>
        <h1 className="h-title text-3xl sm:text-4xl">Payment History</h1>
        <p className="muted mt-3 max-w-2xl text-[0.97rem] leading-relaxed">
          आपके सभी transactions — successful, pending और refunded सब एक जगह।
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Wallet}
          label="Total Spent"
          value={formatMoney(totalSpent)}
          hint="Successful payments का कुल जोड़"
          tone="gold"
        />
        <StatCard
          icon={CheckCircle2}
          label="Successful"
          value={successful.length}
          hint={`${rows.length} total transactions में`}
          tone="green"
        />
        <StatCard
          icon={Clock}
          label="Pending"
          value={pending.length}
          hint="बाकी transactions processing में"
          tone="blue"
        />
      </div>

      {/* Table */}
      {rows.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={Receipt}
            title="कोई transaction नहीं"
            text="अभी तक कोई payment record नहीं मिला। Membership लेने के बाद यहाँ सभी transactions दिखेंगी।"
            action={
              <Link to="/user/membership" className="btn btn-cyan btn-sm mt-1">
                <Crown size={14} /> Membership देखें
              </Link>
            }
          />
        </div>
      ) : (
        <div className="panel mt-8 overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-[#23232e] px-5 py-4">
            <h2 className="font-display text-lg font-bold text-white">All transactions</h2>
            <span className="badge badge-muted">{rows.length} records</span>
          </div>

          <div className="scroll-x">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#23232e] bg-white/[0.02] text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#8b8b9c]">
                  <th className="px-5 py-3.5">Txn ID</th>
                  <th className="px-5 py-3.5">Plan</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Method</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-[#1e1e28] transition last:border-0 hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-3.5">
                      <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-300">
                        <CreditCard size={13} className="shrink-0" /> {p.id}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-semibold text-white">{p.plan}</span>
                      <span className="mt-0.5 block text-xs muted">{p.user}</span>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-white">{formatMoney(p.amount)}</td>
                    <td className="px-5 py-3.5 muted">{p.method}</td>
                    <td className="px-5 py-3.5 muted">{formatDate(p.date)}</td>
                    <td className="px-5 py-3.5">
                      <span className={classNames('badge', STATUS_BADGE[p.status] || 'badge-muted')}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="muted mt-4 text-xs">
        * Prototype — यहाँ के सभी payments demo data हैं, असली कोई charge नहीं होता।
      </p>
    </div>
  )
}
