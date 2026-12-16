import { useLayoutEffect, useRef } from 'react'
import { byId, stats, team } from '../data'
import { gsap, prefersReduced } from '../lib/scroll'
import { Face, toneOf } from './Portrait'

export function SectionLabel({ n, children }: { n: string; children: string }) {
  return <p className="label">{`{{ ${n} — ${children} }}`}</p>
}

export function Idea() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!root.current || prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.lead-word',
        { opacity: 0.14 },
        { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: '.lead', start: 'top 82%', end: 'bottom 48%', scrub: true } },
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="idea" ref={root} className="section">
      <div className="wrap">
        <SectionLabel n="01">THE IDEA</SectionLabel>
        <p className="lead">
          {team.lead.split(' ').map((w, i) => (
            <span key={i} className="lead-word">
              {w}{' '}
            </span>
          ))}
        </p>
        <ul className="stats">
          {stats.map((s, i) => (
            <li key={s.label} className="lights" data-reveal style={{ ...toneOf(s.who), transitionDelay: `${i * 70}ms` }}>
              <p className="stat-v">
                {s.value}
                {s.unit && <small>{s.unit}</small>}
              </p>
              <p className="stat-l">{s.label}</p>
              <p className="stat-who">
                <Face id={s.who} size={26} /> {byId[s.who].first}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
