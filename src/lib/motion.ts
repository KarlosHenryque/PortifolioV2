import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { reducedMotion } from './device'

gsap.registerPlugin(ScrollTrigger)
gsap.defaults({ ease: 'power3.out', duration: 0.9 })

export { gsap, ScrollTrigger }

let lenis: Lenis | null = null

export function initSmoothScroll() {
  if (reducedMotion || lenis) return
  lenis = new Lenis({ lerp: 0.1 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: id === 'home' ? 0 : -64 })
  else el.scrollIntoView()
  // Move o foco para a seção, para quem navega por teclado/leitor de tela
  el.focus({ preventScroll: true })
  history.replaceState(null, '', `#${id}`)
}

export const lockScroll = (locked: boolean) => (locked ? lenis?.stop() : lenis?.start())
