import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { members, type MemberId } from '../data'
import { onAppEvent } from '../lib/scroll'
import { SectionLabel } from './Idea'
import { CopyEmail } from './Panels'
import { Face, toneOf } from './Portrait'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const ALL = members.map((m) => m.id)

type Fields = { name: string; email: string; subject: string; message: string }
type Status = { kind: 'idle' | 'sending' | 'sent' | 'mailto' } | { kind: 'error'; message: string }

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.message.trim().length < 20) e.message = 'Tell us a little more, at least 20 characters.'
  if (f.message.length > 3000) e.message = 'Please keep it under 3000 characters.'
  return e
}

export function Contact() {
  const [f, setF] = useState<Fields>({ name: '', email: '', subject: '', message: '' })
  const [to, setTo] = useState<MemberId[]>(ALL)
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const errors = touched ? validate(f) : {}
  const people = members.filter((m) => to.includes(m.id))

  // "Start this with us" in the brief section fills in the subject and the right people.
  useEffect(
    () =>
      onAppEvent((e) => {
        if (e.type !== 'brief') return
        setF((v) => ({ ...v, subject: e.subject }))
        setTo(e.who)
      }),
    [],
  )

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((v) => ({ ...v, [k]: e.target.value }))

  /** Add or remove one person; at least one always stays selected. */
  const toggle = (id: MemberId) =>
    setTo((t) => {
      const next = t.includes(id) ? t.filter((x) => x !== id) : [...t, id]
      return next.length ? next : t
    })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (Object.keys(validate(f)).length) return
    const subject = f.subject.trim() || `Enquiry from ${f.name.trim()}`

    if (!ACCESS_KEY) {
      const body = `${f.message.trim()}\n\n— ${f.name.trim()} (${f.email.trim()})`
      window.location.href = `mailto:${people.map((p) => p.email).join(',')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus({ kind: 'mailto' })
      return
    }

    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          from_name: 'Team portfolio contact form',
          name: f.name.trim(),
          email: f.email.trim(),
          replyto: f.email.trim(),
          for: people.map((p) => p.name).join(', '),
          message: f.message.trim(),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success) {
        setStatus({ kind: 'sent' })
        setF({ name: '', email: '', subject: '', message: '' })
        setTouched(false)
      } else {
        setStatus({ kind: 'error', message: data.message || `The server responded with ${res.status}.` })
      }
    } catch {
      setStatus({ kind: 'error', message: 'Network error: your message was not sent.' })
    }
  }

  const field = (k: keyof Fields, label: string, el: React.ReactNode) => (
    <div className={`field${errors[k] ? ' bad' : ''}`}>
      <label htmlFor={`cf-${k}`}>{label}</label>
      {el}
      {errors[k] && (
        <p className="field-err" id={`cf-${k}-err`}>
          {errors[k]}
        </p>
      )}
    </div>
  )
  const bind = (k: keyof Fields) => ({
    id: `cf-${k}`,
    value: f[k],
    onChange: set(k),
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `cf-${k}-err` : undefined,
  })

  return (
    <section id="contact" className="section">
      <div className="wrap contact-grid">
        <div>
          <SectionLabel n="08">CONTACT</SectionLabel>
          <h2 className="talk" data-reveal>
            Let’s talk.
          </h2>
          <ul className="mails" data-reveal>
            {members.map((m) => (
              <li key={m.id} className="lights" style={toneOf(m.id)}>
                <Face id={m.id} size={44} />
                <div>
                  <p>
                    {m.first} <small>{m.role}</small>
                  </p>
                  <a href={`mailto:${m.email}`}>{m.email}</a>
                </div>
                <CopyEmail email={m.email} />
              </li>
            ))}
          </ul>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate data-reveal>
          <fieldset className="to">
            <legend>Who’s it for?</legend>
            <div className="filter">
              {members.map((m) => {
                const on = to.includes(m.id)
                return (
                  <button key={m.id} type="button" aria-pressed={on} className={`lights${on ? ' on' : ''}`} style={toneOf(m.id)} onClick={() => toggle(m.id)}>
                    <Face id={m.id} size={26} lit={on} /> {m.first}
                  </button>
                )
              })}
            </div>
          </fieldset>
          <div className="form-row">
            {field('name', 'Your name', <input {...bind('name')} autoComplete="name" placeholder="What should we call you?" />)}
            {field('email', 'Email address', <input {...bind('email')} type="email" autoComplete="email" placeholder="you@company.com" />)}
          </div>
          {field('subject', 'What do you need?', <input {...bind('subject')} placeholder="An app, a CRM, more leads…" />)}
          {field('message', 'Message', <textarea {...bind('message')} rows={4} placeholder="A few lines about the project and timeline." />)}
          <div className="form-foot">
            <button type="submit" className="btn btn-light" disabled={status.kind === 'sending'}>
              {status.kind === 'sending' ? 'Sending…' : `Send to ${people.length === members.length ? 'all three' : people.map((p) => p.first).join(' & ')}`}
              <ArrowUpRight size={16} aria-hidden />
            </button>
            <p className={`form-status ${status.kind}`} role="status" aria-live="polite">
              {status.kind === 'sent' && 'Thanks, your message was delivered. We’ll reply soon.'}
              {status.kind === 'mailto' && 'Your email app should open with the message ready to send.'}
              {status.kind === 'error' && status.message}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
