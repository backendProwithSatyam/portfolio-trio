import { members, tools } from '../data'
import { SectionLabel } from './Idea'
import { Face, toneOf } from './Portrait'

export function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="wrap">
        <div className="section-head">
          <div>
            <SectionLabel n="03">SKILLS</SectionLabel>
            <h2 className="h2" data-reveal>
              What we bring.
            </h2>
          </div>
        </div>
        <div className="skill-grid">
          {members.map((m, i) => (
            <article key={m.id} className="skill-col lights" data-reveal style={{ ...toneOf(m.id), transitionDelay: `${i * 80}ms` }}>
              <header>
                <Face id={m.id} size={52} />
                <div>
                  <h3>{m.first}</h3>
                  <p>{m.role}</p>
                </div>
              </header>
              {m.skills.map((g) => (
                <div key={g.title} className="skill-group">
                  <h4>{g.title}</h4>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>

      <div className="tools" aria-label="Everyday tools">
        <div className="tools-track">
          {[0, 1].map((k) => (
            <div key={k} className="tools-set" aria-hidden={k === 1}>
              {tools.map((t) => (
                <span key={t.name} style={toneOf(t.who)}>
                  <b>{t.name}</b> <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
