import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Check, Copy, Download, Linkedin, Mail, Phone, X } from 'lucide-react'
import { byId, jobs, projects, type Member, type MemberId, type Project } from '../data'
import { lockScroll, onAppEvent } from '../lib/scroll'
import { Face, Portrait, toneOf } from './Portrait'

function Sheet({ label, wide, children, onClose }: { label: string; wide?: boolean; children: ReactNode; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    lockScroll(true)
    const prev = document.activeElement as HTMLElement | null
    box.current?.querySelector<HTMLElement>('.sheet-close')?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !box.current) return
      // Keep keyboard focus inside the panel.
      const els = [...box.current.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)')]
      const first = els[0]
      const last = els[els.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', key)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', key)
      prev?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        ref={box}
        className={`sheet${wide ? ' sheet-wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <button type="button" className="icon-btn sheet-close" onClick={onClose} aria-label="Close">
          <X size={18} aria-hidden />
        </button>
        {children}
      </div>
    </div>
  )
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }
  return (
    <>
      <button type="button" className="icon-btn" onClick={copy} aria-label={`Copy ${email}`}>
        {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email copied' : ''}
      </span>
    </>
  )
}

function Profile({ m, onProject }: { m: Member; onProject: (p: Project) => void }) {
  return (
    <div className="profile" style={toneOf(m.id)}>
      <div className="profile-side">
        <div className="profile-shot">
          <Portrait id={m.id} lit />
        </div>
        <ul className="profile-links">
          <li>
            <a href={`mailto:${m.email}`}>
              <Mail size={15} aria-hidden /> <span>{m.email}</span>
            </a>
          </li>
          {m.phone && (
            <li>
              <a href={`tel:${m.phone.replace(/[^+\d]/g, '')}`}>
                <Phone size={15} aria-hidden /> <span>{m.phone}</span>
              </a>
            </li>
          )}
          {m.linkedin && (
            <li>
              <a href={m.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={15} aria-hidden /> <span>LinkedIn</span>
              </a>
            </li>
          )}
          {m.resume && (
            <li>
              <a href={m.resume} download>
                <Download size={15} aria-hidden /> <span>Résumé</span>
              </a>
            </li>
          )}
        </ul>
      </div>

      <div className="profile-main">
        <p className="profile-verb" aria-hidden>
          {m.verb}.
        </p>
        <h2 className="sheet-title">{m.name}</h2>
        <p className="profile-role">{m.role}</p>
        {m.bio.map((b) => (
          <p key={b} className="sheet-summary">
            {b}
          </p>
        ))}

        <h3>Experience</h3>
        <ul className="profile-jobs">
          {jobs
            .filter((j) => j.who === m.id)
            .map((j) => (
              <li key={j.company + j.role}>
                <p>
                  <b>{j.role}</b>
                  {j.company}
                </p>
                <span>{j.dates}</span>
              </li>
            ))}
        </ul>

        <h3>{m.id === 'ritesh' ? 'Campaigns' : 'Projects'}</h3>
        <ul className="profile-projects">
          {projects
            .filter((p) => p.who === m.id)
            .map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => onProject(p)}>
                  {p.title} <ArrowUpRight size={14} aria-hidden />
                </button>
              </li>
            ))}
        </ul>

        {m.skills.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <ul className="chips">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
        {m.extra?.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <p className="profile-extra">{g.items.join(' · ')}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectDetail({ p, onPerson }: { p: Project; onPerson: (id: MemberId) => void }) {
  const m = byId[p.who]
  const campaign = p.who === 'ritesh'
  return (
    <div style={toneOf(p.who)}>
      <button type="button" className="sheet-owner" onClick={() => onPerson(p.who)}>
        <Face id={p.who} size={44} lit />
        <span>
          <b>{m.name}</b>
          {m.role}
        </span>
      </button>
      <p className="label">{`{{ ${p.category.toUpperCase()} }}`}</p>
      <h2 className="sheet-title">{p.title}</h2>
      <p className="sheet-summary">{p.summary}</p>
      <div className="sheet-grid">
        <div>
          <h3>{campaign ? 'What it involved' : 'What it does'}</h3>
          <ul className="sheet-list">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{campaign ? 'Tools' : 'Built with'}</h3>
          <ul className="chips">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h3>Status</h3>
          <p className="sheet-status">{p.status}</p>
        </div>
      </div>
      {p.links && p.links.length > 0 && (
        <div className="sheet-links">
          {p.links.map((l) => (
            <a key={l.href} className="btn btn-light" href={l.href} target="_blank" rel="noreferrer">
              {l.label} <ArrowUpRight size={15} aria-hidden />
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

type View = { kind: 'person'; id: MemberId } | { kind: 'project'; id: string } | null

/** One place that owns every overlay, opened from anywhere through the event bus. */
export function Panels() {
  const [view, setView] = useState<View>(null)
  const close = useCallback(() => setView(null), [])

  useEffect(
    () =>
      onAppEvent((e) => {
        if (e.type === 'open-person') setView({ kind: 'person', id: e.id })
        if (e.type === 'open-project') setView({ kind: 'project', id: e.id })
      }),
    [],
  )

  if (!view) return null
  if (view.kind === 'person') {
    const m = byId[view.id]
    return (
      <Sheet key={m.id} label={`${m.name}, ${m.role}`} wide onClose={close}>
        <Profile m={m} onProject={(p) => setView({ kind: 'project', id: p.id })} />
      </Sheet>
    )
  }
  const p = projects.find((x) => x.id === view.id)
  return p ? (
    <Sheet key={p.id} label={p.title} onClose={close}>
      <ProjectDetail p={p} onPerson={(id) => setView({ kind: 'person', id })} />
    </Sheet>
  ) : null
}
