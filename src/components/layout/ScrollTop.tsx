import { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'

export function ScrollTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="#home"
      aria-label="Voltar ao topo"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed right-5 bottom-6 z-40 grid size-12 place-items-center rounded-xl bg-brand text-white shadow-[0_8px_24px_rgb(124_92_252/.4)] transition-all duration-500 hover:-translate-y-1 md:right-9 md:bottom-9 ${visible ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
    >
      <FiArrowUp size={20} aria-hidden />
    </a>
  )
}
