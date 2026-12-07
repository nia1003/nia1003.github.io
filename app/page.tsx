import Nav from '@/components/Nav'
import ProjectSlider from '@/components/ProjectSlider'
import ThumbViewer from '@/components/ThumbViewer'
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
                {p.authors && <div className="pub-authors" dangerouslySetInnerHTML={{ __html: p.authors.replace('L.-C. Lee', '<strong>L.-C. Lee</strong>') }} />}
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

      <section id="life" className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Beyond research</div>
            <h2>Extracurricular activities</h2>
          </div>

          <div className="club">
            <div className="club-text">
              <div className="club-org">NTUAI Club <span lang="zh-Hant">臺大人工智慧應用社</span></div>
              <ul className="club-roles">
                <li><span className="mono">2024–2026</span> Executive President</li>
                <li><span className="mono">2026–2027</span> President</li>
              </ul>
              <ul className="club-did">
                <li>Built the club’s Discord bot with an AI agent for event notices, sign-ups and meeting minutes.</li>
                <li>Run four departments and the year’s schedule of workshops, career fairs and company visits (with partners such as CakeResume).</li>
                <li>Teach AI workshops for members without a technical background.</li>
              </ul>
              <div className="club-links">
                <a className="club-link" href="https://www.instagram.com/ntuaiclub/" target="_blank" rel="noopener">Club Instagram ↗</a>
                <a className="club-link" href="https://www.linkedin.com/pulse/workshop-recapthe-new-ai-era-from-concepts-human-ai-collaboration-kymic/" target="_blank" rel="noopener">Workshop recap ↗</a>
              </div>
              <ThumbViewer kind="cert" card={{ title: 'Certificate of Appointment', sub: 'Executive President 2024–26 · President 2026–27' }} items={[{ thumb: '/evidence/club-appointment-sm.jpg', full: '/evidence/club-appointment.jpg', caption: 'NTUAI Club Certificate of Appointment: Executive President 2024–25 and 2025–26, President 2026–27.' }]} />
            </div>
            <div className="side-card wide">
              <a className="side-photo" href="https://www.linkedin.com/pulse/workshop-recapthe-new-ai-era-from-concepts-human-ai-collaboration-kymic/" target="_blank" rel="noopener" aria-label="Read the club’s workshop recap on LinkedIn">
                <img src="/evidence/club-linkedin-cover.jpg" alt="Nia teaching the club’s first workshop, from the LinkedIn recap" />
                <span className="side-tag">Workshop recap on LinkedIn ↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="bleed-row">
          <figure style={{ flexGrow: 0.8 }}><img src="/evidence/club-workshop-1.jpg" alt="Nia teaching an NTUAI Club workshop" /><figcaption>Teaching a workshop</figcaption></figure>
          <figure style={{ flexGrow: 0.5625 }}><video src="/evidence/club-officers-intro.mp4" poster="/evidence/club-officers-intro.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Nia introducing the club officers" /><figcaption>Welcome session</figcaption></figure>
          <figure style={{ flexGrow: 0.8 }}><img src="/evidence/club-mixer.jpg" alt="Nia speaking at the club’s end-of-term mixer" /><figcaption>End-of-term mixer</figcaption></figure>
          <figure style={{ flexGrow: 0.8 }}><img src="/evidence/club-welcome-2026.jpg" alt="Nia at the club’s welcome party" /><figcaption>Welcome party</figcaption></figure>
          <figure style={{ flexGrow: 0.5625 }}><video src="/evidence/club-roundtable.mp4" poster="/evidence/club-roundtable.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Club round table with CakeResume" /><figcaption>Round table with CakeResume</figcaption></figure>
        </div>

        <div className="wrap comp">
          <div className="club">
            <div className="club-text">
              <div className="club-org">ATCC Business Case Competition <span lang="zh-Hant">第 21 屆全國大專院校商業個案大賽</span></div>
              <ul className="club-roles">
                <li><span className="mono">Mar 2024</span> Silver Medal</li>
                <li><span className="mono">Track</span> Taipei City Government</li>
                <li><span className="mono">Team</span> Sparkool</li>
              </ul>
              <ul className="club-did">
                <li>Proposed <strong>Spotlight Cruise</strong>: a startup competition with Taipei’s sister city Fukuoka, two days in Fukuoka, three on a cruise ship and two in Taipei, ending at Meet Taipei.</li>
                <li>Built it on interviews with startup founders, then tested it with an online meetup and a Gather Town startup expo.</li>
                <li>Promotion through cruise-themed MRT carriages with an AR ocean opened from a QR code.</li>
              </ul>
              <ThumbViewer kind="cert" card={{ title: 'Certificate: Second Place', sub: 'Taipei City Government track · 6 March 2024' }} items={[{ thumb: '/evidence/cert-atcc-silver-sm.jpg', full: '/evidence/cert-atcc-silver.jpg', caption: '21st ATCC National Collegiate Business Case Competition, Taipei City Government case track: Second Place, team Sparkool (6 March 2024).' }]} />
            </div>
            <div className="side-pair">
              <div className="side-card atcc">
                <div className="side-photo"><img src="/evidence/atcc-award-wide.jpg" alt="Nia holding the ATCC second-place certificate at the final" /></div>
              </div>
              <div className="team-wrap">
                <div className="side-photo team"><img src="/evidence/atcc-team.jpg" alt="Team Sparkool at the ATCC final" /></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bleed-row scroll">
          <figure style={{ aspectRatio: '16 / 9' }}><a href="/evidence/atcc-slide-32.jpg" target="_blank" rel="noopener"><img src="/evidence/atcc-slide-32.jpg" alt="Spotlight Cruise route from Fukuoka by cruise ship to Taipei, with the program at each stop" /></a></figure>
          <figure style={{ aspectRatio: '16 / 9' }}><a href="/evidence/atcc-slide-8.jpg" target="_blank" rel="noopener"><img src="/evidence/atcc-slide-8.jpg" alt="The three days on the cruise ship: learning, meeting and partnering" /></a></figure>
          <figure style={{ aspectRatio: '16 / 9' }}><video src="/evidence/atcc-expo.mp4" poster="/evidence/atcc-expo.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="The Gather Town startup expo test run" /><figcaption>Test run: Gather Town startup expo</figcaption></figure>
          <figure style={{ aspectRatio: '16 / 9' }}><a href="/evidence/atcc-slide-12.jpg" target="_blank" rel="noopener"><img src="/evidence/atcc-slide-12.jpg" alt="Stakeholders around the Spotlight Cruise competition" /></a></figure>
          <figure style={{ aspectRatio: '16 / 9' }}><a href="/evidence/atcc-slide-35.jpg" target="_blank" rel="noopener"><img src="/evidence/atcc-slide-35.jpg" alt="Promotion plan: MRT carriages styled as a cruise ship, AR ocean in the windows and an online expo" /></a></figure>
        </div>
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
