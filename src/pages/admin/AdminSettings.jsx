import { useEffect, useState } from 'react'
import { AlertTriangle, Mail, MapPin, MessageCircle, Phone, Save, ShieldAlert } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Field from '../../components/common/Field'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { contactInfo } from '../../data/site'
import { classNames } from '../../utils/helpers'

function Switch({ checked, onChange, label, hint }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#1e1e28] py-3.5 last:border-0">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-white">{label}</p>
        <p className="muted mt-0.5 text-xs leading-relaxed">{hint}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={classNames(
          'relative inline-flex h-6 w-11 shrink-0 rounded-full transition',
          checked ? 'bg-cyan-500' : 'bg-[#2a2a36]'
        )}
      >
        <span
          className={classNames(
            'absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all',
            checked ? 'left-[22px]' : 'left-0.5'
          )}
        />
      </button>
    </div>
  )
}

export default function AdminSettings() {
  const { settings, updateSettings } = useData()
  const toast = useToast()

  const [draft, setDraft] = useState(settings)

  // Settings context se hamesha latest values rakho
  useEffect(() => {
    setDraft(settings)
  }, [settings])

  function patch(key, value) {
    setDraft((prev) => ({ ...prev, [key]: value }))
  }

  function save(e) {
    e.preventDefault()
    updateSettings(draft)
    toast.success('Settings saved (demo)')
  }

  const contactRows = [
    { icon: Mail, label: 'Email', value: contactInfo.email },
    { icon: Mail, label: 'Collab Email', value: contactInfo.collabEmail },
    { icon: Phone, label: 'Phone', value: contactInfo.phone },
    { icon: MessageCircle, label: 'WhatsApp', value: contactInfo.whatsapp },
    { icon: MapPin, label: 'Address', value: contactInfo.address },
    { icon: Phone, label: 'Hours', value: contactInfo.hours },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Website Settings"
        title="Site Settings"
        subtitle="Brand identity, homepage text, feature toggles aur theme colour — sab yahan."
      >
        <button className="btn btn-cyan" onClick={save}>
          <Save size={16} /> Save Settings
        </button>
      </PageHeader>

      <form onSubmit={save} className="anim-fade-up space-y-6 pt-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* ---------- Site identity ---------- */}
          <section className="card p-5">
            <h2 className="font-display text-lg font-bold text-white">Site Identity</h2>
            <p className="muted mt-1 text-sm">Brand naam aur tagline jo header/footer me dikhta hai.</p>
            <div className="mt-4 space-y-4">
              <Field label="Site Name">
                <input
                  className="input"
                  value={draft.siteName}
                  onChange={(e) => patch('siteName', e.target.value)}
                />
              </Field>
              <Field label="Tagline">
                <input
                  className="input"
                  value={draft.tagline}
                  onChange={(e) => patch('tagline', e.target.value)}
                />
              </Field>
            </div>
          </section>

          {/* ---------- Homepage content ---------- */}
          <section className="card p-5">
            <h2 className="font-display text-lg font-bold text-white">Homepage Content</h2>
            <p className="muted mt-1 text-sm">Hero section ka title aur supporting text.</p>
            <div className="mt-4 space-y-4">
              <Field label="Hero Title">
                <input
                  className="input"
                  value={draft.heroTitle}
                  onChange={(e) => patch('heroTitle', e.target.value)}
                />
              </Field>
              <Field label="Hero Subtitle">
                <textarea
                  className="textarea min-h-[100px]"
                  value={draft.heroSubtitle}
                  onChange={(e) => patch('heroSubtitle', e.target.value)}
                />
              </Field>
            </div>
          </section>
        </div>

        {/* ---------- Contact info (read-only) ---------- */}
        <section className="card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-white">Contact Info</h2>
              <p className="muted mt-1 text-sm">
                Contact page par dikhne wali details — source: site data (read-only).
              </p>
            </div>
            <span className="badge badge-muted">Read-only</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {contactRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-3.5 ring-1 ring-[#23232e]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan-500/10 text-cyan-300">
                  <row.icon size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.66rem] uppercase tracking-wider text-[#7c7c90]">
                    {row.label}
                  </p>
                  <p className="truncate text-sm font-medium text-white">{row.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* ---------- Feature toggles ---------- */}
          <section className="card p-5">
            <h2 className="font-display text-lg font-bold text-white">Feature Toggles</h2>
            <p className="muted mt-1 text-sm">Site-wide switches — turant apply ho jate hain.</p>
            <div className="mt-3">
              <Switch
                checked={draft.maintenanceMode}
                onChange={(v) => patch('maintenanceMode', v)}
                label="Maintenance Mode"
                hint="On hone par site maintenance notice dikhega."
              />
              <Switch
                checked={draft.registrationOpen}
                onChange={(v) => patch('registrationOpen', v)}
                label="Registration Open"
                hint="Naye users ko signup karne de."
              />
              <Switch
                checked={draft.chatEnabled}
                onChange={(v) => patch('chatEnabled', v)}
                label="Member Chat"
                hint="Users ko RK team ke saath chat karne de."
              />
            </div>
          </section>

          {/* ---------- Theme colour ---------- */}
          <section className="card p-5">
            <h2 className="font-display text-lg font-bold text-white">Theme Colour</h2>
            <p className="muted mt-1 text-sm">Primary brand colour ka hex value aur swatch.</p>

            <div className="mt-4 flex items-center gap-4">
              <div
                className="h-16 w-16 shrink-0 rounded-xl ring-1 ring-[#2a2a36]"
                style={{ background: draft.primaryColor }}
                aria-hidden="true"
              />
              <div className="flex-1">
                <label className="label" htmlFor="primaryColor">
                  Primary Colour
                </label>
                <div className="flex gap-3">
                  <input
                    id="primaryColor"
                    type="color"
                    className="h-11 w-16 shrink-0 cursor-pointer rounded-lg border border-[#2a2a36] bg-[#0c0c12] p-1"
                    value={draft.primaryColor}
                    onChange={(e) => patch('primaryColor', e.target.value)}
                  />
                  <input
                    className="input flex-1 font-mono"
                    value={draft.primaryColor}
                    onChange={(e) => patch('primaryColor', e.target.value)}
                    aria-label="Primary colour hex"
                  />
                </div>
              </div>
            </div>

            <p className="muted mt-4 text-xs">
              Cyan default (#22d3ee) — change karne par UI accent live update hoga.
            </p>
          </section>
        </div>

        {/* ---------- Footer note ---------- */}
        <section className="card p-5">
          <h2 className="font-display text-lg font-bold text-white">Footer Note</h2>
          <p className="muted mt-1 text-sm">Footer me dikhne wala copyright / disclaimer line.</p>
          <div className="mt-4">
            <Field label="Footer Text">
              <input
                className="input"
                value={draft.footerNote}
                onChange={(e) => patch('footerNote', e.target.value)}
              />
            </Field>
          </div>
        </section>

        {/* ---------- Danger zone ---------- */}
        <section className="card p-5 ring-1 ring-rose-500/35">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-rose-500/10 text-rose-400">
                <ShieldAlert size={18} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-white">Danger Zone</h2>
                <p className="muted mt-1 text-sm">
                  Demo data reset — ye prototype me kuch delete nahi hota.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => toast.info('Demo only — data reset नहीं हुआ')}
            >
              <AlertTriangle size={15} /> Reset demo data
            </button>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.03] p-4">
          <p className="muted text-xs">
            Changes tab tak save nahi honge jab tak Save Settings na dabao.
          </p>
          <button type="submit" className="btn btn-cyan">
            <Save size={16} /> Save Settings
          </button>
        </div>
      </form>
    </>
  )
}
