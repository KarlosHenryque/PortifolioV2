// Esfera orbital de tecnologias: gira sozinha, pode ser arrastada (mouse) e destaca o item em hover.
// É decorativa (aria-hidden no container); a lista acessível fica na seção Skills.
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { skills, type Skill } from '../data/content'
import { finePointer, reducedMotion } from '../lib/device'

type Props = { active: string | null; onHover: (n: string | null) => void; running: boolean }

const RADIUS = 2.3
const ALL = [
  ...skills.main.map((s) => ({ ...s, main: true })),
  ...skills.secondary.map((s) => ({ ...s, main: false })),
]

// Distribuição uniforme numa esfera (espiral de Fibonacci)
function fibonacci(n: number, r: number) {
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2
    const rad = Math.sqrt(1 - y * y)
    const theta = Math.PI * (3 - Math.sqrt(5)) * i
    return new THREE.Vector3(Math.cos(theta) * rad * r, y * r, Math.sin(theta) * rad * r)
  })
}

function Item({
  skill,
  main,
  position,
  active,
  onHover,
}: {
  skill: Skill
  main: boolean
  position: THREE.Vector3
  active: boolean
  onHover: Props['onHover']
}) {
  const el = useRef<HTMLDivElement>(null)
  const obj = useRef<THREE.Group>(null)
  const v = useMemo(() => new THREE.Vector3(), [])
  const Icon = skill.icon

  // Itens do fundo ficam mais apagados (profundidade)
  useFrame(({ camera }) => {
    if (!el.current || !obj.current) return
    obj.current.getWorldPosition(v)
    const d = v.distanceTo(camera.position)
    const near = camera.position.length() - RADIUS
    const t = 1 - (d - near) / (RADIUS * 2)
    el.current.style.opacity = String(active ? 1 : 0.25 + t * 0.75)
  })

  return (
    <group ref={obj} position={position}>
      <mesh onPointerOver={() => onHover(skill.name)} onPointerOut={() => onHover(null)}>
        <sphereGeometry args={[main ? 0.42 : 0.32, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <Html center style={{ pointerEvents: 'none' }}>
        <div
          ref={el}
          className="flex flex-col items-center gap-1 transition-transform duration-300"
          style={{ transform: `scale(${active ? 1.35 : 1})` }}
        >
          <span
            className="grid place-items-center rounded-2xl border transition-all duration-300"
            style={{
              width: main ? 58 : 44,
              height: main ? 58 : 44,
              color: skill.color,
              borderColor: active ? skill.color : 'rgb(255 255 255 / .08)',
              background: active
                ? `color-mix(in srgb, ${skill.color} 18%, #0b0f1e)`
                : 'rgb(11 15 30 / .7)',
              boxShadow: active ? `0 0 32px -4px ${skill.color}` : 'none',
            }}
          >
            <Icon size={main ? 30 : 22} />
          </span>
          <span
            className={`text-xs whitespace-nowrap transition-opacity duration-300 ${active ? 'text-ink opacity-100' : 'opacity-0'}`}
          >
            {skill.name}
          </span>
        </div>
      </Html>
    </group>
  )
}

function Center() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y += dt * 0.2
  })
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.9, 1]} />
      <meshBasicMaterial color="#7c5cfc" wireframe transparent opacity={0.35} />
    </mesh>
  )
}

export default function SkillsCloud({ active, onHover, running }: Props) {
  const positions = useMemo(() => fibonacci(ALL.length, RADIUS), [])

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.4], fov: 50 }}
      frameloop={!running ? 'never' : reducedMotion ? 'demand' : 'always'}
      gl={{ alpha: true, antialias: true }}
      className={finePointer ? 'cursor-grab active:cursor-grabbing' : ''}
    >
      <Center />
      {ALL.map((s, i) => (
        <Item
          key={s.name}
          skill={s}
          main={s.main}
          position={positions[i]}
          active={active === s.name}
          onHover={onHover}
        />
      ))}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={finePointer} // no touch, arrastar rola a página
        enableDamping
        rotateSpeed={0.6}
        autoRotate={!reducedMotion}
        autoRotateSpeed={1.2}
      />
    </Canvas>
  )
}
