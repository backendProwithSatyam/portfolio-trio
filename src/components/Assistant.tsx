import { useEffect, useRef, useState } from 'react'
import { ArrowUp, X } from 'lucide-react'
import { ads, byId, jobs, members, projects, relay, team, type Member, type MemberId } from '../data'
import { emit, onAppEvent, scrollToTarget } from '../lib/scroll'
import { Face } from './Portrait'

type Msg = { from: 'bot' | 'me'; text: string; who?: MemberId[]; action?: { label: string; run: () => void } }

const goTo = (label: string, target: string) => ({ label, run: () => scrollToTarget(target) })
const profile = (m: Member) => ({ label: `Open ${m.first}’s profile`, run: () => emit({ type: 'open-person', id: m.id }) })
const everyone = members.map((m) => m.id)
const lower = (s: string) => s.toLowerCase()

/** Words that point at one person's area when no exact skill matches. */
const AREAS: Record<MemberId, string[]> = {
  satyam: ['backend', 'server', 'servers', 'api', 'crm', 'database', 'website', 'web', 'hosting', 'deploy', 'cloud'],
  ritik: ['app', 'apps', 'mobile', 'android', 'ios', 'product', 'hrms', 'payment', 'payments'],
  ritesh: ['marketing', 'ads', 'ad', 'lead', 'leads', 'campaign', 'campaigns', 'facebook', 'instagram', 'google', 'meta', 'social'],
}
/** Title words too common to mean one particular project. */
const VAGUE = new Set(['apps', 'google', 'mobile', 'business', 'local', 'search', 'facebook', 'instagram', 'lead', 'social', 'platform', 'management'])

/** Skill words that don't identify a skill on their own ("Third-party APIs", "Next.js (growing)"). */
const FILLER = new Set(['and', 'apps', 'auth', 'based', 'access', 'working', 'growing', 'third', 'party', 'push', 'media', 'role', 'jobs', 'clean', 'google', 'social', 'lead', 'marketing', 'testing', 'per', 'cost', 'client', 'email', 'business', 'run', 'daily', 'quality', 'campaign', 'profiles', 'planning', 'location', 'reporting'])
const skillWords = (s: string) => lower(s).split(/[^a-z0-9.+#]+/).filter((w) => w.length > 2 && !FILLER.has(w))

/** Scripted: matches keywords against the site's own data. No model, no network calls. */
function answer(raw: string): Msg {
  const t = lower(raw)
  const words = t.split(/[^a-z0-9.+#]+/).filter(Boolean)
  const has = (...list: string[]) => list.some((w) => words.includes(w))

  const named = members.filter((m) => has(lower(m.first)))
  if (named.length === 1) {
    const m = named[0]
    if (has('email', 'contact', 'reach', 'mail')) return { from: 'bot', who: [m.id], text: `Email ${m.first} at ${m.email}.`, action: goTo('Open the form', '#contact') }
    const now = jobs.find((j) => j.who === m.id && j.now)
    return { from: 'bot', who: [m.id], text: `${m.name}: ${m.role}${now ? `, currently at ${now.company}` : ''}. ${m.line}`, action: profile(m) }
  }
  if (has('hi', 'hello', 'hey', 'namaste') && words.length < 4) {
    return { from: 'bot', text: 'Hi! Ask who does what, what we’ve worked on, or how to reach us.' }
  }
  if (has('contact', 'email', 'reach', 'call', 'phone', 'hire', 'available', 'freelance')) {
    return { from: 'bot', who: everyone, text: members.map((m) => `${m.first}: ${m.email}`).join('\n'), action: goTo('Open the form', '#contact') }
  }
  if (has('price', 'prices', 'cost', 'budget', 'charge', 'rate', 'rates', 'much')) {
    return { from: 'bot', text: 'There are no prices on this site. Send a short brief and we’ll reply.', action: goTo('Pick what you need', '#brief') }
  }
  if (has('process', 'steps', 'workflow')) {
    return { from: 'bot', text: `${relay.map((r) => r.step).join(' → ')}.`, action: goTo('See who does what', '#process') }
  }
  const proj = projects.find((p) =>
    lower(p.title)
      .split(/[^a-z0-9.]+/)
      .some((w) => w.length > 3 && !VAGUE.has(w) && words.includes(w)),
  )
  if (proj) {
    return { from: 'bot', who: [proj.who], text: `${proj.title}: ${proj.summary}`, action: { label: 'Open it', run: () => emit({ type: 'open-project', id: proj.id }) } }
  }
  if (has('project', 'projects', 'built', 'shipped')) {
    const counts = members.map((m) => `${projects.filter((p) => p.who === m.id).length} from ${m.first}`)
    return { from: 'bot', text: `${projects.length} pieces of work: ${counts.join(', ')}.`, action: goTo('See the folders', '#work') }
  }
  if (has('experience', 'years', 'company', 'career', 'jobs')) {
    const now = jobs.filter((j) => j.now).map((j) => `${byId[j.who].first}: ${j.role}, ${j.company}`)
    return { from: 'bot', who: everyone, text: now.join('\n'), action: goTo('See every role', '#experience') }
  }
  if (has('ads', 'ad', 'campaign', 'campaigns', 'cpl')) {
    const m = byId[ads.who]
    return { from: 'bot', who: [m.id], text: ads.lead, action: goTo('See how the ads work', '#ads') }
  }
  const skilled = members
    .map((m) => ({ m, hits: m.skills.flatMap((g) => g.items).filter((s) => skillWords(s).some((w) => words.includes(w))) }))
    .filter((x) => x.hits.length)
  if (skilled.length) {
    return { from: 'bot', who: skilled.map((x) => x.m.id), text: skilled.map((x) => `${x.m.first}: ${x.hits.join(', ')}`).join('\n'), action: profile(skilled[0].m) }
  }
  const area = members.filter((m) => has(...AREAS[m.id]))
  if (area.length) {
    return {
      from: 'bot',
      who: area.map((m) => m.id),
      text: area.map((m) => `${m.first}: ${m.line}`).join('\n'),
      action: area.length === 1 ? profile(area[0]) : goTo('Pick what you need', '#brief'),
    }
  }
  if (has('team', 'who', 'people', 'everyone')) {
    return { from: 'bot', who: everyone, text: members.map((m) => `${m.first}: ${m.role}`).join('\n'), action: goTo('Meet the team', '#top') }
  }
  return { from: 'bot', text: 'I only know what’s on this site. Try a name, a skill, “projects” or “contact”.' }
}

const QUICK = ['Who builds the app?', 'Who runs the ads?', 'Show me projects', 'How do I reach you?']

export function Assistant() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: 'Hi! I’m a scripted guide to this site. Ask who does what, what we’ve worked on, or how to reach us.' },
  ])
  const [q, setQ] = useState('')
  const list = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('assistant-open', open)
    if (!open) return
    const t = window.setTimeout(() => input.current?.focus(), 60)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', key)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', key)
    }
  }, [open])

  useEffect(() => onAppEvent((e) => e.type === 'open-assistant' && setOpen(true)), [])

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' })
  }, [msgs])

  const ask = (text: string) => {
    const t = text.trim()
    if (!t) return
    setMsgs((m) => [...m, { from: 'me', text: t }])
    setQ('')
    window.setTimeout(() => setMsgs((m) => [...m, answer(t)]), 380)
  }

  return (
    <>
      <button type="button" className={`ask-chip${open ? ' hide' : ''}`} onClick={() => setOpen(true)} aria-label="Open the assistant">
        <span className="ask-ring" aria-hidden />
        Ask
      </button>
      {open && (
        <div className="assistant" role="dialog" aria-label="Assistant" data-lenis-prevent>
          <header>
            <span className="faces" aria-hidden>
              {members.map((m) => (
                <Face key={m.id} id={m.id} size={30} lit />
              ))}
            </span>
            <div>
              <p className="assistant-name">Ask about {team.name}</p>
              <p className="assistant-sub">Scripted answers from this site</p>
            </div>
            <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close assistant">
              <X size={16} aria-hidden />
            </button>
          </header>
          <div className="assistant-list" ref={list} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`msg ${m.from}`}>
                {m.who && (
                  <span className="faces" aria-hidden>
                    {m.who.map((id) => (
                      <Face key={id} id={id} size={24} lit />
                    ))}
                  </span>
                )}
                <p>{m.text}</p>
                {m.action && (
                  <button
                    type="button"
                    onClick={() => {
                      m.action!.run()
                      if (window.innerWidth < 700) setOpen(false)
                    }}
                  >
                    {m.action.label} →
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="assistant-quick">
            {QUICK.map((x) => (
              <button key={x} type="button" onClick={() => ask(x)}>
                {x}
              </button>
            ))}
          </div>
          <form
            className="assistant-input"
            onSubmit={(e) => {
              e.preventDefault()
              ask(q)
            }}
          >
            <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about the team…" aria-label="Your question" />
            <button type="submit" aria-label="Send" disabled={!q.trim()}>
              <ArrowUp size={15} aria-hidden />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
