import { footer, social } from '../../data/content'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-bg/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-soft sm:flex-row">
        <p>
          {footer.by}{' '}
          <a
            href={social.github}
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-cyan/40 underline-offset-4 hover:text-cyan"
          >
            {footer.name}
          </a>{' '}
          · {new Date().getFullYear()}
        </p>
        <div className="flex gap-3">
          <SocialLinks />
        </div>
      </div>
    </footer>
  )
}
