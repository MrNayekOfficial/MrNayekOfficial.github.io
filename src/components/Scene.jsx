import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { palette } from '../lib/palette'

function makeGlowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.18, 'rgba(190,240,236,0.7)')
  g.addColorStop(0.5, 'rgba(70,150,180,0.16)')
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(canvas)
}

function DataStream({ count = 150 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 9
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9
      arr[i * 3 + 2] = -3 + Math.random() * 5
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    const attr = ref.current?.geometry?.attributes?.position
    if (!attr) return
    for (let i = 0; i < count; i += 1) {
      attr.array[i * 3 + 1] += delta * (0.22 + (i % 5) * 0.045)
      if (attr.array[i * 3 + 1] > 4.5) attr.array[i * 3 + 1] = -4.5
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#79c6cf"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.38}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function StarField({ count = 1200 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const r = 7 + Math.random() * 12
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.cos(phi)
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.006
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#e6dcc8"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.62}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Nebula() {
  const texture = useMemo(() => makeGlowTexture(), [])
  const glows = useMemo(() => [
    { p: [-2.8, 1.4, -3], s: 5.2, c: '#1c5f70', o: 0.3 },
    { p: [3.2, -1.5, -4], s: 6.4, c: '#4a3d7a', o: 0.24 },
    { p: [1.5, 2.3, -5], s: 4.2, c: '#6b4a2c', o: 0.18 },
  ], [])

  return glows.map((g, i) => (
    <sprite key={i} position={g.p} scale={[g.s, g.s, 1]}>
      <spriteMaterial
        map={texture}
        color={g.c}
        transparent
        opacity={g.o}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  ))
}

function OrbitRing({ radius, tilt, speed, color, dotCount = 3, opacity = 0.42 }) {
  const group = useRef()
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * speed
  })
  const dots = useMemo(
    () => Array.from({ length: dotCount }, (_, i) => (i / dotCount) * Math.PI * 2),
    [dotCount],
  )
  return (
    <group ref={group} rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.0035, 6, 180]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} />
      </mesh>
      {dots.map((angle, i) => (
        <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color={color} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function NeuralCore({ reduce }) {
  const group = useRef()
  const visor = useRef()
  const shell = useRef()
  const target = useRef({ x: 1.45, y: 0, scale: 1 })
  const drag = useRef({ active: false, x: 0, y: 0, rotX: 0, rotY: 0, spin: 0, pulse: 0 })
  const { gl } = useThree()

  useEffect(() => {
    const el = gl?.domElement
    if (!el || reduce) return undefined
    const down = (e) => {
      if (e.pointerType === 'touch') return
      drag.current.active = true
      drag.current.x = e.clientX
      drag.current.y = e.clientY
      el.setPointerCapture?.(e.pointerId)
    }
    const move = (e) => {
      if (!drag.current.active) return
      drag.current.rotY += (e.clientX - drag.current.x) * 0.007
      drag.current.rotX += (e.clientY - drag.current.y) * 0.005
      drag.current.x = e.clientX
      drag.current.y = e.clientY
    }
    const up = (e) => {
      if (!drag.current.active) return
      drag.current.active = false
      el.releasePointerCapture?.(e.pointerId)
    }
    const click = () => { drag.current.pulse = 1 }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('click', click)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('click', click)
    }
  }, [gl, reduce])

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return

    const isWide = state.viewport.width > 8
    const scroll = typeof window !== 'undefined' ? window.scrollY / window.innerHeight : 0
    target.current.x = isWide ? 1.5 : 0
    target.current.y = isWide ? 0.05 : 0.5
    target.current.scale = isWide ? (1 - Math.min(scroll, 1) * 0.16) * (1 + drag.current.pulse * 0.06) : 0.78

    g.position.x = THREE.MathUtils.lerp(g.position.x, target.current.x, 0.05)
    g.position.y = THREE.MathUtils.lerp(g.position.y, target.current.y, 0.05)
    const s = THREE.MathUtils.lerp(g.scale.x, target.current.scale, 0.05)
    g.scale.setScalar(s)
    drag.current.pulse *= 0.93

    if (!reduce) {
      if (!drag.current.active) drag.current.spin += delta * 0.1
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, drag.current.rotY + drag.current.spin + state.pointer.x * 0.16, 0.08)
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, drag.current.rotX - state.pointer.y * 0.14, 0.06)
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, state.pointer.x * 0.06, 0.04)
      if (shell.current) shell.current.rotation.y -= delta * (0.22 + drag.current.pulse * 1.4)
      if (visor.current) {
        visor.current.material.emissiveIntensity = 1.7 + Math.sin(state.clock.elapsedTime * 2.4) * 0.55 + drag.current.pulse * 2.4
      }
    }
  })

  return (
    <group ref={group} position={[1.45, 0, 0]}>
      <Float speed={reduce ? 0 : 1.2} rotationIntensity={reduce ? 0 : 0.12} floatIntensity={reduce ? 0 : 0.28}>
        <group>
          {/* outer wireframe intelligence field */}
          <mesh ref={shell}>
            <icosahedronGeometry args={[1.38, 1]} />
            <meshBasicMaterial color={palette.cyan} wireframe transparent opacity={0.2} />
          </mesh>

          {/* head chassis */}
          <mesh>
            <icosahedronGeometry args={[0.98, 1]} />
            <meshStandardMaterial
              color="#0b1a28"
              metalness={0.88}
              roughness={0.22}
              flatShading
              emissive="#0a3644"
              emissiveIntensity={0.4}
            />
          </mesh>

          {/* visor / eyes */}
          <mesh ref={visor} position={[0, 0.13, 0.84]}>
            <boxGeometry args={[1.08, 0.2, 0.14]} />
            <meshStandardMaterial color="#08131c" emissive={palette.cyan} emissiveIntensity={1.9} metalness={0.5} roughness={0.2} />
          </mesh>
          {[-0.28, 0, 0.28].map((x) => (
            <mesh key={x} position={[x, 0.13, 0.92]}>
              <boxGeometry args={[0.12, 0.08, 0.02]} />
              <meshBasicMaterial color={palette.warm} transparent opacity={0.92} />
            </mesh>
          ))}
          <mesh position={[0, -0.33, 0.82]}>
            <boxGeometry args={[0.64, 0.06, 0.1]} />
            <meshBasicMaterial color={palette.violet} transparent opacity={0.85} />
          </mesh>
          {/* inner core */}
          <mesh position={[0, -0.02, 0]}>
            <octahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial color={palette.cyan} emissive={palette.cyan} emissiveIntensity={1.3} wireframe transparent opacity={0.5} />
          </mesh>
          <mesh position={[0, -0.02, 0]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="#d8f4ef" emissive={palette.cyan} emissiveIntensity={2} />
          </mesh>

          {/* side modules */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 1.02, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.16, 0.16, 0.1, 24]} />
              <meshStandardMaterial color="#122636" metalness={0.9} roughness={0.25} emissive={side === 1 ? palette.violet : palette.cyan} emissiveIntensity={0.32} />
            </mesh>
          ))}

          {/* neck and shoulder array */}
          <mesh position={[0, -1.18, 0]}>
            <cylinderGeometry args={[0.17, 0.24, 0.42, 20]} />
            <meshStandardMaterial color="#0d1d2b" metalness={0.85} roughness={0.3} />
          </mesh>
          {[-0.55, 0.55].map((x) => (
            <mesh key={x} position={[x, -1.42, 0]} rotation={[0, 0, x > 0 ? -0.35 : 0.35]}>
              <boxGeometry args={[0.55, 0.08, 0.24]} />
              <meshStandardMaterial color="#122636" metalness={0.9} roughness={0.28} />
            </mesh>
          ))}
          <mesh position={[0, -1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.98, 0.018, 8, 120]} />
            <meshBasicMaterial color={palette.violet} transparent opacity={0.65} />
          </mesh>
          <mesh position={[0, -1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.36, 0.006, 6, 120]} />
            <meshBasicMaterial color={palette.cyan} transparent opacity={0.3} />
          </mesh>
          {/* antenna */}
          <mesh position={[0, 1.16, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.45, 12]} />
            <meshStandardMaterial color="#9fc4cc" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.4, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial color={palette.pink} emissive={palette.pink} emissiveIntensity={1.7} />
          </mesh>
        </group>
      </Float>

      <OrbitRing radius={1.92} tilt={[1.16, 0.3, 0]} speed={0.14} color={palette.cyan} />
      <OrbitRing radius={2.35} tilt={[0.45, -0.6, 0.4]} speed={-0.09} color={palette.violet} dotCount={4} opacity={0.3} />
      <OrbitRing radius={2.72} tilt={[1.5, 0.1, -0.3]} speed={0.06} color={palette.pink} dotCount={2} opacity={0.18} />

      <pointLight position={[2.4, 2.2, 3]} color={palette.cyan} intensity={15} distance={11} />
      <pointLight position={[-2.2, 2.4, 2]} color={palette.amber} intensity={12} distance={9} />
      <pointLight position={[-2.6, -1.6, 2]} color={palette.violet} intensity={11} distance={10} />
      <ambientLight intensity={0.5} />
    </group>
  )
}

function SceneContent({ reduce }) {
  return (
    <>
      <StarField />
      <DataStream />
      <Nebula />
      <NeuralCore reduce={reduce} />
    </>
  )
}

export default function Scene({ reduce = false }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 46 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <SceneContent reduce={reduce} />
      </Suspense>
    </Canvas>
  )
}
