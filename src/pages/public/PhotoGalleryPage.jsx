import { useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Images, ZoomIn } from 'lucide-react'

import Modal from '../../components/common/Modal'
import PageHeader from '../../components/common/PageHeader'
import { albums, totalPhotos } from '../../data/albums'

export default function PhotoGalleryPage() {
  const [selected, setSelected] = useState(null) // null → album grid
  const [lightbox, setLightbox] = useState(-1) // image index inside selected album

  const images = selected ? selected.images : []
  const current = lightbox >= 0 ? images[lightbox] : null

  function openAlbum(album) {
    setSelected(album)
    setLightbox(-1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function backToAlbums() {
    setSelected(null)
    setLightbox(-1)
  }

  function prevImage() {
    setLightbox((i) => Math.max(0, i - 1))
  }

  function nextImage() {
    setLightbox((i) => Math.min(images.length - 1, i + 1))
  }

  return (
    <div className="page-body">
      <PageHeader
        eyebrow="Photo Gallery"
        title={selected ? selected.title : 'Photo Albums'}
        subtitle={
          selected
            ? selected.description
            : `${albums.length} albums · ${totalPhotos}+ photos — सेवा drives, shoots, events और travel की खास तस्वीरें।`
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="badge badge-cyan">{totalPhotos}+ Photos</span>
          <span className="badge badge-muted">{albums.length} Albums</span>
          {selected && (
            <span className="badge badge-blue">{images.length} demo photos</span>
          )}
        </div>
      </PageHeader>

      <section className="section-sm">
        <div className="container-x">
          {selected ? (
            /* ---------- Album detail view ---------- */
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <button className="btn btn-ghost btn-sm" onClick={backToAlbums}>
                  <ArrowLeft size={16} /> सभी albums
                </button>
                <p className="muted text-sm">
                  <span className="font-semibold text-white">{selected.title}</span> · {selected.count} photos
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {images.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setLightbox(index)}
                    className={`thumb ${image.thumb} group relative aspect-square overflow-hidden rounded-xl border border-[#23232e] transition hover:border-cyan-500/60`}
                    aria-label={`Open ${image.title}`}
                  >
                    <span className="absolute inset-0 grid place-items-center bg-black/55 opacity-0 transition group-hover:opacity-100">
                      <ZoomIn size={22} className="text-cyan-300" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/85 to-transparent px-3 py-2 text-left text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
                      {image.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* ---------- Album grid ---------- */
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {albums.map((album) => (
                <button
                  key={album.id}
                  onClick={() => openAlbum(album)}
                  className="card card-hover group overflow-hidden text-left"
                >
                  <div className={`thumb ${album.cover} relative aspect-video`}>
                    <span className="badge badge-cyan absolute top-3 right-3">{album.count} photos</span>
                    <div className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                      <span className="btn btn-outline btn-sm">View Album</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-white transition group-hover:text-cyan-200">
                      {album.title}
                    </h3>
                    <p className="muted mt-2 line-clamp-2 text-sm leading-relaxed">{album.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300">
                      View Album <ArrowRight size={14} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Lightbox ---------- */}
      {current && (
        <Modal open onClose={() => setLightbox(-1)} title={current.title} size="lg">
          <div className={`thumb ${current.thumb} relative grid aspect-video place-items-center rounded-xl`}>
            <span className="badge badge-cyan absolute top-3 left-3">
              {lightbox + 1} / {images.length}
            </span>
            <span className="grid h-16 w-16 place-items-center rounded-full border border-cyan-500/60 bg-black/60 text-cyan-300">
              <Images size={26} />
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <button
              className="btn btn-ghost btn-sm"
              onClick={prevImage}
              disabled={lightbox === 0}
              aria-label="Previous photo"
            >
              <ChevronLeft size={16} /> Prev
            </button>

            <div className="text-center">
              <p className="font-display font-bold text-white">{current.title}</p>
              <p className="muted mt-1 text-xs">{current.caption}</p>
            </div>

            <button
              className="btn btn-ghost btn-sm"
              onClick={nextImage}
              disabled={lightbox === images.length - 1}
              aria-label="Next photo"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
