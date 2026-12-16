import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { byId, members, projects, type MemberId, type Project } from '../data'
import { emit, ScrollTrigger } from '../lib/scroll'
import { SectionLabel } from './Idea'
import { Face, toneOf } from './Portrait'

function Folder({ p, n }: { p: Project; n: number }) {
  return (
    <article className="folder-item" style={toneOf(p.who)}>
      <button type="button" className="folder" onClick={() => emit({ type: 'open-project', id: p.id })} aria-label={`Open ${p.title}, by ${byId[p.who].first}`}>
        <span className="folder-back" aria-hidden />
        <span className="paper paper-3" aria-hidden />
        <span className="paper paper-2" aria-hidden />
        <span className="paper paper-1" aria-hidden>
          <span className="paper-head">
            <b>{String(n).padStart(2, '0')}</b> / {p.category.split('·')[0].trim()}
          </span>
          <span className="paper-lines">
            {p.features.slice(0, 3).map((f) => (
              <span key={f}>{f}</span>
            ))}
          </span>
        </span>
        <span className="folder-front">
          <span className="folder-title">{p.title}</span>
          <span className="folder-go" aria-hidden>
            <ArrowUpRight size={15} />
          </span>
        </span>
      </button>
      <div className="folder-meta">
        <Face id={p.who} size={26} />
        <p>
          <b>{byId[p.who].first}</b>
          {p.category}
        </p>
      </div>
    </article>
  )
}

export function Work() {
  const [who, setWho] = useState<MemberId | 'all'>('all')
  const list = projects.map((p, i) => ({ p, n: i + 1 })).filter(({ p }) => who === 'all' || p.who === who)

  const choose = (w: MemberId | 'all') => {
    setWho(w)
    // The grid's height changes, so the scroll-driven scenes below need new positions.
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <SectionLabel n="05">WORK</SectionLabel>
            <h2 className="h2" data-reveal>
              Projects &amp;
              <br />
              campaigns.
            </h2>
          </div>
          <div className="filter" role="group" aria-label="Filter work by person">
            <button type="button" aria-pressed={who === 'all'} className={who === 'all' ? 'on' : ''} onClick={() => choose('all')}>
              Everyone <small>{projects.length}</small>
            </button>
            {members.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={who === m.id}
                className={`lights${who === m.id ? ' on' : ''}`}
                style={toneOf(m.id)}
                onClick={() => choose(who === m.id ? 'all' : m.id)}
              >
                <Face id={m.id} size={26} lit={who === m.id} /> {m.first} <small>{projects.filter((p) => p.who === m.id).length}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="folders" key={who}>
          {list.map(({ p, n }) => (
            <Folder key={p.id} p={p} n={n} />
          ))}
        </div>
      </div>
    </section>
  )
}
