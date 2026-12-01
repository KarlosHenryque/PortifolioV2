import { lazy, Suspense, useEffect, useState } from 'react'
import { gpu3D, lowPower } from '../../lib/device'
import { setLoad } from '../../lib/loadState'

const BackgroundScene = lazy(() =>
  import('../../scenes/BackgroundScene').then((m) => (setLoad({ progress: 0.6 }), m)),
)

// Orbs de luz em CSS (aparecem na hora e ficam como reserva sem GPU) + cena 3D carregada depois do HTML.
export function Backdrop() {
  const [show3D, setShow3D] = useState(false)

  useEffect(() => {
    if (!gpu3D) return setLoad({ progress: 1, done: true })
    const start = () => setShow3D(true)
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200))
    // Modo leve (celular): a cena entra na primeira interação, para não disputar CPU com o carregamento
    if (lowPower) {
      setLoad({ progress: 1, done: true })
      const events = ['scroll', 'touchstart', 'pointerdown', 'keydown'] as const
      const go = () => {
        events.forEach((e) => window.removeEventListener(e, go))
        idle(start)
      }
      events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }))
      return () => events.forEach((e) => window.removeEventListener(e, go))
    }
    if (document.readyState === 'complete') idle(start)
    else window.addEventListener('load', () => idle(start), { once: true })
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -top-52 -left-52 size-[600px] rounded-full bg-violet/20 blur-[110px]" />
      <div className="absolute -right-24 -bottom-24 size-[500px] rounded-full bg-cyan/12 blur-[110px]" />
      <div className="absolute top-[40%] left-[55%] size-[350px] rounded-full bg-pink/10 blur-[110px]" />
      {show3D && (
        <Suspense fallback={null}>
          <BackgroundScene />
        </Suspense>
      )}
    </div>
  )
}
