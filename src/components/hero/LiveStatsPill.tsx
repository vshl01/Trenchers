import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { liveStats } from '@/lib/fakeFeed'

export function LiveStatsPill() {
  const [traders, setTraders] = useState(liveStats.tradersToday)
  const [vol, setVol] = useState(liveStats.volume24h)
  const [wallets, setWallets] = useState(liveStats.walletsMirrored)

  useEffect(() => {
    const id = setInterval(() => {
      setTraders((p) => p + Math.floor(Math.random() * 3))
      setVol((p) => +(p + (Math.random() * 0.06 - 0.01)).toFixed(2))
      setWallets((p) => p + (Math.random() > 0.6 ? 1 : 0))
    }, 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ delay: 1.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="glass glass-edge inline-flex items-center gap-5 px-5 py-2.5 rounded-full"
      aria-live="polite"
    >
      <span className="flex items-center gap-1.5 text-mono-data">
        <Zap size={13} className="text-mint-signal" fill="currentColor" />
        <span className="text-text-hi tabular-nums">{traders.toLocaleString()}</span>
        <span className="text-text-lo">sniped today</span>
      </span>
      <span className="hidden sm:flex h-3 w-px bg-stroke-hi" aria-hidden />
      <span className="hidden sm:flex items-center gap-1.5 text-mono-data">
        <span className="text-text-hi tabular-nums">${vol.toFixed(1)}M</span>
        <span className="text-text-lo">24h vol</span>
      </span>
      <span className="hidden md:flex h-3 w-px bg-stroke-hi" aria-hidden />
      <span className="hidden md:flex items-center gap-1.5 text-mono-data">
        <span className="text-text-hi tabular-nums">{wallets.toLocaleString()}</span>
        <span className="text-text-lo">wallets mirrored</span>
      </span>
    </motion.div>
  )
}
