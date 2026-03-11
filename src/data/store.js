// ─── USERS & AUTH ────────────────────────────────────────────────────────────
export const USERS = [
  { id: 'u1', name: 'Alex Morley',        email: 'alex@avorria.com',               role: 'owner',   avatar: 'AM', password: 'demo123',   title: 'Founder & CEO' },
  { id: 'u2', name: 'Priya Sharma',       email: 'priya@avorria.com',              role: 'manager', avatar: 'PS', password: 'demo123',   title: 'Senior Social Strategist' },
  { id: 'u3', name: "James O'Brien",      email: 'james@avorria.com',              role: 'creator', avatar: 'JO', password: 'demo123',   title: 'Content Creator' },
  { id: 'u4', name: 'Luminary Portal',    email: 'portal@luminaryskincare.com',    role: 'client',  avatar: 'LS', password: 'client123', title: 'Client Portal', clientId: 'c1' },
]

export const ROLES = {
  owner:   { label: 'Owner',   color: '#C8A97E', permissions: ['all'] },
  manager: { label: 'Manager', color: '#8B9DC3', permissions: ['clients','content','calendar','analytics','settings:branding'] },
  creator: { label: 'Creator', color: '#6B8F6E', permissions: ['content','calendar'] },
  client:  { label: 'Client',  color: '#E07B54', permissions: ['portal'] },
}

export const hasPermission = (user, perm) => {
  if (!user) return false
  const perms = ROLES[user.role]?.permissions || []
  return perms.includes('all') || perms.includes(perm) || perms.some(p => perm.startsWith(p))
}

// ─── CLIENTS ─────────────────────────────────────────────────────────────────
export const CLIENTS = [
  {
    id: 'c1', name: 'Luminary Skincare', industry: 'Beauty & Wellness',
    color: '#C8A97E', avatar: 'LS', website: 'luminaryskincare.com',
    contactName: 'Sophia Chen', contactEmail: 'sophia@luminaryskincare.com',
    platforms: ['instagram','facebook','linkedin'],
    brandVoice: 'Luxurious, empowering, science-backed. Speak to educated women 28–45 who care about clean beauty. Tone: warm authority. Never use slang. Always aspirational.',
    brandColors: ['#C8A97E','#F5EDE0','#2A1F14'],
    plan: 'Growth', monthlyBudget: 3500, startDate: '2024-03-01',
    postsThisMonth: 18, scheduledPosts: 7, engagementRate: 4.2, reach: 28400, impressions: 94200,
    followers: { instagram: 12400, facebook: 5800, linkedin: 2100 },
    goals: ['Increase follower count by 20%','Drive traffic to new serum launch','Build email list via lead magnets'],
    notes: 'Launching Vitamin C serum Q1. Preferred posting times: 9am and 7pm. Avoid posting on Sundays.',
  },
  {
    id: 'c2', name: 'Verdant Coffee Co.', industry: 'Food & Beverage',
    color: '#6B8F6E', avatar: 'VC', website: 'verdantcoffee.co',
    contactName: 'Marcus Webb', contactEmail: 'marcus@verdantcoffee.co',
    platforms: ['instagram','facebook'],
    brandVoice: "Warm, artisan, community-focused. Celebrate the ritual of coffee and the people who grow it. Conversational, never corporate. Use 'we' not 'I'.",
    brandColors: ['#6B8F6E','#F2E8D9','#1A2518'],
    plan: 'Starter', monthlyBudget: 1800, startDate: '2024-07-01',
    postsThisMonth: 22, scheduledPosts: 4, engagementRate: 6.8, reach: 14200, impressions: 42800,
    followers: { instagram: 8900, facebook: 3200, linkedin: 0 },
    goals: ['Build local community presence','Promote Saturday tastings','Grow Instagram to 10k'],
    notes: 'Owner Marcus prefers to approve all posts before publishing. Allow 24h for approval.',
  },
  {
    id: 'c3', name: 'Halcyon Interiors', industry: 'Home & Design',
    color: '#8B9DC3', avatar: 'HI', website: 'halcyoninteriors.co',
    contactName: 'Eloise Ramsey', contactEmail: 'e.ramsey@halcyoninteriors.co',
    platforms: ['instagram','linkedin'],
    brandVoice: 'Elevated, aspirational, detail-obsessed. Inspire design professionals and discerning homeowners. Editorial voice — think Architectural Digest meets Monocle.',
    brandColors: ['#8B9DC3','#EFF1F5','#1C2230'],
    plan: 'Growth', monthlyBudget: 2800, startDate: '2023-11-01',
    postsThisMonth: 12, scheduledPosts: 9, engagementRate: 3.1, reach: 19600, impressions: 68400,
    followers: { instagram: 9200, facebook: 0, linkedin: 4400 },
    goals: ['Position as thought-leader in luxury interiors','Generate inbound inquiries from LinkedIn','Showcase project portfolio quarterly'],
    notes: 'High-quality imagery only. All images must be approved by Eloise. No stock photography.',
  },
  {
    id: 'c4', name: 'Stride Athletics', industry: 'Sports & Fitness',
    color: '#E07B54', avatar: 'SA', website: 'strideathletics.com',
    contactName: 'Jordan Blake', contactEmail: 'jordan@strideathletics.com',
    platforms: ['instagram','facebook','linkedin'],
    brandVoice: 'Energetic, motivational, inclusive. Push limits but celebrate every level of athlete. Short punchy copy. Use power verbs. Hashtag-forward on Instagram.',
    brandColors: ['#E07B54','#FFF3EE','#1A0D08'],
    plan: 'Pro', monthlyBudget: 5200, startDate: '2024-01-01',
    postsThisMonth: 31, scheduledPosts: 12, engagementRate: 7.4, reach: 52000, impressions: 188000,
    followers: { instagram: 24600, facebook: 9800, linkedin: 3100 },
    goals: ['Launch ambassador programme','Drive app downloads','Grow LinkedIn B2B presence for partnerships'],
    notes: 'Very active client — daily check-ins expected. Real-time content during events preferred.',
  },
]

// ─── PLATFORMS ───────────────────────────────────────────────────────────────
export const PLATFORMS = {
  instagram: { label: 'Instagram', color: '#E1306C', icon: '📸', charLimit: 2200 },
  facebook:  { label: 'Facebook',  color: '#1877F2', icon: '👍', charLimit: 63206 },
  linkedin:  { label: 'LinkedIn',  color: '#0A66C2', icon: '💼', charLimit: 3000 },
}

// ─── CONTENT TYPES ───────────────────────────────────────────────────────────
export const CONTENT_TYPES = ['Feed Post','Story','Carousel','Reel Caption','LinkedIn Article','Campaign Brief','Ad Copy','Newsletter Excerpt']

// ─── POSTS ───────────────────────────────────────────────────────────────────
export const INITIAL_POSTS = [
  { id: 'p1',  clientId:'c1', platform:'instagram', date:'2026-03-10', time:'09:00', status:'scheduled', content:'Introducing our new Vitamin C serum — 12 weeks to visibly brighter skin. Your glow era starts now. ✨ #CleanBeauty #LuminarySkincare #GlowUp', type:'Feed Post', assignedTo:'u3' },
  { id: 'p2',  clientId:'c2', platform:'facebook',  date:'2026-03-10', time:'11:00', status:'published',  content:'Our Ethiopia Yirgacheffe just landed. Single origin. Honey processed. Tasting notes of jasmine and stone fruit. Come in and try a pour-over this week. ☕', type:'Feed Post', assignedTo:'u2' },
  { id: 'p3',  clientId:'c4', platform:'instagram', date:'2026-03-11', time:'07:00', status:'scheduled',  content:"5am club reporting in 🙋 Your next PR isn't in the gym — it's in the decision you make before you get there. #StrideAthletics #MindsetFirst #RunYourWorld", type:'Feed Post', assignedTo:'u3' },
  { id: 'p4',  clientId:'c3', platform:'linkedin',  date:'2026-03-11', time:'10:00', status:'draft',      content:"The most overlooked element in interior design? Negative space. Here's why restraint is the ultimate luxury — and how to apply it in your next project.", type:'LinkedIn Article', assignedTo:'u2' },
  { id: 'p5',  clientId:'c1', platform:'facebook',  date:'2026-03-12', time:'12:00', status:'scheduled',  content:'Q: Can retinol and Vitamin C be used together? A: Our dermatologist-formulated products are designed to work in harmony. Here\'s the science. 👇', type:'Feed Post', assignedTo:'u3' },
  { id: 'p6',  clientId:'c4', platform:'linkedin',  date:'2026-03-13', time:'09:00', status:'review',     content:'3 habits elite athletes swear by that have nothing to do with training. Thread 🧵', type:'LinkedIn Article', assignedTo:'u2' },
  { id: 'p7',  clientId:'c2', platform:'instagram', date:'2026-03-14', time:'08:00', status:'scheduled',  content:'Weekends are for slow mornings and slower pour-overs. 🌿 What\'s in your cup this Saturday? #VerdantCoffee #WeekendVibes #CoffeeCommunity', type:'Feed Post', assignedTo:'u3' },
  { id: 'p8',  clientId:'c3', platform:'instagram', date:'2026-03-15', time:'13:00', status:'scheduled',  content:'Before & after: A Brooklyn loft transformation. Swipe to see how we turned raw concrete into a sanctuary of calm. 🏠 #HalcyonInteriors #InteriorDesign', type:'Carousel', assignedTo:'u3' },
  { id: 'p9',  clientId:'c4', platform:'instagram', date:'2026-03-09', time:'06:30', status:'published',  content:'Race day. 6am. You showed up. That\'s already a win. 🏃 #StrideAthletics', type:'Feed Post', assignedTo:'u3' },
  { id: 'p10', clientId:'c1', platform:'linkedin',  date:'2026-03-13', time:'11:00', status:'scheduled',  content:"Clean beauty isn't a trend — it's a standard. Here's how Luminary is raising the bar for ingredient transparency in the skincare industry.", type:'LinkedIn Article', assignedTo:'u2' },
]

// ─── AGENCY BRANDING ─────────────────────────────────────────────────────────
export const DEFAULT_BRANDING = {
  agencyName: 'Avorria',
  tagline: 'Social Studio',
  accentColor: '#C8A97E',
  logoText: 'A',
}

// ─── PLANS ───────────────────────────────────────────────────────────────────
export const PLANS = {
  Starter: { label: 'Starter', color: '#6B8F6E', postsPerMonth: 15, platforms: 2, price: 599 },
  Growth:  { label: 'Growth',  color: '#8B9DC3', postsPerMonth: 30, platforms: 3, price: 1299 },
  Pro:     { label: 'Pro',     color: '#C8A97E', postsPerMonth: 60, platforms: 3, price: 2499 },
}
