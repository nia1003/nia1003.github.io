'use client'
import { useEffect, useState } from 'react'

export default function Mermaid({ code }: { code: string }) {
  const [svg, setSvg] = useState('')
  const [err, setErr] = useState(false)

  useEffect(() => {
    let cancelled = false
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
    import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        fontFamily: 'Inter, system-ui, sans-serif',
        themeVariables: dark
          ? { primaryColor: '#1d2747', primaryTextColor: '#e8ecf8', primaryBorderColor: '#6f86d6', lineColor: '#8b9ad1', clusterBkg: '#151b30', edgeLabelBackground: '#171c30', clusterBorder: '#3b4a80', fontSize: '14px' }
          : { primaryColor: '#eef3ff', primaryTextColor: '#1b2550', primaryBorderColor: '#2B438D', lineColor: '#5a73c6', clusterBkg: '#fbf2ff', edgeLabelBackground: '#ffffff', clusterBorder: '#d8c6ff', fontSize: '14px' },
      })
      try {
        const { svg } = await mermaid.render('m' + Math.random().toString(36).slice(2), code)
        if (!cancelled) setSvg(svg)
      } catch {
        if (!cancelled) setErr(true)
      }
    })
    return () => { cancelled = true }
  }, [code])

  if (err) return <pre className="diagram-fallback">{code}</pre>
  if (!svg) return <div className="diagram-loading">Drawing diagram…</div>
  const vb = svg.match(/viewBox="[\d.\-]+ [\d.\-]+ ([\d.]+) ([\d.]+)"/)
  const style = vb ? ({ '--nat-w': `${Math.round(+vb[1])}px` } as React.CSSProperties) : undefined
  return <div className="diagram" style={style} dangerouslySetInnerHTML={{ __html: svg }} />
}
