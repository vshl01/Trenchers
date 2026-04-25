import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { generateSparkline } from '@/lib/fakeFeed'

type Props = {
  symbol: string
  seed?: number
  initialPrice?: number
  initialChange?: number
  className?: string
}

function Sparkline({ points }: { points: number[] }) {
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
  const last = points[points.length - 1]
  const first = points[0]
  const up = last >= first
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-8 w-16">
      <path
        d={d}
        fill="none"
        stroke={up ? '#14F195' : '#FF3B6B'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function TokenRow({ symbol, seed = 1, initialPrice = 0.0000874, initialChange = 34.2, className }: Props) {
  const [price, setPrice] = useState(initialPrice)
  const [change, setChange] = useState(initialChange)
  const [spark, setSpark] = useState(() => generateSparkline(18, seed))
  const [flash, setFlash] = useState<'up' | 'down' | null>(null)

  useEffect(() => {
    const id = setInterval(() => {
      setPrice((p) => {
        const jitter = (Math.random() - 0.48) * p * 0.04
        const next = Math.max(0, p + jitter)
        setFlash(jitter > 0 ? 'up' : 'down')
        return next
      })
      setChange((c) => +(c + (Math.random() - 0.5) * 2).toFixed(2))
      setSpark((s) => [...s.slice(1), 50 + (Math.random() - 0.5) * 80])
      setTimeout(() => setFlash(null), 450)
    }, 1600 + Math.random() * 900)
    return () => clearInterval(id)
  }, [])

  const up = change >= 0

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border border-stroke',
        'bg-[rgba(16,19,32,0.55)] transition-colors',
        flash === 'up' && 'border-mint-signal/50',
        flash === 'down' && 'border-crimson/50',
        className,
      )}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="h-7 w-7 rounded-full bg-[linear-gradient(135deg,#7C5CFF,#22D3EE)] flex-shrink-0 flex items-center justify-center text-[10px] font-mono text-void font-bold">
          {symbol.replace('$', '').slice(0, 2)}
        </div>
        <div className="min-w-0">
          <div className="text-[13px] font-medium text-text-hi truncate">{symbol}</div>
          <div className="text-mono-data text-text-lo">${price.toFixed(7)}</div>
        </div>
      </div>
      <Sparkline points={spark} />
      <div
        className={cn(
          'text-mono-data font-medium tabular-nums',
          up ? 'text-mint-signal' : 'text-crimson',
        )}
      >
        {up ? '+' : ''}
        {change.toFixed(1)}%
      </div>
    </div>
  )
}
