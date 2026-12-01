import Nav from '@/components/Nav'
import ProjectSlider from '@/components/ProjectSlider'
import ThumbViewer from '@/components/ThumbViewer'
import DeckStrip from '@/components/DeckStrip'
import { AWARDS, PROFILE, PROJECTS, PUBLICATIONS, SKILLS } from '@/lib/content'

export default function Home() {
  return (
    <>
      <Nav />

      <header className="hero wrap">
        <div className="hero-text">
          <div className="eyebrow">National Taiwan University · Taipei</div>
          <div className="hero-zh" lang="zh-Hant">李亮節<span className="hero-bpmf" aria-label="Nia in Bopomofo">ㄋㄧㄚ</span></div>
          <h1 className="hero-name">
            Liang-Chieh <em>(Nia)</em> Lee
          </h1>
          <p className="hero-line">{PROFILE.line}</p>
          <p className="hero-intro">{PROFILE.intro}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View projects →</a>
            <a href={PROFILE.github} className="btn" target="_blank" rel="noopener">GitHub</a>
            <a href={PROFILE.linkedin} className="btn" target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
        <div className="hero-art">
          <img src="/flower.jpg" alt="" className="hero-img" />
          <div className="hero-chips">
            {PROFILE.interests.map(i => <span key={i} className="chip">{i}</span>)}
          </div>
        </div>
      </header>

      <section id="projects" className="section projects-section">
        <div className="wrap section-head">
          <div className="kicker">Projects</div>
          <h2>Research and projects</h2>
          <p className="section-sub">Each card starts from the problem, then the result. Open one for the method and system architecture.</p>
        </div>
        <ProjectSlider projects={PROJECTS} />
      </section>

      <section id="publications" className="wrap section">
        <div className="section-head">
          <div className="kicker">Publications</div>
          <h2>Publications</h2>
        </div>
        <ol className="pubs">
          {PUBLICATIONS.map(p => (
            <li key={p.title} className="pub">
              <div className="pub-year">{p.venue.match(/\d{4}/)?.[0]}</div>
              <div className="pub-main">
                <div className="pub-title">
                  {p.href ? <a href={p.href} target="_blank" rel="noopener">{p.title}</a> : p.title}
                </div>
                <div className="pub-authors" dangerouslySetInnerHTML={{ __html: p.authors.replace('L.-C. Lee', '<strong>L.-C. Lee</strong>') }} />
                <div className="pub-venue"><em>{p.venue}</em> · {p.note}</div>
                {(p.href || p.pdf) && (
                  <div className="pub-links">
                    {p.pdf && <a href={p.pdf} target="_blank" rel="noopener">PDF</a>}
                    {p.href && <a href={p.href} target="_blank" rel="noopener">{p.site ?? 'Link'}</a>}
                  </div>
                )}
              </div>
              {p.firstPage && <div className="pub-thumb"><ThumbViewer kind="paper" items={[{ thumb: p.firstPage, full: p.firstPage, caption: `${p.title} (first page)` }]} /></div>}
            </li>
          ))}
        </ol>
      </section>

      <section id="life" className="wrap section">
        <div className="section-head">
          <div className="kicker">Beyond research</div>
          <h2>Teaching and community</h2>
        </div>
        <DeckStrip
          title="Leading an NTU AI Club session"
          caption="Introducing the club’s competition team: what it does, how to pick a project, and the entrepreneurship projects members can join."
          slides={[
            { src: '/evidence/life-teaching-2.jpg', caption: 'Leading a session for the NTU AI Club competition team.' },
            { src: '/evidence/life-teaching-1.jpg', caption: 'Explaining how members choose projects and join entrepreneurship programs.' },
          ]}
        />
      </section>

      <section id="awards" className="wrap section two-col plain">
        <div>
          <h2 className="plain-h">Awards</h2>
          <ul className="awards">
            {AWARDS.map(a => (
              <li key={a.what}>
                <span className="aw-text">{a.what}</span>
                <span className="muted mono aw-when">{a.when}</span>
                <span className="aw-cert">{a.certs && <ThumbViewer kind="cert" wide={a.wide} items={a.certs} />}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="plain-h">Skills</h2>
          <dl className="skills">
            {SKILLS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

    </>
  )
}
