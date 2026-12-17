import { useEffect, useState } from 'react'
import { CheckCircle2, Globe, Search, Save } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Field from '../../components/common/Field'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { classNames } from '../../utils/helpers'

const HEALTH_CHECKS = [
  'Sitemap configured (sitemap.xml)',
  'Meta description present',
  'Canonical URL set',
  'robots.txt allows indexing',
]

export default function AdminSeo() {
  const { seo, updateSeo } = useData()
  const toast = useToast()

  const [draft, setDraft] = useState(seo)

  // Context se latest values sync rakho
  useEffect(() => {
    setDraft(seo)
  }, [seo])

  function patch(key, value) {
    setDraft((prev) => ({ ...prev, [key]: value }))
  }

  function save(e) {
    e.preventDefault()
    updateSeo(draft)
    toast.success('SEO settings saved (demo)')
  }

  const titleLen = draft.pageTitle.length
  const descLen = draft.metaDescription.length

  return (
    <>
      <PageHeader
        eyebrow="Search Engine"
        title="SEO Management"
        subtitle="Page title, meta description aur social tags — live preview ke saath edit karo."
      >
        <button className="btn btn-cyan" onClick={save}>
          <Save size={16} /> Save SEO
        </button>
      </PageHeader>

      <form onSubmit={save} className="anim-fade-up pt-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* ---------- Form ---------- */}
          <div className="space-y-6">
            <section className="card p-5">
              <h2 className="font-display text-lg font-bold text-white">Search Meta</h2>
              <p className="muted mt-1 text-sm">
                Google result me dikhne wala title aur snippet.
              </p>

              <div className="mt-4 space-y-5">
                <div>
                  <Field label="Page Title">
                    <input
                      className="input"
                      placeholder="RK helping India | Premium Creator Platform"
                      value={draft.pageTitle}
                      onChange={(e) => patch('pageTitle', e.target.value)}
                    />
                  </Field>
                  <p
                    className={classNames(
                      'mt-1.5 text-xs',
                      titleLen > 60 ? 'text-amber-400' : 'text-[#7c7c90]'
                    )}
                  >
                    {titleLen} / 60 characters
                    {titleLen > 60 ? ' — title lamba hai, Google chhota kar dega' : ' — best length'}
                  </p>
                </div>

                <div>
                  <Field label="Meta Description">
                    <textarea
                      className="textarea min-h-[110px]"
                      placeholder="Search result me dikhne wali summary…"
                      value={draft.metaDescription}
                      onChange={(e) => patch('metaDescription', e.target.value)}
                    />
                  </Field>
                  <p
                    className={classNames(
                      'mt-1.5 text-xs',
                      descLen > 160 ? 'text-amber-400' : 'text-[#7c7c90]'
                    )}
                  >
                    {descLen} / 160 characters
                    {descLen > 160 ? ' — 160 ke andar rakho' : ' — sahi length'}
                  </p>
                </div>

                <Field
                  label="Keywords"
                  hint="Comma se alag karo — jaise: RK helping India, premium creator, Indian influencer"
                >
                  <input
                    className="input"
                    value={draft.keywords}
                    onChange={(e) => patch('keywords', e.target.value)}
                  />
                </Field>
              </div>
            </section>

            <section className="card p-5">
              <h2 className="font-display text-lg font-bold text-white">Social & Crawler</h2>
              <p className="muted mt-1 text-sm">Open Graph tags, canonical URL aur crawl rules.</p>

              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field label="OG Title">
                  <input
                    className="input"
                    value={draft.ogTitle}
                    onChange={(e) => patch('ogTitle', e.target.value)}
                  />
                </Field>

                <Field label="OG Image Path" hint="Relative path — /images/…">
                  <input
                    className="input"
                    value={draft.ogImage}
                    onChange={(e) => patch('ogImage', e.target.value)}
                  />
                </Field>

                <Field label="Canonical URL">
                  <input
                    className="input"
                    placeholder="https://rkhelpingindia.com"
                    value={draft.canonicalUrl}
                    onChange={(e) => patch('canonicalUrl', e.target.value)}
                  />
                </Field>

                <Field label="Robots">
                  <select
                    className="select"
                    value={draft.robots}
                    onChange={(e) => patch('robots', e.target.value)}
                  >
                    <option value="index, follow">index, follow</option>
                    <option value="noindex, nofollow">noindex, nofollow</option>
                    <option value="noindex, follow">noindex, follow</option>
                    <option value="index, nofollow">index, nofollow</option>
                  </select>
                </Field>

                <Field label="Google Analytics ID" hint="Format: G-XXXXXXXXXX">
                  <input
                    className="input font-mono"
                    placeholder="G-XXXXXXXXXX"
                    value={draft.googleAnalyticsId}
                    onChange={(e) => patch('googleAnalyticsId', e.target.value)}
                  />
                </Field>
              </div>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.03] p-4">
              <p className="muted text-xs">Preview live update hota hai — save karne par apply hoga.</p>
              <button type="submit" className="btn btn-cyan">
                <Save size={16} /> Save SEO Settings
              </button>
            </div>
          </div>

          {/* ---------- Preview + health ---------- */}
          <div className="space-y-6">
            <section className="panel sticky top-20 p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[0.68rem] font-bold uppercase tracking-wider text-[#7c7c90]">
                  Google Preview
                </span>
                <span className="badge badge-cyan">Live</span>
              </div>

              <div className="mt-4 rounded-xl border border-[#262630] bg-[#0c0c12] p-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#1c1c26] text-[0.62rem] font-bold text-cyan-300 ring-1 ring-[#2a2a36]">
                    RK
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[0.74rem] text-[#c7c7d4]">
                      {draft.canonicalUrl || 'https://rkhelpingindia.com'}
                    </p>
                    <p className="truncate text-[0.7rem] text-[#8b8b9c]">
                      rkhelpingindia.com › home
                    </p>
                  </div>
                </div>

                <p
                  className="mt-2.5 line-clamp-2 text-lg leading-snug"
                  style={{ color: '#8ab4f8' }}
                >
                  {draft.pageTitle || 'Page title yahan dikhega'}
                </p>
                <p className="mt-1.5 line-clamp-3 text-[0.82rem] leading-relaxed text-[#bdc1c6]">
                  {draft.metaDescription || 'Meta description yahan snippet me aayegi…'}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="badge badge-muted">OG: {draft.ogImage || '—'}</span>
                <span className="badge badge-muted">{draft.robots}</span>
              </div>
            </section>

            <section className="card p-5">
              <div className="flex items-center gap-2">
                <Search size={17} className="text-cyan-300" />
                <h2 className="font-display text-lg font-bold text-white">SEO Health</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {HEALTH_CHECKS.map((check) => (
                  <li key={check} className="flex items-center gap-2.5 text-sm text-[#c7c7d4]">
                    <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                    {check}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl bg-emerald-500/10 p-3.5 ring-1 ring-emerald-500/30">
                <p className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                  <Globe size={14} /> 4 / 4 checks passed
                </p>
                <p className="mt-1 text-[0.72rem] leading-relaxed text-[#9c9cae]">
                  Site search ke liye ready hai. Live indexing backend launch ke baad on hogi.
                </p>
              </div>
            </section>
          </div>
        </div>
      </form>
    </>
  )
}
