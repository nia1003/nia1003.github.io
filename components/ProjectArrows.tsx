'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

type P = { slug: string; name: string }

export default function ProjectArrows({ prev, next }: { prev: P; next: P }) {
  const router = useRouter()
  useEffect(() => {
    const go = (s: string) => router.push(`/projects/${s}/`)
    const onKey = (e: KeyboardEvent) => {
      if (document.body.dataset.lightbox) return
      const t = e.target as HTMLElement
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return
      if (e.key === 'ArrowLeft') go(prev.slug)
      if (e.key === 'ArrowRight') go(next.slug)
    }
    // large horizontal swipe on touch screens
    let x0 = 0, y0 = 0, scrollable = false
    const onStart = (e: TouchEvent) => {
      if (document.body.dataset.lightbox) { scrollable = true; return }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY
      scrollable = !!(e.target as HTMLElement).closest('.ev-scroll, .diagram-box, .deck-track')
    }
    const onEnd = (e: TouchEvent) => {
      if (scrollable) return
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0
      if (Math.abs(dx) > Math.max(120, window.innerWidth * 0.3) && Math.abs(dx) > 2 * Math.abs(dy)) go(dx < 0 ? next.slug : prev.slug)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onStart, { passive: true })
    window.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchend', onEnd)
    }
  }, [prev.slug, next.slug, router])

  return (
    <>
      <Link href={`/projects/${prev.slug}/`} className="side-arrow left" aria-label={`Previous project: ${prev.name}`}>
        <span className="arrow">‹</span><span className="side-name">{prev.name}</span>
      </Link>
      <Link href={`/projects/${next.slug}/`} className="side-arrow right" aria-label={`Next project: ${next.name}`}>
        <span className="side-name">{next.name}</span><span className="arrow">›</span>
      </Link>
    </>
  )
}
