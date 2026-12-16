import { useEffect } from 'react'
import { PillNav } from './components/PillNav'
import { Hero } from './components/Hero'
import { Idea } from './components/Idea'
import { Brief } from './components/Brief'
import { Skills } from './components/Skills'
import { Ads } from './components/Ads'
import { Work } from './components/Work'
import { Experience } from './components/Experience'
import { Relay } from './components/Relay'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Assistant } from './components/Assistant'
import { Panels } from './components/Panels'
import { ScrollTrigger, startSmoothScroll, stopSmoothScroll } from './lib/scroll'

/** Fade-up anything marked data-reveal the first time it enters the viewport. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            // An attribute, not a class: React rewrites className when a component updates.
            ;(e.target as HTMLElement).dataset.reveal = 'in'
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function App() {
  useReveal()
  useEffect(() => {
    startSmoothScroll()
    // Fonts change line heights; re-measure the scroll-driven scenes once they land.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => stopSmoothScroll()
  }, [])

  return (
    <>
      <a className="skip" href="#idea">
        Skip to content
      </a>
      <PillNav />
      <main>
        <Hero />
        <Idea />
        <Brief />
        <Skills />
        <Ads />
        <Work />
        <Experience />
        <Relay />
        <Contact />
      </main>
      <Footer />
      <Assistant />
      <Panels />
    </>
  )
}
