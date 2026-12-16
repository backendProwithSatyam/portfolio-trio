import { useLayoutEffect, useRef } from 'react'
import { relay } from '../data'
import { gsap, prefersReduced } from '../lib/scroll'
import { SectionLabel } from './Idea'
import { Face } from './Portrait'

const N = relay.length
// Node positions in a 1000 x 400 box: evenly spaced, alternating high / low.
const pts = relay.map((_, i) => ({ x: ((i + 0.5) / N) * 1000, y: i % 2 ? 268 : 132 }))

function wavePath() {
  let d = `M0 ${pts[0].y + 60} C ${pts[0].x * 0.5} ${pts[0].y + 60}, ${pts[0].x * 0.5} ${pts[0].y}, ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < N; i++) {
    const a = pts[i - 1]
    const b = pts[i]
    const mx = (a.x + b.x) / 2
    d += ` C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`
  }
  const last = pts[N - 1]
  return `${d} C ${(last.x + 1000) / 2} ${last.y}, ${(last.x + 1000) / 2} ${last.y - 60}, 1000 ${last.y - 60}`
}

/** Who holds the work at each step. Faces turn to colour as the line reaches them. */
export function Relay() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const nodes = [...el.querySelectorAll<HTMLElement>('.wave-node')]
    if (prefersReduced()) {
      nodes.forEach((n) => n.classList.add('lit'))
      return
    }
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 861px)', () => {
        const path = el.querySelector<SVGPathElement>('.wave-line')!
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '.wave', start: 'top 72%', end: 'bottom 62%', scrub: 0.5 },
          onUpdate: () => nodes.forEach((n, i) => n.classList.toggle('lit', tl.progress() >= (i + 0.5) / N)),
        })
        tl.to(path, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
        nodes.forEach((n, i) => {
          tl.fromTo(n.querySelector('.wave-text'), { opacity: 0, y: i % 2 ? -14 : 14 }, { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' }, (i + 0.4) / N - 0.06)
        })
      })
      mm.add('(max-width: 860px)', () => {
        const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('lit', e.isIntersecting || e.boundingClientRect.top < 0)), {
          rootMargin: '0px 0px -40% 0px',
        })
        nodes.forEach((n) => io.observe(n))
        return () => io.disconnect()
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={root} className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <SectionLabel n="06">PROCESS</SectionLabel>
            <h2 className="h2" data-reveal>
              Who does
              <br />
              what, when.
            </h2>
          </div>
          <p className="section-sub" data-reveal>
            You always know whose hands it’s in.
          </p>
        </div>
        <div className="wave">
          <svg className="wave-svg" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden>
            <path className="wave-ghost" d={wavePath()} vectorEffect="non-scaling-stroke" />
            <path className="wave-line" d={wavePath()} vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="wave-nodes">
            {relay.map((w, i) => (
              <li key={w.step} className={`wave-node ${i % 2 ? 'low' : 'high'}`} style={{ left: `${(pts[i].x / 1000) * 100}%`, top: `${(pts[i].y / 400) * 100}%` }}>
                <span className="wave-faces" style={{ ['--n' as string]: w.who.length }}>
                  {w.who.map((id) => (
                    <Face key={id} id={id} size={44} />
                  ))}
                </span>
                <div className="wave-text">
                  <span className="date-pill">Step {String(i + 1).padStart(2, '0')}</span>
                  <h3>{w.step}</h3>
                  <p>{w.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
