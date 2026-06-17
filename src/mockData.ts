import { ProfileOption, GlassOption, ProductOption, ShowcaseProject, Review } from './types';

export const PROFILE_OPTIONS: ProfileOption[] = [
  {
    id: 'charcoal',
    name: 'Matte Charcoal Grey',
    hex: '#334155',
    description: 'Our most popular modern dark charcoal. Smooth, rust-proof powder-coated paint finish that looks great on any building.',
    premiumFactor: 1.05
  },
  {
    id: 'bronze',
    name: 'Classic Deep Bronze',
    hex: '#451a03',
    description: 'Traditional deep bronze finish. Gives a rich, classic look that matches beautiful residential homes perfectly.',
    premiumFactor: 1.00
  },
  {
    id: 'natural',
    name: 'Natural Anodized Silver',
    hex: '#94a3b8',
    description: 'Classic silver-grey metallic finish. Sealed to offer top level rust protection, especially near coastal sea breezes.',
    premiumFactor: 1.10
  },
  {
    id: 'white',
    name: 'Clean Pearl White',
    hex: '#f8fafc',
    description: 'Crisp, bright white paint finish. Perfect for reflecting harsh hot sunshine and keeping rooms bright and fresh.',
    premiumFactor: 0.95
  }
];

export const GLASS_OPTIONS: GlassOption[] = [
  {
    id: 'clear',
    name: '6.38mm Clear Safety Glass',
    description: 'SABS-approved laminated safety glass. If it breaks, it holds together safely. Perfect for everyday home doors and windows.',
    pricePerSqm: 850
  },
  {
    id: 'tinted',
    name: 'Solar-Shield Tinted Glass',
    description: 'Tinted darker to block blinding South African sun glare and help keep your rooms cool on hot summer days.',
    pricePerSqm: 1200
  },
  {
    id: 'toughened',
    name: '10mm Strong Toughened Glass',
    description: 'Thicker, impact-resistant safety glass. Ideal for high-traffic shopfront doors and areas needing maximum safety.',
    pricePerSqm: 1750
  },
  {
    id: 'double',
    name: 'Double Glazing (Insulated Dual Glass)',
    description: 'Two glass panes sealed with space in between. Best for blocking out street noise, winter cold, and summer heat.',
    pricePerSqm: 2900
  }
];

export const PRODUCT_OPTIONS: ProductOption[] = [
  {
    id: 'folding-door',
    name: 'Folding Sliding Doors (Stack Doors)',
    basePricePerSqm: 4200,
    minWidth: 1.8,
    maxWidth: 6.0,
    minHeight: 1.8,
    maxHeight: 2.7,
    defaultWidth: 3.0,
    defaultHeight: 2.1,
    description: 'Multi-pane heavy weather-sealed doors that fold and slide back completely to open up your lounge to the patio or braai area.'
  },
  {
    id: 'sliding-door',
    name: 'Smooth Sliding Patio Doors',
    basePricePerSqm: 3100,
    minWidth: 1.5,
    maxWidth: 4.8,
    minHeight: 1.8,
    maxHeight: 2.4,
    defaultWidth: 2.4,
    defaultHeight: 2.1,
    description: 'Standard heavy-duty sliding doors that glide smoothly. Fully weather-sealed to keep out heavy wind and winter rain.'
  },
  {
    id: 'window-casement',
    name: 'Modern Custom Windows',
    basePricePerSqm: 2400,
    minWidth: 0.6,
    maxWidth: 2.4,
    minHeight: 0.6,
    maxHeight: 1.8,
    defaultWidth: 1.2,
    defaultHeight: 1.2,
    description: 'Normal style windows (top-hung or side-opening) with high-quality hinges that open easily and snap tightly closed.'
  },
  {
    id: 'shopfront',
    name: 'Shop & Office Shopfronts',
    basePricePerSqm: 4900,
    minWidth: 2.0,
    maxWidth: 10.0,
    minHeight: 2.1,
    maxHeight: 3.5,
    defaultWidth: 4.0,
    defaultHeight: 2.7,
    description: 'Strong, secure glass walls and display entries for storefronts, office lobbies, reception desks, and partition dividers.'
  },
  {
    id: 'balustrade',
    name: 'Frameless Glass Balustrades',
    basePricePerSqm: 3800,
    minWidth: 1.0,
    maxWidth: 15.0,
    minHeight: 0.9,
    maxHeight: 1.2,
    defaultWidth: 5.0,
    defaultHeight: 1.0,
    description: 'Elegant safety glass railings for balconies, stairs, or pool decks that keep you safe without blocking your view.'
  },
  {
    id: 'custom-gate',
    name: 'Rust-Proof Aluminium Gates',
    basePricePerSqm: 3400,
    minWidth: 1.0,
    maxWidth: 5.0,
    minHeight: 1.2,
    maxHeight: 2.2,
    defaultWidth: 1.8,
    defaultHeight: 1.8,
    description: 'Beautiful driveway and pedestrian gates made of high-quality aluminium that will never rust or rot.'
  }
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'proj1',
    title: 'Coastal Horizon Villa',
    category: 'Stack Doors',
    location: 'Camps Bay, Western Cape',
    specs: '5.2m Wide x 2.4m High Stack Config',
    profile: 'Natural Anodized Silver',
    imageTheme: 'from-slate-800 to-sky-950',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    description: 'Installed robust water-tight heavy stacking doors facing direct ocean spray. Extreme salt resistance verified.',
    tags: ['Marine Grade', 'Double Glazed', 'Wind Resistant']
  },
  {
    id: 'proj2',
    title: 'The Apex Executive Offices',
    category: 'Shopfronts',
    location: 'Sandton, Johannesburg',
    specs: '12m Partition Framing Area',
    profile: 'Architectural Charcoal Gray',
    imageTheme: 'from-[#111827] to-[#1e293b]',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    description: 'Designed seamless acoustic office dividers and continuous structural shopfront entries for state-of-the-art office spaces.',
    tags: ['Acoustic Insulation', 'Toughened Glazing', 'Heavy Profile']
  },
  {
    id: 'proj3',
    title: 'The Heights Penthouse',
    category: 'Window Systems',
    location: 'Umhlanga, Kwazulu-Natal',
    specs: 'Entire multi-window system overhaul',
    profile: 'Lustrous Pearl White',
    imageTheme: 'from-[#0f172a] to-[#2563eb]',
    imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
    description: 'Full retrofit demolition of rotten iron steel frames. Completed new heavy white-insulated casements and secure sliders.',
    tags: ['Demolition Turn-key', 'Gliders', 'SABS Seal']
  },
  {
    id: 'proj4',
    title: 'Eco-Vista Family Estate',
    category: 'Specialist Gates',
    location: 'Midrand, Gauteng',
    specs: 'Dual Automated Entry Gates',
    profile: 'Classic Architectural Bronze',
    imageTheme: 'from-amber-950 to-slate-900',
    imageUrl: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=800&q=80',
    description: 'Fabricated high-security slatted horizontal gates complementing the local raw-earth architecture perfectly.',
    tags: ['Slatted Design', 'Heavy Deadlock', 'Custom Fit']
  },
  {
    id: 'proj5',
    title: 'Urban Core Retail Hub',
    category: 'Shopfronts',
    location: 'Menlyn, Pretoria',
    specs: '4.8m High x 6.0m Wide facade',
    profile: 'Architectural Charcoal Gray',
    imageTheme: 'from-[#1e293b] to-indigo-950',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    description: 'Sleek geometric shopfront with overhead structural beams to manage heavy pane stress and high-frequency automated doors.',
    tags: ['High Traffic', 'Shatterproof', '10mm Glass']
  },
  {
    id: 'proj6',
    title: 'Clifton Beachside Deck',
    category: 'Balustrades',
    location: 'Clifton, Western Cape',
    specs: '14.5 Linear Metre Run',
    profile: 'Natural Anodized Silver',
    imageTheme: 'from-slate-900 to-sky-900',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    description: 'Frameless glass balustrades anchored in ultra-deep base runner profiles to preserve the infinite ocean horizon without sight obstructions.',
    tags: ['Frameless', 'Grade-A Base', 'Horizon Sight']
  }
];

export const CLIENT_REVIEWS: Review[] = [
  {
    id: 'rev1',
    author: 'Sipho Mokoena',
    role: 'Managing Director, Apex Properties',
    rating: 5,
    date: '2026-04-12',
    comment: 'Msenties fitted our entire retail store workspace layouts in Sandton. The clean bead lines are perfect, levels are dead on. The automated doors have zero lag. Truly world-class craftsmanship.',
    verified: true
  },
  {
    id: 'rev2',
    author: 'Elena Rademeyer',
    role: 'Homeowner, Clifton Residence',
    rating: 5,
    date: '2026-05-30',
    comment: 'They did not just fit the folders; their construction team knocked down the older solid brick masonry cleanly, reinforced the support beam, and placed the charcoal stack doors flawlessly in 4 days.',
    verified: true
  },
  {
    id: 'rev3',
    author: 'Dumisani Khoza',
    role: 'Principal Architect, DKA Studios',
    rating: 5,
    date: '2026-06-05',
    comment: 'We specify Msenties for all custom large folding structures. Their understanding of SABS profile weight ratios, threshold rainwater drainage designs, and structural requirements is completely airtight.',
    verified: true
  }
];
