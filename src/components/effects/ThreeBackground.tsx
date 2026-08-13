import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, Suspense } from 'react'
import type { Mesh } from 'three'

function FloatingTorus() {
  const ref = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.x = clock.elapsedTime * 0.15
    ref.current.rotation.y = clock.elapsedTime * 0.2
  })

  return (
    <mesh ref={ref} position={[3, 1, -4]}>
      <torusGeometry args={[1.2, 0.3, 16, 48]} />
      <meshStandardMaterial color="#D4AF37" wireframe transparent opacity={0.12} />
    </mesh>
  )
}

function FloatingIcosahedron() {
  const ref = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.x = clock.elapsedTime * -0.1
    ref.current.rotation.z = clock.elapsedTime * 0.12
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.5) * 0.3
  })

  return (
    <mesh ref={ref} position={[-3.5, -0.5, -5]}>
      <icosahedronGeometry args={[1.5, 0]} />
      <meshStandardMaterial color="#0B1F3A" wireframe transparent opacity={0.2} />
    </mesh>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.4} color="#D4AF37" />
      <FloatingTorus />
      <FloatingIcosahedron />
    </>
  )
}

export function ThreeBackground() {
  return (
    <div className="three-background" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
