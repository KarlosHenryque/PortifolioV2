import type { IconType } from 'react-icons'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { SectionHeader } from '../components/ui/SectionHeader'
import { contact, hero, social } from '../data/content'

type LinkProps = { href: string; icon: IconType; label: string; hint: string }

// Link grande em tipografia: no hover um gradiente preenche a linha da esquerda para a direita
function ContactLink({ href, icon: Icon, label, hint }: LinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group relative isolate flex items-center gap-3 overflow-hidden rounded-2xl border border-line px-4 py-5 transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-[linear-gradient(110deg,rgb(124_92_252/.28),rgb(0_229_200/.18))] before:transition-transform before:duration-500 before:ease-[cubic-bezier(.4,0,.2,1)] hover:border-cyan/50 hover:before:scale-x-100 focus-visible:before:scale-x-100 sm:gap-6 sm:px-7 sm:py-7"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-bg/60 text-ink transition-colors duration-500 group-hover:border-transparent group-hover:bg-brand group-hover:text-white sm:size-14">
        <Icon size={22} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[clamp(1.35rem,0.9rem+2.4vw,2.6rem)] leading-none font-extrabold tracking-tight">
          {label}
        </span>
        <span className="mt-1.5 block text-sm text-soft sm:text-base">{hint}</span>
        <span className="sr-only"> (abre em nova aba)</span>
      </span>
      <FiArrowUpRight
        aria-hidden
        className="size-6 shrink-0 text-soft transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan sm:size-9"
      />
    </a>
  )
}

export function Contact() {
  return (
    <section id="contato" tabIndex={-1} className="px-5 py-24 outline-none md:px-10 md:py-36">
      {/* Borda em gradiente: 1px de padding sobre um fundo violeta→ciano */}
      <div className="relative mx-auto max-w-6xl rounded-[28px] bg-[linear-gradient(135deg,rgb(124_92_252/.7),rgb(255_255_255/.06)_40%,rgb(255_255_255/.06)_60%,rgb(0_229_200/.6))] p-px shadow-[0_40px_120px_-40px_rgb(124_92_252/.55)]">
        <div className="relative isolate overflow-hidden rounded-[27px] bg-bg2/95 px-4 py-12 sm:px-10 md:px-14 md:py-20">
          <span
            aria-hidden
            className="absolute -top-40 -left-32 -z-10 size-[420px] rounded-full bg-violet/25 blur-[100px]"
          />
          <span
            aria-hidden
            className="absolute -right-32 -bottom-40 -z-10 size-[420px] rounded-full bg-cyan/15 blur-[100px]"
          />
          <span
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <SectionHeader tag={contact.tag} title={contact.title} />
              <p className="mt-6 max-w-[42ch] text-lg text-soft">{contact.text}</p>
              <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-bg/50 px-4 py-2 text-sm">
                <span aria-hidden className="pulse-dot size-2.5 shrink-0 rounded-full bg-cyan" />
                <span className="text-soft">
                  <strong className="font-medium text-ink">{hero.badge}</strong> {hero.badgeRest}
                </span>
              </p>
            </div>

            <div className="grid gap-4">
              <ContactLink href={social.linkedin} icon={FaLinkedinIn} {...contact.linkedin} />
              <ContactLink href={social.github} icon={FaGithub} {...contact.github} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
