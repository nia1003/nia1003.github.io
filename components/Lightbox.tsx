'use client'
import { useCallback, useEffect, useRef, useState } from 'react'

export type Slide = { src: string; caption: string }

// A card that opens a floating viewer; also used for single figures (one slide).
export default function Lightbox({ slides, title, caption, deck }: { slides: Slide[]; title?: string; caption?: string; deck?: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  const x0 = useRef(0)
  const n = slides.length
  const go = useCallback((d: number) => setOpen(i => (i === null ? i : (i + d + n) % n)), [n])

  useEffect(() => {
    if (open === null) return
    document.body.dataset.lightbox = '1'
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'ArrowRight') go(1)
      else return
      e.preventDefault(); e.stopImmediatePropagation()
    }
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      delete document.body.dataset.lightbox
      document.body.style.overflow = ''
    }
  }, [open, go])

  const s = open === null ? null : slides[open]
  return (
    <>
      {deck ? (
        <button type="button" className="deck-card" onClick={() => setOpen(0)} aria-label={`Open ${title ?? 'slides'} (${n} slides)`}>
          <span className="deck-stack">
            <img src={slides[0].src} alt="" loading="lazy" />
            <span className="deck-badge">▶ {n} slides</span>
          </span>
          <span className="deck-text">
            {title && <span className="ev-title">{title}</span>}
            {caption && <span className="deck-cap">{caption}</span>}
            <span className="deck-open">View slides →</span>
          </span>
        </button>
      ) : (
        <button type="button" className="zoom-img" onClick={() => setOpen(0)} aria-label="Enlarge figure">
          <img src={slides[0].src} alt={title ?? slides[0].caption} loading="lazy" />
        </button>
      )}

      {s && (
        <div className="lb" role="dialog" aria-modal="true" onClick={() => setOpen(null)}
          onTouchStart={e => { x0.current = e.touches[0].clientX }}
          onTouchEnd={e => { const dx = e.changedTouches[0].clientX - x0.current; if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1) }}>
          <div className="lb-inner" onClick={e => e.stopPropagation()}>
            <img src={s.src} alt={s.caption} />
            <div className="lb-bar">
              {n > 1 && <span className="lb-count">{open! + 1} / {n}</span>}
              <span className="lb-cap">{s.caption}</span>
            </div>
          </div>
          {n > 1 && <button type="button" className="lb-nav prev" aria-label="Previous slide" onClick={e => { e.stopPropagation(); go(-1) }}>‹</button>}
          {n > 1 && <button type="button" className="lb-nav next" aria-label="Next slide" onClick={e => { e.stopPropagation(); go(1) }}>›</button>}
          <button type="button" className="lb-close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
        </div>
      )}
    </>
  )
}
