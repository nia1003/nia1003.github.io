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
            <div className="detail-facts">
              <div><span className="kicker">Period</span>{p.period}</div>
              <div><span className="kicker">Role</span>{p.role}</div>
              
            </div>
            <div className="hero-actions">
              {p.links.map((l, k) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener" className={k === 0 ? 'btn btn-primary' : 'btn'}>{l.label} ↗</a>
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
