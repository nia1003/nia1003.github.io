import type { EvBlock } from '@/lib/evidence'
import Lightbox from './Lightbox'

export default function EvidenceBlocks({ blocks }: { blocks?: EvBlock[] }) {
  if (!blocks?.length) return null
  return (
    <div className="ev-grid">
      {blocks.map((b, i) => {
        if (b.kind === 'table') {
          const num = (c: string) => /^[\s\d.,%–\-~/×()+<>≤≥$]*$|^\d/.test(c) || c === '—'
          const textCol = b.head.map((_, j) => j > 0 && !b.rows.every(r => num(r[j] ?? '')))
          return (
            <figure key={i} className={b.half ? 'ev-table half' : 'ev-table'}>
              <figcaption>{b.caption}</figcaption>
              <div className="ev-scroll">
                <table>
                  <thead><tr>{b.head.map((h, j) => <th key={h} className={textCol[j] ? 'tl' : undefined}>{h}</th>)}</tr></thead>
                  <tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j} className={textCol[j] ? 'tl' : undefined}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
              {b.note && <p className="ev-note">{b.note}</p>}
            </figure>
          )
        }
        if (b.kind === 'figure')
          return (
            <figure key={i} className={b.half ? 'ev-fig half' : 'ev-fig'}>
              {b.title && <div className="ev-title">{b.title}</div>}
              <Lightbox slides={[{ src: b.src, caption: b.title ? `${b.title}. ${b.caption}` : b.caption }]} title={b.title} />
              <figcaption>{b.caption}</figcaption>
            </figure>
          )
        if (b.kind === 'clip')
          return (
            <figure key={i} className={b.half ? 'ev-fig half' : 'ev-fig'}>
              {b.title && <div className="ev-title">{b.title}</div>}
              <video className="ev-clip" src={b.src} poster={b.poster} controls muted loop playsInline preload="metadata" />
              <figcaption>{b.caption}</figcaption>
            </figure>
          )
        if (b.kind === 'deck')
          return (
            <div key={i} className={b.half ? 'ev-deck half' : 'ev-deck'}>
              <Lightbox deck slides={b.slides} title={b.title} caption={b.caption} />
            </div>
          )
        if (b.kind === 'gallery')
          return (
            <figure key={i} className="ev-gallery">
              {b.title && <div className="ev-title">{b.title}</div>}
              <div className="ev-gallery-row">
                {b.items.map(f => (
                  <a key={f.src} href={f.src} target="_blank" rel="noopener"><img src={f.src} alt={f.caption} loading="lazy" /><span>{f.caption}</span></a>
                ))}
              </div>
              {b.caption && <figcaption>{b.caption}</figcaption>}
            </figure>
          )
        if (b.kind === 'phones')
          return (
            <div key={i} className="ev-phones">
              {b.items.map(f => (
                <figure key={f.src}>{f.src.endsWith('.mp4') ? <video src={f.src} autoPlay muted loop playsInline preload="metadata" aria-label={f.caption} /> : <img src={f.src} alt={f.caption} loading="lazy" />}<figcaption>{f.caption}</figcaption></figure>
              ))}
            </div>
          )
        return (
          <figure key={i} className="ev-fig">
            <div className="ev-video">
              <iframe src={`https://www.youtube-nocookie.com/embed/${b.id}`} title={b.caption} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
            </div>
            <figcaption>{b.caption}</figcaption>
          </figure>
        )
      })}
    </div>
  )
}
