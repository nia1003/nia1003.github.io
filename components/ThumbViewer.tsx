'use client'
import { useCallback, useEffect, useState } from 'react'

type Item = { thumb: string; full: string; caption: string }

// Small 3D-looking thumbnails (certificates, paper first pages) that open a floating viewer.
export default function ThumbViewer({ items, kind, wide, card }: { items: Item[]; kind: 'cert' | 'paper'; wide?: boolean; card?: { title: string; sub: string } }) {
  const [open, setOpen] = useState<number | null>(null)
  const n = items.length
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
  const s = open === null ? null : items[open]
  return (
    <>
      {card ? (
        <button type="button" className="cred" onClick={() => setOpen(0)} aria-label={`View ${card.title}`}>
          <img src={items[0].thumb} alt="" loading="lazy" />
          <span className="cred-text"><span className="cred-title">{card.title}</span><span className="cred-sub">{card.sub}</span></span>
          <span className="cred-view" aria-hidden="true">View</span>
        </button>
      ) : <button type="button" className={`thumbs ${kind}${wide ? ' wide' : ''} n${Math.min(n, 3)}`} onClick={() => setOpen(0)} aria-label={kind === 'cert' ? 'View certificate' : 'View first page'}>
        {items.map((it, i) => <img key={it.thumb} src={it.thumb} alt="" loading="lazy" style={{ ['--i' as string]: i }} />)}
      </button>}
      {s && (
        <div className="lb" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="lb-inner" onClick={e => e.stopPropagation()}>
            <img src={s.full} alt={s.caption} />
            <div className="lb-bar">{n > 1 && <span className="lb-count">{open! + 1} / {n}</span>}<span className="lb-cap">{s.caption}</span></div>
          </div>
          {n > 1 && <button type="button" className="lb-nav prev" aria-label="Previous" onClick={e => { e.stopPropagation(); go(-1) }}>‹</button>}
          {n > 1 && <button type="button" className="lb-nav next" aria-label="Next" onClick={e => { e.stopPropagation(); go(1) }}>›</button>}
          <button type="button" className="lb-close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
        </div>
      )}
    </>
  )
}
