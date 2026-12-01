import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { social } from '../../data/content'

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <>
      <a
        className={`icon-btn ${className}`}
        href={social.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub (abre em nova aba)"
      >
        <FaGithub size={18} aria-hidden />
      </a>
      <a
        className={`icon-btn ${className}`}
        href={social.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn (abre em nova aba)"
      >
        <FaLinkedinIn size={18} aria-hidden />
      </a>
    </>
  )
}
