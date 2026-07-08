'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const ref = useRef<THREE.Points>(null)
  const lineRef = useRef<THREE.LineSegments>(null)

  const particleCount = 200

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    const col = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      pos[i3] = (Math.random() - 0.5) * 20
      pos[i3 + 1] = (Math.random() - 0.5) * 20
      pos[i3 + 2] = (Math.random() - 0.5) * 10

      // Mix of blue, purple, and cyan
      const colorChoice = Math.random()
      if (colorChoice < 0.33) {
        col[i3] = 0; col[i3 + 1] = 0.4; col[i3 + 2] = 1 // Blue
      } else if (colorChoice < 0.66) {
        col[i3] = 0.55; col[i3 + 1] = 0.36; col[i3 + 2] = 0.96 // Purple
      } else {
        col[i3] = 0; col[i3 + 1] = 0.94; col[i3 + 2] = 1 // Cyan
      }
    }
    return [pos, col]
  }, [])

  // Create connecting lines between nearby particles
  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const linePositions: number[] = []
    const lineColors: number[] = []

    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const i3 = i * 3
        const j3 = j * 3
        const dx = positions[i3] - positions[j3]
        const dy = positions[i3 + 1] - positions[j3 + 1]
        const dz = positions[i3 + 2] - positions[j3 + 2]
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (dist < 2.5) {
          linePositions.push(
            positions[i3], positions[i3 + 1], positions[i3 + 2],
            positions[j3], positions[j3 + 1], positions[j3 + 2]
          )
          const alpha = 1 - dist / 2.5
          lineColors.push(
            0, 0.4 * alpha, 1 * alpha,
            0.55 * alpha, 0.36 * alpha, 0.96 * alpha
          )
        }
      }
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3))
    return geometry
  }, [positions])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.15
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3
    }
    if (lineRef.current) {
      lineRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
      lineRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.15
      lineRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3
    }
  })

  return (
    <group>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          vertexColors
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      <lineSegments ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  )
}

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null)
  const mesh2Ref = useRef<THREE.Mesh>(null)
  const mesh3Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.15
      meshRef.current.rotation.y = t * 0.1
      meshRef.current.position.y = Math.sin(t * 0.5) * 0.5 + 2
      meshRef.current.position.x = Math.cos(t * 0.3) * 0.3 + 4
    }
    if (mesh2Ref.current) {
      mesh2Ref.current.rotation.x = t * 0.1
      mesh2Ref.current.rotation.z = t * 0.12
      mesh2Ref.current.position.y = Math.sin(t * 0.4 + 1) * 0.8 - 2
      mesh2Ref.current.position.x = Math.cos(t * 0.2) * 0.5 - 5
    }
    if (mesh3Ref.current) {
      mesh3Ref.current.rotation.y = t * 0.08
      mesh3Ref.current.rotation.z = t * 0.15
      mesh3Ref.current.position.y = Math.sin(t * 0.3 + 2) * 1 + 1
      mesh3Ref.current.position.x = Math.cos(t * 0.15) * 0.3 - 2
    }
  })

  return (
    <group>
      <mesh ref={meshRef} position={[4, 2, -3]}>
        <octahedronGeometry args={[0.6, 0]} />
        <meshBasicMaterial color="#0066FF" wireframe transparent opacity={0.3} />
      </mesh>
      <mesh ref={mesh2Ref} position={[-5, -2, -4]}>
        <icosahedronGeometry args={[0.8, 0]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.2} />
      </mesh>
      <mesh ref={mesh3Ref} position={[-2, 1, -5]}>
        <torusGeometry args={[0.5, 0.2, 8, 16]} />
        <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.2} />
      </mesh>
    </group>
  )
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <ParticleField />
        <FloatingGeometry />
      </Canvas>
    </div>
  )
}
