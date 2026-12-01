import { Fragment, useLayoutEffect, useRef, type ElementType } from 'react'
import { reducedMotion } from '../../lib/device'
import { gsap } from '../../lib/motion'

type Props = { text: string; as?: ElementType; className?: string; delay?: number }

// Título revelado palavra por palavra quando entra na tela
export function RevealText({ text, as: Tag = 'h2', className, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reducedMotion || !ref.current) return
    const ctx = gsap.context(() => {
      gsap.from('.word > span', {
        yPercent: 110,
        rotate: 4,
        duration: 1,
        delay,
        stagger: 0.06,
        ease: 'power4.out',
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [delay])

  const words = text.split(' ')
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="word">
            <span>{w}</span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}
