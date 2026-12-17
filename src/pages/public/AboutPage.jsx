import { Link } from 'react-router-dom'
import { ArrowRight, Crown, Mail, Sparkles, Target, Telescope } from 'lucide-react'

import PageHeader from '../../components/common/PageHeader'
import SectionHeading from '../../components/common/SectionHeading'
import StatCard from '../../components/common/StatCard'
import { communityStats, influencer, milestones } from '../../data/site'

export default function AboutPage() {
  return (
    <div className="page-body">
      <PageHeader
        eyebrow="About RK"
        title={`${influencer.fullName} — ${influencer.brand}`}
        subtitle={influencer.tagline}
      />

      {/* ---------- Bio + Mission + Vision ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <div className="panel p-6 sm:p-8">
            <span className="eyebrow mb-3">पूरी कहानी</span>
            <p className="muted text-[1rem] leading-relaxed">{influencer.bio}</p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="card card-cyan p-6 sm:p-7">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.05] text-cyan-300 ring-1 ring-cyan-500/30">
                <Target size={22} />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">Our Mission</h3>
              <div className="cyan-divider my-4" />
              <p className="muted leading-relaxed">{influencer.mission}</p>
            </div>

            <div className="card card-cyan p-6 sm:p-7">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.05] text-cyan-300 ring-1 ring-cyan-500/30">
                <Telescope size={22} />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">Our Vision</h3>
              <div className="cyan-divider my-4" />
              <p className="muted leading-relaxed">{influencer.vision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Journey timeline ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <SectionHeading
            eyebrow="Journey"
            title="RK का सफ़र — milestone by milestone"
            subtitle="एक छोटे गाँव से शुरू होकर करोड़ों तक पहुँचने वाली कहानी।"
          />

          <div className="panel p-6 sm:p-8">
            <ol className="relative space-y-8 pl-2 sm:pl-4">
              {milestones.map((milestone, i) => (
                <li
                  key={milestone.year}
                  className={`relative anim-fade-up border-l border-[#2a2a36] pb-8 pl-8 last:border-transparent last:pb-0 delay-${Math.min(
                    i + 1,
                    4
                  )}`}
                >
                  <span className="absolute top-1.5 -left-[7px] h-3 w-3 rounded-full bg-cyan-500 ring-4 ring-[rgba(34, 211, 238,0.14)]" />
                  <span className="font-display text-lg font-bold text-cyan-300">{milestone.year}</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">{milestone.title}</h3>
                  <p className="muted mt-1.5 max-w-2xl text-sm leading-relaxed">{milestone.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Social media presence ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <SectionHeading
            eyebrow="Social Media"
            title="हर platform पर RK"
            subtitle="YouTube से ShareChat तक — community हर जगह मौजूद है।"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {influencer.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="card card-hover flex items-center justify-between gap-4 p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                    style={{ background: `${social.color}22`, color: social.color }}
                  >
                    <Sparkles size={18} />
                  </span>
                  <div>
                    <p className="font-semibold text-white">{social.platform}</p>
                    <p className="muted text-sm">{social.handle}</p>
                  </div>
                </div>
                <span className="badge badge-cyan">{social.followers}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Stats row ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {communityStats.map((stat, i) => (
              <StatCard key={stat.label} label={stat.label} value={stat.display} hint={i === 2 ? 'और बढ़ रहा है' : undefined} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section border-t border-[#1c1c26] bg-grid">
        <div className="container-x flex flex-col items-center gap-5 text-center">
          <span className="eyebrow mb-1">Join the movement</span>
          <h2 className="h-title max-w-2xl text-3xl sm:text-4xl">
            अब बारी <span className="grad-text">आपकी</span> है
          </h2>
          <p className="muted max-w-xl leading-relaxed">
            Premium membership लेकर सभी videos unlock करें, या RK team के साथ collaboration की बात करें।
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/membership" className="btn btn-cyan btn-lg">
              <Crown size={17} /> Membership देखें
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg">
              <Mail size={17} /> संपर्क करें <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
