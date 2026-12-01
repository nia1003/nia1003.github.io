'use client'
import { useEffect, useRef, useState } from 'react'

type Cue = [number, number, string]
declare global { interface Window { YT?: any; onYouTubeIframeAPIReady?: () => void } }

// YouTube player with our own English subtitles, synced to playback time.
export default function DemoVideo({ id, captions, title }: { id: string; captions?: string; title: string }) {
  const host = useRef<HTMLDivElement>(null)
  const [cues, setCues] = useState<Cue[]>([])
  const [line, setLine] = useState('')
  const [on, setOn] = useState(true)

  useEffect(() => {
    if (captions) fetch(captions).then(r => r.json()).then(setCues).catch(() => {})
  }, [captions])

  useEffect(() => {
    let player: any, timer: any
    const make = () => {
      if (!host.current) return
      player = new window.YT.Player(host.current, {
        videoId: id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: { rel: 0, modestbranding: 1, cc_load_policy: 0, hl: 'en', playsinline: 1 },
      })
      timer = setInterval(() => {
        const t = player?.getCurrentTime?.()
        if (typeof t !== 'number') return
        setLine(prev => {
          const c = cuesRef.current.find(([a, b]) => t >= a && t < b)
          const next = c ? c[2] : ''
          return next === prev ? prev : next
        })
      }, 200)
    }
    if (window.YT?.Player) make()
    else {
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => { prev?.(); make() }
      if (!document.getElementById('yt-api')) {
        const s = document.createElement('script'); s.id = 'yt-api'; s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s)
      }
    }
    return () => { clearInterval(timer); player?.destroy?.() }
  }, [id])

  const cuesRef = useRef<Cue[]>([])
  cuesRef.current = cues

  return (
    <figure className="demo-video">
      <div className="demo-frame"><div ref={host} title={title} /></div>
      {captions && (
        <div className="demo-subs" aria-live="polite">
          {on ? <span className={line ? 'demo-line' : 'demo-line idle'}>{line || 'English subtitles appear here while the video plays.'}</span> : null}
          <button type="button" className="demo-cc" onClick={() => setOn(v => !v)}>{on ? 'Hide English subtitles' : 'Show English subtitles'}</button>
        </div>
      )}
    </figure>
  )
}
