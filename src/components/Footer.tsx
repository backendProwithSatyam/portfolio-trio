import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { members, team } from '../data'
import { Crowd } from '../crowd/Crowd'
import { emit, scrollToTarget } from '../lib/scroll'
import { SECTIONS } from './PillNav'
import { toneOf } from './Portrait'

export function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="wrap footer-top">
        <div>
          <p className="footer-name">{team.name}.</p>
          <p className="footer-role">
            Backend, mobile and marketing
            <br />
            from a team of three.
          </p>
        </div>
        <div>
          <p className="footer-k">Explore</p>
          <ul className="footer-links">
            {SECTIONS.filter((s) => s.id !== 'top' && s.id !== 'footer').map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToTarget(`#${s.id}`)
                  }}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-k">People</p>
          <ul className="footer-people">
            {members.map((m) => (
              <li key={m.id} style={toneOf(m.id)}>
                <button type="button" onClick={() => emit({ type: 'open-person', id: m.id })}>
                  {m.name} <ArrowUpRight size={13} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <p className="footer-copy">
            © {new Date().getFullYear()} {team.name}
          </p>
        </div>
      </div>

      <div className="wrap footer-bye">
        <p>That’s us, in the middle.</p>
        <button type="button" onClick={() => scrollToTarget('#top')}>
          Back to top <ArrowUp size={14} aria-hidden />
        </button>
      </div>

      <Crowd />
    </footer>
  )
}
