import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'
import { Picture } from '../components/ui/Picture'
import { SectionHeader } from '../components/ui/SectionHeader'
import { useTilt } from '../components/ui/useTilt'
import { projects, type Project } from '../data/content'
import { reducedMotion } from '../lib/device'
import { gsap } from '../lib/motion'

// Capa gráfica: fundo de marca para projetos sem screenshot ou com print de celular
function Cover({ children }: { children: ReactNode }) {
  return (
    <div className="@container relative grid size-full place-items-center bg-[radial-gradient(circle_at_25%_20%,rgb(124_92_252/.45),transparent_55%),radial-gradient(circle_at_80%_85%,rgb(0_229_200/.3),transparent_55%),linear-gradient(#0b0f1e,#0b0f1e)]">
      <span
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(circle,#000,transparent_75%)]"
      />
      {children}
    </div>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const ref = useRef<HTMLElement>(null)
  useTilt(ref, p.featured ? 4 : 7)

  return (
    <div data-card className={p.featured ? 'md:col-span-2' : ''}>
      <article
        ref={ref}
        className={`tilt glass group relative grid h-full grid-cols-1 overflow-hidden bg-bg2/50 ${p.featured ? 'lg:grid-cols-[1.25fr_1fr]' : ''}`}
      >
        <div
          className={`relative overflow-hidden ${p.featured ? 'aspect-[16/11] lg:aspect-auto lg:min-h-[440px]' : 'aspect-[16/10]'}`}
        >
          <div
            className="absolute -inset-4 transition-transform duration-500 group-hover:scale-[1.03]"
            style={{ translate: 'var(--px, 0) var(--py, 0)' }}
          >
            {p.mockup === 'phone' ? (
              <Cover>
                <div className="relative h-[82%] max-h-[420px] rounded-[2rem] border border-line bg-bg p-1.5 shadow-[0_30px_60px_-15px_rgb(0_0_0/.7),0_0_60px_-10px_rgb(124_92_252/.5)]">
                  <Picture
                    name={p.image}
                    alt={p.imageAlt}
                    width={367}
                    height={796}
                    sizes="240px"
                    className="h-full w-auto rounded-[1.6rem] object-cover"
                  />
                </div>
              </Cover>
            ) : p.image ? (
              <Picture
                name={p.image}
                alt={p.imageAlt}
                width={1600}
                height={1000}
                sizes={
                  p.featured ? '(min-width: 1024px) 640px, 92vw' : '(min-width: 768px) 520px, 92vw'
                }
                className="size-full object-cover object-[50%_0%]"
              />
            ) : (
              <Cover>
                <span
                  aria-hidden
                  className="font-display text-[min(10cqw,4.5rem)] font-extrabold text-transparent [-webkit-text-stroke:1.5px_rgb(232_234_240/.55)]"
                >
                  {p.title}
                </span>
              </Cover>
            )}
          </div>
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-bg2/90 via-transparent to-transparent"
          />
        </div>

        <div
          className={`flex flex-col gap-4 p-6 ${p.featured ? 'lg:justify-center lg:p-10' : ''}`}
          style={{ transform: 'translateZ(24px)' }}
        >
          {p.featured && <p className="text-sm font-medium text-pink">Projeto em destaque</p>}
          <h3 className={`font-extrabold ${p.featured ? 'text-4xl md:text-5xl' : 'text-2xl'}`}>
            {p.title}
          </h3>
          <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
            {p.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-0.5 text-xs text-cyan"
              >
                {t}
              </li>
            ))}
          </ul>
          <p className="text-soft">{p.description}</p>
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary min-h-11 px-5 text-sm"
              >
                <FaGithub aria-hidden /> {projects.githubLabel}
                <span className="sr-only">: {p.title} (abre em nova aba)</span>
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary min-h-11 px-5 text-sm"
              >
                <FiExternalLink aria-hidden /> {projects.demoLabel}
                <span className="sr-only">: {p.title} (abre em nova aba)</span>
              </a>
            )}
          </div>
        </div>
        <span aria-hidden className="tilt-glare" />
      </article>
    </div>
  )
}

export function Projects() {
  const root = useRef<HTMLElement>(null)

  // Cards montam em sequência ao entrar na tela
  useLayoutEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('[data-card]', {
        y: 70,
        opacity: 0,
        rotateX: -8,
        transformPerspective: 900,
        stagger: 0.14,
        duration: 1.1,
        scrollTrigger: { trigger: '[data-grid]', start: 'top 82%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={root}
      id="projetos"
      tabIndex={-1}
      className="px-5 py-24 outline-none md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag={projects.tag} title={projects.title} />
        <div data-grid className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.items.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
