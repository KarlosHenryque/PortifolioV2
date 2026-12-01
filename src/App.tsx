import { Suspense, useEffect } from 'react'
import { Backdrop } from './components/layout/Backdrop'
import { Cursor } from './components/layout/Cursor'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { Loader } from './components/layout/Loader'
import { ScrollTop } from './components/layout/ScrollTop'
import { SocialSidebar } from './components/layout/SocialSidebar'
import { initSmoothScroll, scrollToId } from './lib/motion'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  useEffect(() => {
    initSmoothScroll()
    // Todas as âncoras internas passam pelo Lenis (ou salto instantâneo em reduced motion)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return
      e.preventDefault()
      scrollToId(a.hash.slice(1))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <a
        href="#sobre"
        className="sr-only z-[80] rounded-lg bg-cyan px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <Backdrop />
      <Header />
      <SocialSidebar />
      <main className="relative z-10">
        <Hero />
        {/* Fronteiras de Suspense: a hidratação das seções abaixo da dobra é feita em partes */}
        <Suspense>
          <About />
        </Suspense>
        <Suspense>
          <Skills />
        </Suspense>
        <Suspense>
          <Projects />
        </Suspense>
        <Suspense>
          <Experience />
        </Suspense>
        <Suspense>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <ScrollTop />
      <Cursor />
      <Loader />
    </>
  )
}
