import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import vert from '@/shaders/mesh.vert?raw'
import frag from '@/shaders/noise.frag?raw'

export function NoiseVignette() {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { size } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(size.width, size.height) },
    }),
    [],
  )

  useFrame((_, dt) => {
    const m = mat.current
    if (!m) return
    m.uniforms.uTime.value += dt
    const res = m.uniforms.uRes.value as THREE.Vector2
    if (res.x !== size.width || res.y !== size.height) res.set(size.width, size.height)
  })

  return (
    <mesh frustumCulled={false} renderOrder={20}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </mesh>
  )
}
