import { useMemo, useState } from 'react'
import { Search, VideoOff } from 'lucide-react'

import EmptyState from '../../components/common/EmptyState'
import PageHeader from '../../components/common/PageHeader'
import VideoCard from '../../components/common/VideoCard'
import { useData } from '../../context/DataContext'
import { VIDEO_CATEGORIES } from '../../data/videos'

const accessTabs = [
  { id: 'all', label: 'All' },
  { id: 'free', label: 'Free' },
  { id: 'premium', label: 'Premium' },
]

const sortOptions = [
  { id: 'latest', label: 'Latest' },
  { id: 'views', label: 'Most Viewed' },
  { id: 'az', label: 'A – Z' },
]

export default function VideoGalleryPage() {
  const { videos } = useData()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [access, setAccess] = useState('all')
  const [sort, setSort] = useState('latest')

  const freeCount = videos.filter((v) => !v.isPremium).length
  const premiumCount = videos.length - freeCount

  const results = useMemo(() => {
    let out = [...videos]

    const q = query.trim().toLowerCase()
    if (q) {
      out = out.filter(
        (v) =>
          String(v.title || '').toLowerCase().includes(q) ||
          String(v.category || '').toLowerCase().includes(q)
      )
    }

    if (category !== 'All') out = out.filter((v) => v.category === category)

    if (access === 'free') out = out.filter((v) => !v.isPremium)
    if (access === 'premium') out = out.filter((v) => v.isPremium)

    if (sort === 'views') out.sort((a, b) => b.views - a.views)
    else if (sort === 'az') out.sort((a, b) => String(a.title).localeCompare(String(b.title)))
    else out.sort((a, b) => new Date(b.date) - new Date(a.date))

    return out
  }, [videos, query, category, access, sort])

  function resetFilters() {
    setQuery('')
    setCategory('All')
    setAccess('all')
    setSort('latest')
  }

  return (
    <div className="page-body">
      <PageHeader
        eyebrow="Video Gallery"
        title="आज की खास videos"
        subtitle={`${videos.length} videos · ${freeCount} free · ${premiumCount} premium — पहली 2 बिलकुल free, तीसरी से premium membership ज़रूरी है।`}
      >
        <div className="flex flex-wrap gap-3">
          <span className="badge badge-muted">{videos.length} Total</span>
          <span className="badge badge-green">{freeCount} Free</span>
          <span className="badge badge-cyan">{premiumCount} Premium</span>
        </div>
      </PageHeader>

      <section className="section-sm">
        <div className="container-x">
          {/* first-2-free rule banner */}
          <div
            className="panel mb-7 flex flex-wrap items-center gap-3 px-5 py-4"
            style={{ borderColor: 'rgba(34, 211, 238,.35)' }}
          >
            <span className="badge badge-cyan">Free Rule</span>
            <p className="muted text-sm leading-relaxed">
              पहली 2 videos बिलकुल free — तीसरी से premium. Membership लेते ही सभी locked videos unlock हो
              जाएंगी।
            </p>
          </div>

          {/* filters */}
          <div className="panel mb-8 p-4 sm:p-5">
            <div className="grid gap-4 md:grid-cols-[1fr_14rem] md:items-end">
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8b8b9c]"
                />
                <input
                  type="search"
                  className="input"
                  style={{ paddingLeft: '2.6rem' }}
                  placeholder="Video search करें — title या category…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search videos"
                />
              </div>

              <div>
                <label className="label" htmlFor="video-sort">
                  Sort
                </label>
                <select
                  id="video-sort"
                  className="select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-[#23232e] pt-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {VIDEO_CATEGORIES.map((item) => (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    className={item === category ? 'btn btn-cyan btn-sm' : 'btn btn-ghost btn-sm'}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                {accessTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setAccess(tab.id)}
                    className={tab.id === access ? 'btn btn-cyan btn-sm' : 'btn btn-ghost btn-sm'}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* results */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="muted text-sm">
              <span className="font-semibold text-white">{results.length}</span> videos मिलीं
              {category !== 'All' && ` · ${category}`}
              {access !== 'all' && ` · ${access === 'free' ? 'Free only' : 'Premium only'}`}
            </p>
            <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
              Filters reset करें
            </button>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={VideoOff}
              title="कोई video नहीं मिली"
              text="इस search/filter में कुछ नहीं मिला — filters हटाकर फिर से देखें।"
              action={
                <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
                  Filters reset करें
                </button>
              }
            />
          )}
        </div>
      </section>
    </div>
  )
}
