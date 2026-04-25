import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

type Node = { pos: THREE.Vector3; size: number; isWhale: boolean }

function makeGraph(count: number) {
  const nodes: Node[] = []
  nodes.push({ pos: new THREE.Vector3(0, 0, 0), size: 0.18, isWhale: true })
  for (let i = 1; i < count; i++) {
    const theta = (i / count) * Math.PI * 2 + Math.random() * 0.5
    const r = 0.8 + Math.random() * 1.6
    const y = (Math.random() - 0.5) * 1.1
    nodes.push({
      pos: new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r - 0.4),
      size: 0.035 + Math.random() * 0.055,
      isWhale: false,
    })
  }
  return nodes
}

type Props = {
  active: boolean
  progressRef: React.MutableRefObject<number>
}

export function WhaleScene({ active, progressRef }: Props) {
  const group = useRef<THREE.Group>(null)
  const opacity = useRef(0)

  const nodes = useMemo(() => makeGraph(44), [])
  const edges = useMemo(() => {
    const pairs: [number, number][] = []
    const whale = nodes[0]
    const sorted = nodes
      .map((n, i) => ({ i, d: whale.pos.distanceTo(n.pos) }))
      .filter((x) => x.i !== 0)
      .sort((a, b) => a.d - b.d)
      .slice(0, 6)
    sorted.forEach((s) => pairs.push([0, s.i]))
    for (let i = 1; i < nodes.length; i++) {
      if (Math.random() > 0.86) pairs.push([i, (i + 3) % nodes.length])
    }
    return pairs
  }, [nodes])

  const lineGeom = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const positions = new Float32Array(edges.length * 2 * 3)
    edges.forEach((pair, i) => {
      const a = nodes[pair[0]].pos
      const b = nodes[pair[1]].pos
      positions[i * 6 + 0] = a.x
      positions[i * 6 + 1] = a.y
      positions[i * 6 + 2] = a.z
      positions[i * 6 + 3] = b.x
      positions[i * 6 + 4] = b.y
      positions[i * 6 + 5] = b.z
    })
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [edges, nodes])

  useFrame((_, dt) => {
    const target = active ? 1 : 0
    opacity.current += (target - opacity.current) * 0.06
    if (group.current) {
      group.current.visible = opacity.current > 0.01
      group.current.rotation.y += dt * 0.05
      const s = 0.4 + opacity.current * 0.7 + progressRef.current * 0.25
      group.current.scale.setScalar(s)
    }
  })

  return (
    <group ref={group} position={[0, 0, 0]}>
      <lineSegments geometry={lineGeom}>
        <lineBasicMaterial
          color="#7C5CFF"
          transparent
          opacity={0.35}
          depthTest={false}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
      {nodes.map((n, i) => (
        <mesh key={i} position={n.pos.toArray()}>
          <sphereGeometry args={[n.size, 16, 16]} />
          <meshBasicMaterial
            color={n.isWhale ? '#14F195' : i % 3 === 0 ? '#22D3EE' : '#7C5CFF'}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
      <mesh position={nodes[0].pos.toArray()}>
        <sphereGeometry args={[0.36, 24, 24]} />
        <meshBasicMaterial color="#14F195" transparent opacity={0.1} />
      </mesh>
    </group>
  )
}
