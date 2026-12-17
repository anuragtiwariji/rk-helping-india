import { useState } from 'react'
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Modal from '../../components/common/Modal'
import EmptyState from '../../components/common/EmptyState'
import Field from '../../components/common/Field'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { VIDEO_CATEGORIES } from '../../data/videos'
import { classNames, formatNumber, formatDate } from '../../utils/helpers'

const THUMB_STYLES = ['thumb-a', 'thumb-b', 'thumb-c', 'thumb-d', 'thumb-e', 'thumb-f']
const CATEGORY_OPTIONS = VIDEO_CATEGORIES.filter((c) => c !== 'All')

const emptyForm = {
  title: '',
  description: '',
  category: 'Motivation',
  duration: '10:00',
  thumb: 'thumb-a',
  isPremium: false,
  featured: false,
}

export default function AdminVideos() {
  const { videos, addVideo, updateVideo, deleteVideo } = useData()
  const toast = useToast()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [access, setAccess] = useState('all')

  const [modalOpen, setModalOpen] = useState(false)
  const [mode, setMode] = useState('add')
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [pendingDelete, setPendingDelete] = useState(null)

  const filtered = videos.filter((v) => {
    const q = query.trim().toLowerCase()
    const matchesQuery = !q || v.title.toLowerCase().includes(q)
    const matchesCategory = category === 'All' || v.category === category
    const matchesAccess =
      access === 'all' || (access === 'premium' ? v.isPremium : !v.isPremium)
    return matchesQuery && matchesCategory && matchesAccess
  })

  function openAdd() {
    setMode('add')
    setEditingId(null)
    setForm(emptyForm)
    setError('')
    setModalOpen(true)
  }

  function openEdit(video) {
    setMode('edit')
    setEditingId(video.id)
    setForm({
      title: video.title,
      description: video.description || '',
      category: video.category,
      duration: video.duration,
      thumb: video.thumb || 'thumb-a',
      isPremium: Boolean(video.isPremium),
      featured: Boolean(video.featured),
    })
    setError('')
    setModalOpen(true)
  }

  function patch(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function submit(e) {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Title zaroori hai')
      return
    }
    if (mode === 'add') {
      addVideo(form)
      toast.success('Video added (demo)')
    } else {
      updateVideo(editingId, form)
      toast.success('Video updated (demo)')
    }
    setModalOpen(false)
  }

  function confirmDelete() {
    if (!pendingDelete) return
    deleteVideo(pendingDelete.id)
    toast.success('Video deleted (demo)')
    setPendingDelete(null)
  }

  return (
    <>
      <PageHeader
        eyebrow="Content Management"
        title="Video Management"
        subtitle="Naya video add karo, details edit karo, ya demo library se hatao."
      >
        <div className="flex flex-wrap items-center gap-3">
          <button className="btn btn-cyan" onClick={openAdd}>
            <Plus size={16} /> Add Video
          </button>
          <span className="badge badge-muted">{videos.length} total videos</span>
        </div>
      </PageHeader>

      <div className="anim-fade-up space-y-6 pt-6">
        {/* ---------- Filters ---------- */}
        <div className="space-y-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7c7c90]"
              />
              <input
                className="input pl-10"
                placeholder="Video title se search karo…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search videos"
              />
            </div>
            <select
              className="select lg:w-56"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
            >
              {VIDEO_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All categories' : c}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              {[
                ['all', 'All'],
                ['free', 'Free'],
                ['premium', 'Premium'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  className={classNames('btn btn-sm', access === key ? 'btn-cyan' : 'btn-ghost')}
                  onClick={() => setAccess(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <p className="muted text-sm">
            {filtered.length} of {videos.length} videos dikhayi ja rahi hain
          </p>
        </div>

        {/* ---------- Video list ---------- */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={Eye}
            title="Koi video nahi mili"
            text="Filters change karo ya naya video add karo."
            action={
              <button className="btn btn-cyan btn-sm mt-1" onClick={openAdd}>
                <Plus size={15} /> Add Video
              </button>
            }
          />
        ) : (
          <div className="panel overflow-hidden">
            <div className="scroll-x">
              <table className="w-full min-w-[880px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#23232e] bg-white/[0.02] text-[0.68rem] uppercase tracking-wider text-[#7c7c90]">
                    <th className="px-4 py-3.5 font-semibold">Video</th>
                    <th className="px-4 py-3.5 font-semibold">Category</th>
                    <th className="px-4 py-3.5 font-semibold">Access</th>
                    <th className="px-4 py-3.5 font-semibold">Views</th>
                    <th className="px-4 py-3.5 font-semibold">Date</th>
                    <th className="px-4 py-3.5 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((v) => (
                    <tr
                      key={v.id}
                      className="border-b border-[#1c1c26] transition last:border-0 hover:bg-white/[0.03]"
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className={classNames('thumb h-14 w-24 shrink-0 rounded-md', v.thumb)}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="max-w-[320px] truncate font-semibold text-white">
                              {v.title}
                            </p>
                            <p className="text-[0.72rem] text-[#7c7c90]">
                              {v.duration} · {v.featured ? 'Featured' : 'Standard'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="badge badge-muted">{v.category}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={classNames('badge', v.isPremium ? 'badge-cyan' : 'badge-green')}>
                          {v.isPremium ? 'Premium' : 'Free'}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[#c7c7d4]">{formatNumber(v.views)}</td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[#c7c7d4]">
                        {formatDate(v.date)}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <button className="btn btn-sm btn-ghost" onClick={() => openEdit(v)}>
                            <Pencil size={14} /> Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => setPendingDelete(v)}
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
          </div>
        )}
      </div>

      {/* ---------- Add / Edit modal ---------- */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={mode === 'add' ? 'Add New Video' : 'Edit Video'}
        size="lg"
      >
        <form onSubmit={submit} className="space-y-4">
          <Field label="Title" error={error}>
            <input
              className="input"
              placeholder="Video ka title likho…"
              value={form.title}
              onChange={(e) => patch('title', e.target.value)}
            />
          </Field>

          <Field label="Description" hint="Public video page par ye text dikhega.">
            <textarea
              className="textarea"
              placeholder="Video ke baare me short description…"
              value={form.description}
              onChange={(e) => patch('description', e.target.value)}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category">
              <select
                className="select"
                value={form.category}
                onChange={(e) => patch('category', e.target.value)}
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Duration" hint="Format: MM:SS">
              <input
                className="input"
                placeholder="12:45"
                value={form.duration}
                onChange={(e) => patch('duration', e.target.value)}
              />
            </Field>

            <Field label="Thumbnail Style">
              <select
                className="select"
                value={form.thumb}
                onChange={(e) => patch('thumb', e.target.value)}
              >
                {THUMB_STYLES.map((t) => (
                  <option key={t} value={t}>
                    {t.replace('thumb-', 'Style ').toUpperCase()}
                  </option>
                ))}
              </select>
            </Field>

            <div className="flex items-end">
              <div
                className={classNames('thumb h-[70px] w-full rounded-lg', form.thumb)}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="grid gap-3 rounded-xl bg-white/[0.03] p-4 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center gap-3 text-sm text-[#c7c7d4]">
              <input
                type="checkbox"
                className="h-4 w-4 accent-cyan-500"
                checked={form.isPremium}
                onChange={(e) => patch('isPremium', e.target.checked)}
              />
              Premium video (membership required)
            </label>
            <label className="flex cursor-pointer items-center gap-3 text-sm text-[#c7c7d4]">
              <input
                type="checkbox"
                className="h-4 w-4 accent-cyan-500"
                checked={form.featured}
                onChange={(e) => patch('featured', e.target.checked)}
              />
              Featured (homepage highlight)
            </label>
          </div>

          <div className="flex gap-3 border-t border-[#23232e] pt-4">
            <button type="submit" className="btn btn-cyan flex-1">
              {mode === 'add' ? 'Add Video' : 'Save Changes'}
            </button>
            <button type="button" className="btn btn-ghost flex-1" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* ---------- Delete confirmation ---------- */}
      <Modal
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        title="Video delete karna hai?"
        size="sm"
      >
        <p className="text-sm leading-relaxed text-[#c7c7d4]">
          <span className="font-semibold text-white">{pendingDelete?.title}</span> library se delete
          ho jayegi. Ye demo action hai.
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
