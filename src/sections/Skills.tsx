import { lazy, Suspense, useState, type CSSProperties } from 'react'
import { SectionHeader } from '../components/ui/SectionHeader'
import { skills, type Skill } from '../data/content'
import { gpu3D } from '../lib/device'
import { useInView } from '../lib/useInView'
import { useMounted } from '../lib/useMounted'

const SkillsCloud = lazy(() => import('../scenes/SkillsCloud'))

function SkillItem({
  skill,
  active,
  onHover,
  small,
}: {
  skill: Skill
  active: boolean
  onHover: (n: string | null) => void
  small?: boolean
}) {
  const Icon = skill.icon
  return (
    <li
      onPointerEnter={() => onHover(skill.name)}
      onPointerLeave={() => onHover(null)}
      style={{ '--accent': skill.color } as CSSProperties}
      className={`glass group flex items-center gap-3 transition-all duration-300 ${small ? 'px-3.5 py-2.5 text-sm' : 'px-4 py-3.5'} ${
        active
          ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] shadow-[0_0_28px_-6px_var(--accent)]'
          : ''
      }`}
    >
      <Icon
        aria-hidden
        size={small ? 18 : 24}
        style={{ color: skill.color }}
        className="shrink-0"
      />
      <span className={small ? 'text-soft' : 'font-medium'}>{skill.name}</span>
    </li>
  )
}

// Fallback sem GPU: ícones em anel, só CSS
function SkillsRing({ active }: { active: string | null }) {
  const all = [...skills.main, ...skills.secondary]
  return (
    <div className="absolute inset-[8%] rounded-full border border-line">
      {all.map((s, i) => {
        const a = (i / all.length) * Math.PI * 2 - Math.PI / 2
        const Icon = s.icon
        return (
          <span
            key={s.name}
            className="absolute grid size-12 -translate-1/2 place-items-center rounded-2xl border bg-bg2/80 transition-all duration-300"
            style={{
              left: `${50 + Math.cos(a) * 50}%`,
              top: `${50 + Math.sin(a) * 50}%`,
              color: s.color,
              borderColor: active === s.name ? s.color : 'rgb(255 255 255 / .08)',
              boxShadow: active === s.name ? `0 0 28px -4px ${s.color}` : 'none',
            }}
          >
            <Icon size={22} />
          </span>
        )
      })}
    </div>
  )
}

export function Skills() {
  const [active, setActive] = useState<string | null>(null)
  const mounted = useMounted()
  const [cloudRef, inView, seen] = useInView<HTMLDivElement>('200px')

  return (
    <section id="habilidades" tabIndex={-1} className="px-5 py-24 outline-none md:px-10 md:py-36">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <SectionHeader tag={skills.tag} title={skills.title} />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {skills.main.map((s) => (
              <SkillItem key={s.name} skill={s} active={active === s.name} onHover={setActive} />
            ))}
          </ul>
          <h3 className="mt-10 mb-4 font-sans text-sm font-medium tracking-normal text-soft">
            {skills.secondaryLabel}
          </h3>
          <ul className="flex flex-wrap gap-2.5">
            {skills.secondary.map((s) => (
              <SkillItem
                key={s.name}
                skill={s}
                active={active === s.name}
                onHover={setActive}
                small
              />
            ))}
          </ul>
        </div>

        <div
          ref={cloudRef}
          aria-hidden
          className="relative aspect-square w-full max-w-[560px] justify-self-center"
        >
          <span className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(124_92_252/.25),transparent_70%)] blur-2xl" />
          {mounted && !gpu3D && <SkillsRing active={active} />}
          {seen && gpu3D && (
            <Suspense fallback={null}>
              <SkillsCloud active={active} onHover={setActive} running={inView} />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  )
}
