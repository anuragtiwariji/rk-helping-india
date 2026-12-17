// Mock video data for RK helping India (frontend prototype — no backend)
// Access rule demo: first 2 eligible videos are FREE, rest require PREMIUM.

export const VIDEO_CATEGORIES = [
  'All',
  'Motivation',
  'Education',
  'Vlogs',
  'Social Work',
  'Health Tips',
  'Interviews',
]

const raw = [
  {
    id: 'v1',
    title: 'RK की नई शुरुआत — Platform Launch Special',
    description:
      'RK helping India platform के launch के पीछे की कहानी, और followers के लिए खास तोहफ़ा। पहली free video — सभी के लिए उपलब्ध।',
    category: 'Motivation',
    duration: '12:45',
    views: 184200,
    likes: 12400,
    date: '2026-11-28',
    featured: true,
    isPremium: false,
    freeSlot: 1,
    thumb: 'thumb-a',
  },
  {
    id: 'v2',
    title: 'गाँव से शहर तक — संघर्ष की असली कहानी',
    description:
      'RK के childhood और पहली job तक का सफ़र। यह दूसरी और आख़िरी free video है, इसके बाद premium access ज़रूरी है।',
    category: 'Motivation',
    duration: '18:02',
    views: 156700,
    likes: 9800,
    date: '2026-11-22',
    featured: true,
    isPremium: false,
    freeSlot: 2,
    thumb: 'thumb-f',
  },
  {
    id: 'v3',
    title: 'Exam Preparation Strategy 2027 — Complete Roadmap',
    description:
      'Students के लिए complete preparation strategy, time-table और revision tips. Premium members के लिए उपलब्ध।',
    category: 'Education',
    duration: '24:30',
    views: 98400,
    likes: 7600,
    date: '2026-12-05',
    featured: true,
    isPremium: true,
    thumb: 'thumb-c',
  },
  {
    id: 'v4',
    title: 'Seva Mission — Village Food Distribution Drive',
    description:
      'RK helping India team के साथ मिलकर गाँव में food distribution drive का पूरा coverage।',
    category: 'Social Work',
    duration: '16:18',
    views: 132500,
    likes: 15200,
    date: '2026-12-01',
    featured: true,
    isPremium: true,
    thumb: 'thumb-e',
  },
  {
    id: 'v5',
    title: 'Daily Vlog #42 — Shoot Day Behind The Scenes',
    description:
      'Shoot के दिन की पूरी कहानी — team, setup और मस्ती।',
    category: 'Vlogs',
    duration: '21:07',
    views: 76400,
    likes: 5400,
    date: '2026-11-30',
    featured: false,
    isPremium: true,
    thumb: 'thumb-b',
  },
  {
    id: 'v6',
    title: 'Doctor Sehat Talk — सर्दियों में सेहत के 10 नियम',
    description:
      'सर्दियों में immunity बढ़ाने के लिए expert doctor के साथ खास बातचीत।',
    category: 'Health Tips',
    duration: '19:44',
    views: 64300,
    likes: 4900,
    date: '2026-11-26',
    featured: false,
    isPremium: true,
    thumb: 'thumb-c',
  },
  {
    id: 'v7',
    title: 'Exclusive Interview — Self Made Entrepreneur',
    description:
      'एक self-made entrepreneur से business, failure और comeback पर खास interview।',
    category: 'Interviews',
    duration: '32:15',
    views: 88900,
    likes: 6700,
    date: '2026-11-19',
    featured: false,
    isPremium: true,
    thumb: 'thumb-d',
  },
  {
    id: 'v8',
    title: 'Motivation Monday — हार मत मानो, यह Story देखो',
    description:
      'आख़िरी समय में मेहनत करके मुकाम हासिल करने वालों की सच्ची कहानियाँ।',
    category: 'Motivation',
    duration: '14:52',
    views: 112000,
    likes: 9100,
    date: '2026-11-16',
    featured: false,
    isPremium: true,
    thumb: 'thumb-a',
  },
  {
    id: 'v9',
    title: 'Free Scholarship Guide — सरकारी योजनाओं की पूरी लिस्ट',
    description:
      'Students और parents के लिए scholarships और सरकारी योजनाओं की step-by-step guide।',
    category: 'Education',
    duration: '27:11',
    views: 145600,
    likes: 11800,
    date: '2026-11-12',
    featured: false,
    isPremium: true,
    thumb: 'thumb-e',
  },
  {
    id: 'v10',
    title: 'Daily Vlog #41 — Delhi Travel Diaries',
    description:
      'Delhi की सड़कों, food और fans से मुलाक़ात का पूरा vlog।',
    category: 'Vlogs',
    duration: '23:39',
    views: 58200,
    likes: 4100,
    date: '2026-11-08',
    featured: false,
    isPremium: true,
    thumb: 'thumb-b',
  },
  {
    id: 'v11',
    title: 'Blood Donation Camp Highlights — RK Team',
    description:
      'शहर के बीचों-बीच चलाया गया blood donation camp, लोगों के जज़्बात और numbers।',
    category: 'Social Work',
    duration: '11:26',
    views: 71800,
    likes: 8300,
    date: '2026-11-04',
    featured: false,
    isPremium: true,
    thumb: 'thumb-f',
  },
  {
    id: 'v12',
    title: 'Yoga For Beginners — 15 Minute Morning Routine',
    description:
      'सुबह की 15 मिनट की simple yoga routine, घर बैठे करें।',
    category: 'Health Tips',
    duration: '15:00',
    views: 66700,
    likes: 5200,
    date: '2026-10-30',
    featured: false,
    isPremium: true,
    thumb: 'thumb-c',
  },
]

export const videos = raw.map((v) => ({
  ...v,
  thumbnail: `/images/video-${v.id}.jpg`,
  premiumLabel: v.isPremium ? 'Premium' : 'Free',
}))

export const featuredVideos = videos.filter((v) => v.featured)
export const latestVideos = [...videos].sort((a, b) => new Date(b.date) - new Date(a.date))
export const freeVideos = videos.filter((v) => !v.isPremium)
export const premiumVideos = videos.filter((v) => v.isPremium)

export const videoStats = {
  total: videos.length,
  free: freeVideos.length,
  premium: premiumVideos.length,
  totalViews: videos.reduce((sum, v) => sum + v.views, 0),
}

export default videos
