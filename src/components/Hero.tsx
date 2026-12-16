import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { members, team, type MemberId } from '../data'
import { emit, gsap, prefersReduced } from '../lib/scroll'
import { Portrait, toneOf } from './Portrait'

const GLYPHS = '{}[]<>/\\=+*;:$#@01_-|~.'

function GlyphField() {
  const text = useMemo(() => {
    let seed = 23
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const rows: string[] = []
    for (let y = 0; y < 72; y++) {
      let row = ''
      for (let x = 0; x < 260; x++) row += r() < 0.42 ? GLYPHS[Math.floor(r() * GLYPHS.length)] : ' '
      rows.push(row)
    }
    return rows.join('\n')
  }, [])
  return (
    <div className="glyphs" aria-hidden>
      <pre>{text}</pre>
      <pre className="glyphs-lit">{text}</pre>
      <span className="hero-glow" />
    </div>
  )
}

/** The pinned scene needs room; everything smaller (and reduced motion) gets the plain stack. */
const CINE = '(min-width: 861px) and (min-height: 600px) and (min-aspect-ratio: 5/4)'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const [hot, setHot] = useState<MemberId | null>(null)
  const touched = useRef(false)

  const point = (id: MemberId | null) => {
    touched.current = true
    setHot(id)
  }

  // Cursor spotlight on the glyph field.
  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return
    const move = (e: PointerEvent) => {
      el.style.setProperty('--mx', `${e.clientX}px`)
      el.style.setProperty('--my', `${e.clientY}px`)
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])

  // Once the entrance lands, colour runs through the three people so visitors know it's there.
  useEffect(() => {
    if (prefersReduced() || !window.matchMedia(`${CINE} and (hover: hover)`).matches) return
    const timers = [...members.map((m) => m.id), null].map((id, i) =>
      window.setTimeout(() => !touched.current && window.scrollY < 80 && setHot(id), 2100 + i * 620),
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  // No hover on touch screens. Stacked, whoever is in the middle of the screen is in colour;
  // side by side, the three take turns.
  useEffect(() => {
    if (window.matchMedia(`${CINE} and (hover: hover)`).matches) return
    const cards = [...root.current!.querySelectorAll<HTMLElement>('.person')]
    const idOf = (el: Element) => (el as HTMLElement).dataset.id as MemberId

    if (cards[0].offsetTop === cards[1].offsetTop) {
      if (prefersReduced()) return
      let i = 0
      let timer = 0
      const io = new IntersectionObserver(([e]) => {
        clearInterval(timer)
        if (!e.isIntersecting) return
        timer = window.setInterval(() => {
          if (touched.current) clearInterval(timer)
          else setHot(members[i++ % members.length].id)
        }, 1500)
      })
      io.observe(cards[1])
      return () => {
        clearInterval(timer)
        io.disconnect()
      }
    }

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setHot((h) => (e.isIntersecting ? idOf(e.target) : h === idOf(e.target) ? null : h))),
      { rootMargin: '-42% 0px -42% 0px' },
    )
    cards.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('.word-in', { yPercent: 115, duration: 1.1, stagger: 0.09 }, 0.15)
        .from('.words .brk', { opacity: 0, x: (i) => (i ? 30 : -30), duration: 1 }, 0.5)
        .from('.person-rise', { yPercent: 70, opacity: 0, duration: 1.3, stagger: 0.12 }, 0.35)
        .from('.intro-meta > *', { opacity: 0, y: 12, duration: 0.8, stagger: 0.08 }, 1)

      const mm = gsap.matchMedia()
      mm.add(CINE, () => {
        const html = document.documentElement
        html.classList.add('cine')
        const q = gsap.utils.selector(el)
        const shots = q('.person-shot') as HTMLElement[]
        const vh = () => window.innerHeight
        // Portrait size follows the shorter side, so the faces never cover each other.
        const unit = () => Math.min(vh(), window.innerWidth * 0.64)

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
        })

        // Act 1 is a group photo: the three cards pulled together, enlarged, with no card behind them.
        shots.forEach((shot, i) => {
          const spread = () => Math.min(window.innerWidth * 0.225, unit() * 0.41)
          const box = () => {
            const p = shot.parentElement!
            const grid = p.parentElement!
            return { cx: grid.offsetLeft + p.offsetLeft + p.offsetWidth / 2, bottom: grid.offsetTop + shot.offsetHeight }
          }
          const grow = () => ((i === 1 ? 0.83 : 0.75) * unit()) / (shot.offsetHeight * 0.88)
          tl.fromTo(
            shot,
            { x: () => window.innerWidth / 2 + (i - 1) * spread() - box().cx, y: () => vh() * 1.05 - box().bottom, scale: grow },
            { x: 0, y: 0, scale: 1, duration: 0.5, ease: 'power2.inOut' },
            0.06,
          )
        })
        tl.fromTo(
          q('.trio .shot-clip'),
          { clipPath: 'inset(-30% -60% 0% -60% round 0px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 0.5, ease: 'power2.inOut' },
          0.06,
        )
          .fromTo(q('.trio .shot-paper, .trio .shot-tone'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.37)
          .fromTo(q('.trio .shot-hit'), { left: '22%', right: '22%', top: '10%' }, { left: '0%', right: '0%', top: '0%', duration: 0.2 }, 0.36)
          .to(q('.words'), { yPercent: -60, scale: 0.86, autoAlpha: 0, duration: 0.34 }, 0)
          .to(q('.intro-meta'), { opacity: 0, duration: 0.16 }, 0)
          .to(q('.hero-fade'), { opacity: 0, duration: 0.3 }, 0.1)
          .to(q('.glyphs'), { opacity: 0.35, duration: 0.5 }, 0)

        // One tween per element: a staggered fromTo only applies its start state to the first one.
        const rise = (sel: string, at: number, step: number) =>
          q(sel).forEach((node, i) =>
            tl.fromTo(node, { y: 38, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.26, ease: 'power3.out' }, at + i * step),
          )
        rise('.hero-head > *', 0.4, 0.05)
        rise('.person-cap', 0.48, 0.06)
        tl.to({}, { duration: 0.12 })
        return () => html.classList.remove('cine')
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section id="top" ref={root} className="hero" aria-label="The team">
      <div className="hero-stage" data-hot={hot ?? undefined} style={hot ? toneOf(hot) : undefined}>
        <GlyphField />

        <h1 className="words" aria-label={`${members.map((m) => `${m.verb}.`).join(' ')}`}>
          <span className="brk" aria-hidden>
            &lt;
          </span>
          {members.map((m) => (
            <span
              key={m.id}
              className={`word${hot === m.id ? ' on' : ''}`}
              style={toneOf(m.id)}
              aria-hidden
              onPointerEnter={(e) => e.pointerType === 'mouse' && point(m.id)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && point(null)}
            >
              <span className="word-in">{m.verb.toUpperCase()}.</span>
            </span>
          ))}
          <span className="brk" aria-hidden>
            /&gt;
          </span>
        </h1>

        <div className="intro-meta">
          <span className="intro-year">©{new Date().getFullYear()}</span>
          <span className="intro-tag">{`{{ ${team.tag} }}`}</span>
          <span className="intro-scroll" aria-hidden>
            scroll <i />
          </span>
        </div>

        <div className="hero-head">
          <h2 className="hero-title">Three people. One product.</h2>
          <p className="hero-sub">Point at someone to see them in colour. Click for the full profile.</p>
        </div>

        <div className={`trio${hot ? ' has-hot' : ''}`}>
          {members.map((m) => (
            <article
              key={m.id}
              data-id={m.id}
              className={`person${hot === m.id ? ' hot' : ''}`}
              style={toneOf(m.id)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && point(m.id)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && point(null)}
            >
              <button
                type="button"
                className="person-shot"
                aria-label={`Open ${m.first}’s profile`}
                onClick={() => emit({ type: 'open-person', id: m.id })}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && point(m.id)}
                onBlur={() => setHot(null)}
              >
                <span className="person-rise">
                  <Portrait id={m.id} lit={hot === m.id} eager alt="" />
                </span>
              </button>
              <div className="person-cap">
                <h3>{m.name}</h3>
                <p className="person-role">{m.role}</p>
                <p className="person-line">{m.line}</p>
                <button type="button" className="text-btn" onClick={() => emit({ type: 'open-person', id: m.id })}>
                  View profile <ArrowUpRight size={14} aria-hidden />
                </button>
              </div>
            </article>
          ))}
        </div>
        <div className="hero-fade" aria-hidden />
      </div>
    </section>
  )
}
