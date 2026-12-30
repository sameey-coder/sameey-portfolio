import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const FRAGMENTS = [
  {
    geometry: 'slab',
    position: [-1.85, 1.25, -0.9],
    rotation: [0.35, -0.4, 0.28],
    scale: [0.09, 1.35, 0.42],
    color: '#a78bfa',
    opacity: 0.34,
    amp: 0.11,
    speed: 0.65,
    phase: 0.2,
  },
  {
    geometry: 'slab',
    position: [2.15, -0.75, -0.6],
    rotation: [-0.22, 0.55, -0.32],
    scale: [1.5, 0.07, 0.34],
    color: '#60a5fa',
    opacity: 0.3,
    amp: 0.09,
    speed: 0.55,
    phase: 1.1,
  },
  {
    geometry: 'slab',
    position: [-1.35, -1.35, 0.35],
    rotation: [0.5, 0.25, -0.55],
    scale: [0.06, 1.1, 0.24],
    color: '#818cf8',
    opacity: 0.4,
    amp: 0.08,
    speed: 0.72,
    phase: 2,
  },
  {
    geometry: 'octa',
    position: [1.9, 1.45, 0.55],
    rotation: [0.2, 0.4, 0.1],
    scale: 0.24,
    color: '#c4b5fd',
    opacity: 0.48,
    amp: 0.12,
    speed: 0.6,
    phase: 0.8,
  },
  {
    geometry: 'tetra',
    position: [-2.25, -0.2, 0.8],
    rotation: [0.6, -0.3, 0.4],
    scale: 0.28,
    color: '#60a5fa',
    opacity: 0.42,
    amp: 0.1,
    speed: 0.78,
    phase: 1.7,
  },
  {
    geometry: 'slab',
    position: [0.65, 1.85, -1.2],
    rotation: [0.15, -0.25, 0.42],
    scale: [1.15, 0.05, 0.18],
    color: '#a78bfa',
    opacity: 0.26,
    amp: 0.07,
    speed: 0.5,
    phase: 2.4,
  },
  {
    geometry: 'octa',
    position: [-0.85, -1.8, -0.5],
    rotation: [-0.4, 0.5, 0.2],
    scale: 0.18,
    color: '#818cf8',
    opacity: 0.45,
    amp: 0.09,
    speed: 0.68,
    phase: 3.1,
  },
  {
    geometry: 'slab',
    position: [2.45, 0.45, -1.4],
    rotation: [0.4, 0.3, 0.15],
    scale: [0.05, 1.55, 0.16],
    color: '#6366f1',
    opacity: 0.32,
    amp: 0.1,
    speed: 0.58,
    phase: 0.4,
  },
  {
    geometry: 'tetra',
    position: [0.2, -2, 0.9],
    rotation: [0.3, -0.6, 0.5],
    scale: 0.14,
    color: '#c4b5fd',
    opacity: 0.5,
    amp: 0.08,
    speed: 0.82,
    phase: 2.8,
  },
  {
    geometry: 'slab',
    position: [-2, 1.95, 0.2],
    rotation: [-0.3, 0.2, 0.18],
    scale: [0.75, 0.05, 0.12],
    color: '#60a5fa',
    opacity: 0.28,
    amp: 0.06,
    speed: 0.52,
    phase: 1.4,
  },
]

function ArchitecturalPlanes() {
  const plane = useMemo(() => new THREE.BoxGeometry(3.6, 2.4, 0.02), [])

  return (
    <group position={[0, 0, -1.65]}>
      <mesh geometry={plane} rotation={[0.18, -0.28, 0.12]}>
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.035}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <lineSegments rotation={[0.18, -0.28, 0.12]}>
        <edgesGeometry args={[plane]} />
        <lineBasicMaterial color="#8b5cf6" transparent opacity={0.12} />
      </lineSegments>
      <mesh position={[0.25, -0.1, -0.28]} rotation={[-0.15, 0.32, -0.18]}>
        <boxGeometry args={[2.8, 1.9, 0.02]} />
        <meshBasicMaterial
          color="#a78bfa"
          transparent
          opacity={0.04}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

function Fragments({ reducedMotion }) {
  const group = useRef(null)

  useFrame((state) => {
    if (!group.current || reducedMotion) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((child, i) => {
      const f = FRAGMENTS[i]
      if (!f) return
      child.position.y = f.position[1] + Math.sin(t * f.speed + f.phase) * f.amp
      child.rotation.x = f.rotation[0] + Math.sin(t * f.speed * 0.4 + f.phase) * 0.06
      child.rotation.y = f.rotation[1] + Math.cos(t * f.speed * 0.35 + f.phase) * 0.07
    })
  })

  return (
    <group ref={group}>
      {FRAGMENTS.map((fragment, i) => (
        <mesh
          key={i}
          position={fragment.position}
          rotation={fragment.rotation}
        >
          {fragment.geometry === 'octa' ? (
            <octahedronGeometry args={[fragment.scale, 0]} />
          ) : fragment.geometry === 'tetra' ? (
            <tetrahedronGeometry args={[fragment.scale, 0]} />
          ) : (
            <boxGeometry args={fragment.scale} />
          )}
          <meshPhysicalMaterial
            color={fragment.color}
            transparent
            opacity={fragment.opacity}
            roughness={0.18}
            metalness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.2}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function AmbientDust({ reducedMotion }) {
  const ref = useRef(null)
  const count = 28
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const r = 2.4 + ((i * 37) % 16) / 10
      const theta = (i / count) * Math.PI * 2 * 3
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame((state) => {
    if (!ref.current || reducedMotion) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color="#c4b5fd"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function Artifact({ reducedMotion }) {
  const group = useRef(null)
  const outer = useRef(null)
  const inner = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (reducedMotion) return undefined
    const onMove = (e) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reducedMotion])

  useFrame((state) => {
    if (reducedMotion) return
    const t = state.clock.elapsedTime
    pointer.current.x += (target.current.x - pointer.current.x) * 0.04
    pointer.current.y += (target.current.y - pointer.current.y) * 0.04

    if (group.current) {
      const baseX = -pointer.current.y * 0.18
      const baseY = pointer.current.x * 0.24
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        baseX + Math.sin(t * 0.2) * 0.05,
        0.05,
      )
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        baseY + Math.sin(t * 0.14) * 0.12,
        0.05,
      )
    }

    if (outer.current) {
      outer.current.rotation.z = t * 0.06
      outer.current.rotation.x = Math.sin(t * 0.16) * 0.1
    }
    if (inner.current) {
      inner.current.rotation.y = -t * 0.18
      inner.current.rotation.z = Math.cos(t * 0.13) * 0.08
    }
  })

  return (
    <group ref={group} position={[0.7, 0.05, 0]}>
      <ArchitecturalPlanes />
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={reducedMotion ? 0 : 0.18}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        <mesh ref={outer} scale={1.45}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#6d7dff"
            emissive="#4338ca"
            emissiveIntensity={0.35}
            metalness={0.55}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.12}
            reflectivity={1}
            distort={reducedMotion ? 0.14 : 0.26}
            speed={reducedMotion ? 0 : 1.1}
            transparent
            opacity={0.88}
          />
        </mesh>

        <mesh ref={inner} scale={1.02}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color="#c4b5fd"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        <mesh scale={0.36}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#6366f1"
            emissiveIntensity={1.8}
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>
      </Float>

      <Fragments reducedMotion={reducedMotion} />
      <AmbientDust reducedMotion={reducedMotion} />
    </group>
  )
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.28} />
      <directionalLight position={[4, 5, 4]} intensity={1.25} color="#eef2ff" />
      <pointLight position={[-4, -2, 3]} intensity={16} color="#8b5cf6" distance={12} />
      <pointLight position={[4, 2, -3]} intensity={14} color="#60a5fa" distance={12} />
      <pointLight position={[-2, 3, -3]} intensity={9} color="#6366f1" distance={10} />
      <spotLight
        position={[0, 6, 2]}
        intensity={7}
        angle={0.5}
        penumbra={1}
        color="#c4b5fd"
      />
    </>
  )
}

export default function HeroScene() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? 'demand' : 'always'}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0a0a0b']} />
        <fog attach="fog" args={['#0a0a0b', 6, 11]} />
        <SceneLights />
        <Artifact reducedMotion={reducedMotion} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(10,10,11,0.25)_55%,rgba(10,10,11,0.95)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/80 to-transparent" />
    </div>
  )
}
