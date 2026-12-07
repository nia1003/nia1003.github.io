import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Mermaid from '@/components/Mermaid'
import Cover from '@/components/Cover'
import DemoVideo from '@/components/DemoVideo'
import PhoneDemos from '@/components/PhoneDemos'
import { PROJECTS } from '@/lib/content'
import { EVIDENCE } from '@/lib/evidence'
import EvidenceBlocks from '@/components/EvidenceBlocks'
import ProjectArrows from '@/components/ProjectArrows'

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECTS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = PROJECTS.find(x => x.slug === slug)
  return { title: p ? `${p.name} · Nia Lee` : 'Nia Lee', description: p?.tagline }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const i = PROJECTS.findIndex(x => x.slug === slug)
  if (i < 0) notFound()
  const p = PROJECTS[i]
  const next = PROJECTS[(i + 1) % PROJECTS.length]
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length]
  const ev = EVIDENCE[p.slug] ?? {}
  const isProject = p.kind === 'project'
  const code = p.links.find(l => /github\.com\/[^/]+\/[^/]+/.test(l.href))
  const repo = code?.href.replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '')
  const others = p.links.filter(l => l !== code)
  const H = isProject ? ['Issue', 'Solution', 'Impact'] : ['Research question', 'Method', 'Results']

  return (
    <>
      <Nav />
      <article className="wrap detail">
        <Link href="/#projects" className="back">← All projects</Link>

        <div className="detail-head">
          <div>
            <div className="eyebrow"><span className={`kind-tag inline ${p.kind}`}>{p.kind === 'research' ? 'Research' : 'Project'}</span>{p.org}</div>
            <h1 className="detail-title">{p.name}{p.zh && <span className="detail-zh">{p.zh}</span>}</h1>
            <p className="detail-tagline">{p.tagline}</p>
            {code && (
              <a className="code-card" href={code.href} target="_blank" rel="noopener">
                <svg className="code-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
                <span className="cred-text"><span className="cred-title">{code.label.includes('Leaderboard') ? 'Leaderboard code on GitHub' : 'Code on GitHub'}</span><span className="code-repo">{repo}</span></span>
                <span className="cred-view">View code ↗</span>
              </a>
            )}
            {p.paper && (
              <a className="code-card" href={p.paper.pdf} target="_blank" rel="noopener">
                <svg className="code-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 0h5.5L14 4.5V15a1 1 0 01-1 1H4a1 1 0 01-1-1V1a1 1 0 011-1zm5 1.5V5h3.5L9 1.5zM5 8h6v1H5V8zm0 2.5h6v1H5v-1zm0 2.5h4v1H5v-1z"/></svg>
                <span className="cred-text"><span className="cred-title">{p.paper.title}</span><span className="code-repo">{p.paper.status}</span></span>
                <span className="cred-view">Read paper ↗</span>
              </a>
            )}
            <div className="detail-facts">
              <div><span className="kicker">Period</span>{p.period}</div>
              <div><span className="kicker">Role</span>{p.role}</div>
              
            </div>
            <div className="hero-actions">
              {others.map((l, k) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener" className={k === 0 && !code ? 'btn btn-primary' : 'btn'}>{l.label} ↗</a>
              ))}
            </div>
          </div>
          {p.hero ? (
            <figure className="demo-video">
              <div className="demo-frame"><video src={p.hero.src} poster={p.hero.poster} autoPlay muted loop playsInline controls preload="metadata" /></div>
              <figcaption className="demo-cap">{p.hero.caption}</figcaption>
            </figure>
          ) : p.phones ? <PhoneDemos phones={p.phones} /> : p.video ? <DemoVideo id={p.video.id} captions={p.video.captions} title={`${p.name} demo`} /> : <Cover p={p} className="detail-cover" />}
        </div>

        <section className="block">
          <h2><span className="num">01</span> {H[0]}</h2>
          <p className="lead-q">{p.question}</p>
          <p>{p.problem}</p>
          <EvidenceBlocks blocks={ev.question} />
        </section>

        <section className="block">
          <h2><span className="num">02</span> {H[1]}</h2>
          <div className="diagram-box"><Mermaid code={p.diagram} /></div>
          {p.diagramNote && <p className="muted small">{p.diagramNote}</p>}
          <ul>{p.approach.map(a => <li key={a}>{a}</li>)}</ul>
          <p className="mine"><span className="kicker">My part</span>{p.myPart.join(' ')}</p>
          <div className="tags">{p.stack.map(s => <span key={s} className="tag">{s}</span>)}</div>
          <EvidenceBlocks blocks={ev.method} />
        </section>

        <section className="block">
          <h2><span className="num">03</span> {H[2]}</h2>
          <div className="metric-row">
            {p.metrics.map(m => (
              <div key={m.label} className="metric"><div className="metric-v">{m.value}</div><div className="metric-l">{m.label}</div></div>
            ))}
          </div>
          <ul>{p.results.map(r => <li key={r}>{r}</li>)}</ul>

          <EvidenceBlocks blocks={ev.results} />
        </section>

      </article>
      <ProjectArrows prev={{ slug: prev.slug, name: prev.name }} next={{ slug: next.slug, name: next.name }} />
    </>
  )
}
