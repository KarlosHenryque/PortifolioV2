import { SocialLinks } from './SocialLinks'

export function SocialSidebar() {
  return (
    <aside
      aria-label="Redes sociais"
      className="fixed bottom-10 left-7 z-40 hidden flex-col items-center gap-3.5 min-[1360px]:flex"
    >
      <SocialLinks />
      <span aria-hidden className="h-[70px] w-px bg-gradient-to-b from-cyan to-transparent" />
    </aside>
  )
}
