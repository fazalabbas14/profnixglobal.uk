/**
 * Structured, original client-facing copy for Profnix Global
 * Financial Markets, Cryptocurrency & Multi-Asset Brokerage Services.
 */

export const BRAND_CONTACT = {
  companyName: 'Profnix Global',
  email: 'support@profnixglobal.uk',
  phone: '+44 7536 641612',
  addressLine1: '84 Eccleston Square',
  addressLine2: 'London, SW1V 1PX, United Kingdom',
  hours: 'Mon–Fri, 08:00–18:00 GMT / 24/7 Crypto & Market Support',
  ownerVerifyNote:
    'Contact details reflect public Profnix listings and should be confirmed alongside official entity and regulatory disclosures prior to commercial launch.'
};

/**
 * Primary editorial feature cards shown on the landing page & services page.
 */
export const FEATURED_SERVICES = [
  {
    index: '01',
    id: 'financial-markets',
    title: 'Financial Markets',
    image: '/images/financial-markets.jpg',
    imageAlt: 'Modern institutional trading desk overlooking a city skyline at twilight',
    description:
      'Monitor precious metals, energy benchmarks, global currency pairs, equity indices, and international shares with transparent status labeling, historical charts, and personal brokerage guidance.',
    ctaLabel: 'Explore Markets',
    to: '/markets'
  },
  {
    index: '02',
    id: 'crypto-digital-assets',
    title: 'Cryptocurrency & Digital Assets',
    image: '/images/crypto-services.jpg',
    imageAlt: 'Sleek institutional digital asset security desk with dark glass display at twilight',
    description:
      'Access Bitcoin, Ethereum, Solana, and 350+ digital assets with continuous 24/7 live spot pricing, instant acquisition support, dedicated wallet solutions, and mobile access.',
    ctaLabel: 'Explore Crypto Desk',
    to: '/markets?category=crypto'
  }
];

/**
 * Dedicated Crypto Opportunity pillars inspired by the Profnix crypto ecosystem,
 * rendered in our signature Deep Navy / White / Electric Blue / Gold aesthetic.
 */
export const CRYPTO_FEATURES = [
  {
    id: 'wallet',
    icon: 'wallet',
    title: 'Profnix Wallet',
    badge: 'Self & Managed Custody',
    description:
      'Store, monitor, and manage Bitcoin, Ethereum, and multi-chain digital assets with multi-layer security protocols and clear balance visibility.'
  },
  {
    id: 'app',
    icon: 'smartphone',
    title: 'Profnix App',
    badge: 'Anywhere Access',
    description:
      'Stay connected to 24/7 global cryptocurrency movements, portfolio alerts, and real-time market charts seamlessly across desktop and mobile devices.'
  },
  {
    id: 'spot',
    icon: 'trending',
    title: 'Spot Trading',
    badge: '24/7 Deep Liquidity',
    description:
      'Trade major digital asset pairs around the clock with live spot market pricing, historical trend charts, and transparent real-time execution support.'
  },
  {
    id: 'instant',
    icon: 'zap',
    title: 'Instant Buy',
    badge: 'Streamlined Onboarding',
    description:
      'Acquire leading cryptocurrencies swiftly with guided onboarding and personal brokerage support tailored for first-time and experienced participants.'
  }
];

export const SERVICES = [
  {
    id: 'forex',
    category: 'Currency Markets',
    title: 'Foreign Exchange (FX)',
    description:
      'Track major and cross-currency pairs with clear daily reference rates, session awareness, and direct access to our brokerage desk.',
    highlights: [
      'EUR/USD, GBP/USD, USD/JPY, USD/CHF & major crosses',
      '24/5 global session scheduling',
      'Direct consultation for FX market strategies'
    ],
    ctaLabel: 'View Forex Rates',
    to: '/markets?category=forex'
  },
  {
    id: 'metals',
    category: 'Bullion & Energy',
    title: 'Precious Metals & Energy',
    description:
      'Follow benchmark gold, silver, platinum, crude oil, and natural gas markets tied to macro policy and global supply dynamics.',
    highlights: [
      'Spot gold (XAU/USD), silver & platinum benchmarks',
      'WTI crude, Brent crude & natural gas tracking',
      'Transparent session status and update times'
    ],
    ctaLabel: 'View Commodities',
    to: '/markets?category=metals'
  },
  {
    id: 'equities',
    category: 'Global Equities',
    title: 'Indices & International Shares',
    description:
      'Monitor flagship US and European stock indices alongside leading global corporations from one unified brokerage workspace.',
    highlights: [
      'S&P 500, NASDAQ 100, Dow Jones & FTSE 100',
      'Large-cap international equities (AAPL, MSFT, NVDA, AMZN)',
      'Session-aware market open and close tracking'
    ],
    ctaLabel: 'View Equities',
    to: '/markets?category=shares'
  },
  {
    id: 'crypto',
    category: '24/7 Digital Assets',
    title: 'Cryptocurrency & Spot Desk',
    description:
      'Buy, monitor, and trade Bitcoin, Ethereum, and 350+ cryptocurrencies supported by Profnix Wallet, Instant Buy, and 24/7 live spot market feeds.',
    highlights: [
      'Real-time BTC, ETH, SOL, XRP, BNB & ADA live quotes',
      'Profnix Wallet, Profnix App, Spot Trading & Instant Buy',
      'Dedicated crypto brokerage & portfolio consultation'
    ],
    ctaLabel: 'View Live Crypto',
    to: '/markets?category=crypto'
  }
];

export const ACCOUNT_TIERS = [
  {
    name: 'Standard',
    badge: 'Individual Clients',
    featured: false,
    summary: 'Personal brokerage guidance, Instant Buy crypto access, and clear market visibility for independent clients getting started.',
    details: [
      { label: 'Core Markets', value: 'Forex, Metals, Indices & Spot Crypto' },
      { label: 'Crypto Tools', value: 'Profnix Wallet & Instant Buy' },
      { label: 'Brokerage Support', value: 'Standard Consultation Desk' },
      { label: 'Fee Schedule', value: 'Provided on Consultation*' }
    ]
  },
  {
    name: 'Premium',
    badge: 'Active & Multi-Asset',
    featured: true,
    summary: 'Expanded multi-asset and 350+ cryptocurrency coverage paired with priority relationship management and Spot Trading tools.',
    details: [
      { label: 'Core Markets', value: 'FX, Metals, Energy, Equities & 350+ Crypto' },
      { label: 'Crypto Tools', value: 'Full Spot Desk, Wallet & Mobile App' },
      { label: 'Brokerage Support', value: 'Priority Relationship Manager' },
      { label: 'Fee Schedule', value: 'Tailored Tier Terms*' }
    ]
  },
  {
    name: 'Private / VIP',
    badge: 'Bespoke Mandate',
    featured: false,
    summary: 'Dedicated representation for high-volume traders, family offices, and corporate treasuries across global markets and digital assets.',
    details: [
      { label: 'Core Markets', value: 'Full Multi-Asset & OTC Crypto Desk' },
      { label: 'Crypto Tools', value: 'Bespoke Custody & Execution Support' },
      { label: 'Brokerage Support', value: 'Dedicated Senior Advisor' },
      { label: 'Fee Schedule', value: 'Custom Mandate Agreement*' }
    ]
  }
];

export const ADVANTAGES = [
  {
    title: 'TradFi & Crypto Together',
    description:
      'Bridge traditional Forex, metals, and equity benchmarks with 24/7 spot cryptocurrency markets inside a single refined platform.'
  },
  {
    title: 'Transparent Market Pricing',
    description:
      'Every instrument clearly labels whether quotes are Live, Delayed, Reference, Market Closed, or temporarily Unavailable — never misrepresented.'
  },
  {
    title: 'Security & Confidentiality',
    description:
      'Client inquiries, digital-asset consultations, and account onboarding are handled discreetly with institutional-grade care.'
  },
  {
    title: 'Personal Brokerage Desk',
    description:
      'Responsive 1-to-1 guidance from initial account setup and Instant Buy onboarding through active multi-asset portfolio tracking.'
  }
];

export const TESTIMONIALS = [
  {
    id: 'client-1',
    quote:
      'Having one responsive brokerage team support both our foreign exchange monitoring and 24/7 digital-asset portfolio simplified our entire workflow.',
    author: 'Verified Client Slot',
    role: 'Multi-Asset Brokerage Client'
  },
  {
    id: 'client-2',
    quote:
      'Clear communication, honest live pricing labels on crypto and FX, and thoughtful personal guidance throughout our onboarding.',
    author: 'Verified Client Slot',
    role: 'Digital Assets & FX Client'
  },
  {
    id: 'client-3',
    quote:
      'Prompt follow-ups and seamless walkthroughs of Spot Trading and wallet security when setting up our corporate digital-asset mandate.',
    author: 'Verified Client Slot',
    role: 'Private Desk Client'
  }
];

export const INSIGHTS = [
  {
    id: 'metals-macro-primer',
    category: 'Metals & Macro',
    date: 'December 2026',
    readTime: '4 min read',
    image: '/images/gold-bullion.jpg',
    imageAlt: 'Stacked brushed gold bullion bars resting on dark textured slate stone',
    title: 'Gold & Precious Metals Under Shifting Interest-Rate Regimes',
    excerpt:
      'A concise primer on how real yields, central bank demand, and currency strength shape spot gold and silver benchmarks.',
    body: [
      'Precious metals respond closely to real interest-rate expectations, sovereign reserve demand, and shifts in the US dollar. Spot gold (XAU/USD) in particular is widely tracked as both a macro hedge and a liquidity barometer during policy transitions.',
      'Monitoring bullion alongside benchmark currency pairs and digital assets provides clearer context than isolating a single chart when evaluating timing or portfolio balance.',
      'Connect with our brokerage desk for a personal walkthrough of current commodity conditions and risk considerations.'
    ]
  },
  {
    id: 'fx-reference-vs-live',
    category: 'Foreign Exchange',
    date: 'December 2026',
    readTime: '5 min read',
    image: '/images/fx-skyline.jpg',
    imageAlt: 'London financial district glass towers reflected over calm river water at golden hour',
    title: 'Reference Rates vs. Live Quotes: Reading Global Markets Clearly',
    excerpt:
      'Understanding the difference between official central bank daily fixings, delayed exchange quotes, and 24/7 live spot crypto pricing.',
    body: [
      'When evaluating foreign exchange pairs and digital assets, knowing whether a displayed rate is an official daily reference fixing or a continuous 24/7 live spot price prevents costly assumptions.',
      'Across the Profnix Global market desk, every instrument displays a clear status badge: Live, Delayed, Reference, Market Closed, or Unavailable — alongside the exact UTC update time.',
      'Before entering any currency or digital-asset transaction, speak directly with our brokerage desk for executable levels and tailored timing guidance.'
    ]
  }
];

export const FAQS = [
  {
    category: 'Services',
    q: 'What brokerage and cryptocurrency services does Profnix Global provide?',
    a: 'Profnix Global provides personal brokerage and market intelligence across Forex, precious metals, energy, indices, shares, and 350+ cryptocurrencies — including Profnix Wallet, Profnix App access, 24/7 Spot Trading, and Instant Buy onboarding.'
  },
  {
    category: 'Cryptocurrency',
    q: 'Which cryptocurrencies can I monitor and trade through Profnix Global?',
    a: 'Our live market desk streams real-time 24/7 spot prices for major digital assets including Bitcoin (BTC), Ethereum (ETH), Solana (SOL), XRP, BNB, and Cardano (ADA), while our brokerage and spot platform supports access across 350+ cryptocurrencies.'
  },
  {
    category: 'Markets',
    q: 'Why do some instruments display "Reference" or "Unavailable" instead of "Live"?',
    a: 'We never display estimated or placeholder prices as live market quotes. Digital assets stream real-time spot prices 24/7, major Forex pairs display official European Central Bank daily reference rates when intraday feeds are inactive, and instruments awaiting active exchange feeds are labeled clearly.'
  },
  {
    category: 'Consultation',
    q: 'How do I get started or book a consultation with a Profnix Global specialist?',
    a: 'Complete the consultation form on our Contact page with your preferred topic — whether Global Markets Brokerage, Cryptocurrency & Digital Assets, or Account Consultation — and our desk will respond within one business day with a reference confirmation.'
  },
  {
    category: 'Markets',
    q: 'How often are displayed market prices updated?',
    a: 'Connected live cryptocurrency feeds update automatically every few seconds around the clock, and every row shows its exact UTC timestamp so you can always verify when a quote was last refreshed.'
  },
  {
    category: 'Compliance',
    q: 'Where can I confirm final account terms and jurisdictional eligibility?',
    a: 'Detailed terms of engagement, applicable fee schedules, and regulatory information are confirmed directly during client onboarding and prior to entering any formal brokerage agreement.'
  }
];
