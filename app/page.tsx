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

        <div className="club">
          <div className="club-text">
            <div className="club-org">NTU AI Club <span lang="zh-Hant">臺大人工智慧應用社</span></div>
            <ul className="club-roles">
              <li><span className="mono">2024–2026</span> Executive President</li>
              <li><span className="mono">2026–2027</span> President</li>
            </ul>
            <ul className="club-did">
              <li>Built the club’s Discord bot with an AI agent: it sends event notices, counts sign-ups and writes meeting minutes.</li>
              <li>Coordinate four departments (technology, public relations, events, operations) and plan the year’s schedule.</li>
              <li>Design and teach AI workshops for members without a technical background.</li>
              <li>Co-organized a career fair and company visits with partners such as CakeResume.</li>
            </ul>
            <div className="club-cert">
              <ThumbViewer kind="cert" wide items={[{ thumb: '/evidence/club-appointment-sm.jpg', full: '/evidence/club-appointment.jpg', caption: 'NTU AI Club Certificate of Appointment: Executive President 2024–25 and 2025–26, President 2026–27.' }]} />
              <span className="muted small">Certificate of Appointment</span>
            </div>
          </div>

          <a className="club-workshop" href="https://www.linkedin.com/pulse/workshop-recapthe-new-ai-era-from-concepts-human-ai-collaboration-kymic/" target="_blank" rel="noopener">
            <img src="/evidence/club-workshop-1.jpg" alt="Nia teaching the NTU AI Club's first workshop" />
            <div className="club-workshop-body">
              <div className="kicker">Workshop · Oct 2025</div>
              <h3>The New AI Era: From Concepts to Human–AI Collaboration</h3>
              <p>The club’s first workshop of the year, which I taught for members from any department. What I covered:</p>
              <ul>
                <li>How AI, machine learning and deep learning relate, and why language models hallucinate.</li>
                <li>Retrieval-augmented generation (RAG), explained as giving the model a reference book, with a live demo on members’ own PDFs.</li>
                <li>Prompt engineering: assigning a role, few-shot examples, breaking a task into steps.</li>
                <li>A hands-on prompt challenge (Gandalf) to show how prompts can be attacked and defended.</li>
              </ul>
              <span className="club-link">Read the club’s recap on LinkedIn ↗</span>
            </div>
          </a>
        </div>

        <div className="portrait-strip">
        <DeckStrip
          title="Teaching the workshop"
          caption="Photos from the club’s post on the October 2025 workshop: AI, machine learning and deep learning; RAG; prompt engineering; and the hands-on session."
          slides={[
            { src: '/evidence/club-workshop-1.jpg', caption: 'Opening the workshop “The New AI Era: From Concepts to Human–AI Collaboration”.' },
            { src: '/evidence/club-workshop-2.jpg', caption: 'How AI, machine learning and deep learning relate.' },
            { src: '/evidence/club-workshop-3.jpg', caption: 'RAG: letting the model look things up in outside sources so it does not make answers up.' },
            { src: '/evidence/club-workshop-4.jpg', caption: 'Prompt engineering: giving clear instructions to steer the model.' },
            { src: '/evidence/club-workshop-5.jpg', caption: 'Members working through the hands-on part on their laptops.' },
            { src: '/evidence/club-workshop-6.jpg', caption: 'The hands-on session, where members tried the RAG demo and the Gandalf prompt challenge.' },
          ]}
        />
        </div>

        <div className="portrait-strip">
        <DeckStrip
          title="At club events"
          caption="Photos from the club’s Instagram."
          slides={[
            { src: '/evidence/club-mixer.jpg', caption: 'Speaking at the end-of-term mixer, fall 2025 (posted Jan 2026).' },
            { src: '/evidence/club-welcome-2026.jpg', caption: 'With members at the spring 2026 welcome party (posted Mar 2026).' },
          ]}
        />
        </div>

        <div className="club-reels">
          <figure>
            <video src="/evidence/club-officers-intro.mp4" poster="/evidence/club-officers-intro.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Nia introducing the club officers at the welcome session" />
            <figcaption>Introducing the officers and partner companies at the welcome session</figcaption>
          </figure>
          <figure>
            <video src="/evidence/club-roundtable.mp4" poster="/evidence/club-roundtable.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="NTU AI Club round table with CakeResume" />
            <figcaption>Industry round table with CakeResume</figcaption>
          </figure>
          <p className="muted small club-reels-note">Clips from the club’s Instagram, <a href="https://www.instagram.com/ntuaiclub/" target="_blank" rel="noopener">@ntuaiclub</a>.</p>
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
