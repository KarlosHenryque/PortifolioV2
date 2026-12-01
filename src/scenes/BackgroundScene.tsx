// Canvas fixo atrás da página inteira: núcleo do hero + campo de partículas.
// A câmera desce com o scroll, ligando as seções; o núcleo encolhe e some ao sair do hero.
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Environment,
  Lightformer,
  MeshDistortMaterial,
  MeshTransmissionMaterial,
  PerformanceMonitor,
  useProgress,
} from '@react-three/drei'
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { lowPower, reducedMotion } from '../lib/device'
import { setLoad } from '../lib/loadState'

const Effects = lazy(() => import('./Effects'))

const CYAN = '#00e5c8'
const VIOLET = '#7c5cfc'
const PINK = '#f048b8'
const CAMERA_TRAVEL = 26 // unidades que a câmera desce do topo ao fim da página

// Mouse em coordenadas normalizadas (-1..1). O canvas tem pointer-events: none, então ouvimos a janela.
const pointer = { x: 0, y: 0 }
if (typeof window !== 'undefined' && !reducedMotion) {
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    },
    { passive: true },
  )
}

const scroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight
  return {
    hero: window.scrollY / window.innerHeight, // 0 no topo, 1 quando o hero saiu
    page: max > 0 ? window.scrollY / max : 0,
  }
}

const damp = THREE.MathUtils.damp

/** Partículas instanciadas (uma draw call) espalhadas numa caixa. */
function Particles({
  count,
  spread,
  colors,
}: {
  count: number
  spread: [number, number, number, number]
  colors: string[]
}) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const [w, top, bottom, depth] = spread

  useEffect(() => {
    const mesh = ref.current!
    const m = new THREE.Matrix4()
    const c = new THREE.Color()
    for (let i = 0; i < count; i++) {
      const s = 0.35 + Math.random() ** 4 * 1.4
      m.makeScale(s, s, s)
      m.setPosition(
        (Math.random() - 0.5) * w,
        bottom + Math.random() * (top - bottom),
        -Math.random() * depth + 2,
      )
      mesh.setMatrixAt(i, m)
      mesh.setColorAt(
        i,
        c.set(
          colors[Math.random() < 0.6 ? 0 : 1 + Math.floor(Math.random() * (colors.length - 1))],
        ),
      )
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [count, w, top, bottom, depth, colors])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <icosahedronGeometry args={[0.022, 0]} />
      <meshBasicMaterial transparent opacity={0.7} />
    </instancedMesh>
  )
}

/** Partículas em casca esférica que orbitam o núcleo. */
function Halo({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  useEffect(() => {
    const mesh = ref.current!
    const m = new THREE.Matrix4()
    const v = new THREE.Vector3()
    const c = new THREE.Color()
    const palette = [CYAN, VIOLET, PINK, '#ffffff']
    for (let i = 0; i < count; i++) {
      v.randomDirection().multiplyScalar(2.3 + Math.random() * 1.8)
      v.y *= 0.55 // achatado, como um disco inclinado
      const s = 0.3 + Math.random() * 0.8
      m.makeScale(s, s, s).setPosition(v)
      mesh.setMatrixAt(i, m)
      mesh.setColorAt(i, c.set(palette[i % palette.length]))
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [count])

  useFrame((_, dt) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y += dt * 0.08
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} rotation={[0.35, 0, -0.2]}>
      <icosahedronGeometry args={[0.026, 0]} />
      <meshBasicMaterial />
    </instancedMesh>
  )
}

/** O "núcleo": cristal com transmissão (ou material distorcido no modo leve) + nó luminoso dentro. */
function Core({ quality }: { quality: 'high' | 'low' }) {
  const group = useRef<THREE.Group>(null)
  const crystal = useRef<THREE.Mesh>(null)
  const knot = useRef<THREE.Mesh>(null)
  const shell = useRef<THREE.LineSegments>(null)
  const { viewport, size } = useThree()
  const desktop = size.width >= 1024
  const baseX = desktop ? Math.min(viewport.width * 0.3, 4) : 0
  const baseY = desktop ? 0 : -2.3
  const baseScale = desktop ? 1 : 0.72
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.05, 1)), [])

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const { hero } = scroll()
    const t = Math.min(hero, 1.4)
    g.visible = hero < 1.5 // fora do hero: não renderiza (economiza o passe de transmissão)
    if (!g.visible) return

    // Transformação com o scroll: encolhe, gira e se afasta
    g.position.x = damp(g.position.x, baseX * (1 - t * 0.6), 4, dt)
    g.position.y = damp(g.position.y, baseY + t * 1.2, 4, dt)
    g.position.z = damp(g.position.z, -t * 3, 4, dt)
    g.scale.setScalar(damp(g.scale.x, baseScale * (1 - t * 0.35), 4, dt))

    // Parallax / rotação seguindo o mouse
    g.rotation.y = damp(g.rotation.y, pointer.x * 0.5 + t * Math.PI, 3, dt)
    g.rotation.x = damp(g.rotation.x, -pointer.y * 0.35 + t * 0.8, 3, dt)

    const time = state.clock.elapsedTime
    if (crystal.current) {
      crystal.current.rotation.y = time * 0.15
      crystal.current.rotation.z = time * 0.07
    }
    if (knot.current) {
      knot.current.rotation.x = time * 0.4
      knot.current.rotation.y = time * 0.25
    }
    if (shell.current) {
      shell.current.rotation.y = -time * 0.05
      shell.current.scale.setScalar(1 + t * 0.5)
      ;(shell.current.material as THREE.LineBasicMaterial).opacity = 0.22 * (1 - Math.min(t, 1))
    }
    g.position.y += Math.sin(time * 0.8) * 0.0015 // flutuação
  })

  return (
    <group ref={group} position={[baseX, baseY, 0]} scale={baseScale}>
      <mesh ref={crystal}>
        <icosahedronGeometry args={[1.45, 1]} />
        {quality === 'high' ? (
          <MeshTransmissionMaterial
            samples={8}
            resolution={512}
            thickness={0.55}
            roughness={0.03}
            ior={1.3}
            chromaticAberration={0.35}
            anisotropy={0.3}
            distortion={0.12}
            distortionScale={0.4}
            temporalDistortion={0.04}
            color="#ded6ff"
            backside={false}
          />
        ) : (
          <MeshDistortMaterial
            color={VIOLET}
            emissive="#241466"
            roughness={0.25}
            metalness={0.55}
            distort={0.32}
            speed={reducedMotion ? 0 : 1.4}
            flatShading
          />
        )}
      </mesh>
      {quality === 'high' && (
        <mesh ref={knot} scale={0.42}>
          <torusKnotGeometry args={[0.8, 0.22, 160, 20]} />
          <meshStandardMaterial
            color={PINK}
            emissive={VIOLET}
            emissiveIntensity={1.1}
            roughness={0.3}
            metalness={0.4}
          />
        </mesh>
      )}
      <lineSegments ref={shell} geometry={edges}>
        <lineBasicMaterial color={CYAN} transparent opacity={0.22} />
      </lineSegments>
      <Halo count={quality === 'high' ? 260 : 120} />
    </group>
  )
}

/** Câmera desce conforme o scroll e balança levemente com o mouse. */
function CameraRig() {
  useFrame(({ camera }, dt) => {
    const { page } = scroll()
    camera.position.y = damp(camera.position.y, -page * CAMERA_TRAVEL, 3, dt)
    camera.position.x = damp(camera.position.x, pointer.x * 0.35, 2, dt)
    camera.lookAt(camera.position.x * 0.5, camera.position.y, 0)
  })
  return null
}

/** Reporta progresso real (useProgress) e o primeiro frame ao loader. */
function LoadReporter() {
  const { active, progress } = useProgress()
  const first = useRef(true)
  useEffect(() => {
    setLoad({ progress: 0.6 + (active ? progress / 100 : 1) * 0.3 })
  }, [active, progress])
  useFrame(() => {
    if (!first.current) return
    first.current = false
    setLoad({ progress: 1, done: true })
  })
  return null
}

/** Compila os shaders em paralelo (KHR_parallel_shader_compile) antes do 1º frame, sem travar a página. */
function Warmup({ onReady }: { onReady: () => void }) {
  const { gl, scene, camera } = useThree()
  useEffect(() => {
    let alive = true
    gl.compileAsync(scene, camera).then(() => alive && onReady())
    return () => {
      alive = false
    }
  }, [gl, scene, camera, onReady])
  return null
}

function useUpgradeOnInteraction(upgrade: () => void) {
  useEffect(() => {
    if (lowPower || reducedMotion) return
    const events = ['pointermove', 'scroll', 'keydown', 'pointerdown'] as const
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 150))
    const go = () => {
      events.forEach((e) => window.removeEventListener(e, go))
      idle(upgrade)
    }
    events.forEach((e) => window.addEventListener(e, go, { passive: true }))
    return () => events.forEach((e) => window.removeEventListener(e, go))
  }, [upgrade])
}

export default function BackgroundScene() {
  // Começa leve; no desktop sobe para o cristal de vidro + bloom na primeira interação (em momento ocioso)
  const [quality, setQuality] = useState<'high' | 'low'>('low')
  const declined = useRef(false)
  const [dpr, setDpr] = useState(lowPower ? 1.25 : 1.75)
  const [ready, setReady] = useState(false)
  const markReady = useCallback(() => setReady(true), [])
  useUpgradeOnInteraction(
    useCallback(() => {
      if (!declined.current) setQuality('high')
    }, []),
  )

  return (
    <Canvas
      aria-hidden
      dpr={[1, dpr]}
      frameloop={!ready ? 'never' : reducedMotion ? 'demand' : 'always'}
      camera={{ position: [0, 0, 8], fov: 45, near: 0.1, far: 60 }}
      gl={{ antialias: !lowPower, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}
      tabIndex={-1}
    >
      <PerformanceMonitor
        onDecline={() => {
          declined.current = true
          setDpr(1)
          setQuality('low')
        }}
      />
      <Warmup onReady={markReady} />
      <LoadReporter />
      <ambientLight intensity={0.35} />
      <directionalLight position={[-4, 3, 4]} intensity={2.2} color={CYAN} />
      <directionalLight position={[4, -2, 3]} intensity={2.4} color={VIOLET} />
      <pointLight position={[0, 2.5, -3]} intensity={18} color={PINK} />

      <Core quality={quality} />
      <Particles
        count={quality === 'high' ? 1400 : 500}
        spread={[26, 6, -CAMERA_TRAVEL - 6, 18]}
        colors={['#c8cee0', CYAN, VIOLET, PINK]}
      />
      <CameraRig />

      {quality === 'high' && (
        <>
          {/* Ambiente gerado localmente (sem baixar HDR): reflexos nas cores da marca */}
          <Environment resolution={128} frames={1}>
            <Lightformer form="ring" intensity={3} color={CYAN} position={[-4, 2, 3]} scale={3} />
            <Lightformer
              form="rect"
              intensity={3}
              color={VIOLET}
              position={[4, -1, 2]}
              scale={[3, 6, 1]}
            />
            <Lightformer form="circle" intensity={2} color={PINK} position={[0, 4, -4]} scale={3} />
          </Environment>
          {ready && (
            <Suspense fallback={null}>
              <Effects />
            </Suspense>
          )}
        </>
      )}
    </Canvas>
  )
}
