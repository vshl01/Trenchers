export type TradeEvent = {
  symbol: string
  delta: number
  sizeSol: number
  latencyMs: number
  direction: 'buy' | 'sell'
  ts: number
}

const SYMBOLS = ['$WIF', '$BONK', '$POPCAT', '$MEW', '$PNUT', '$GOAT', '$FARTCOIN', '$TRUMP', '$MOODENG', '$PEPE']
const WHALES = ['whale.sol', 'frankdegods', 'ansem.sol', 'mrpunk.sol', 'cupsey.sol', '0xMert.sol']
const CHAINS = ['Solana', 'Ethereum', 'Base', 'Arbitrum', 'Polygon', 'BNB']

// Deterministic pseudo-random for SSR-safe rendering
function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function generateTrades(count: number, seed = 42): TradeEvent[] {
  const rand = mulberry32(seed)
  const now = Date.now()
  return Array.from({ length: count }, (_, i) => {
    const symbol = SYMBOLS[Math.floor(rand() * SYMBOLS.length)]
    const dir = rand() > 0.35 ? 'buy' : 'sell'
    const delta = dir === 'buy' ? rand() * 300 + 5 : -(rand() * 40 + 2)
    return {
      symbol,
      delta: +delta.toFixed(1),
      sizeSol: +(rand() * 2.5 + 0.1).toFixed(2),
      latencyMs: Math.floor(800 + rand() * 900),
      direction: dir,
      ts: now - i * 2400,
    }
  })
}

export const liveStats = {
  tradersToday: 2431,
  volume24h: 12.4, // millions
  walletsMirrored: 847,
}

export const whaleWallets = WHALES
export const chains = CHAINS
export const symbols = SYMBOLS

export const safetyFilters = [
  'LP locked',
  'Mint revoked',
  'Freeze revoked',
  'Dev wallet < 5%',
  'Top 10 holders < 25%',
  'Liquidity > $50k',
  'Honeypot scan',
  'Proxy check',
  'Blacklist scan',
  'Tax < 5%',
  'Contract age',
  'Social verified',
  'Bundler check',
  'Sniper bundle',
  'Insider ratio',
]

// Sparkline data generator
export function generateSparkline(points = 24, seed = 1): number[] {
  const rand = mulberry32(seed)
  let v = 50
  return Array.from({ length: points }, () => {
    v += (rand() - 0.5) * 14
    v = Math.max(10, Math.min(90, v))
    return v
  })
}
