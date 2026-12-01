import { useEffect, useState } from 'react'
import { reducedMotion } from '../../lib/device'

type Props = { text: string; delay?: number; speed?: number }

// Efeito de digitação. O texto completo fica disponível para leitores de tela desde o início.
export function Typewriter({ text, delay = 0, speed = 55 }: Props) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let i = 0
    let timer: number
    if (reducedMotion) {
      timer = window.setTimeout(() => setCount(text.length))
      return () => clearTimeout(timer)
    }
    const tick = () => {
      setCount(++i)
      if (i < text.length) timer = window.setTimeout(tick, speed)
    }
    timer = window.setTimeout(tick, delay)
    return () => clearTimeout(timer)
  }, [text, delay, speed])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, count)}
        <span className="caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-cyan" />
      </span>
    </>
  )
}
