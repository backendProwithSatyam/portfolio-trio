import { useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { byId, jobs, members, type MemberId } from '../data'
import { gsap, prefersReduced, ScrollTrigger } from '../lib/scroll'
import { SectionLabel } from './Idea'
import { Face, Portrait, toneOf } from './Portrait'

export function Experience() {
  const [open, setOpen] = useState<number | null>(null)
  const [hot, setHot] = useState<MemberId | null>(null)
  const list = useRef<HTMLUListElement>(null)
  const float = useRef<HTMLDivElement>(null)

  // A colour portrait follows the cursor down the list. It stays in the empty column right of
  // the titles and only drifts sideways, so it never covers what's being read.
  useEffect(() => {
    const ul = list.current
    const el = float.current
    if (!ul || !el || !window.matchMedia('(hover: hover) and (min-width: 861px)').matches) return
    const opts = { duration: prefersReduced() ? 0 : 0.55, ease: 'power3.out' }
    const x = gsap.quickTo(el, 'x', opts)
    const y = gsap.quickTo(el, 'y', opts)
    const left = (e: PointerEvent) => window.innerWidth * 0.655 + (e.clientX / window.innerWidth - 0.5) * 36
    const top = (e: PointerEvent) => Math.min(window.innerHeight - 250, Math.max(70, e.clientY - 110))
    const move = (e: PointerEvent) => {
      x(left(e))
      y(top(e))
    }
    const enter = (e: PointerEvent) => gsap.set(el, { x: left(e), y: top(e) })
    ul.addEventListener('pointerenter', enter)
    ul.addEventListener('pointermove', move)
    return () => {
      ul.removeEventListener('pointerenter', enter)
      ul.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <SectionLabel n="06">EXPERIENCE</SectionLabel>
            <h2 className="h2" data-reveal>
              Where we’ve
              <br />
              worked.
            </h2>
          </div>
          <p className="section-sub" data-reveal>
            Seven roles between us. Open one to see what it involved.
          </p>
        </div>

        <ul className="jobs" ref={list} onPointerLeave={() => setHot(null)}>
          {jobs.map((j, i) => (
            <li key={`${j.company}-${j.role}`} className={`job lights${open === i ? ' open' : ''}`} style={toneOf(j.who)} data-reveal onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(j.who)}>
              <button type="button" aria-expanded={open === i} aria-controls={`job-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                <span className={`date-pill${j.now ? ' now' : ''}`}>{j.dates}</span>
                <span className="job-t">
                  {j.role}
                  <small>{j.company}</small>
                </span>
                <span className="job-who">
                  <Face id={j.who} size={32} lit={open === i} /> {byId[j.who].first}
                </span>
                <Plus size={18} className="job-x" aria-hidden />
              </button>
              <div className="job-body" id={`job-${i}`} onTransitionEnd={(e) => e.propertyName === 'grid-template-rows' && ScrollTrigger.refresh()}>
                <ul>
                  {j.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div ref={float} className={`float${hot ? ' show' : ''}`} aria-hidden>
        {members.map((m) => (
          <div key={m.id} className={hot === m.id ? 'on' : ''}>
            <Portrait id={m.id} lit={hot === m.id} alt="" />
          </div>
        ))}
      </div>
    </section>
  )
}
