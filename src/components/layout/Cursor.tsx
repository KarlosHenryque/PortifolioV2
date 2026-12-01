import { useEffect, useRef } from 'react'
import { finePointer, reducedMotion } from '../../lib/device'
import { gsap } from '../../lib/motion'
import { useMounted } from '../../lib/useMounted'

const enabled = finePointer && !reducedMotion

// Cursor customizado: ponto + anel que segue com atraso e cresce sobre elementos clicáveis
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const mounted = useMounted()

  useEffect(() => {
    const d = dot.current
    const r = ring.current
    if (!enabled || !d || !r) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(d, 'x', { duration: 0.08 })
    const dy = gsap.quickTo(d, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(r, 'x', { duration: 0.45 })
    const ry = gsap.quickTo(r, 'y', { duration: 0.45 })
    const move = (e: PointerEvent) => {
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const hit = (e.target as HTMLElement).closest(
        'a, button, [data-cursor], input, textarea, label',
      )
      r.classList.toggle('is-active', !!hit)
    }
    const show = (v: number) => () => gsap.to([d, r], { opacity: v, duration: 0.2 })
    const hide = show(0)
    const unhide = show(1)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', hide)
    document.documentElement.addEventListener('pointerenter', unhide)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', hide)
      document.documentElement.removeEventListener('pointerenter', unhide)
    }
  }, [mounted])

  if (!mounted || !enabled) return null
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      <div ref={dot} className="absolute -top-[3px] -left-[3px] size-1.5 rounded-full bg-cyan" />
      <div
        ref={ring}
        className="cursor-ring absolute -top-[18px] -left-[18px] size-9 rounded-full border border-cyan/60"
      />
    </div>
  )
}
