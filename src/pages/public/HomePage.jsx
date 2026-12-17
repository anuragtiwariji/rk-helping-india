import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clapperboard,
  Crown,
  HeartHandshake,
  Images,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Play,
  Timer,
  Users,
} from 'lucide-react'

import Logo from '../../components/common/Logo'
import SectionHeading from '../../components/common/SectionHeading'
import StatCard from '../../components/common/StatCard'
import VideoCard from '../../components/common/VideoCard'
import { useData } from '../../context/DataContext'
import { albums } from '../../data/albums'
import { plans } from '../../data/plans'
import { communityStats, contactInfo, influencer } from '../../data/site'
import { featuredVideos, latestVideos } from '../../data/videos'

const statIcons = [Users, Clapperboard, Timer, MapPin, HeartHandshake, Megaphone]

export default function HomePage() {
  const { settings } = useData()

  // settings.heroTitle → "Content जो प्रेरित करे। सेवा जो बदलाव लाए।" — last line gets the cyan gradient
  const heroLines = String(settings?.heroTitle || influencer.tagline)
    .split('।')
    .map((line) => line.trim())
    .filter(Boolean)

  const followersStat = communityStats.find((s) => s.label === 'Followers')
  const villageStat = communityStats.find((s) => s.label === 'Villages Reached')

  const quickFacts = [
    { label: 'Experience', value: influencer.experience },
    { label: 'Followers', value: followersStat ? followersStat.display : '4.6M+' },
    { label: 'Villages', value: villageStat ? villageStat.display : '200+' },
  ]

  const promoPlans = plans.filter((p) => p.id !== 'free')

  return (
    <div className="page-body">
      {/* ---------- 1. Premium hero ---------- */}
      <header className="relative overflow-hidden bg-grid">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(34, 211, 238,.30), transparent 70%)' }}
        />

        <div className="container-x relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:py-28">
          <div className="anim-fade-up">
            <span className="eyebrow mb-4">RK helping India · Premium Creator</span>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="badge badge-cyan">Premium Creator</span>
              <span className="text-sm font-semibold text-white">{influencer.fullName}</span>
              <span className="muted text-sm">· {influencer.brand}</span>
            </div>

            <h1 className="h-title text-4xl sm:text-5xl lg:text-6xl">
              {heroLines.map((line, i) => (
                <span key={i} className={`block ${i === heroLines.length - 1 ? 'grad-text' : ''}`}>
                  {line}।
                </span>
              ))}
            </h1>

            <p className="muted mt-5 max-w-xl text-[1.02rem] leading-relaxed">{settings?.heroSubtitle}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/videos" className="btn btn-cyan btn-lg">
                <Play size={18} /> Explore Videos
              </Link>
              <Link to="/membership" className="btn btn-outline btn-lg">
                <Crown size={18} /> Join Membership
              </Link>
            </div>

            <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-cyan-200">
              <Play size={14} /> पहली 2 videos बिलकुल free — तीसरी से premium
            </p>
          </div>

          {/* cyan ring + floating logo decoration */}
          <div className="anim-fade-in delay-2 relative mx-auto w-fit">
            <div
              className="anim-float glow-cyan relative grid h-56 w-56 place-items-center rounded-full border border-cyan-500/40 sm:h-72 sm:w-72"
              style={{
                background: 'radial-gradient(circle at 50% 30%, rgba(34, 211, 238,.18), rgba(7,7,10,.92) 72%)',
              }}
            >
              <div className="flex flex-col items-center gap-3">
                <Logo size={104} showText={false} />
                <span className="text-[0.62rem] font-bold tracking-[0.3em] text-cyan-300 uppercase">
                  Premium Creator
                </span>
              </div>
            </div>

            <span className="anim-float delay-1 badge badge-cyan absolute -left-4 top-10 shadow-xl sm:-left-12">
              {communityStats[0].display} Followers
            </span>
            <span className="anim-float delay-3 badge badge-muted absolute -right-3 bottom-14 shadow-xl sm:-right-10">
              {villageStat ? villageStat.display : '200+'} Villages
            </span>
          </div>
        </div>
      </header>

      {/* ---------- 2. Community statistics strip ---------- */}
      <section className="border-y border-[#1c1c26] bg-ink-900 py-10">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {communityStats.map((stat, i) => (
              <StatCard
                key={stat.label}
                icon={statIcons[i]}
                label={stat.label}
                value={stat.display}
                hint={i === 0 ? 'सभी platforms मिलाकर' : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 3. Influencer introduction ---------- */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="anim-fade-up relative mx-auto w-full max-w-md">
            <div className="thumb thumb-a relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#23232e]">
              <div className="absolute inset-0 grid place-items-center">
                <span className="anim-float grad-text font-display text-[7rem] leading-none font-bold">RK</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 to-transparent p-5">
                <span className="font-display font-bold text-white">{influencer.fullName}</span>
                <span className="badge badge-cyan">Premium Creator</span>
              </div>
            </div>
            <span className="anim-float delay-2 badge badge-muted absolute -right-2 top-6 shadow-xl sm:-right-6">
              {influencer.experience} Experience
            </span>
          </div>

          <div>
            <span className="eyebrow mb-3">About RK</span>
            <h2 className="h-title text-3xl sm:text-4xl">{influencer.tagline}</h2>
            <div className="cyan-divider my-5" />
            <p className="muted line-clamp-6 text-[0.98rem] leading-relaxed">{influencer.bio}</p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="rounded-xl border border-[#23232e] bg-white/[0.03] px-4 py-3">
                  <p className="font-display text-lg font-bold text-cyan-300">{fact.value}</p>
                  <p className="mt-1 text-[0.7rem] font-semibold tracking-wider text-[#8b8b9c] uppercase">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/about" className="btn btn-ghost">
                पूरी कहानी पढ़ें <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {influencer.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#2a2a36] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#c9c9d4] transition hover:border-cyan-500/60 hover:bg-[rgba(34, 211, 238,.12)] hover:text-cyan-200"
                >
                  {social.platform} <span className="text-cyan-300">· {social.followers}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 4. Featured videos ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <SectionHeading
            eyebrow="Featured"
            title="खास videos जो आपने miss नहीं किए"
            subtitle="RK की सबसे ज़्यादा पसंद की गई videos — पहली 2 free, बाकी premium।"
            action={
              <Link to="/videos" className="btn btn-outline btn-sm">
                सभी videos देखें <ArrowRight size={15} />
              </Link>
            }
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 5. Latest videos ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <SectionHeading
            eyebrow="Latest"
            title="नई videos"
            subtitle="हर हफ़्ते fresh content — अभी scroll करके देखें।"
            action={
              <Link to="/videos" className="btn btn-ghost btn-sm">
                सब देखें <ArrowRight size={15} />
              </Link>
            }
          />

          <div className="scroll-x no-scrollbar flex gap-5 pb-4">
            {latestVideos.slice(0, 6).map((video) => (
              <div key={video.id} className="w-[275px] shrink-0 sm:w-[310px]">
                <VideoCard video={video} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 6. Membership promotion ---------- */}
      <section className="section-sm">
        <div className="container-x">
          <div className="card-cyan glow-cyan relative overflow-hidden rounded-2xl p-7 sm:p-10">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-70 blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(34, 211, 238,.30), transparent 70%)' }}
            />

            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <span className="eyebrow mb-3">Premium Membership</span>
                <h2 className="h-title text-3xl sm:text-4xl">
                  सबसे <span className="grad-text">popular membership</span> — अभी join करें
                </h2>
                <p className="muted mt-4 max-w-lg leading-relaxed">
                  पहली 2 videos बिलकुल free — तीसरी से premium. Membership लेते ही सभी locked videos unlock,
                  HD/4K quality, live sessions और member-only chat मिलेगा।
                </p>
                <Link to="/membership" className="btn btn-cyan mt-6">
                  <Crown size={17} /> Plans देखें
                </Link>
              </div>

              <div className="grid gap-3">
                {promoPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="flex items-center justify-between gap-4 rounded-xl border border-cyan-500/25 bg-black/40 px-5 py-4"
                  >
                    <div>
                      <p className="font-display font-bold text-white">{plan.name}</p>
                      <p className="muted mt-0.5 text-xs">{plan.tagline}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-xl font-bold text-cyan-200">
                        ₹{plan.price.toLocaleString('en-IN')}
                      </p>
                      <p className="muted text-[0.7rem]">{plan.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 7. Photo gallery teaser ---------- */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Gallery"
            title="Photo albums"
            subtitle="Seva drives, shoots, events और travel — कुछ खास पल, camera में क़ैद।"
            action={
              <Link to="/photos" className="btn btn-outline btn-sm">
                <Images size={15} /> सभी photos
              </Link>
            }
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {albums.slice(0, 6).map((album) => (
              <Link key={album.id} to="/photos" className="card card-hover group block overflow-hidden">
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
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 8. Contact & collaboration CTA ---------- */}
      <section className="section border-t border-[#1c1c26] bg-dots">
        <div className="container-x text-center">
          <span className="eyebrow mb-4">Collaboration</span>
          <h2 className="h-title mx-auto max-w-2xl text-3xl sm:text-5xl">
            साथ मिलकर कुछ <span className="grad-text">बड़ा करें
            </span>
          </h2>
          <p className="muted mx-auto mt-4 max-w-xl leading-relaxed">
            Brand collaboration, sponsorship या social drive — RK helping India team के साथ मिलकर काम करने
            के लिए आज ही बात करें।
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn btn-cyan btn-lg">
              <Mail size={17} /> Collaboration करें
            </Link>
            <a
              href={`https://wa.me/${contactInfo.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-lg"
            >
              <MessageCircle size={17} /> WhatsApp पर बात करें
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
