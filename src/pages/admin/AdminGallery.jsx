import { useState } from 'react'
import { Camera, Images, Plus, Trash2 } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Modal from '../../components/common/Modal'
import EmptyState from '../../components/common/EmptyState'
import Field from '../../components/common/Field'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { classNames } from '../../utils/helpers'

const THUMB_STYLES = ['thumb-a', 'thumb-b', 'thumb-c', 'thumb-d', 'thumb-e', 'thumb-f']

const emptyForm = {
  title: '',
  description: '',
  cover: 'thumb-a',
}

export default function AdminGallery() {
  const { albums, addAlbum, deleteAlbum } = useData()
  const toast = useToast()

  const [addOpen, setAddOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [viewing, setViewing] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)

  function patch(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function submit(e) {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Album title zaroori hai')
      return
    }
    addAlbum(form)
    toast.success('Album added (demo)')
    setForm(emptyForm)
    setError('')
    setAddOpen(false)
  }

  function confirmDelete() {
    if (!pendingDelete) return
    deleteAlbum(pendingDelete.id)
    toast.success('Album deleted (demo)')
    setPendingDelete(null)
  }

  return (
    <>
      <PageHeader
        eyebrow="Gallery Management"
        title="Photo Albums"
        subtitle="Albums create karo, photos dekho, ya demo gallery se hatao."
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            className="btn btn-cyan"
            onClick={() => {
              setForm(emptyForm)
              setError('')
              setAddOpen(true)
            }}
          >
            <Plus size={16} /> Add Album
          </button>
          <span className="badge badge-muted">{albums.length} albums</span>
        </div>
      </PageHeader>

      <div className="anim-fade-up space-y-6 pt-6">
        {albums.length === 0 ? (
          <EmptyState
            icon={Images}
            title="Gallery khali hai"
            text="Pehla album add karo — photos ka grid turant yahan ban jayega."
            action={
              <button
                className="btn btn-cyan btn-sm mt-1"
                onClick={() => {
                  setForm(emptyForm)
                  setError('')
                  setAddOpen(true)
                }}
              >
                <Plus size={15} /> Add Album
              </button>
            }
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {albums.map((album) => (
              <article
                key={album.id}
                className="card card-hover group cursor-pointer overflow-hidden"
                onClick={() => setViewing(album)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setViewing(album)}
              >
                <div className={classNames('thumb relative aspect-video', album.cover)}>
                  <span className="badge badge-cyan absolute right-3 top-3">{album.count} photos</span>
                  <div className="absolute inset-0 grid place-items-center bg-black/45 opacity-0 transition group-hover:opacity-100">
                    <span className="btn btn-sm btn-cyan">
                      <Camera size={14} /> View Photos
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-display font-bold text-white transition group-hover:text-cyan-200">
                    {album.title}
                  </h3>
                  <p className="muted mt-1.5 line-clamp-2 text-sm leading-relaxed">
                    {album.description}
                  </p>
                  <div className="mt-3.5 flex items-center justify-between border-t border-[#1f1f2a] pt-3.5">
                    <span className="text-xs text-[#8b8b9c]">
                      {album.images?.length || 0} images loaded
                    </span>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={(e) => {
                        e.stopPropagation()
                        setPendingDelete(album)
                      }}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* ---------- Add album ---------- */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add New Album" size="md">
        <form onSubmit={submit} className="space-y-4">
          <Field label="Album Title" error={error}>
            <input
              className="input"
              placeholder="Jaise: Seva & Social Work"
              value={form.title}
              onChange={(e) => patch('title', e.target.value)}
            />
          </Field>

          <Field label="Description" hint="Album card par ye line dikhegi.">
            <textarea
              className="textarea"
              placeholder="Is album ke photos ke baare me…"
              value={form.description}
              onChange={(e) => patch('description', e.target.value)}
            />
          </Field>

          <Field label="Cover Style">
            <select
              className="select"
              value={form.cover}
              onChange={(e) => patch('cover', e.target.value)}
            >
              {THUMB_STYLES.map((t) => (
                <option key={t} value={t}>
                  {t.replace('thumb-', 'Style ').toUpperCase()}
                </option>
              ))}
            </select>
          </Field>

          <div className={classNames('thumb h-28 w-full rounded-lg', form.cover)} aria-hidden="true" />

          <div className="flex gap-3 border-t border-[#23232e] pt-4">
            <button type="submit" className="btn btn-cyan flex-1">
              Add Album
            </button>
            <button
              type="button"
              className="btn btn-ghost flex-1"
              onClick={() => setAddOpen(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* ---------- Album viewer (read-only) ---------- */}
      <Modal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.title : 'Album'}
        size="xl"
      >
        {viewing && (
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="muted max-w-xl text-sm leading-relaxed">{viewing.description}</p>
              <span className="badge badge-cyan">{viewing.images?.length || 0} photos</span>
            </div>

            {viewing.images && viewing.images.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {viewing.images.map((img) => (
                  <figure key={img.id} className="group">
                    <div
                      className={classNames(
                        'thumb aspect-square w-full rounded-lg ring-1 ring-[#262630] transition group-hover:ring-cyan-500/50',
                        img.thumb
                      )}
                      title={img.title}
                    />
                    <figcaption className="mt-1.5 truncate text-[0.7rem] text-[#8b8b9c]">
                      {img.title}
                    </figcaption>
                    <p className="truncate text-[0.66rem] text-[#6c6c80]">{img.caption}</p>
                  </figure>
                ))}
              </div>
            ) : (
              <p className="muted rounded-xl bg-white/[0.03] p-6 text-center text-sm">
                Is album me abhi photos nahi hain — demo album khali hai.
              </p>
            )}

            <p className="muted mt-5 text-center text-[0.72rem]">
              Read-only demo view — photo upload backend phase me aayega.
            </p>
          </div>
        )}
      </Modal>

      {/* ---------- Delete confirmation ---------- */}
      <Modal
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        title="Album delete karna hai?"
        size="sm"
      >
        <p className="text-sm leading-relaxed text-[#c7c7d4]">
          <span className="font-semibold text-white">{pendingDelete?.title}</span> aur uski saari
          photos delete ho jayengi. Ye demo action hai.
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
