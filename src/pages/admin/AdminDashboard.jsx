import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Crown,
  IndianRupee,
  Plus,
  TrendingUp,
  Users,
  Video,
} from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import { useData } from '../../context/DataContext'
import { revenueStats } from '../../data/payments'
import { userStats } from '../../data/users'
import { classNames, formatMoney, formatNumber, planBadge, timeAgo } from '../../utils/helpers'

// Pure-CSS bar chart — heights are % of the chart area (demo numbers)
const revenueBars = [
  { month: 'May', height: 47, value: '₹2.6L' },
  { month: 'Jun', height: 57, value: '₹3.1L' },
  { month: 'Jul', height: 53, value: '₹2.9L' },
  { month: 'Aug', height: 66, value: '₹3.6L' },
  { month: 'Sep', height: 74, value: '₹4.0L' },
  { month: 'Oct', height: 70, value: '₹3.8L' },
  { month: 'Nov', height: 76, value: '₹4.1L' },
  { month: 'Dec', height: 90, value: '₹4.9L' },
]

const initialsOf = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default function AdminDashboard() {
  const { videos, users, payments } = useData()

  const freeCount = videos.filter((v) => !v.isPremium).length
  const premiumCount = videos.length - freeCount
  const freePct = videos.length ? Math.round((freeCount / videos.length) * 100) : 0
  const premiumPct = videos.length ? 100 - freePct : 0
  const totalViews = videos.reduce((sum, v) => sum + (v.views || 0), 0)

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <PageHeader
        eyebrow="Admin Panel"
        title="Admin Dashboard"
        subtitle="Platform ki performance, content aur revenue — sab kuch ek jagah. Ye saara data demo hai."
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="badge badge-muted">{today}</span>
          <div className="flex flex-wrap gap-3">
            <Link to="/admin/videos" className="btn btn-cyan btn-sm">
              <Plus size={15} /> Add Video
            </Link>
            <Link to="/admin/users" className="btn btn-outline btn-sm">
              <Users size={15} /> Users
            </Link>
          </div>
        </div>
      </PageHeader>

      <div className="anim-fade-up space-y-6 pt-6">
        {/* ---------- Key metrics ---------- */}
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <StatCard
            icon={Users}
            label="Total Users"
            value={formatNumber(userStats.total)}
            hint="+12% is mahine me"
            tone="green"
          />
          <StatCard
            icon={Crown}
            label="Active Memberships"
            value={formatNumber(userStats.premium)}
            hint={`${formatNumber(userStats.active)} active logins`}
            tone="gold"
          />
          <StatCard
            icon={Video}
            label="Total Videos"
            value={String(videos.length)}
            hint={`${freeCount} free · ${premiumCount} premium`}
            tone="blue"
          />
          <StatCard
            icon={IndianRupee}
            label="Monthly Revenue"
            value={formatMoney(revenueStats.month)}
            hint="+18% pichhle mahine se"
            tone="purple"
          />
        </div>

        {/* ---------- Revenue chart + content split ---------- */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card p-5 lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Revenue Overview</h2>
                <p className="muted mt-1 text-sm">Last 8 months ki monthly collection (demo)</p>
              </div>
              <span className="badge badge-green">
                <TrendingUp size={12} /> +18% growth
              </span>
            </div>

            <div className="mt-7 flex h-44 items-end gap-2 sm:gap-3">
              {revenueBars.map((bar) => (
                <div key={bar.month} className="group flex h-full flex-1 flex-col justify-end">
                  <span className="mb-1.5 text-center text-[0.62rem] font-semibold text-cyan-200 opacity-0 transition group-hover:opacity-100">
                    {bar.value}
                  </span>
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-cyan-700 via-cyan-500 to-cyan-300 transition-all duration-500 group-hover:from-cyan-600 group-hover:to-cyan-200"
                    style={{ height: `${bar.height}%` }}
                    title={`${bar.month}: ${bar.value}`}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex gap-2 border-t border-[#1f1f2a] pt-2.5 sm:gap-3">
              {revenueBars.map((bar) => (
                <span
                  key={bar.month}
                  className="flex-1 text-center text-[0.65rem] font-medium tracking-wide text-[#7c7c90]"
                >
                  {bar.month}
                </span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.03] px-4 py-3">
              <span className="text-xs text-[#8b8b9c]">Best month: December (₹4.9L)</span>
              <span className="text-xs text-[#8b8b9c]">
                Year to date: <span className="font-semibold text-cyan-300">{formatMoney(revenueStats.year)}</span>
              </span>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="font-display text-lg font-bold text-white">Content Split</h2>
            <p className="muted mt-1 text-sm">Free vs Premium videos</p>

            <div className="mt-6 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-[#c7c7d4]">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Free Videos
                  </span>
                  <span className="font-semibold text-white">
                    {freeCount} <span className="font-normal text-[#7c7c90]">({freePct}%)</span>
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#1a1a23]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300 transition-all duration-700"
                    style={{ width: `${freePct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-[#c7c7d4]">
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" /> Premium Videos
                  </span>
                  <span className="font-semibold text-white">
                    {premiumCount} <span className="font-normal text-[#7c7c90]">({premiumPct}%)</span>
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#1a1a23]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-600 to-cyan-300 transition-all duration-700"
                    style={{ width: `${premiumPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#23232e] pt-4">
              <div className="rounded-xl bg-white/[0.03] p-3 text-center">
                <p className="font-display text-xl font-bold text-white">{formatNumber(totalViews)}</p>
                <p className="mt-0.5 text-[0.68rem] uppercase tracking-wider text-[#7c7c90]">Total Views</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-3 text-center">
                <p className="font-display text-xl font-bold text-white">{videos.length}</p>
                <p className="mt-0.5 text-[0.68rem] uppercase tracking-wider text-[#7c7c90]">Library Size</p>
              </div>
            </div>

            <Link to="/admin/premium" className="btn btn-ghost btn-sm btn-block mt-4">
              Manage premium access <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* ---------- Recent activity ---------- */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white">Recent Signups</h2>
              <Link
                to="/admin/users"
                className="text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
              >
                View all
              </Link>
            </div>
            <ul className="mt-3 divide-y divide-[#1e1e28]">
              {users.slice(0, 4).map((u) => (
                <li key={u.id} className="flex items-center gap-3 py-3">
                  <span
                    className={classNames(
                      'thumb grid h-9 w-9 shrink-0 place-items-center rounded-full text-[0.7rem] font-bold text-white ring-1 ring-[#2a2a36]',
                      u.avatarTone
                    )}
                  >
                    {initialsOf(u.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{u.name}</p>
                    <p className="truncate text-[0.72rem] text-[#7c7c90]">{u.email}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className={classNames('badge', planBadge(u.planId))}>{u.plan}</span>
                    <p className="mt-1 text-[0.68rem] text-[#7c7c90]">{timeAgo(u.joined)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-5 lg:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white">Recent Payments</h2>
              <Link
                to="/admin/payments"
                className="text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
              >
                View all
              </Link>
            </div>
            <div className="scroll-x mt-3">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#23232e] text-[0.68rem] uppercase tracking-wider text-[#7c7c90]">
                    <th className="px-3 py-2.5 font-semibold">Txn ID</th>
                    <th className="px-3 py-2.5 font-semibold">User</th>
                    <th className="px-3 py-2.5 font-semibold">Plan</th>
                    <th className="px-3 py-2.5 font-semibold">Amount</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.slice(0, 5).map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-[#1c1c26] transition last:border-0 hover:bg-white/[0.03]"
                    >
                      <td className="px-3 py-3 font-mono text-xs text-cyan-200">{p.id}</td>
                      <td className="px-3 py-3">
                        <p className="text-sm font-medium text-white">{p.user}</p>
                        <p className="text-[0.7rem] text-[#7c7c90]">{p.method}</p>
                      </td>
                      <td className="px-3 py-3 text-[#c7c7d4]">{p.plan}</td>
                      <td className="px-3 py-3 font-semibold text-white">{formatMoney(p.amount)}</td>
                      <td className="px-3 py-3">
                        <span
                          className={classNames(
                            'badge',
                            p.status === 'success'
                              ? 'badge-green'
                              : p.status === 'pending'
                                ? 'badge-cyan'
                                : p.status === 'failed'
                                  ? 'badge-red'
                                  : 'badge-blue'
                          )}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
