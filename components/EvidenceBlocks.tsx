import type { EvBlock } from '@/lib/evidence'

export default function EvidenceBlocks({ blocks }: { blocks?: EvBlock[] }) {
  if (!blocks?.length) return null
  return (
    <div className="ev-grid">
      {blocks.map((b, i) => {
        if (b.kind === 'table')
          return (
            <figure key={i} className={b.half ? 'ev-table half' : 'ev-table'}>
              <figcaption>{b.caption}</figcaption>
              <div className="ev-scroll">
                <table>
                  <thead><tr>{b.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
              {b.note && <p className="ev-note">{b.note}</p>}
            </figure>
          )
        if (b.kind === 'figure')
          return (
            <figure key={i} className={b.half ? 'ev-fig half' : 'ev-fig'}>
              {b.title && <div className="ev-title">{b.title}</div>}
              <a href={b.src} target="_blank" rel="noopener" title="Open full size"><img src={b.src} alt={b.title ?? b.caption} loading="lazy" /></a>
              <figcaption>{b.caption}</figcaption>
            </figure>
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
                <figure key={f.src}><img src={f.src} alt={f.caption} loading="lazy" /><figcaption>{f.caption}</figcaption></figure>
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
