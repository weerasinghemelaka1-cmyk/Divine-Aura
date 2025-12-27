
import { Product } from './types';

// These serve as the baseline "Market Price" for discount comparison
export const DEFAULT_RATES = {
  angelGuidance: 1500,
  speed1Day: 1500,
  speed6Hour: 2500,
  speed2Hour: 4500
};

export const PROMO_CODES: Record<string, number> = {
  'MYSTIC20': 0.20,
  'CELESTIAL10': 0.10,
  'DIVINE50': 0.50
};

export const AURA_TIERS = [
  { name: 'Neophyte', minOrders: 0, color: '#9CA3AF' },
  { name: 'Adept', minOrders: 3, color: '#A78BFA' },
  { name: 'Oracle', minOrders: 7, color: '#D4AF37' },
  { name: 'Divine', minOrders: 15, color: '#FCD34D' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'binary-1',
    name: 'Yes or No Tarot Reading',
    price: 500,
    category: 'General',
    description: 'A direct, high-frequency answer to a single question. Get instant clarity with our professional Yes or No Tarot Reading.',
    image: 'https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Silver coins and pendulum for Binary Yes or No Tarot Reading'
  },
  {
    id: 'binary-2',
    name: 'Yes or No Tarot Reading (Percentage)',
    price: 850,
    category: 'General',
    description: 'Going beyond simple binary. We analyze the energetic momentum to provide a percentage of likely manifestation for your specific question.',
    image: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Hourglass and celestial map for Yes or No Tarot Reading with Percentage'
  },
  {
    id: 'q-1',
    name: 'One Question Tarot Reading',
    price: 1000,
    category: 'General',
    description: 'A focused deep-dive into one specific question. We pull cards for context, obstacles, and the most likely outcome of your situation.',
    image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Focused tarot cards and candle for One Question Tarot Reading'
  },
  {
    id: 'blueprint-1',
    name: 'Personalized Custom Tarot Reading',
    price: 2500,
    category: 'General',
    description: 'A fully personalized reading for complex scenarios. Get deep answers to custom inquiries tailored specifically to your current life path and spiritual vibration.',
    image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Intricate mystical diagrams for Personalized Custom Tarot Reading'
  },
  {
    id: 'love-1',
    name: 'Ex Lover Tarot Reading',
    price: 2500,
    category: 'Love',
    description: 'Will your ex return? This reading uncovers the remaining soul contracts and hidden feelings between you and a past partner.',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Mystical rose and tarot cards for Ex Lover Tarot Reading'
  },
  {
    id: 'love-2',
    name: 'Crush & Attraction Reading',
    price: 2500,
    category: 'Love',
    description: 'Does your crush feel the same? Discover hidden feelings and the potential for a new relationship through telepathic resonance and cards.',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Dreamy atmospheric portrait for Crush and Attraction Tarot Reading'
  },
  {
    id: 'love-4',
    name: 'Future Soulmate Reading',
    price: 3500,
    category: 'Love',
    description: 'Discover when your next soulmate appears. Get specific characteristics and divine timing for your next significant union.',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Candlelight and mystical symbols for Future Soulmate Tarot Reading'
  },
  {
    id: 'marriage-1',
    name: 'Marriage & Union Guidance',
    price: 4500,
    category: 'Marriage',
    description: 'Deep insights into your current marriage. Discover upcoming milestones, challenges, and the divine evolution of your sacred union.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Sacred union and wedding rings for Marriage Tarot Reading'
  },
  {
    id: 'future-1',
    name: 'Future Path Tarot Reading',
    price: 2500,
    category: 'General',
    description: 'A look into your overall future. Discover what is coming for you in the next few months across all areas of your life.',
    image: 'https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Crystal ball and starry sky for Future Path Tarot Reading'
  },
  {
    id: 'career-1',
    name: 'Career & Wealth Insight',
    price: 3000,
    category: 'Career',
    description: 'Is a promotion coming? Should you pivot careers? Find out about your professional success and monetary flow in this deep reading.',
    image: 'https://images.unsplash.com/photo-1484807352052-23338990c6c6?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Golden coins and celestial maps for Career Tarot Reading'
  },
  {
    id: 'business-1',
    name: 'Business Strategy Reading',
    price: 6500,
    category: 'Business',
    description: 'Strategic energetic analysis for scaling your operation. Find the highest revenue portals in your current business through the cards.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Compass and gold leaf representing business strategy tarot'
  },
  {
    id: 'business-2',
    name: 'New Venture Tarot Blueprint',
    price: 5000,
    category: 'Business',
    description: 'Planning to launch? This reading uncovers the optimal timing and hidden obstacles in your business plan before you invest.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Architectural blueprints for new business tarot reading'
  },
  {
    id: 'business-3',
    name: 'Visionary Idea Validation',
    price: 4000,
    category: 'Business',
    description: 'Have a burning idea? We bridge the timeline where this business exists to see its eventual impact on your destiny.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    imageAlt: 'Hands holding light for business idea validation reading'
  }
];
