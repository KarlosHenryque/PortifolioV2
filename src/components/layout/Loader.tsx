import { useEffect, useState } from 'react'
import { lowPower } from '../../lib/device'
import { setLoad, useLoad } from '../../lib/loadState'
import { ScrollTrigger } from '../../lib/motion'

const MAX_MS = lowPower ? 1000 : 2000 // nunca segura a página além disso

export function Loader() {
  const { progress, done } = useLoad()
  const [gone, setGone] = useState(false)

  useEffect(() => {
    document.fonts.ready.then(() => {
      setLoad({ progress: 0.3 })
      ScrollTrigger.refresh()
    })
    const cap = setTimeout(() => setLoad({ progress: 1, done: true }), MAX_MS)
    return () => clearTimeout(cap)
  }, [])

  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => setGone(true), 700)
    return () => clearTimeout(t)
  }, [done])

  if (gone) return null
  const pct = Math.round((done ? 1 : progress) * 100)
  return (
    <div
      aria-hidden
      className={`loader fixed inset-0 z-[90] grid place-items-center bg-bg transition-opacity duration-700 ${done ? 'pointer-events-none opacity-0' : ''}`}
    >
      <div className="w-48 text-center">
        <p className="font-display text-2xl font-extrabold">
          Karlos <span className="text-gradient">Henryque</span>
        </p>
        <div className="mt-5 h-px w-full overflow-hidden bg-line">
          <div
            className="h-full origin-left bg-brand transition-transform duration-300"
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        </div>
        <p className="mt-3 text-xs text-soft tabular-nums">{pct}%</p>
      </div>
    </div>
  )
}
