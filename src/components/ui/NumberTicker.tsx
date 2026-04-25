import { useEffect, useRef, useState } from 'react'
import { useInViewReveal } from '@/lib/hooks/useInViewReveal'

type Props = {
  value: number
  duration?: number
  prefix?: string
  suffix?: string
  decimals?: number
  className?: string
}

export function NumberTicker({
  value,
  duration = 1400,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
}: Props) {
  const { ref, inView } = useInViewReveal<HTMLSpanElement>(0.3)
  const [display, setDisplay] = useState(0)
  const startRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!inView) return
    const from = 0
    const to = value
    const step = (now: number) => {
      if (startRef.current == null) startRef.current = now
      const t = Math.min((now - startRef.current) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 4) // easeOutQuart
      setDisplay(from + (to - from) * eased)
      if (t < 1) rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      startRef.current = null
    }
  }, [inView, value, duration])

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-US')

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
