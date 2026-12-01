'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import SIZE from '@/lib/imgsize.json'

type Slide = { src: string; caption: string }

const sizes = SIZE as Record<string, number[]>
// reserve each slide's shape before it loads (all slides share one height)
const ar = (src: string) => { const d = sizes[src]; return d ? { aspectRatio: `${d[0]} / ${d[1]}` } : undefined }

// Slides in one row: drag or swipe to scroll, hover to enlarge, click to open full size.
export default function DeckStrip({ slides, title, caption }: { slides: Slide[]; title?: string; caption?: string }) {
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })
  const [open, setOpen] = useState<number | null>(null)
  const [edge, setEdge] = useState({ start: true, end: slides.length < 2 })
  const n = slides.length

  const update = useCallback(() => {
    const t = track.current; if (!t) return
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 })
  }, [])
  useEffect(() => { update() }, [update])

  const step = (d: number) => {
    const t = track.current; if (!t) return
    const card = t.querySelector<HTMLElement>('.strip-slide')
    t.scrollBy({ left: d * ((card?.offsetWidth ?? 400) + 20), behavior: 'smooth' })
  }

  const go = useCallback((d: number) => setOpen(i => (i === null ? i : (i + d + n) % n)), [n])
  useEffect(() => {
    if (open === null) return
    document.body.dataset.lightbox = '1'; document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'ArrowRight') go(1)
      else return
      e.preventDefault(); e.stopImmediatePropagation()
    }
    window.addEventListener('keydown', onKey, true)
    return () => { window.removeEventListener('keydown', onKey, true); delete document.body.dataset.lightbox; document.body.style.overflow = '' }
  }, [open, go])

  const s = open === null ? null : slides[open]
  return (
    <div className="strip">
      {(title || caption) && (
        <div className="strip-head">
          <div>
            {title && <div className="ev-title">{title}</div>}
            {caption && <div className="deck-cap">{caption}</div>}
          </div>
          {n > 1 && (
            <div className="strip-nav">
              <span className="strip-count">{n} slides</span>
              <button type="button" aria-label="Scroll left" disabled={edge.start} onClick={() => step(-1)}>‹</button>
              <button type="button" aria-label="Scroll right" disabled={edge.end} onClick={() => step(1)}>›</button>
            </div>
          )}
        </div>
      )}
      <div
        ref={track}
        className={n > 1 ? 'deck-track' : 'deck-track single'}
        onScroll={update}
        onPointerDown={e => { if (e.pointerType !== 'mouse') return; drag.current = { down: true, x: e.clientX, left: track.current!.scrollLeft, moved: false } }}
        onPointerMove={e => {
          const d = drag.current; if (!d.down) return
          const dx = e.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true
          track.current!.scrollLeft = d.left - dx
        }}
        onPointerUp={() => { drag.current.down = false }}
        onPointerLeave={() => { drag.current.down = false }}
      >
        {slides.map((sl, i) => (
          <figure key={sl.src} className="strip-slide">
            <button type="button" onClick={() => { if (!drag.current.moved) setOpen(i) }} aria-label={`Open slide ${i + 1}`}>
              <img src={sl.src} alt={sl.caption} loading="lazy" draggable={false} style={ar(sl.src)} />
            </button>
            <figcaption><span className="strip-i">{i + 1}</span>{sl.caption}</figcaption>
          </figure>
        ))}
      </div>

      {s && (
        <div className="lb" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="lb-inner" onClick={e => e.stopPropagation()}>
            <img src={s.src} alt={s.caption} />
            <div className="lb-bar">{n > 1 && <span className="lb-count">{open! + 1} / {n}</span>}<span className="lb-cap">{s.caption}</span></div>
          </div>
          {n > 1 && <button type="button" className="lb-nav prev" aria-label="Previous slide" onClick={e => { e.stopPropagation(); go(-1) }}>‹</button>}
          {n > 1 && <button type="button" className="lb-nav next" aria-label="Next slide" onClick={e => { e.stopPropagation(); go(1) }}>›</button>}
          <button type="button" className="lb-close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
        </div>
      )}
    </div>
  )
}
