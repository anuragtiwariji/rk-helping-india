import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  ChevronDown,
  Clapperboard,
  HeartHandshake,
  Info,
  MessageCircle,
  MonitorPlay,
} from 'lucide-react'

import PageHeader from '../../components/common/PageHeader'
import SectionHeading from '../../components/common/SectionHeading'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { formatMoney } from '../../utils/helpers'
import { benefits, plans } from '../../data/plans'

const benefitIcons = [Clapperboard, MonitorPlay, MessageCircle, HeartHandshake]

const faqs = [
  {
    question: 'पहली 2 videos सचमुच free हैं?',
    answer:
      'हाँ! पहली 2 eligible videos बिलकुल free हैं — बिना login और बिना membership। तीसरी और उससे आगे की सभी premium videos देखने के लिए membership ज़रूरी है।',
  },
  {
    question: 'Payment कैसे होगा?',
    answer:
      'यह एक prototype है — payments demo only हैं, असली में कोई charge नहीं होगा। असली launch पर UPI, cards और net-banking support होगा।',
  },
  {
    question: 'Membership cancel कर सकते हैं?',
    answer:
      'बिलकुल, कभी भी cancel कर सकते हैं। उस billing cycle के अंत तक आपका premium access बना रहेगा, फिर account free plan पर चला जाएगा।',
  },
  {
    question: 'Free users को क्या मिलता है?',
    answer:
      'Public photo gallery, community statistics, latest updates और पहली 2 free videos — यह सब free में, हमेशा के लिए।',
  },
]

export default function MembershipPage() {
  const { isAuthenticated } = useAuth()
  const toast = useToast()
  const [openFaq, setOpenFaq] = useState(0)

  function renderCta(plan) {
    const ctaClass = plan.highlight ? 'btn btn-cyan btn-block' : 'btn btn-outline btn-block'

    if (plan.id === 'free') {
      return (
        <Link to="/register" className={ctaClass}>
          {plan.cta}
        </Link>
      )
    }

    if (isAuthenticated) {
      return (
        <button className={ctaClass} onClick={() => toast.success('Demo payment: membership activated 🎉')}>
          {plan.cta}
        </button>
      )
    }

    return (
      <Link to="/login" className={ctaClass} onClick={() => toast.info('Login करके demo payment try करें')}>
        {plan.cta}
      </Link>
    )
  }

  return (
    <div className="page-body">
      <PageHeader
        eyebrow="Membership"
        title="Premium Membership"
        subtitle="पहली 2 videos बिलकुल free — तीसरी से premium. Plan चुनें और सभी locked videos, HD streaming और member-only perks पाएं।"
      />

      {/* ---------- Benefits grid ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <SectionHeading
            eyebrow="Membership Benefits"
            title="Membership के साथ क्या मिलेगा"
            subtitle="हर plan के साथ मिलते हैं premium perks — सिर्फ़ gold सबसे ज़्यादा powerful।"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, i) => {
              const Icon = benefitIcons[i] || Check
              return (
                <div key={benefit.title} className="card card-hover p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.04] text-cyan-300 ring-1 ring-[#2a2a36]">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{benefit.title}</h3>
                  <p className="muted mt-2 text-sm leading-relaxed">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- Pricing cards ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Pricing"
            title="अपना plan चुनें"
            subtitle="कोई hidden charge नहीं — demo में payment simulate होती है, असली पैसे नहीं लगते।"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col p-6 ${
                  plan.highlight ? 'card card-cyan glow-cyan lg:scale-105' : 'card'
                }`}
              >
                {plan.highlight && (
                  <span className="badge badge-cyan absolute -top-3 left-1/2 -translate-x-1/2 shadow-lg">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-white">{plan.name}</h3>
                  {plan.id === 'free' && <span className="badge badge-green">Free</span>}
                </div>
                <p className="muted mt-1.5 text-sm">{plan.tagline}</p>

                <div className="mt-5">
                  <span className="grad-text font-display text-4xl font-bold">{formatMoney(plan.price)}</span>
                  <span className="muted ml-1 text-sm">{plan.period}</span>
                </div>

                <div className="cyan-divider my-5" />

                <ul className="flex-1 space-y-2.5">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm">
                      <Check size={16} className="mt-0.5 shrink-0 text-cyan-300" />
                      <span className="muted leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">{renderCta(plan)}</div>
              </div>
            ))}
          </div>

          <p className="muted mt-7 flex flex-wrap items-center justify-center gap-2 text-center text-xs">
            <Info size={14} className="text-cyan-300" />
            Prototype: payments are demo only — असली में कोई charge नहीं होगा।
          </p>
        </div>
      </section>

      {/* ---------- FAQ accordion ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <SectionHeading center eyebrow="FAQ" title="अक्सर पूछे जाने वाले सवाल" />

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={faq.question} className="panel overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={openFaq === i}
                  >
                    <span className="font-semibold text-white">{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-cyan-300 transition-transform ${
                        openFaq === i ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === i && (
                    <p className="muted border-t border-[#23232e] px-5 py-4 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Compare strip ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <div className="card-cyan rounded-2xl p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[#2a2a36] bg-black/30 p-5">
                <span className="badge badge-green">Free</span>
                <p className="mt-3 font-display text-lg font-bold text-white">पहली 2 videos बिलकुल free</p>
                <p className="muted mt-2 text-sm leading-relaxed">
                  बिना charge के platform explore करें — public gallery, community stats, latest updates और
                  पहली 2 free videos।
                </p>
              </div>

              <div className="rounded-xl border border-cyan-500/30 bg-black/30 p-5">
                <span className="badge badge-cyan">Premium</span>
                <p className="mt-3 font-display text-lg font-bold text-white">तीसरी से — सभी premium videos</p>
                <p className="muted mt-2 text-sm leading-relaxed">
                  Membership लेते ही हर locked video unlock, 4K streaming, live sessions, member chat और
                  collaboration priority।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
