// Mock membership plans (UI only — payments are demo)

export const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'forever',
    tagline: 'Platform explore करने के लिए',
    highlight: false,
    benefits: [
      'पहली 2 eligible videos free',
      'Public photo gallery access',
      'Latest updates और notifications',
      'Community statistics देखें',
    ],
    cta: 'Start Free',
  },
  {
    id: 'silver',
    name: 'Silver Member',
    price: 199,
    period: '/month',
    tagline: 'Regular viewers के लिए',
    highlight: false,
    benefits: [
      'सभी premium videos unlock',
      'HD quality streaming',
      'Watch history sync',
      'Saved videos library',
      'Priority support chat',
    ],
    cta: 'Join Silver',
  },
  {
    id: 'gold',
    name: 'Gold Member',
    price: 499,
    period: '/month',
    tagline: 'सबसे popular — Premium Creator access',
    highlight: true,
    benefits: [
      'सभी premium videos + early access',
      '4K quality streaming',
      'Exclusive live sessions',
      'Member-only chat with RK team',
      'Collaboration enquiry priority',
      'Digital membership badge',
    ],
    cta: 'Join Gold',
  },
  {
    id: 'yearly',
    name: 'Gold Yearly',
    price: 4999,
    period: '/year',
    tagline: '2 महीने free — best value',
    highlight: false,
    benefits: [
      'Gold के सभी benefits',
      'साल भर की validity',
      'Exclusive merch discount',
      'Annual supporter certificate',
    ],
    cta: 'Join Yearly',
  },
]

export const benefits = [
  {
    title: 'Premium Video Library',
    description: 'हर हफ़्ते नई premium videos, exclusives और early access।',
  },
  {
    title: 'HD & 4K Streaming',
    description: 'साफ़-सुथरी quality में videos बिना interruption देखें।',
  },
  {
    title: 'Direct Chat Access',
    description: 'Member-only chat में RK team से बात करें।',
  },
  {
    title: 'Support Social Mission',
    description: 'आपका membership RK helping India के seva काम में मदद करता है।',
  },
]

export default plans
