import { forwardRef, useRef, useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'ghost'

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'ref' | 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> & {
  variant?: Variant
  leading?: ReactNode
  trailing?: ReactNode
  children: ReactNode
  magnetic?: boolean
}

export const MagneticButton = forwardRef<HTMLButtonElement, Props>(function MagneticButton(
  { variant = 'primary', leading, trailing, children, className, magnetic = true, ...rest },
  ref,
) {
  const hostRef = useRef<HTMLButtonElement | null>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.8 })
  const sy = useSpring(my, { stiffness: 180, damping: 22, mass: 0.8 })
  const [hovered, setHovered] = useState(false)

  const onMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!magnetic || !hostRef.current) return
    const rect = hostRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    mx.set((e.clientX - cx) * 0.35)
    my.set((e.clientY - cy) * 0.35)
  }

  const reset = () => {
    mx.set(0)
    my.set(0)
    setHovered(false)
  }

  const base =
    'relative inline-flex items-center gap-2 px-6 h-12 rounded-full font-medium text-[15px] tracking-tight select-none overflow-hidden transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-core/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void'

  const primary =
    'text-void bg-[linear-gradient(135deg,#A78BFA_0%,#7C5CFF_45%,#5B3DF5_100%)] shadow-[0_0_0_1px_rgba(167,139,250,0.35),0_10px_40px_-10px_rgba(124,92,255,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]'

  const ghost =
    'glass glass-edge text-text-hi hover:text-white'

  return (
    <motion.button
      ref={(node) => {
        hostRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node
      }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={reset}
      style={{ x: magnetic ? sx : 0, y: magnetic ? sy : 0 }}
      className={cn(base, variant === 'primary' ? primary : ghost, className)}
      {...rest}
    >
      {/* Inner sheen on primary */}
      {variant === 'primary' && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(120px circle at var(--bx,50%) var(--by,50%), rgba(255,255,255,0.35), transparent 60%)',
            opacity: hovered ? 1 : 0.6,
            transition: 'opacity 300ms',
          }}
        />
      )}
      {leading && <span className="relative z-10 flex items-center">{leading}</span>}
      <span className="relative z-10">{children}</span>
      {trailing && <span className="relative z-10 flex items-center">{trailing}</span>}
    </motion.button>
  )
})
