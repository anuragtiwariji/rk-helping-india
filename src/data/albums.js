// Mock photo albums + images (frontend prototype)

const thumbPool = ['thumb-a', 'thumb-b', 'thumb-c', 'thumb-d', 'thumb-e', 'thumb-f']

function makeImages(albumId, count, titles) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${albumId}-img-${i + 1}`,
    title: titles[i % titles.length] + ' ' + (i + 1),
    caption: 'RK helping India — official gallery photo',
    thumb: thumbPool[(i + albumId.length) % thumbPool.length],
  }))
}

export const albums = [
  {
    id: 'al1',
    title: 'Seva & Social Work',
    description: 'Food distribution, blood donation और community drives की तस्वीरें।',
    count: 24,
    cover: 'thumb-e',
    images: makeImages('al1', 12, ['Distribution Drive', 'Volunteer Team', 'Camp Setup']),
  },
  {
    id: 'al2',
    title: 'Shoot & Behind The Scenes',
    description: 'Video shoots, studio और team के behind-the-scenes moments।',
    count: 18,
    cover: 'thumb-b',
    images: makeImages('al2', 10, ['Studio Shoot', 'Team Moment', 'Setup Day']),
  },
  {
    id: 'al3',
    title: 'Events & Collaborations',
    description: 'Stage events, brand collaborations और meet-ups की highlights।',
    count: 32,
    cover: 'thumb-a',
    images: makeImages('al3', 12, ['Stage Event', 'Collab Meet', 'Award Night']),
  },
  {
    id: 'al4',
    title: 'Travel Diaries',
    description: 'Cities, villages और road trips की travel photography।',
    count: 21,
    cover: 'thumb-c',
    images: makeImages('al4', 10, ['City Lights', 'Road Trip', 'Village Visit']),
  },
  {
    id: 'al5',
    title: 'Fan Moments',
    description: 'Fans से मुलाक़ात और autograph sessions की यादें।',
    count: 15,
    cover: 'thumb-d',
    images: makeImages('al5', 9, ['Fan Meet', 'Autograph', 'Group Photo']),
  },
  {
    id: 'al6',
    title: 'Lifestyle & Fitness',
    description: 'Daily routine, gym और healthy lifestyle की photos।',
    count: 12,
    cover: 'thumb-f',
    images: makeImages('al6', 8, ['Morning Run', 'Gym Session', 'Healthy Meal']),
  },
]

export const totalPhotos = albums.reduce((sum, a) => sum + a.count, 0)

export default albums
