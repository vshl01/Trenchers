import { motion } from 'framer-motion'
import { content } from '@/lib/content'
import { GlassCard } from '@/components/ui/GlassCard'
import { TokenRow } from '@/components/ui/TokenRow'
import { safetyFilters, symbols } from '@/lib/fakeFeed'
import { Check, Command, Copy, Crown, Radio, Shield, Target, TrendingUp, Wallet } from 'lucide-react'
import { EASE_OUT_EXPO } from '@/lib/motion'

const ICONS = [Target, Copy, TrendingUp, Crown, Shield, Command]

export function ArsenalBento() {
  const cards = content.arsenal.cards
  return (
    <section id="arsenal" className="relative py-[clamp(96px,14vh,180px)]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="flex items-end justify-between mb-10 md:mb-14 gap-6 flex-wrap"
        >
          <div className="max-w-2xl">
            <div className="text-eyebrow text-violet-hi mb-3">{content.arsenal.eyebrow}</div>
            <h2 className="font-display tracking-[-0.04em] leading-[1.0] text-[clamp(36px,5.5vw,72px)]">
              {content.arsenal.title}
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5 auto-rows-[minmax(220px,auto)]">
          {/* Card 1: Snipe — large */}
          <BentoShell index={0} icon={ICONS[0]} title={cards[0].title} tags={[...cards[0].tags]} className="md:col-span-4 md:row-span-2">
            <SnipeVisual />
          </BentoShell>

          {/* Card 2: Copy whales */}
          <BentoShell index={1} icon={ICONS[1]} title={cards[1].title} tags={[...cards[1].tags]} className="md:col-span-2">
            <WhaleMiniVisual />
          </BentoShell>

          {/* Card 3: Rewards */}
          <BentoShell index={3} icon={ICONS[3]} title={cards[3].title} tags={[...cards[3].tags]} className="md:col-span-2">
            <RewardsVisual />
          </BentoShell>

          {/* Card 4: Live feed — wide */}
          <BentoShell index={2} icon={ICONS[2]} title={cards[2].title} tags={[...cards[2].tags]} className="md:col-span-3">
            <LiveFeedVisual />
          </BentoShell>

          {/* Card 5: Safety */}
          <BentoShell index={4} icon={ICONS[4]} title={cards[4].title} tags={[...cards[4].tags]} className="md:col-span-3">
            <SafetyVisual />
          </BentoShell>

          {/* Card 6: Command palette */}
          <BentoShell index={5} icon={ICONS[5]} title={cards[5].title} tags={[...cards[5].tags]} className="md:col-span-6">
            <CommandVisual />
          </BentoShell>
        </div>
      </div>
    </section>
  )
}

function BentoShell({
  index,
  icon: Icon,
  title,
  tags,
  children,
  className,
}: {
  index: number
  icon: typeof Check
  title: string
  tags: string[]
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.7, delay: index * 0.05, ease: EASE_OUT_EXPO }}
      className={className}
    >
      <GlassCard className="h-full min-h-[280px] flex flex-col p-5 md:p-6 overflow-hidden" data-cursor="card">
        <div className="flex-1 min-h-0 relative">{children}</div>
        <div className="pt-4 mt-4 border-t border-stroke">
          <div className="flex items-center gap-2 mb-2">
            <Icon size={14} className="text-violet-hi" />
            <div className="flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <span key={t} className="text-[10px] font-mono uppercase tracking-[0.14em] text-text-lo px-2 py-0.5 rounded-full border border-stroke">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="text-[15px] md:text-[16px] text-text-hi font-medium leading-snug">{title}</div>
        </div>
      </GlassCard>
    </motion.div>
  )
}

function SnipeVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-full h-full relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="h-24 w-24 rounded-full border border-violet-core/50 animate-ping" />
            <div className="absolute inset-0 h-24 w-24 rounded-full border border-violet-core/30" />
          </div>
        </div>
        {/* mempool nodes */}
        {[
          { x: 10, y: 20, delay: 0 },
          { x: 80, y: 35, delay: 0.4 },
          { x: 65, y: 75, delay: 0.8 },
          { x: 20, y: 70, delay: 1.2 },
          { x: 90, y: 15, delay: 1.6 },
        ].map((n, i) => (
          <div
            key={i}
            className="absolute h-2 w-2 rounded-full bg-cyan-hi shadow-[0_0_10px_rgba(103,232,249,0.9)]"
            style={{
              left: `${n.x}%`,
              top: `${n.y}%`,
              animation: `pulseDot 3s ${n.delay}s infinite ease-in-out`,
            }}
          />
        ))}
        {/* target reticle */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-14 w-14 rounded-full border-2 border-mint-signal relative">
            <div className="absolute inset-0 m-auto h-1 w-1 rounded-full bg-mint-signal" />
            <div className="absolute left-1/2 -top-2 h-2 w-px bg-mint-signal" />
            <div className="absolute left-1/2 -bottom-2 h-2 w-px bg-mint-signal" />
            <div className="absolute top-1/2 -left-2 h-px w-2 bg-mint-signal" />
            <div className="absolute top-1/2 -right-2 h-px w-2 bg-mint-signal" />
          </div>
        </div>
      </div>
      <style>{`
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.35); opacity: 1; }
        }
      `}</style>
    </div>
  )
}

function WhaleMiniVisual() {
  return (
    <div className="absolute inset-0 p-2">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <defs>
          <radialGradient id="whaleHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#14F195" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#14F195" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="45" fill="url(#whaleHalo)" />
        {[
          { x: 40, y: 50 },
          { x: 160, y: 55 },
          { x: 50, y: 160 },
          { x: 155, y: 150 },
          { x: 100, y: 35 },
        ].map((n, i) => (
          <g key={i}>
            <line x1="100" y1="100" x2={n.x} y2={n.y} stroke="#7C5CFF" strokeOpacity={0.5} strokeWidth={1} />
            <circle cx={n.x} cy={n.y} r={4} fill="#22D3EE" />
          </g>
        ))}
        <circle cx="100" cy="100" r="10" fill="#14F195" />
      </svg>
    </div>
  )
}

function RewardsVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 px-1">
      {[
        { rank: 'Bronze', mult: '1.0×', fill: 25 },
        { rank: 'Silver', mult: '1.3×', fill: 45 },
        { rank: 'Gold', mult: '1.8×', fill: 80, active: true },
        { rank: 'Diamond', mult: '2.5×', fill: 15 },
      ].map((r) => (
        <div key={r.rank} className="flex items-center gap-3">
          <div className="text-mono-data w-14 text-text-lo">{r.rank}</div>
          <div className="flex-1 h-2 rounded-full bg-stroke overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${r.fill}%`,
                background: r.active
                  ? 'linear-gradient(90deg,#F5C451,#FF3B6B)'
                  : 'linear-gradient(90deg,#7C5CFF,#22D3EE)',
              }}
            />
          </div>
          <div className="text-mono-data w-10 text-right text-text-hi">{r.mult}</div>
        </div>
      ))}
    </div>
  )
}

function LiveFeedVisual() {
  return (
    <div className="absolute inset-0 p-1 space-y-2 overflow-hidden">
      {[0, 1, 2, 3].map((i) => (
        <TokenRow key={i} symbol={symbols[i]} seed={i + 3} />
      ))}
    </div>
  )
}

function SafetyVisual() {
  return (
    <div className="absolute inset-0 p-1 grid grid-cols-2 gap-x-3 gap-y-2 content-center">
      {safetyFilters.slice(0, 10).map((f, i) => (
        <div key={f} className="flex items-center gap-2 text-[12px] font-mono text-text-mid">
          <span className="h-5 w-5 rounded-full bg-mint-signal/15 flex items-center justify-center border border-mint-signal/30">
            <Check size={10} className="text-mint-signal" />
          </span>
          <span className="truncate">{f}</span>
          <span className="text-text-dim text-[10px] ml-auto">{i + 1}/15</span>
        </div>
      ))}
    </div>
  )
}

function CommandVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="glass glass-edge rounded-2xl w-full max-w-xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-stroke">
          <Command size={14} className="text-violet-hi" />
          <div className="font-mono text-[13px] text-text-hi flex-1">
            buy $WIF 0.5 sol<span className="inline-block w-px h-3 bg-text-hi animate-pulse ml-0.5" />
          </div>
          <kbd className="text-mono-data text-text-lo border border-stroke rounded px-1.5 py-0.5">↵</kbd>
        </div>
        <div className="p-2 space-y-1">
          {[
            { icon: Target, label: 'Buy · $WIF', hint: '0.5 SOL · auto TP +200%' },
            { icon: Copy, label: 'Copy wallet · whale.sol', hint: 'mirror next trades' },
            { icon: Wallet, label: 'Open positions · 8 active', hint: '⌘+O' },
            { icon: Radio, label: 'Go live · ambient alerts', hint: '⌘+L' },
          ].map(({ icon: Icon, label, hint }, i) => (
            <div
              key={label}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg ${i === 0 ? 'bg-violet-core/15' : ''}`}
            >
              <Icon size={13} className={i === 0 ? 'text-violet-hi' : 'text-text-lo'} />
              <span className="text-[13px] text-text-hi flex-1">{label}</span>
              <span className="text-mono-data text-text-lo">{hint}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
