import { useEffect, type RefObject } from 'react'
import { finePointer, reducedMotion } from '../../lib/device'

const RESET = ['--rx', '--ry', '--px', '--py']

// Inclina o elemento seguindo o cursor e posiciona o brilho (.tilt-glare) via variáveis CSS
export function useTilt(ref: RefObject<HTMLElement | null>, max = 8) {
  useEffect(() => {
    const el = ref.current
    if (!el || !finePointer || reducedMotion) return
    let frame = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        el.classList.add('is-tilting')
        el.style.setProperty('--ry', `${(x - 0.5) * max * 2}deg`)
        el.style.setProperty('--rx', `${(0.5 - y) * max * 2}deg`)
        el.style.setProperty('--gx', `${x * 100}%`)
        el.style.setProperty('--gy', `${y * 100}%`)
        el.style.setProperty('--px', `${(x - 0.5) * -14}px`)
        el.style.setProperty('--py', `${(y - 0.5) * -14}px`)
        el.style.setProperty('--glare', '1')
      })
    }
    const leave = () => {
      cancelAnimationFrame(frame)
      el.classList.remove('is-tilting')
      RESET.forEach((p) => el.style.setProperty(p, '0'))
      el.style.setProperty('--glare', '0')
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [ref, max])
}
