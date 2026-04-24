import { useEffect, useRef } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

export function useMouse() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 520, damping: 38, mass: 0.6 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [x, y])

  return { x, y, sx, sy }
}

/** Normalized mouse as a ref, for non-React use (shaders, etc.) */
export function useMouseRef() {
  const ref = useRef({ x: 0.5, y: 0.5 })
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      ref.current.x = e.clientX / window.innerWidth
      ref.current.y = 1 - e.clientY / window.innerHeight
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return ref
}
