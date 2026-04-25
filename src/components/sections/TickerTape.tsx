import { generateTrades } from '@/lib/fakeFeed'

export function TickerTape() {
  const items = [...generateTrades(16, 11), ...generateTrades(16, 23)]
  return (
    <section className="relative py-8 border-y border-stroke bg-[rgba(11,13,20,0.55)] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none scanlines opacity-60" />
      <div
        className="marquee"
        style={{ ['--marquee-duration' as string]: '70s' }}
        aria-hidden
      >
        {items.concat(items).map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-2 px-6 whitespace-nowrap text-mono-data"
          >
            <span className={t.direction === 'buy' ? 'text-mint-signal' : 'text-crimson'}>
              {t.direction === 'buy' ? 'BUY' : 'SELL'}
            </span>
            <span className="text-text-hi">{t.symbol}</span>
            <span className="text-text-lo">{t.sizeSol.toFixed(2)} SOL</span>
            <span className={t.direction === 'buy' ? 'text-mint-signal' : 'text-crimson'}>
              {t.delta > 0 ? '+' : ''}
              {t.delta.toFixed(1)}%
            </span>
            <span className="text-text-dim">·</span>
            <span className="text-text-lo">{(t.latencyMs / 1000).toFixed(2)}s</span>
            <span className="text-text-dim mx-3">|</span>
          </span>
        ))}
      </div>
    </section>
  )
}
