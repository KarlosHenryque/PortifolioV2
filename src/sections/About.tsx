import { FiMail } from 'react-icons/fi'
import { Magnetic } from '../components/ui/Magnetic'
import { Picture } from '../components/ui/Picture'
import { SectionHeader } from '../components/ui/SectionHeader'
import { about, site } from '../data/content'

export function About() {
  const { before, link, after } = about.repoSentence
  return (
    <section id="sobre" tabIndex={-1} className="px-5 py-24 outline-none md:px-10 md:py-36">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="relative order-2 mx-auto w-full max-w-md lg:order-1 lg:max-w-none">
          <span
            aria-hidden
            className="absolute -inset-3 -z-10 rounded-[22px] bg-[linear-gradient(140deg,rgb(124_92_252/.5),transparent_45%,rgb(0_229_200/.35))] blur-2xl"
          />
          <div className="glass overflow-hidden p-2">
            <Picture
              name={about.image}
              alt={about.imageAlt}
              width={6000}
              height={4500}
              sizes="(min-width: 1024px) 460px, min(448px, 92vw)"
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeader tag={about.tag} title={about.title} />
          <div className="mt-8 max-w-[60ch] space-y-5 text-lg text-soft">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              {before}
              <a
                href={site.repo}
                target="_blank"
                rel="noreferrer"
                className="text-cyan underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan"
              >
                {link}
              </a>
              {after}
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#contato" className="btn btn-primary">
                <FiMail aria-hidden /> {about.cta}
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
