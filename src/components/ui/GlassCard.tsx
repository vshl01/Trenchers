import { forwardRef, useRef, type HTMLAttributes, type MouseEvent } from 'react'
import { cn } from '@/lib/utils'

type Props = HTMLAttributes<HTMLDivElement> & {
  as?: 'div' | 'article' | 'section'
  interactive?: boolean
  edge?: boolean
  tilt?: boolean
}

export const GlassCard = forwardRef<HTMLDivElement, Props>(function GlassCard(
  { className, children, interactive = true, edge = true, tilt = false, onMouseMove, ...rest },
  ref,
) {
  const internal = useRef<HTMLDivElement>(null)

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = (ref as React.RefObject<HTMLDivElement>)?.current ?? internal.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const mx = ((e.clientX - rect.left) / rect.width) * 100
    const my = ((e.clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--mx', `${mx}%`)
    el.style.setProperty('--my', `${my}%`)
    if (tilt) {
      const rx = ((my - 50) / 50) * -3
      const ry = ((mx - 50) / 50) * 3
      el.style.setProperty(
        'transform',
        `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`,
      )
    }
    onMouseMove?.(e)
  }

  const handleLeave = () => {
    const el = (ref as React.RefObject<HTMLDivElement>)?.current ?? internal.current
    if (!el) return
    if (tilt) el.style.removeProperty('transform')
  }

  return (
    <div
      ref={ref ?? internal}
      onMouseMove={interactive ? handleMove : undefined}
      onMouseLeave={tilt ? handleLeave : undefined}
      className={cn(
        'glass relative transition-transform duration-300',
        edge && 'glass-edge',
        interactive && 'mx-card',
        className,
      )}
      style={{ transformStyle: 'preserve-3d' }}
      {...rest}
    >
      {children}
    </div>
  )
})
