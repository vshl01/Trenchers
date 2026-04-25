import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState<'link' | 'card' | null>(null)
  const [label, setLabel] = useState<string | null>(null)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const dotX = useSpring(x, { stiffness: 1200, damping: 60, mass: 0.2 })
  const dotY = useSpring(y, { stiffness: 1200, damping: 60, mass: 0.2 })
  const ringX = useSpring(x, { stiffness: 200, damping: 26, mass: 1 })
  const ringY = useSpring(y, { stiffness: 200, damping: 26, mass: 1 })

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const linkish = target.closest('a, button, [role="button"], [data-cursor]') as HTMLElement | null
      if (!linkish) {
        setHovering(null)
        setLabel(null)
        return
      }
      setHovering(linkish.dataset.cursor === 'card' ? 'card' : 'link')
      setLabel(linkish.dataset.cursorLabel ?? null)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [x, y])

  if (!enabled) return null

  const ringScale = hovering === 'card' ? 2.2 : hovering === 'link' ? 1.6 : 1

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
      >
        <div className="h-2.5 w-2.5 rounded-full bg-violet-hi shadow-[0_0_16px_rgba(167,139,250,0.8)]" />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998]"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="h-9 w-9 rounded-full border flex items-center justify-center"
          style={{
            borderColor: hovering ? 'rgba(34,211,238,0.85)' : 'rgba(255,255,255,0.28)',
            mixBlendMode: hovering ? 'normal' : 'difference',
          }}
          animate={{ scale: ringScale }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        >
          {label && (
            <span className="absolute -bottom-7 text-[10px] font-mono uppercase tracking-[0.14em] text-cyan-hi whitespace-nowrap">
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>
    </>
  )
}
