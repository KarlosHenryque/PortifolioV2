import { useEffect, useRef, useState } from 'react'
import { FiMenu } from 'react-icons/fi'
import { nav } from '../../data/content'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'

function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

export function Header() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-line bg-bg/75 px-5 backdrop-blur-xl md:px-10">
      <Logo />
      <nav aria-label="Principal" className="hidden lg:block">
        <ul className="flex gap-1">
          {nav.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className="relative rounded-lg px-3.5 py-2 text-sm text-soft transition-colors hover:text-ink aria-[current]:text-ink"
              >
                {label}
                <span
                  aria-hidden
                  className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-brand transition-transform duration-500 ${active === id ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        ref={toggleRef}
        type="button"
        className="icon-btn lg:hidden"
        aria-label="Abrir menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <FiMenu size={20} aria-hidden />
      </button>
      <MobileMenu open={open} onClose={() => setOpen(false)} returnFocus={toggleRef} />
    </header>
  )
}
