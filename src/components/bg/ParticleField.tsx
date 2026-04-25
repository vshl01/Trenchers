import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import vert from '@/shaders/particles.vert?raw'
import frag from '@/shaders/particles.frag?raw'

type Props = {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>
  count?: number
}

export function ParticleField({ mouseRef, count = 1400 }: Props) {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { size } = useThree()
  const shockRef = useRef({
    strength: 0,
    origin: new THREE.Vector2(0, 0),
    nextAt: performance.now() + 8000,
  })

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const offsets = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    const dummy = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      offsets[i * 3 + 0] = (Math.random() - 0.5) * 4
      offsets[i * 3 + 1] = (Math.random() - 0.5) * 2.4
      offsets[i * 3 + 2] = (Math.random() - 0.5) * 3.0
      seeds[i] = Math.random()
    }
    g.setAttribute('position', new THREE.BufferAttribute(dummy, 3))
    g.setAttribute('aOffset', new THREE.BufferAttribute(offsets, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    return g
  }, [count])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uShock: { value: 0 },
      uShockOrigin: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  )

  useFrame((_, dt) => {
    const m = mat.current
    if (!m) return
    m.uniforms.uTime.value += dt

    // Mouse in plane-space (aspect-corrected, -1..1 y flipped)
    const mx = (mouseRef.current.x - 0.5) * (size.width / size.height) * 2
    const my = (mouseRef.current.y - 0.5) * 2
    const mu = m.uniforms.uMouse.value as THREE.Vector2
    mu.x += (mx - mu.x) * 0.08
    mu.y += (my - mu.y) * 0.08

    // Shockwave scheduler
    const now = performance.now()
    if (now >= shockRef.current.nextAt) {
      const edge = Math.floor(Math.random() * 4)
      shockRef.current.origin.set(
        edge === 0 ? -1.8 : edge === 1 ? 1.8 : (Math.random() - 0.5) * 3,
        edge === 2 ? -1.2 : edge === 3 ? 1.2 : (Math.random() - 0.5) * 2,
      )
      shockRef.current.strength = 1
      shockRef.current.nextAt = now + 7000 + Math.random() * 4000
    }
    shockRef.current.strength *= 0.955
    m.uniforms.uShock.value = shockRef.current.strength
    ;(m.uniforms.uShockOrigin.value as THREE.Vector2).copy(shockRef.current.origin)
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={mat}
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
