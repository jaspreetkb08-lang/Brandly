export const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_102305_3a7cab3b-7a86-46e8-a0f9-6937f035b087.mp4';

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Capabilities' },
  { id: 'work', label: 'Work' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' },
  { id: 'help', label: 'Help' },
] as const;

export const BRAND_CLIENTS = [
  { name: 'Frame Blox', icon: 'frame', sector: 'Design Tooling' },
  { name: 'North Peak', icon: 'peak', sector: 'Outdoor Tech' },
  { name: 'Luma Works', icon: 'luma', sector: 'Spatial Audio' },
  { name: 'Studio Arc', icon: 'arc', sector: 'Architecture' },
  { name: 'Pixel & Co', icon: 'pixel', sector: 'Creative Cloud' },
  { name: 'Boldmark', icon: 'bold', sector: 'Publishing' },
] as const;

export type BrandIconType = (typeof BRAND_CLIENTS)[number]['icon'];

export const STUDIO_METRICS = [
  { value: '50+', label: 'Brands Launched', detail: 'Across 12 industries' },
  { value: '5+ yrs', label: 'Independent Craft', detail: 'Zero agency bloat' },
  { value: '94%', label: 'Client Retention', detail: 'Multi-phase partners' },
  { value: '3.2x', label: 'Avg. Lift', detail: 'Post-rebrand conversion' },
] as const;

export const CAPABILITIES = [
  {
    id: 'strategy',
    index: '01',
    title: 'Brand Strategy',
    tagline: 'Sharp positioning before a single pixel is drawn.',
    timeline: '2–3 weeks',
    outcome: 'Category clarity & narrative alignment',
    description:
      'We audit your competitive landscape, sharpen your voice, and build a positioning blueprint that unites product, sales, and founders around one unmistakable point of view.',
    deliverables: [
      'Competitive whitespace audit',
      'Positioning & narrative manifesto',
      'Audience personas & messaging matrix',
      'Naming & verbal identity guidelines',
    ],
  },
  {
    id: 'identity',
    index: '02',
    title: 'Visual Systems',
    tagline: 'Distinctive identities engineered to scale cleanly.',
    timeline: '3–5 weeks',
    outcome: 'Cohesive mark, type, color & component language',
    description:
      'From flexible wordmarks to modular layout grids and dark/light color architectures, we craft cohesive visual systems built to perform from app favicons to keynote billboards.',
    deliverables: [
      'Primary logo suite & optical variants',
      'Typography hierarchy & color tokens',
      'Custom iconography & art direction',
      'Interactive Figma brand book',
    ],
  },
  {
    id: 'digital',
    index: '03',
    title: 'Digital Flagships',
    tagline: 'High-contrast marketing sites built to convert.',
    timeline: '4–6 weeks',
    outcome: 'Production-ready React / web experience',
    description:
      'We design and ship responsive, fast-loading websites with purposeful choreography, clear storytelling, and accessible design tokens ready for your team to extend.',
    deliverables: [
      'Full responsive UX & UI design',
      'Interactive motion prototypes',
      'Component library & design tokens',
      'Production frontend handoff & QA',
    ],
  },
  {
    id: 'motion',
    index: '04',
    title: 'Launch & Motion',
    tagline: 'Campaign kits that make day one unforgettable.',
    timeline: '2–3 weeks',
    outcome: 'Coordinated social, deck & film launch package',
    description:
      'Turn your reveal into an event. We translate your new identity into launch reels, pitch decks, product teasers, and social templates that keep momentum high after ship day.',
    deliverables: [
      'Brand anthem / hero reel direction',
      'Investor & sales deck system',
      'Social reveal templates & motion loops',
      'Launch playbook & press kit assets',
    ],
  },
] as const;

export type CapabilityId = (typeof CAPABILITIES)[number]['id'];

export const SELECTED_WORK = [
  {
    id: 'frame-blox',
    client: 'Frame Blox',
    year: '2026',
    category: 'Identity · Web Platform',
    headline: 'Reimagining modular UI tooling for design engineers.',
    metric: '+184% demo requests',
    accent: 'from-volt/25 via-emerald-500/10 to-transparent',
    chipColor: 'text-volt border-volt/30 bg-volt/10',
    icon: 'frame' as BrandIconType,
    summary:
      'A complete visual overhaul shifting Frame Blox from a developer utility into a category-defining creative brand with a dark architectural interface and launch film.',
    scope: ['Brand Strategy', 'Visual Identity', 'Marketing Site', 'Motion Kit'],
  },
  {
    id: 'north-peak',
    client: 'North Peak',
    year: '2026',
    category: 'Rebrand · Packaging',
    headline: 'Alpine precision distilled into a stark technical mark.',
    metric: '42 retail stockists',
    accent: 'from-sky-400/20 via-indigo-500/10 to-transparent',
    chipColor: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
    icon: 'peak' as BrandIconType,
    summary:
      'We stripped away noisy outdoor clichés in favor of topographic grids, monospaced spec labels, and high-visibility safety accents tailored for extreme conditions.',
    scope: ['Naming Architecture', 'Visual Identity', 'Packaging System', 'Lookbook'],
  },
  {
    id: 'luma-works',
    client: 'Luma Works',
    year: '2025',
    category: 'Digital Flagship · Sound',
    headline: 'Translating spatial acoustics into reactive digital geometry.',
    metric: '3.8x session depth',
    accent: 'from-amber-400/20 via-orange-500/10 to-transparent',
    chipColor: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
    icon: 'luma' as BrandIconType,
    summary:
      'A tactile, minimal launch site paired with rhythmic micro-interactions and a warm-dark monochrome palette that lets hardware photography command focus.',
    scope: ['Creative Direction', 'Interactive Web', 'Product Launches'],
  },
  {
    id: 'studio-arc',
    client: 'Studio Arc',
    year: '2025',
    category: 'Editorial · Design System',
    headline: 'An understated editorial archive for a global practice.',
    metric: '2 international awards',
    accent: 'from-fuchsia-400/20 via-purple-500/10 to-transparent',
    chipColor: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-400/10',
    icon: 'arc' as BrandIconType,
    summary:
      'We built a calm, Swiss-proportioned digital monograph with rapid project indexing and bespoke typography that adapts seamlessly across desktop and tablet.',
    scope: ['Typography System', 'Archive UX', 'CMS Architecture'],
  },
] as const;

export type WorkItem = (typeof SELECTED_WORK)[number];

export const PRICING_TIERS = [
  {
    id: 'sprint',
    name: 'Identity Sprint',
    badge: 'Focused',
    projectPrice: '$6,500',
    monthlyPrice: '$3,400',
    projectCadence: 'one-time · 3 weeks',
    monthlyCadence: '/month · 2-month min',
    description: 'Ideal for early-stage teams needing a sharp, investor-ready brand foundation fast.',
    features: [
      'Core positioning & verbal direction',
      'Primary wordmark + monogram suite',
      'Color, typography & spacing tokens',
      'Launch-ready Figma brand guidelines',
      'Two structured revision rounds',
    ],
    cta: 'Start a Sprint',
    featured: false,
  },
  {
    id: 'flagship',
    name: 'Brand Flagship',
    badge: 'Most Popular',
    projectPrice: '$14,000',
    monthlyPrice: '$6,800',
    projectCadence: 'one-time · 6 weeks',
    monthlyCadence: '/month · 3-month min',
    description: 'Our full-stack transformation from strategy and visual system through live web launch.',
    features: [
      'Everything in Identity Sprint',
      'Complete custom design system',
      'Responsive flagship website build',
      'Launch deck & social reveal kit',
      'Dedicated Slack channel & weekly demos',
    ],
    cta: 'Launch Flagship',
    featured: true,
  },
  {
    id: 'partner',
    name: 'Creative Partner',
    badge: 'Embedded',
    projectPrice: '$24,000',
    monthlyPrice: '$9,500',
    projectCadence: 'per quarter · priority',
    monthlyCadence: '/month · pause anytime',
    description: 'Ongoing senior direction for scaling brands shipping new products and campaigns.',
    features: [
      'Senior creative & design lead embedded',
      'Unlimited queued brand & web requests',
      '48-hour average turnaround on iterations',
      'Product marketing & motion production',
      'Quarterly brand & conversion reviews',
    ],
    cta: 'Book Partner Slot',
    featured: false,
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'How quickly can we kick off a new project?',
    answer:
      'We onboard at most two new flagship clients each month. Most engagements start within 7–10 business days of scope approval, with discovery workshops scheduled in week one.',
  },
  {
    question: 'Do we own 100% of the source files and code?',
    answer:
      'Yes. Once final milestones are complete, you receive full ownership of every Figma file, vector mark, font licensing guide, motion asset, and production code repository.',
  },
  {
    question: 'Who actually works on our brand day to day?',
    answer:
      'You work directly with the senior strategists, brand designers, and frontend engineers crafting the deliverables — never handed off to junior account layers.',
  },
  {
    question: 'Can we split a flagship rebrand into phases?',
    answer:
      'Absolutely. Many teams begin with an Identity Sprint to lock positioning and visual language, then roll directly into a Digital Flagship or embedded Creative Partner rhythm.',
  },
  {
    question: 'What happens if we need adjustments after launch?',
    answer:
      'Every project includes 14 days of post-launch polish support. Teams needing continuous campaign assets, new pages, or product launches can seamlessly move onto a monthly partner plan.',
  },
] as const;

export const HELP_CHANNELS = [
  {
    label: 'Email the studio',
    value: 'hello@brandly.studio',
    detail: 'Replies within 1 business day',
    href: 'mailto:hello@brandly.studio',
  },
  {
    label: 'Discovery call',
    value: 'Book a 20-min intro',
    detail: 'Direct with our creative leads',
    action: 'signup' as const,
  },
  {
    label: 'Client portal',
    value: 'Access active workspace',
    detail: 'For current partners & reviews',
    action: 'login' as const,
  },
] as const;
