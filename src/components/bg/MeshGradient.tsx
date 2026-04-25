import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import vert from '@/shaders/mesh.vert?raw'
import frag from '@/shaders/mesh.frag?raw'

type Props = {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>
  reduced: boolean
  opacityRef: React.MutableRefObject<number>
  scrollRef: React.MutableRefObject<number>
}

export function MeshGradient({ mouseRef, reduced, opacityRef, scrollRef }: Props) {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { size } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: { value: new THREE.Vector2(size.width, size.height) },
      uScroll: { value: 0 },
      uOpacity: { value: 1 },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useFrame((_, dt) => {
    const m = mat.current
    if (!m) return
    if (!reduced) m.uniforms.uTime.value += dt
    const mu = m.uniforms.uMouse.value as THREE.Vector2
    mu.x += (mouseRef.current.x - mu.x) * 0.08
    mu.y += (mouseRef.current.y - mu.y) * 0.08
    const res = m.uniforms.uRes.value as THREE.Vector2
    if (res.x !== size.width || res.y !== size.height) res.set(size.width, size.height)
    m.uniforms.uOpacity.value += (opacityRef.current - m.uniforms.uOpacity.value) * 0.08
    m.uniforms.uScroll.value += (scrollRef.current - m.uniforms.uScroll.value) * 0.08
  })

  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  )
}
