import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { members, needs } from '../data'
import { emit, scrollToTarget } from '../lib/scroll'
import { SectionLabel } from './Idea'
import { Portrait, toneOf } from './Portrait'

/** Pick what you need; the people who'd do it turn to colour and say what they'd take on. */
export function Brief() {
  const [sel, setSel] = useState(0)
  const need = needs[sel]
  const who = members.filter((m) => need.who[m.id]).map((m) => m.id)

  return (
    <section id="brief" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <SectionLabel n="02">START HERE</SectionLabel>
            <h2 className="h2" data-reveal>
              What do
              <br />
              you need?
            </h2>
          </div>
          <p className="section-sub" data-reveal>
            Pick one. The people who’d work on it light up.
          </p>
        </div>

        <div className="brief" data-reveal>
          <ul className="needs">
            {needs.map((n, i) => (
              <li key={n.id}>
                <button
                  type="button"
                  className={i === sel ? 'on' : ''}
                  aria-pressed={i === sel}
                  onClick={() => setSel(i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setSel(i)}
                >
                  <span className="need-n">0{i + 1}</span>
                  <span className="need-l">{n.label}</span>
                  <span className="need-dots" aria-hidden>
                    {members.map((m) => (
                      <i key={m.id} className={n.who[m.id] ? 'on' : ''} style={toneOf(m.id)} />
                    ))}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="cast" aria-live="polite">
            <div className="cast-row">
              {members.map((m) => {
                const part = need.who[m.id]
                return (
                  <div key={m.id} className={`cast-card${part ? ' in' : ''}`} style={toneOf(m.id)}>
                    <div className="cast-shot" aria-hidden>
                      <Portrait id={m.id} lit={!!part} alt="" />
                    </div>
                    <h3>{m.first}</h3>
                    <p>{part ?? 'Not needed for this one.'}</p>
                  </div>
                )
              })}
            </div>
            <button
              type="button"
              className="btn btn-light"
              onClick={() => {
                emit({ type: 'brief', subject: need.label, who })
                scrollToTarget('#contact')
              }}
            >
              Start this with us <ArrowUpRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
