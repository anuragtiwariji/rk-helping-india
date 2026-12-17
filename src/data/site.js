// Site-wide content: influencer profile, stats, socials, admin settings & SEO (demo)

export const influencer = {
  name: 'RK',
  fullName: 'Rahul Kumar',
  brand: 'RK helping India',
  tagline: 'Content जो प्रेरित करे, सेवा जो बदलाव लाए।',
  bio: 'RK एक Indian content creator और social worker हैं जो पिछले 8 सालों से education, motivation और community सेवा के लिए काम कर रहे हैं। उनके channel पर 25 लाख से ज़्यादा followers हैं और उनकी team ने अब तक 200+ गाँवों में social drives चलाई हैं।',
  mission: 'हर भारतीय को free education content, भरोसेमंद information और एक positive digital community उपलब्ध कराना — बिना किसी भेदभाव के।',
  vision: '2030 तक RK helping India को भारत का सबसे भरोसेमंद creator-led community platform बनाना, जहाँ content और सेवा साथ-साथ चलें।',
  experience: '8+ Years',
  socials: [
    { platform: 'YouTube', handle: '@RKhelplingIndia', followers: '2.5M', url: 'https://youtube.com', color: '#ff0033' },
    { platform: 'Instagram', handle: '@rk.helping.india', followers: '840K', url: 'https://instagram.com', color: '#e1306c' },
    { platform: 'Facebook', handle: 'RKhelplingIndia', followers: '620K', url: 'https://facebook.com', color: '#1877f2' },
    { platform: 'X / Twitter', handle: '@rkhelpingindia', followers: '210K', url: 'https://x.com', color: '#c9c9d4' },
    { platform: 'ShareChat', handle: '@rkhelpingindia', followers: '430K', url: 'https://sharechat.com', color: '#ff5722' },
  ],
}

export const communityStats = [
  { label: 'Followers', value: 4600000, suffix: '+', display: '4.6M+' },
  { label: 'Videos Published', value: 640, suffix: '+', display: '640+' },
  { label: 'Hours Watched', value: 12000000, suffix: '+', display: '12M+' },
  { label: 'Villages Reached', value: 200, suffix: '+', display: '200+' },
  { label: 'Community Members', value: 12480, suffix: '', display: '12,480' },
  { label: 'Social Drives', value: 350, suffix: '+', display: '350+' },
]

export const milestones = [
  { year: '2018', title: 'शुरुआत', text: 'पहली video upload, 1K followers के साथ journey की शुरुआत।' },
  { year: '2020', title: '100K Family', text: 'Education content से 1 लाख की community बनी।' },
  { year: '2022', title: 'Seva Mission', text: 'पहली बड़ी social drive — 50+ गाँवों तक पहुँच।' },
  { year: '2024', title: '2.5M Subscribers', text: 'Channel ने 25 लाख subscribers का milestone पार किया।' },
  { year: '2026', title: 'RK helping India Platform', text: 'Premium creator platform launch — website + user + admin panels।' },
]

export const contactInfo = {
  email: 'hello@rkhelpingindia.com',
  collabEmail: 'collab@rkhelpingindia.com',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  address: 'New Delhi, India',
  hours: 'Mon – Sat, 10:00 AM – 7:00 PM IST',
}

export const defaultSettings = {
  siteName: 'RK helping India',
  tagline: 'Premium Creator Platform',
  heroTitle: 'Content जो प्रेरित करे। सेवा जो बदलाव लाए।',
  heroSubtitle:
    'RK helping India पर देखें exclusive videos, photo galleries और जुड़ें premium membership community के साथ।',
  maintenanceMode: false,
  registrationOpen: true,
  chatEnabled: true,
  primaryColor: '#22d3ee',
  footerNote: '© 2026 RK helping India. All rights reserved.',
}

export const defaultSeo = {
  pageTitle: 'RK helping India | Premium Creator Platform',
  metaDescription:
    'RK helping India — official premium platform. Free & premium videos, photo gallery, membership और collaboration।',
  keywords: 'RK helping India, RK helping India videos, premium creator, Indian influencer, RK seva',
  ogTitle: 'RK helping India — Premium Creator Platform',
  ogImage: '/images/logo.png',
  canonicalUrl: 'https://rkhelpingindia.com',
  robots: 'index, follow',
  googleAnalyticsId: 'G-XXXXXXXXXX',
}

export default influencer
