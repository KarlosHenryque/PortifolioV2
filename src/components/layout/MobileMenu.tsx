import { useEffect, useRef, type RefObject } from 'react'
import { FiX } from 'react-icons/fi'
import { nav } from '../../data/content'
import { lockScroll } from '../../lib/motion'
import { SocialLinks } from './SocialLinks'

type Props = {
  open: boolean
  onClose: () => void
  returnFocus: RefObject<HTMLButtonElement | null>
}

// <dialog> modal: o navegador cuida do trap de foco, do Esc e de tornar o resto da página inerte.
export function MobileMenu({ open, onClose, returnFocus }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) {
      d.close()
      returnFocus.current?.focus()
    }
    lockScroll(open)
  }, [open, returnFocus])

  return (
    <dialog
      id="mobile-menu"
      ref={ref}
      aria-label="Menu de navegação"
      onCancel={(e) => (e.preventDefault(), onClose())}
      onClick={(e) => (e.target as HTMLElement).closest('a') && onClose()}
      className="mobile-menu m-0 h-dvh max-h-none w-screen max-w-none bg-bg/95 p-0 text-ink backdrop-blur-2xl"
    >
      <div className="flex h-full flex-col items-center justify-center gap-10 px-6">
        <button
          type="button"
          className="icon-btn absolute top-3 right-5"
          aria-label="Fechar menu"
          onClick={onClose}
        >
          <FiX size={20} aria-hidden />
        </button>
        <nav aria-label="Principal (mobile)">
          <ul className="flex flex-col items-center gap-5">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="font-display text-3xl font-bold transition-colors hover:text-cyan"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span aria-hidden className="h-px w-16 bg-brand" />
        <div className="flex gap-4">
          <SocialLinks />
        </div>
      </div>
    </dialog>
  )
}
