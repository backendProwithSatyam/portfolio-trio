import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react'
import { ads, byId } from '../data'
import { emit, ScrollTrigger, scrollToTarget } from '../lib/scroll'
import { SectionLabel } from './Idea'
import { Portrait, toneOf } from './Portrait'

const m = byId[ads.who]

/** Four targeting filters, each one narrowing the audience. */
function Target() {
  return (
    <ul className="ads-funnel">
      {ads.filters.map((f, i) => (
        <li key={f} style={{ width: `${100 - i * 17}%` }}>
          {f}
        </li>
      ))}
    </ul>
  )
}

function Test() {
  const rows = [
    { name: 'Audience', scale: 1 },
    { name: 'Creative', scale: 0 },
    { name: 'Location', scale: 2 },
  ]
  return (
    <div className="ads-tests" role="img" aria-label="Three versions of each audience, creative and location are tested, and one of each is scaled.">
      {rows.map((r) => (
        <div key={r.name}>
          <span>{r.name}</span>
          {['A', 'B', 'C'].map((v, i) => (
            <i key={v} className={i === r.scale ? 'on' : ''}>
              {i === r.scale ? `${v}, scale` : v}
            </i>
          ))}
        </div>
      ))}
    </div>
  )
}

const FORM = {
  want: { q: 'What are you looking for?', options: ['A home to live in', 'An investment', 'Just browsing'] },
  when: { q: 'When do you plan to buy?', options: ['In the next 3 months', 'Later this year', 'Not sure yet'] },
}

/** A working example of a conditional lead form: the second question depends on the first answer. */
function LeadForm() {
  const [want, setWant] = useState<string | null>(null)
  const [when, setWhen] = useState<string | null>(null)
  const browsing = want === FORM.want.options[2]
  const step = !want ? FORM.want : !browsing && !when ? FORM.when : null
  const good = !!when && when !== FORM.when.options[2]

  return (
    <div className="ads-form">
      <p className="ads-tag">Example form. Try it.</p>
      <div aria-live="polite">
        {step ? (
          <>
            <p className="ads-q">{step.q}</p>
            <div className="ads-options">
              {step.options.map((o) => (
                <button key={o} type="button" onClick={() => (want ? setWhen(o) : setWant(o))}>
                  {o}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="ads-q">{good ? 'Serious buyer.' : browsing ? 'Filtered out.' : 'Not ready yet.'}</p>
            <p className="ads-note">
              {good ? 'This enquiry goes to the sales team, with both answers attached.' : browsing ? 'The form ends here, and sales never has to call.' : 'Kept apart from the leads sales should call today.'}
            </p>
            <button
              type="button"
              className="text-btn"
              onClick={() => {
                setWant(null)
                setWhen(null)
              }}
            >
              <RotateCcw size={14} aria-hidden /> Answer again
            </button>
          </>
        )}
      </div>
    </div>
  )
}

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

/** Visitors put in their own numbers. Starts empty so nothing here reads as one of Ritesh's results. */
function Calculator() {
  const [v, setV] = useState({ spend: '', leads: '', good: '' })
  const n = { spend: parseFloat(v.spend), leads: parseFloat(v.leads), good: parseFloat(v.good) }
  const cpl = n.spend >= 0 && n.leads > 0 ? rupees.format(n.spend / n.leads) : null
  const tooMany = n.good > n.leads
  const quality = n.leads > 0 && n.good >= 0 && !tooMany ? `${Math.round((n.good / n.leads) * 100)}%` : null

  const input = (k: keyof typeof v, label: string) => (
    <label>
      {label}
      <input type="number" inputMode="decimal" min={0} value={v[k]} onChange={(e) => setV((x) => ({ ...x, [k]: e.target.value }))} placeholder="0" />
    </label>
  )

  return (
    <div className="ads-calc">
      <p className="ads-tag">Put in your own numbers.</p>
      <div className="ads-inputs">
        {input('spend', 'Ad spend (₹)')}
        {input('leads', 'Leads')}
        {input('good', 'Serious leads')}
      </div>
      <dl aria-live="polite">
        <div>
          <dt>Cost per lead</dt>
          <dd className={cpl ? 'on' : ''}>{cpl ?? 'spend ÷ leads'}</dd>
        </div>
        <div>
          <dt>Lead quality</dt>
          <dd className={quality ? 'on' : ''}>{tooMany ? 'More than total leads' : (quality ?? 'serious ÷ leads')}</dd>
        </div>
      </dl>
    </div>
  )
}

function Learn() {
  return (
    <ol className="ads-loop">
      {['New lead', 'Lead quality', 'Site visit', 'Feedback from sales', 'Better targeting'].map((s, i) => (
        <li key={s}>
          {i > 0 && <ArrowRight size={15} aria-hidden />}
          <span className={i === 4 ? 'on' : ''}>{s}</span>
        </li>
      ))}
    </ol>
  )
}

const VISUALS: Record<string, () => ReactNode> = {
  target: Target,
  test: Test,
  filter: LeadForm,
  measure: Calculator,
  learn: Learn,
}

/** Ritesh's paid campaigns: how a lead is made, and how long Ritesh has been doing it. */
export function Ads() {
  const [open, setOpen] = useState(0)
  const [near, setNear] = useState(false)
  const shot = useRef<HTMLButtonElement>(null)

  // Touch screens have no hover, so the portrait turns to colour as it reaches the middle.
  useEffect(() => {
    if (!shot.current || window.matchMedia('(hover: hover)').matches) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '-35% 0px -35% 0px' })
    io.observe(shot.current)
    return () => io.disconnect()
  }, [])

  return (
    <section id="ads" className="section ads" style={toneOf(m.id)}>
      <div className="wrap">
        <div className="ads-top">
          <div>
            <SectionLabel n="04">ADS</SectionLabel>
            <h2 className="h2" data-reveal>
              Ads that
              <br />
              find buyers.
            </h2>
            <p className="ads-lead" data-reveal>
              {ads.lead}
            </p>
            <div className="ads-cta" data-reveal>
              <button
                type="button"
                className="btn btn-light"
                onClick={() => {
                  emit({ type: 'brief', subject: 'More leads', who: [m.id] })
                  scrollToTarget('#contact')
                }}
              >
                Ask {m.first} about ads <ArrowUpRight size={16} aria-hidden />
              </button>
              <button type="button" className="text-btn" onClick={() => emit({ type: 'open-person', id: m.id })}>
                View profile <ArrowUpRight size={14} aria-hidden />
              </button>
            </div>
          </div>
          <button ref={shot} type="button" className="ads-shot" onClick={() => emit({ type: 'open-person', id: m.id })} aria-label={`Open ${m.first}’s profile`} data-reveal>
            <Portrait id={m.id} lit={near} alt="" />
          </button>
        </div>

        <ol className="ads-steps" data-reveal>
          {ads.steps.map((s, i) => {
            const Visual = VISUALS[s.id]
            const on = open === i
            return (
              <li key={s.id} className={on ? 'on' : ''}>
                <button
                  type="button"
                  className="ads-step"
                  aria-expanded={on}
                  aria-controls={`ads-${s.id}`}
                  onClick={() => {
                    setOpen(i)
                    requestAnimationFrame(() => ScrollTrigger.refresh())
                  }}
                >
                  <span className="need-n">0{i + 1}</span>
                  <span className="need-l">{s.label}</span>
                </button>
                <div id={`ads-${s.id}`} className="ads-panel" hidden={!on}>
                  <p>{s.body}</p>
                  {on && <Visual />}
                </div>
              </li>
            )
          })}
        </ol>

        <div className="ads-time" data-reveal>
          <h3>Five years in marketing, the last 3.7 in paid ads.</h3>
          <ol>
            {ads.timeline.map((t) => (
              <li key={t.company} className={t.paid ? 'paid' : ''} style={{ flexGrow: t.months }}>
                <b>{t.company}</b>
                <span>{t.what}</span>
                <small>{t.dates}</small>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
