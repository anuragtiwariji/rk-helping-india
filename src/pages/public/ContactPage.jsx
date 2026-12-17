import { useState } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'

import Field from '../../components/common/Field'
import PageHeader from '../../components/common/PageHeader'
import { useToast } from '../../context/ToastContext'
import { validateRequired } from '../../utils/helpers'
import { contactInfo, influencer } from '../../data/site'

const initialForm = { name: '', email: '', phone: '', subject: '', message: '' }

const subjectOptions = ['Collaboration', 'Sponsorship', 'Support', 'Other']

export default function ContactPage() {
  const toast = useToast()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  function onChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => {
      if (!prev[name]) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const nextErrors = validateRequired([
      { name: 'name', value: form.name, label: 'Name' },
      { name: 'email', value: form.email, label: 'Email', type: 'email' },
      { name: 'subject', value: form.subject, label: 'Subject' },
      { name: 'message', value: form.message, label: 'Message' },
    ])

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      toast.error('कुछ fields भरना बाकी है')
      return
    }

    toast.success('Message sent! Team जल्द reply करेगी 🙏')
    setForm(initialForm)
  }

  const infoCards = [
    { icon: Mail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: Phone, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
    { icon: MessageCircle, label: 'WhatsApp', value: `+${contactInfo.whatsapp}`, href: `https://wa.me/${contactInfo.whatsapp}` },
    { icon: MapPin, label: 'Address', value: contactInfo.address },
    { icon: Clock, label: 'Hours', value: contactInfo.hours },
  ]

  return (
    <div className="page-body">
      <PageHeader
        eyebrow="Contact & Collaboration"
        title="हमसे बात करें"
        subtitle="Brand collaboration, sponsorship, support या सिर्फ़ एक सुझाव — RK helping India team हमेशा सुनने को तैयार है।"
      />

      <section className="section-sm">
        <div className="container-x grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          {/* ---------- Contact form ---------- */}
          <form className="panel p-6 sm:p-8" onSubmit={handleSubmit} noValidate>
            <span className="eyebrow mb-3">Send a Message</span>
            <h2 className="h-title mb-6 text-2xl sm:text-3xl">अपना message भेजें</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="आपका नाम" error={errors.name}>
                <input
                  className="input"
                  type="text"
                  name="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={onChange}
                />
              </Field>

              <Field label="Email" error={errors.email}>
                <input
                  className="input"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={onChange}
                />
              </Field>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Phone (optional)" error={errors.phone} hint="कोई भी number डालें">
                <input
                  className="input"
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={onChange}
                />
              </Field>

              <Field label="Subject" error={errors.subject}>
                <select className="select" name="subject" value={form.subject} onChange={onChange}>
                  <option value="">Select subject…</option>
                  {subjectOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Message" error={errors.message}>
                <textarea
                  className="textarea"
                  name="message"
                  placeholder="अपना message यहाँ लिखें — collaboration idea, feedback या कोई भी सवाल…"
                  value={form.message}
                  onChange={onChange}
                />
              </Field>
            </div>

            <button type="submit" className="btn btn-cyan btn-lg mt-6">
              <Send size={17} /> Send Message
            </button>

            <p className="muted mt-4 text-xs">यह demo form है — कोई real email नहीं जाएगी।</p>
          </form>

          {/* ---------- Contact info ---------- */}
          <div className="space-y-4">
            <div className="card-cyan rounded-2xl p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.05] text-cyan-300 ring-1 ring-cyan-500/30">
                <Mail size={22} />
              </span>
              <p className="mt-4 text-[0.72rem] font-bold tracking-[0.14em] text-cyan-300 uppercase">
                Collaboration Email
              </p>
              <a
                href={`mailto:${contactInfo.collabEmail}`}
                className="mt-1 block font-display text-lg font-bold break-all text-white transition hover:text-cyan-200"
              >
                {contactInfo.collabEmail}
              </a>
              <p className="muted mt-2 text-sm leading-relaxed">
                Brand deals, sponsorships और collaborations के लिए यहाँ लिखें।
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {infoCards.map((card) => {
                const Icon = card.icon
                const inner = (
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-cyan-300 ring-1 ring-[#2a2a36]">
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.7rem] font-bold tracking-[0.14em] text-[#8b8b9c] uppercase">
                        {card.label}
                      </p>
                      <p className="mt-1 truncate text-sm font-semibold text-white">{card.value}</p>
                    </div>
                  </div>
                )

                return card.href ? (
                  <a key={card.label} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer" className="card card-hover block p-4">
                    {inner}
                  </a>
                ) : (
                  <div key={card.label} className="card p-4">
                    {inner}
                  </div>
                )
              })}
            </div>

            <a
              href={`https://wa.me/${contactInfo.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-block"
            >
              <MessageCircle size={17} /> WhatsApp पर बात करें
            </a>

            <div className="panel p-5">
              <p className="mb-3 text-[0.72rem] font-bold tracking-[0.14em] text-[#8b8b9c] uppercase">
                Follow RK
              </p>
              <ul className="space-y-2.5">
                {influencer.socials.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#23232e] bg-white/[0.03] px-4 py-2.5 text-sm text-[#c9c9d4] transition hover:border-cyan-500/60 hover:text-cyan-200"
                    >
                      <span className="font-semibold text-white">{social.platform}</span>
                      <span className="muted text-xs">
                        {social.handle} · {social.followers}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
