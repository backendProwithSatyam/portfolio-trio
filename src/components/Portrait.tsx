import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { byId, type MemberId } from '../data'

/** CSS variables that carry one person's colour. */
export const toneOf = (id: MemberId) => ({ '--tone': byId[id].tone, '--lift': byId[id].lift }) as CSSProperties

/**
 * A black-and-white portrait with a full-colour copy stacked on top. The colour copy is
 * clipped to a circle that grows from wherever the pointer came in and shrinks to where it
 * left. `lit` turns the colour on from outside (keyboard focus, scroll position, a filter).
 */
export function Portrait({ id, lit = false, eager = false, alt }: { id: MemberId; lit?: boolean; eager?: boolean; alt?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [hot, setHot] = useState(false)
  const m = byId[id]

  const aim = (e: PointerEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`)
    el.style.setProperty('--py', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`)
  }

  const img = { src: `/people/${id}.webp`, width: 1000, height: 860, draggable: false, loading: eager ? ('eager' as const) : ('lazy' as const) }

  return (
    <span
      ref={ref}
      className={`shot${hot || lit ? ' lit' : ''}`}
      style={toneOf(id)}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        aim(e)
        setHot(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return
        aim(e)
        setHot(false)
      }}
    >
      <span className="shot-clip">
        <span className="shot-paper" />
        <img className="shot-bw" alt={alt ?? `Portrait of ${m.name}`} {...img} />
        <span className="shot-color" aria-hidden>
          <span className="shot-tone" />
          <img alt="" {...img} />
        </span>
      </span>
      <span className="shot-hit" />
    </span>
  )
}

/** Small round version used in lists. Turns to colour with its nearest `.lit` / hovered parent. */
export function Face({ id, lit = false, size = 34 }: { id: MemberId; lit?: boolean; size?: number }) {
  return (
    <span className={`face${lit ? ' lit' : ''}`} style={{ ...toneOf(id), width: size, height: size }} title={byId[id].first}>
      <img src={`/people/${id}-face.webp`} alt="" width={200} height={200} loading="lazy" draggable={false} />
    </span>
  )
}
