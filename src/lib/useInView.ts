import { useEffect, useRef, useState } from 'react'

// [ref, está visível agora, já foi visto alguma vez]
export function useInView<T extends Element>(rootMargin = '0px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { rootMargin },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [rootMargin])

  return [ref, inView, seen] as const
}
