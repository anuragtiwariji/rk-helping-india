import { useState } from 'react'
import { Ban, Search, Trash2, UserCheck, Users, UserX } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import StatCard from '../../components/common/StatCard'
import EmptyState from '../../components/common/EmptyState'
import Modal from '../../components/common/Modal'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { classNames, formatDate, planBadge } from '../../utils/helpers'

const STATUS_BADGE = {
  active: 'badge-green',
  pending: 'badge-cyan',
  suspended: 'badge-red',
}

const STATUS_LABEL = {
  active: 'Active',
  pending: 'Pending',
  suspended: 'Suspended',
}

const initialsOf = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default function AdminUsers() {
  const { users, setUserStatus, deleteUser } = useData()
  const toast = useToast()

  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [pendingDelete, setPendingDelete] = useState(null)

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase()
    const matchesQuery = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    const matchesStatus = status === 'all' || u.status === status
    return matchesQuery && matchesStatus
  })

  const activeCount = users.filter((u) => u.status === 'active').length
  const suspendedCount = users.filter((u) => u.status === 'suspended').length
  const pendingCount = users.filter((u) => u.status === 'pending').length

  function toggleStatus(user) {
    const next = user.status === 'suspended' ? 'active' : 'suspended'
    setUserStatus(user.id, next)
    toast.success(
      next === 'suspended' ? `${user.name} suspend ho gaya (demo)` : `${user.name} activate ho gaya (demo)`
    )
  }

  function confirmDelete() {
    if (!pendingDelete) return
    deleteUser(pendingDelete.id)
    toast.success(`${pendingDelete.name} delete ho gaya (demo)`)
    setPendingDelete(null)
  }

  function clearFilters() {
    setQuery('')
    setStatus('all')
  }

  return (
    <>
      <PageHeader
        eyebrow="User Management"
        title="Users"
        subtitle="Search karo, status filter lagao, aur demo actions se users ko manage karo."
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="badge badge-muted">{users.length} demo records</span>
          <span className="badge badge-green">{activeCount} active</span>
          <span className="badge badge-red">{suspendedCount} suspended</span>
        </div>
      </PageHeader>

      <div className="anim-fade-up space-y-6 pt-6">
        {/* ---------- Stats ---------- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={Users}
            label="Total Users"
            value={String(users.length)}
            hint={`${pendingCount} pending approval`}
            tone="gold"
          />
          <StatCard
            icon={UserCheck}
            label="Active"
            value={String(activeCount)}
            hint="Accounts chal rahe hain"
            tone="green"
          />
          <StatCard
            icon={UserX}
            label="Suspended"
            value={String(suspendedCount)}
            hint="Access blocked"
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
              placeholder="Name ya email se search karo…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search users"
            />
          </div>
          <select
            className="select sm:w-56"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        {/* ---------- Table ---------- */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={Users}
            title="Koi user nahi mila"
            text="Filters thoda relax karo ya search clear karo, phir se try karo."
            action={
              <button className="btn btn-outline btn-sm mt-1" onClick={clearFilters}>
                Filters clear karo
              </button>
            }
          />
        ) : (
          <div className="panel overflow-hidden">
            <div className="scroll-x">
              <table className="w-full min-w-[940px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#23232e] bg-white/[0.02] text-[0.68rem] uppercase tracking-wider text-[#7c7c90]">
                    <th className="px-4 py-3.5 font-semibold">User</th>
                    <th className="px-4 py-3.5 font-semibold">Phone</th>
                    <th className="px-4 py-3.5 font-semibold">Plan</th>
                    <th className="px-4 py-3.5 font-semibold">Status</th>
                    <th className="px-4 py-3.5 font-semibold">Joined</th>
                    <th className="px-4 py-3.5 font-semibold">Videos Watched</th>
                    <th className="px-4 py-3.5 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u) => (
                    <tr
                      key={u.id}
                      className="border-b border-[#1c1c26] transition last:border-0 hover:bg-white/[0.03]"
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className={classNames(
                              'thumb grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold text-white ring-1 ring-[#2a2a36]',
                              u.avatarTone
                            )}
                          >
                            {initialsOf(u.name)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">{u.name}</p>
                            <p className="truncate text-[0.75rem] text-[#7c7c90]">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[#c7c7d4]">{u.phone}</td>
                      <td className="px-4 py-3.5">
                        <span className={classNames('badge', planBadge(u.planId))}>{u.plan}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={classNames('badge', STATUS_BADGE[u.status])}>
                          {STATUS_LABEL[u.status]}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[#c7c7d4]">
                        {formatDate(u.joined)}
                      </td>
                      <td className="px-4 py-3.5 text-[#c7c7d4]">{u.videosWatched}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            className={classNames(
                              'btn btn-sm',
                              u.status === 'suspended' ? 'btn-outline' : 'btn-ghost'
                            )}
                            onClick={() => toggleStatus(u)}
                          >
                            {u.status === 'suspended' ? (
                              <>
                                <UserCheck size={14} /> Activate
                              </>
                            ) : (
                              <>
                                <Ban size={14} /> Suspend
                              </>
                            )}
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => setPendingDelete(u)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-[#23232e] px-4 py-3 text-xs text-[#7c7c90]">
              <span>
                Showing {filtered.length} of {users.length} users
              </span>
              <span>Sab demo records hain — backend phase me real honge.</span>
            </div>
          </div>
        )}
      </div>

      {/* ---------- Delete confirmation ---------- */}
      <Modal
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        title="User delete karna hai?"
        size="sm"
      >
        <p className="text-sm leading-relaxed text-[#c7c7d4]">
          <span className="font-semibold text-white">{pendingDelete?.name}</span> ko permanently
          delete kar diya jayega. Ye demo action hai — real account delete nahi hoga.
        </p>
        <div className="mt-5 flex gap-3">
          <button className="btn btn-danger flex-1" onClick={confirmDelete}>
            <Trash2 size={15} /> Delete
          </button>
          <button className="btn btn-ghost flex-1" onClick={() => setPendingDelete(null)}>
            Cancel
          </button>
        </div>
      </Modal>
    </>
  )
}
