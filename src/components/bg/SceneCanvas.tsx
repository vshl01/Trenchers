import { Canvas } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { MeshGradient } from './MeshGradient'
import { ParticleField } from './ParticleField'
import { NoiseVignette } from './NoiseVignette'
import { WhaleScene } from './WhaleScene'
import { useActiveScene } from './useSceneRouter'
import { useMouseSpring } from './useMouseSpring'
import { useReducedMotion } from '@/lib/hooks/useReducedMotion'

export function SceneCanvas() {
  const reduced = useReducedMotion()
  const { scene, progress } = useActiveScene()
  const [isTouch, setIsTouch] = useState(false)

  const mouseRef = useMouseSpring()
  const scrollRef = useRef(0)
  const meshOpacityRef = useRef(1)
  const whaleProgressRef = useRef(0)

  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none), (pointer: coarse)').matches)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = h > 0 ? window.scrollY / h : 0
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    meshOpacityRef.current = scene === 'whale' ? 0.3 : 1
    whaleProgressRef.current = progress
  }, [scene, progress])

  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        contain: 'strict',
      }}
    >
      <Canvas
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: false,
          preserveDrawingBuffer: false,
        }}
        dpr={isTouch ? [1, 1] : [1, 1.5]}
        frameloop={reduced ? 'demand' : 'always'}
        camera={{ position: [0, 0, 6], fov: 55 }}
        style={{ background: 'transparent' }}
      >
        <MeshGradient
          mouseRef={mouseRef}
          reduced={reduced}
          opacityRef={meshOpacityRef}
          scrollRef={scrollRef}
        />
        {!reduced && !isTouch && <ParticleField mouseRef={mouseRef} count={1400} />}
        <WhaleScene active={scene === 'whale'} progressRef={whaleProgressRef} />
        {!reduced && <NoiseVignette />}
      </Canvas>
    </div>
  )
}

export default SceneCanvas
