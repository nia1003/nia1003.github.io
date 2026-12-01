import type { EvBlock } from '@/lib/evidence'
import Lightbox from './Lightbox'
import DeckStrip from './DeckStrip'

export default function EvidenceBlocks({ blocks }: { blocks?: EvBlock[] }) {
  if (!blocks?.length) return null
  // pair consecutive half-width blocks; a half block with no partner is centred on its own row
  // a series (deck with several slides, gallery) always takes the full row; single items may pair
  const isHalf = (b: EvBlock) => 'half' in b && !!b.half && !(b.kind === 'deck' && b.slides.length > 1)
  const solo = new Set<number>()
  let pending = -1
  blocks.forEach((b, i) => {
    if (isHalf(b)) { if (pending >= 0) pending = -1; else pending = i }
    else if (pending >= 0) { solo.add(pending); pending = -1 }
  })
  if (pending >= 0) solo.add(pending)
  return (
    <div className="ev-grid">
      {blocks.map((b, i) => <div key={i} className={isHalf(b) ? (solo.has(i) ? 'ev-cell solo' : 'ev-cell half') : 'ev-cell'}>{(() => {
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
            <div key={i} className={isHalf(b) ? 'ev-deck in-half' : 'ev-deck'}>
              <DeckStrip slides={b.slides} title={b.title} caption={b.caption} />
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
            <div key={i} className={b.half ? 'ev-phones single' : 'ev-phones'}>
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
      })()}</div>)}
    </div>
  )
}
