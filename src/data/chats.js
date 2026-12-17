// Mock chat threads + messages (demo UI — not real messaging)

export const chatThreads = [
  {
    id: 'c1',
    name: 'Amit Sharma',
    role: 'Gold Member',
    avatarTone: 'thumb-a',
    lastSeen: '2 min ago',
    unread: 2,
    preview: 'Sir, next live session kab hoga?',
    messages: [
      { id: 'm1', from: 'them', text: 'Hello RK team! 🙏', time: '10:12 AM' },
      { id: 'm2', from: 'me', text: 'Hello Amit, welcome! How can we help?', time: '10:14 AM' },
      { id: 'm3', from: 'them', text: 'Sir, next live session kab hoga?', time: '10:15 AM' },
      { id: 'm4', from: 'them', text: 'Gold members ke liye early link milega na?', time: '10:15 AM' },
    ],
  },
  {
    id: 'c2',
    name: 'Priya Verma',
    role: 'Silver Member',
    avatarTone: 'thumb-b',
    lastSeen: '18 min ago',
    unread: 0,
    preview: 'Thank you for the scholarship guide!',
    messages: [
      { id: 'm1', from: 'them', text: 'Thank you for the scholarship guide!', time: 'Yesterday' },
      { id: 'm2', from: 'me', text: 'Welcome Priya! Keep learning 💛', time: 'Yesterday' },
    ],
  },
  {
    id: 'c3',
    name: 'Sneha Iyer',
    role: 'Gold Member',
    avatarTone: 'thumb-d',
    lastSeen: '1 hr ago',
    unread: 1,
    preview: 'Collaboration proposal bhej diya hai email pe.',
    messages: [
      { id: 'm1', from: 'them', text: 'Collaboration proposal bhej diya hai email pe.', time: '9:40 AM' },
      { id: 'm2', from: 'me', text: 'Team review kar rahi hai, jaldi reply karenge.', time: '9:52 AM' },
      { id: 'm3', from: 'them', text: 'Sure, dhanyavaad! 🙏', time: '9:55 AM' },
    ],
  },
  {
    id: 'c4',
    name: 'Rahul Kumar',
    role: 'Free User',
    avatarTone: 'thumb-c',
    lastSeen: '3 hrs ago',
    unlockPrompt: true,
    preview: '3rd video kaise unlock karein?',
    messages: [
      { id: 'm1', from: 'them', text: '3rd video kaise unlock karein?', time: '8:05 AM' },
    ],
  },
  {
    id: 'c5',
    name: 'Anjali Singh',
    role: 'Gold Yearly',
    avatarTone: 'thumb-f',
    lastSeen: 'Yesterday',
    unread: 0,
    preview: 'Merch discount code mil gaya, thanks!',
    messages: [
      { id: 'm1', from: 'me', text: 'Here is your supporter discount code: RKSAVE20', time: 'Yesterday' },
      { id: 'm2', from: 'them', text: 'Merch discount code mil gaya, thanks!', time: 'Yesterday' },
    ],
  },
]

export default chatThreads
