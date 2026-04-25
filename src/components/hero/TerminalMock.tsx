import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Radio } from 'lucide-react'
import { cn } from '@/lib/utils'
import { generateSparkline, symbols } from '@/lib/fakeFeed'

type FlashToast = {
  symbol: string
  gain: number
  latency: number
  id: number
}

function useFloatingToast() {
  const [toast, setToast] = useState<FlashToast>({ symbol: '$WIF', gain: 127, latency: 1.4, id: 0 })
  useEffect(() => {
    const id = setInterval(() => {
      setToast({
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        gain: Math.floor(Math.random() * 380 + 40),
        latency: +(Math.random() * 1.2 + 1.1).toFixed(2),
        id: Date.now(),
      })
    }, 4200)
    return () => clearInterval(id)
  }, [])
  return toast
}

function MockSparkline() {
  const [points, setPoints] = useState(() => generateSparkline(60, 7))
  useEffect(() => {
    const id = setInterval(() => {
      setPoints((p) => [...p.slice(1), 50 + (Math.random() - 0.4) * 90])
    }, 600)
    return () => clearInterval(id)
  }, [])
  const max = Math.max(...points)
  const min = Math.min(...points)
  const range = max - min || 1
  const d = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * 100
      const y = 100 - ((p - min) / range) * 100
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`
    })
    .join(' ')
  const area = `${d} L 100 100 L 0 100 Z`
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14F195" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#14F195" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#sparkFill)" />
      <path
        d={d}
        fill="none"
        stroke="#14F195"
        strokeWidth={1.5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function TerminalMock() {
  const container = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 20, mass: 1 })
  const sy = useSpring(my, { stiffness: 80, damping: 20, mass: 1 })
  const rotY = useTransform(sx, [-1, 1], [4, -4])
  const rotX = useTransform(sy, [-1, 1], [-3, 3])

  const toast = useFloatingToast()

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!container.current) return
      const rect = container.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      mx.set(Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2))))
      my.set(Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2))))
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [mx, my])

  return (
    <motion.div
      ref={container}
      initial={{ opacity: 0, y: 40, filter: 'blur(16px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ delay: 1.3, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[980px] mx-auto"
      style={{ perspective: 1800 }}
    >
      {/* Glow plate beneath */}
      <div
        aria-hidden
        className="absolute -inset-x-10 -bottom-10 h-40 rounded-[50%] blur-3xl opacity-60"
        style={{
          background: 'radial-gradient(closest-side, rgba(124,92,255,0.55), transparent)',
        }}
      />
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
        className="relative glass glass-edge rounded-[22px] overflow-hidden"
      >
        {/* Chrome bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-stroke bg-[rgba(11,13,20,0.6)]">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-crimson/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold-rank/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-mint-signal/80" />
          </div>
          <div className="flex items-center gap-2 text-mono-data text-text-lo">
            <Radio size={12} className="text-mint-signal animate-pulse" />
            <span>trenchers.ai · live</span>
          </div>
          <div className="text-mono-data text-text-lo">⌘K</div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-0">
          {/* Left: chart */}
          <div className="p-5 border-b md:border-b-0 md:border-r border-stroke">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full sig-gradient" />
                  <div className="font-medium text-[15px]">$WIF / SOL</div>
                  <span className="text-mono-data text-mint-signal">+127.4%</span>
                </div>
                <div className="text-mono-data text-text-lo mt-1">0.00000742 · 24h vol 4.8M</div>
              </div>
              <button className="glass glass-edge h-8 px-3 rounded-full text-[12px] flex items-center gap-1.5">
                Trade <ArrowUpRight size={12} />
              </button>
            </div>
            <div className="h-48 w-full">
              <MockSparkline />
            </div>
            <div className="grid grid-cols-4 gap-2 mt-3 text-[11px] font-mono text-text-lo">
              <div className="flex flex-col"><span>TP</span><span className="text-mint-signal">+200%</span></div>
              <div className="flex flex-col"><span>SL</span><span className="text-crimson">-15%</span></div>
              <div className="flex flex-col"><span>Filled</span><span className="text-text-hi">1.42s</span></div>
              <div className="flex flex-col"><span>Fee</span><span className="text-text-hi">0.5%</span></div>
            </div>
          </div>

          {/* Right: terminal + orderbook */}
          <div className="p-5 bg-[rgba(11,13,20,0.45)]">
            <div className="text-eyebrow text-text-lo mb-2">execution log</div>
            <div className="font-mono text-[12px] space-y-1.5">
              <TerminalLine tone="mid">{'> new_mint 9XqP…rT4B · SOL pair'}</TerminalLine>
              <TerminalLine tone="cyan">{'> safety 15/15 · LP locked · mint revoked'}</TerminalLine>
              <TerminalLine tone="violet">{'> BUY 0.5 SOL · gRPC → validator'}</TerminalLine>
              <TerminalLine tone="mint">{'> filled @ 0.00000742 · 1.42s · TP +200% set'}</TerminalLine>
              <TerminalLine tone="mid">{'> position #2841 open · size 2.5M'}</TerminalLine>
            </div>
            <div className="mt-4 pt-4 border-t border-stroke space-y-2">
              <div className="flex items-center justify-between text-mono-data">
                <span className="text-text-lo">wallet</span>
                <span className="text-text-hi">whale.sol</span>
              </div>
              <div className="flex items-center justify-between text-mono-data">
                <span className="text-text-lo">pnl 24h</span>
                <span className="text-mint-signal">+12.4 SOL</span>
              </div>
              <div className="flex items-center justify-between text-mono-data">
                <span className="text-text-lo">rank</span>
                <span className="text-gold-rank">Gold · 1.8×</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating live toast */}
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: -8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-14 right-5 md:right-8 glass glass-edge px-3.5 py-2 rounded-xl flex items-center gap-2.5"
        >
          <span className="h-2 w-2 rounded-full bg-mint-signal shadow-[0_0_10px_rgba(20,241,149,0.9)]" />
          <div className="leading-tight">
            <div className="text-mono-data text-text-hi">SNIPED · {toast.symbol}</div>
            <div className="text-mono-data text-text-lo">
              <span className="text-mint-signal">+{toast.gain}%</span> · {toast.latency}s
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function TerminalLine({ children, tone }: { children: React.ReactNode; tone: 'mid' | 'cyan' | 'violet' | 'mint' }) {
  const colors: Record<string, string> = {
    mid: 'text-text-mid',
    cyan: 'text-cyan-hi',
    violet: 'text-violet-hi',
    mint: 'text-mint-signal',
  }
  return <div className={cn('whitespace-nowrap overflow-hidden text-ellipsis', colors[tone])}>{children}</div>
}
