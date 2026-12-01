import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { SectionHeader } from '../components/ui/SectionHeader'
import { experience, type Job } from '../data/content'
import { reducedMotion } from '../lib/device'
import { gsap } from '../lib/motion'

const LINES = 2 // linhas visíveis antes do "Ler mais"

function JobCard({ job }: { job: Job }) {
  const text = useRef<HTMLParagraphElement>(null)
  const [open, setOpen] = useState(false)
  const [clamps, setClamps] = useState(true)
  const id = useId()

  const collapsed = () => parseFloat(getComputedStyle(text.current!).lineHeight) * LINES

  // Só mostra o botão se o texto realmente passa do limite (recalcula ao redimensionar)
  useEffect(() => {
    const el = text.current!
    const measure = () => {
      const fits = el.scrollHeight <= collapsed() + 2
      setClamps(!fits)
      if (!fits && !el.dataset.open) el.style.height = `${collapsed()}px`
      if (fits) el.style.height = 'auto'
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el.parentElement!)
    return () => ro.disconnect()
  }, [])

  const toggle = () => {
    const el = text.current!
    const next = !open
    el.dataset.open = next ? '1' : ''
    gsap.to(el, {
      height: next ? el.scrollHeight : collapsed(),
      duration: reducedMotion ? 0 : 0.6,
      ease: 'power3.inOut',
      onComplete: () => void (next && (el.style.height = 'auto')),
    })
    setOpen(next)
  }

  return (
    <div className="glass bg-bg2/50 p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="text-2xl font-extrabold">{job.company}</h3>
        {job.atual && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 text-xs font-medium text-cyan">
            <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-cyan" />
            {experience.currentLabel}
          </span>
        )}
      </div>
      <p className="mt-1 font-medium text-cyan">{job.role}</p>
      {job.tags && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologias">
          {job.tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-line bg-surface px-3 py-0.5 text-xs text-soft"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
      <p
        id={id}
        ref={text}
        className={`mt-4 overflow-hidden text-soft ${clamps && !open ? '[mask-image:linear-gradient(#000_40%,transparent)]' : ''}`}
      >
        {job.description}
      </p>
      {clamps && (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={id}
          className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-cyan"
        >
          {open ? experience.readLess : experience.readMore}
          <FiChevronDown
            aria-hidden
            className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      )}
    </div>
  )
}

export function Experience() {
  const root = useRef<HTMLElement>(null)

  // Linha da timeline "desenhada" pelo scroll; pontos acendem ao serem alcançados
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.fromTo(
          '[data-fill]',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-timeline]',
              start: 'top 65%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          },
        )
      }
      gsap.utils.toArray<HTMLElement>('[data-dot]').forEach((dot) =>
        gsap.timeline({
          scrollTrigger: {
            trigger: dot,
            start: 'top 65%',
            onEnter: () => dot.classList.add('is-lit'),
            onLeaveBack: () => dot.classList.remove('is-lit'),
          },
        }),
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={root}
      id="experiencia"
      tabIndex={-1}
      className="px-5 py-24 outline-none md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeader tag={experience.tag} title={experience.title} />
        <ol data-timeline className="relative mt-14 space-y-8 pl-10 md:pl-16">
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[11px] w-px bg-line md:left-[19px]"
          />
          <span
            aria-hidden
            data-fill
            className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-gradient-to-b from-violet via-cyan to-pink md:left-[19px]"
          />
          {experience.items.map((job) => (
            <li key={job.company} className="relative">
              <span
                aria-hidden
                data-dot
                className="timeline-dot absolute top-8 -left-10 grid size-6 place-items-center rounded-full border border-line bg-bg md:-left-16 md:size-10"
              >
                <span className="size-2 rounded-full bg-muted transition-all duration-500" />
              </span>
              <JobCard job={job} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
