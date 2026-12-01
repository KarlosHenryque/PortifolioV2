import { useLayoutEffect, useRef } from 'react'
import { FiArrowDown, FiGrid, FiMail } from 'react-icons/fi'
import { Magnetic } from '../components/ui/Magnetic'
import { Picture } from '../components/ui/Picture'
import { Typewriter } from '../components/ui/Typewriter'
import { useTilt } from '../components/ui/useTilt'
import { hero } from '../data/content'
import { reducedMotion } from '../lib/device'
import { useLoad } from '../lib/loadState'
import { gsap } from '../lib/motion'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const { done } = useLoad()
  useTilt(card, 10)

  // Sequência de entrada única, tocada quando o loader termina
  useLayoutEffect(() => {
    if (reducedMotion || !done) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out', duration: 1.1 } })
        .from('[data-hero="line"] > span', { yPercent: 105, stagger: 0.09 })
        .from('[data-hero="fade"]', { y: 24, opacity: 0, stagger: 0.08, duration: 0.8 }, '<0.25')
        .from('[data-hero="card"]', { y: 40, opacity: 0, scale: 0.94, duration: 1.2 }, '<0.1')
    }, root)
    return () => ctx.revert()
  }, [done])

  return (
    <section
      ref={root}
      id="home"
      tabIndex={-1}
      aria-label="Início"
      className="relative flex min-h-svh items-center px-5 pt-28 pb-24 outline-none md:px-10"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <p
            data-hero="fade"
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-soft"
          >
            <span className="wave" role="img" aria-label="Mão acenando">
              👋
            </span>
            {hero.greeting}
          </p>

          <h1 className="text-[clamp(2rem,4.3vw+1.3rem,5.6rem)] leading-[0.95] font-extrabold">
            <span data-hero="line" className="word block">
              <span>{hero.firstName}</span>
            </span>{' '}
            <span data-hero="line" className="word block">
              <span className="text-gradient pr-1">{hero.highlight}</span>
            </span>{' '}
            <span data-hero="line" className="word block">
              <span>{hero.lastName}</span>
            </span>
          </h1>

          <p data-hero="fade" className="mt-7 font-display text-xl font-bold text-ink md:text-2xl">
            <Typewriter text={hero.role} delay={done ? 700 : 99999} />
          </p>

          <div data-hero="fade" className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projetos" className="btn btn-primary">
                <FiGrid aria-hidden /> {hero.ctaPrimary}
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contato" className="btn btn-secondary">
                <FiMail aria-hidden /> {hero.ctaSecondary}
              </a>
            </Magnetic>
          </div>
        </div>

        <div data-hero="card" className="mx-auto w-full max-w-[360px]">
          <div
            ref={card}
            className="tilt glass relative overflow-hidden bg-bg2/60 p-3 shadow-[0_30px_80px_-20px_rgb(124_92_252/.45)]"
          >
            <div
              className="overflow-hidden rounded-xl bg-bg2"
              style={{ transform: 'translateZ(30px)' }}
            >
              <Picture
                name={hero.image}
                alt={hero.imageAlt}
                width={1024}
                height={1536}
                sizes="360px"
                priority
                className="aspect-[4/5] w-full object-cover object-[50%_30%]"
              />
            </div>
            <div
              className="flex items-center gap-3 px-2 pt-4 pb-2 text-sm"
              style={{ transform: 'translateZ(40px)' }}
            >
              <span aria-hidden className="pulse-dot size-2.5 shrink-0 rounded-full bg-cyan" />
              <p className="text-soft">
                <strong className="font-medium text-ink">{hero.badge}</strong> {hero.badgeRest}
              </p>
            </div>
            <span aria-hidden className="tilt-glare" />
          </div>
        </div>
      </div>

      <a
        href="#sobre"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-soft transition-colors hover:text-cyan md:flex"
      >
        Scroll
        <FiArrowDown aria-hidden className="scroll-cue" />
      </a>
    </section>
  )
}
