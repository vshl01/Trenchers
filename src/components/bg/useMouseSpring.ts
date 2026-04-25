import { useEffect, useRef } from 'react'

/**
 * Returns a ref to the current mouse position in 0..1 space,
 * with y flipped so 0,0 is bottom-left (matches GLSL uv convention).
 *
 * Each consumer lerps against this inside its own useFrame at the
 * stiffness it wants — keeps the shared source of truth stateless.
 */
export function useMouseSpring() {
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
