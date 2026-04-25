import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  children: ReactNode
  className?: string
  radius?: string
  from?: string
  via?: string
  to?: string
}

export function GradientBorder({
  children,
  className,
  radius = '20px',
  from = 'rgba(124,92,255,0.6)',
  via = 'rgba(34,211,238,0.35)',
  to = 'rgba(255,255,255,0.04)',
}: Props) {
  return (
    <div
      className={cn('relative isolate', className)}
      style={{ borderRadius: radius }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          borderRadius: radius,
          padding: 1,
          background: `linear-gradient(135deg, ${from}, ${via}, ${to})`,
          WebkitMask:
            'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      {children}
    </div>
  )
}
