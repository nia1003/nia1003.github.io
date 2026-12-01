'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import Cover from '@/components/Cover'
import type { Project } from '@/lib/content'

export default function ProjectSlider({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth))
    onScroll()
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const step = (dir: number) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('.slide')
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 360) + 28), behavior: 'smooth' })
  }

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const el = track.current!
    drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: false }
    el.classList.add('dragging')
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d.down) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 4) d.moved = true
    track.current!.scrollLeft = d.left - dx
  }
  const onUp = () => {
    drag.current.down = false
    track.current?.classList.remove('dragging')
  }

  return (
    <div className="slider">
      <div className="slider-controls">
        <span className="kicker">Newest → oldest · drag or scroll</span>
        <div className="slider-btns">
          <button onClick={() => step(-1)} aria-label="Previous">←</button>
          <button onClick={() => step(1)} aria-label="Next">→</button>
        </div>
      </div>
      <div
        ref={track}
        className="track"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={e => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false } }}
      >
        {projects.map(p => (
          <div key={p.slug} className="slide">
            <div className="slide-date">
              <span className="dot" />
              <span>{p.period}</span>
            </div>
            <Link href={`/projects/${p.slug}/`} className="slide-card" draggable={false}>
              <div className="slide-cover-wrap">
                <Cover p={p} className="slide-cover" />
                <span className={`kind-tag ${p.kind}`}>{p.kind === 'research' ? 'Research' : 'Project'}</span>
              </div>
              <div className="slide-body">
                <div className="slide-org">{p.org.split(' · ')[0]}</div>
                <div className="slide-title">{p.name}{p.zh && <span className="card-zh"> {p.zh}</span>}</div>
                <p className="slide-q">{p.question}</p>
                <div className="slide-metrics">
                  {p.metrics.map(m => (
                    <div key={m.label} className="m"><strong>{m.value}</strong><span>{m.label}</span></div>
                  ))}
                </div>
                <span className="slide-more">Read more →</span>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <div className="slider-bar"><div style={{ width: `${Math.max(8, progress * 100)}%` }} /></div>
    </div>
  )
}
