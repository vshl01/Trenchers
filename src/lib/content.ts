export const content = {
  brand: {
    name: 'TrenchersAI',
    tagline: "The terminal that doesn't sleep.",
  },
  nav: {
    links: [
      { label: 'Overview', href: '#overview' },
      { label: 'Arsenal', href: '#arsenal' },
      { label: 'Proof', href: '#proof' },
      { label: 'Docs', href: '#' },
    ],
    cta: 'Launch App',
  },
  hero: {
    eyebrow: 'Solana · Live',
    headline: 'Trade like the whales do.',
    subhead: "The terminal that doesn't sleep.",
    supporting:
      'Built in Rust. Wired into Solana validators. Sub-2s execution, 15+ safety filters, auto take-profit and stop-loss — all in milliseconds.',
    primaryCta: 'Join the Trenches',
    secondaryCta: 'Watch the flow',
  },
  edge: {
    eyebrow: 'The Edge',
    stats: [
      { value: 80, suffix: '%+', label: 'of volume is bot-driven', sub: "You're trading against machines." },
      { value: 2, prefix: '<', suffix: 's', label: 'median buy execution', sub: 'We are the machine.' },
      { value: 0.5, suffix: '%', label: 'flat fee, always', sub: 'Axiom takes 1%. GMGN takes 1%.' },
    ],
  },
  anatomy: {
    eyebrow: 'Anatomy of a Snipe',
    title: 'From mempool to filled in under two seconds.',
    stages: [
      { label: 'Detect', line: '> new_mint 9XqP…rT4B · SOL pair' },
      { label: 'Safety', line: '> 15/15 filters passed · LP locked · mint revoked' },
      { label: 'Fire', line: '> BUY 0.5 SOL · gRPC → validator' },
      { label: 'Fill', line: '> filled @ 0.00000742 · 1.42s · TP +200% set' },
    ],
  },
  arsenal: {
    eyebrow: 'The Arsenal',
    title: 'Every weapon. One terminal.',
    cards: [
      {
        title: 'Snipe new tokens before the chart even loads.',
        tags: ['Auto-buy', 'New launches'],
      },
      {
        title: 'Copy the best wallets. Mirror every move.',
        tags: ['Wallet mirror', 'Smart money'],
      },
      {
        title: 'Stay on top of market moves in real time.',
        tags: ['Live feed'],
      },
      {
        title: 'Climb the ranks. Earn more every trade.',
        tags: ['Rewards', '5-tier referrals'],
      },
      {
        title: '15+ safety filters, auto TP & SL — in ms.',
        tags: ['Rug protection'],
      },
      {
        title: 'One keystroke. Any action.',
        tags: ['⌘K palette'],
      },
    ],
  },
  whale: {
    eyebrow: 'The Whale Network',
    title: 'When whales move, you move first.',
    supporting: 'Track 12,000+ high-performance wallets. Auto-mirror across Jupiter, Raydium, Pump.fun, PumpSwap.',
  },
  flow: {
    eyebrow: 'The Flow',
    title: 'Three steps. Machine speed.',
    steps: [
      { number: '01', title: 'Connect your wallet.', description: 'Phantom, Solflare, any Solana wallet. Self-custody always.' },
      { number: '02', title: 'Pick your strategy.', description: 'Snipe launches, copy whales, or trade manual. Your call.' },
      { number: '03', title: 'Trade at machine speed.', description: 'Sub-200ms execution. MEV-protected. Every trade private.' },
    ],
  },
  proof: {
    eyebrow: 'The Proof',
    title: 'See how we stack up.',
    rows: [
      { label: 'Median exec', us: '< 2s', gmgn: '~3.5s', axiom: '~3s', trojan: '~4s' },
      { label: 'Fee', us: '0.5%', gmgn: '1%', axiom: '1%', trojan: '1%' },
      { label: 'Whale copy-trading', us: 'Yes', gmgn: 'Limited', axiom: 'Limited', trojan: 'No' },
      { label: 'Safety filters', us: '15+', gmgn: '7', axiom: '9', trojan: '5' },
      { label: 'Command palette', us: '⌘K', gmgn: '—', axiom: '—', trojan: '—' },
      { label: '5-tier referrals', us: 'Yes', gmgn: 'No', axiom: '1-tier', trojan: '1-tier' },
      { label: 'Gold multiplier ranks', us: 'Yes', gmgn: 'No', axiom: 'No', trojan: 'No' },
    ],
  },
  final: {
    eyebrow: 'The Trenches Are Calling',
    title: 'The trenches are calling.',
    supporting: 'Stop watching whales eat. Start trading with an edge.',
    cta: 'Join the Trenches',
  },
  footer: {
    socials: [
      { label: 'X', href: 'https://x.com/trenchersai' },
      { label: 'Discord', href: '#' },
      { label: 'Telegram', href: '#' },
      { label: 'LinkedIn', href: '#' },
    ],
  },
} as const
